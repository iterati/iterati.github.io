import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { routes, writeSite } from '../src/build/prerender';

const fixture = join(import.meta.dirname, 'fixtures', 'content');
const template = `<!doctype html><html><head><!--app-head--><script type="module" src="/app.js"></script></head><body><div id="root"><!--app-html--></div><!--app-data--></body></html>`;

const outs: string[] = [];

function built(contentDir: string) {
  const out = mkdtempSync(join(tmpdir(), 'site-'));
  outs.push(out);
  writeFileSync(join(out, 'index.html'), template);
  const all = writeSite(contentDir, out);
  return {
    out,
    routes: all,
    read: (file: string) => readFileSync(join(out, file), 'utf8'),
  };
}

// Every address a toy page's galleries ask for, read from the rendered page so the `-640`, `-400`
// and `-still` naming rules stay in one place, Toy.tsx.
function galleryFiles(html: string): string[] {
  const galleries = [...html.matchAll(/<div class="looks">(.*?)<\/section>/gs)]
    .map((m) => m[1])
    .join('');
  return [...galleries.matchAll(/ (href|src|srcset)="([^"]*)"/gi)].flatMap(([, name, value]) =>
    name.toLowerCase() === 'srcset' ? value.split(',').map((s) => s.trim().split(' ')[0]) : [value],
  );
}

describe('prerender', () => {
  // one build of each content folder, shared: no test changes what a build wrote
  let sample: ReturnType<typeof built>;
  let site: ReturnType<typeof built>;
  beforeAll(() => {
    sample = built(fixture);
    site = built('content');
  });
  afterAll(() => {
    for (const out of outs) rmSync(out, { recursive: true, force: true });
  });

  it('emits every route', () => {
    const files = [
      'index.html',
      'about/index.html',
      'notes/index.html',
      'notes/a-fixture-note/index.html',
      'notes/an-older-note/index.html',
      'toys/tapestry/index.html',
      '404.html',
    ];
    expect(routes(fixture).map((r) => r.file)).toEqual(files);
    for (const f of files) expect(existsSync(join(sample.out, f)), f).toBe(true);
  });

  it("renders a note's Markdown", () => {
    const html = sample.read('notes/a-fixture-note/index.html');
    expect(html).toContain('<title>A fixture note - iterati</title>');
    expect(html).toContain('<h1>A fixture note</h1>');
    expect(html).toContain('<em>emphasis</em>');
    expect(html).toContain(
      '<figure><img src="/notes/img/dot.svg" alt="A dot" loading="lazy"><figcaption>One dot, captioned.</figcaption></figure>',
    );
    expect(html).toContain('older: An older note');
    expect(html).toContain('href="/toys/tapestry/"');
    expect(existsSync(join(sample.out, 'notes/img/dot.svg'))).toBe(true);
  });

  it('sends script only to the pages that move', () => {
    const { read } = sample;
    for (const f of ['index.html', 'toys/tapestry/index.html']) {
      expect(read(f), f).toContain('<script type="module" src="/app.js">');
      expect(read(f), f).toContain('<script id="page-data" type="application/json">');
    }
    for (const f of [
      'about/index.html',
      'notes/index.html',
      'notes/a-fixture-note/index.html',
      '404.html',
    ])
      expect(read(f), f).not.toContain('<script');
  });

  it('writes the 404', () => {
    expect(sample.read('404.html')).toContain('<h1>Not found</h1>');
  });

  it('refuses a template already prerendered', () => {
    expect(() => writeSite(fixture, sample.out)).toThrow('has no <!--app-head-->');
  });

  it('writes .nojekyll', () => {
    expect(existsSync(join(sample.out, '.nojekyll'))).toBe(true);
  });

  it('ships no note, and says nothing is written yet', () => {
    expect(site.routes.filter((r) => r.page.kind === 'note')).toEqual([]);
    expect(site.read('notes/index.html')).toContain('Nothing written yet.');
  });

  it('has one card for Bermuda, its renderers linked and no link inside another', () => {
    const home = site.read('index.html');
    expect(home).toContain('href="/toys/bermuda/"');
    expect(home).not.toContain('href="/toys/tapestry/"');
    for (const app of [
      '/bermuda/tapestry/',
      '/bermuda/space/',
      '/bermuda/tori/',
      '/bermuda/infinity/',
      '/bermuda/particles/',
      '/bermuda/perspective/',
    ]) {
      expect(home).toContain(`href="${app}"`);
      expect(site.read('toys/bermuda/index.html')).toContain(`href="${app}"`);
    }
    // an <a> that opens before the last one closed
    expect(home).not.toMatch(/<a [^>]*[^/]>(?:(?!<\/a>).)*<a /s);
  });

  it('gives every renderer a tile on the Bermuda page and a page of its own', () => {
    const bermuda = site.read('toys/bermuda/index.html');
    for (const key of ['tapestry', 'space', 'tori', 'infinities', 'particles', 'perspectives']) {
      expect(bermuda).toContain(`href="/toys/${key}/"`);
      const page = site.read(`toys/${key}/index.html`);
      expect(page).toContain('href="/toys/bermuda/"');
    }
    const tiles = [...bermuda.matchAll(/<img src="(\/media\/[^"]+)"/g)].map((m) => m[1]);
    expect(tiles).toHaveLength(6);
    for (const file of tiles) expect(existsSync(join('public', file)), file).toBe(true);
    for (const [key, app] of [
      ['particles', 'particles'],
      ['perspectives', 'perspective'],
      ['tori', 'tori'],
      ['infinities', 'infinity'],
    ]) {
      expect(site.read(`toys/${key}/index.html`)).toContain(
        `class="button" href="/bermuda/${app}/"`,
      );
      expect(existsSync(join('public/bermuda', app, 'index.html')), app).toBe(true);
    }
  });

  it('has every gallery picture and its sibling in public/', () => {
    const missing: string[] = [];
    for (const r of site.routes) {
      if (r.page.kind !== 'toy') continue;
      const files = galleryFiles(site.read(r.file));
      // every picture was seen, so an empty `missing` is not an empty search
      for (const g of r.page.toy.galleries)
        for (const p of g.pictures) expect(files).toContain(p.src);
      missing.push(...files.filter((f) => !existsSync(join('public', f))));
    }
    expect(missing).toEqual([]);
  });
});
