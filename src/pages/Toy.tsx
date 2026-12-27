import { useEffect, useRef, useState } from 'react';
import { Facets } from '../components/Motion';
import { isStill } from '../disco/motion';
import type { Part, ToyPage } from '../site';
import { toys } from '../words';

// each gallery still has its thumbnail beside it: `x.jpg`, `x-640.webp`
const thumb = (src: string) => src.replace(/\.jpg$/, '-640.webp');
// a photo of a print is `x-1200.webp`, with `x-400.webp` beside it
const isPhoto = (src: string) => src.endsWith('-1200.webp');
const photoSet = (src: string) => `${src.replace('-1200.', '-400.')} 400w, ${src} 1200w`;
// any other `.webp` in a gallery is an animated loop of the tree, portrait and shown as it is
const isLoop = (src: string) => src.endsWith('.webp') && !isPhoto(src);
// a loop `x.webp` has its first frame beside it, `x-still.webp`, for reduced motion
const stillFrame = (src: string) => src.replace(/\.webp$/, '-still.webp');
const reducedMotion = '(prefers-reduced-motion: reduce)';

// The source's `media` keeps the clip on its poster for reduced motion, before any script runs.
// Waking only adds the controls, and gives the video the file so they have something to play.
function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !isStill()) return;
    video.autoplay = false;
    video.src = src;
    video.controls = true;
  }, [src]);
  return (
    <video
      ref={ref}
      poster={poster}
      aria-label={label}
      width={1280}
      height={720}
      autoPlay
      muted
      loop
      playsInline
    >
      <source src={src} media="(prefers-reduced-motion: no-preference)" />
    </video>
  );
}

// An animated image cannot be paused, so reduced motion gets the first frame and a button that swaps
// the loop in. The button is added on waking: without script it could do nothing.
function Loop({ src, alt }: { src: string; alt: string }) {
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => setReduced(matchMedia(reducedMotion).matches), []);
  return (
    <div className="loop-box">
      <a href={src} aria-label={alt}>
        <picture>
          {!playing && <source media={reducedMotion} srcSet={stillFrame(src)} />}
          <img className="loop" src={src} alt="" loading="lazy" fetchPriority="low" />
        </picture>
      </a>
      {reduced && (
        <button
          type="button"
          className="play"
          aria-label={`${playing ? 'Stop' : 'Play'} ${alt}`}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? 'Stop' : 'Play'}
        </button>
      )}
    </div>
  );
}

// Each renderer large enough not to be missed, with the way to its page and to its app.
function Parts({ parts }: { parts: Part[] }) {
  return (
    <section>
      <h2 className="small gallery-title">The renderers</h2>
      <div className="toys">
        {parts.map((p) => (
          <div className="toy playable" key={p.key}>
            <a className="cover" href={`/toys/${p.key}/`} aria-label={p.name} />
            <Facets />
            <div className="shot">
              <img src={thumb(p.poster)} alt={p.alt ?? ''} width={640} height={400} />
            </div>
            <div className="txt">
              <h3>{p.name}</h3>
              <p>{p.tile}</p>
            </div>
            <div className="go">
              <a href={`/toys/${p.key}/`}>{`More about ${p.name}`}</a>
              {p.play && <a href={p.play}>{`Open ${p.name}`}</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Toy({ toy }: { toy: ToyPage }) {
  const parent = toys.find((t) => t.key === toy.parent);
  return (
    <main className="wrap page">
      <div className="toy-hero">
        <div>
          <p className="label kicker">
            {'Toys / '}
            {parent && (
              <>
                <a href={`/toys/${parent.key}/`}>{parent.name}</a>
                {' / '}
              </>
            )}
            {toy.sub}
          </p>
          <h1>{toy.name}</h1>
        </div>
        <div>
          {toy.intro && <p className="intro">{toy.intro}</p>}
          {toy.play && (
            <div className="actions">
              <a className="button" href={toy.play}>
                {toy.action ?? `Open ${toy.name}`}
              </a>
            </div>
          )}
        </div>
      </div>
      {toy.poster && (
        <>
          <Facets style={{ marginBottom: -1 }} />
          {toy.clip ? (
            <div className="screen clip">
              <Clip src={toy.clip} poster={toy.poster} label={`${toy.name}, one of its looks`} />
            </div>
          ) : (
            <div className="screen">
              <img
                src={toy.poster}
                alt={toy.alt ?? `${toy.name}, one of its looks`}
                width={1280}
                height={800}
                fetchPriority="high"
              />
            </div>
          )}
        </>
      )}
      {toy.story && <div className="prose story" dangerouslySetInnerHTML={{ __html: toy.story }} />}
      {toy.parts && <Parts parts={toy.parts} />}
      <div className="two">
        {toy.columns.map((c, i) => (
          <div key={c.title}>
            <h2 className="small">{c.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: c.html }} />
            {toy.note && i === toy.columns.length - 1 && (
              <p>
                <a href={`/notes/${toy.note.slug}/`}>{`Notes on ${toy.name}`}</a>
              </p>
            )}
          </div>
        ))}
      </div>
      {toy.galleries.map((g) => (
        <section key={g.title}>
          <h2 className="small gallery-title">{g.title}</h2>
          <div className="looks">
            {g.pictures.map((p) => (
              <figure key={p.src}>
                {isLoop(p.src) ? (
                  <Loop src={p.src} alt={p.alt} />
                ) : (
                  <a href={p.src} aria-label={p.alt}>
                    <img
                      className={isPhoto(p.src) ? 'photo' : undefined}
                      sizes={
                        isPhoto(p.src) ? '(max-width: 700px) calc(50vw - 29px), 242px' : undefined
                      }
                      srcSet={isPhoto(p.src) ? photoSet(p.src) : undefined}
                      src={thumb(p.src)}
                      alt=""
                      loading="lazy"
                      fetchPriority="low"
                    />
                  </a>
                )}
                <figcaption>{p.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
