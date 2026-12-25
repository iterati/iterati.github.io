import { Facets } from '../components/Motion';
import type { ToyPage } from '../site';

// each gallery still has its thumbnail beside it: `x.jpg`, `x-640.webp`
const thumb = (src: string) => src.replace(/\.jpg$/, '-640.webp');
// a photo of a print is `x-1200.webp`, with `x-400.webp` beside it
const isPhoto = (src: string) => src.endsWith('-1200.webp');
const photoSet = (src: string) => `${src.replace('-1200.', '-400.')} 400w, ${src} 1200w`;
// any other `.webp` in a gallery is an animated loop of the tree, portrait and shown as it is
const isLoop = (src: string) => src.endsWith('.webp') && !isPhoto(src);

export function Toy({ toy }: { toy: ToyPage }) {
  return (
    <main className="wrap page">
      <div className="toy-hero">
        <div>
          <p className="label kicker">{`Toys / ${toy.sub}`}</p>
          <h1>{toy.name}</h1>
        </div>
        <div>
          <p className="intro">{toy.intro}</p>
          <div className="actions">
            <a className="button" href={toy.play}>
              {toy.action ?? `Open ${toy.name}`}
            </a>
          </div>
        </div>
      </div>
      <Facets style={{ marginBottom: -1 }} />
      {toy.clip ? (
        <div className="screen clip">
          <video
            src={toy.clip}
            poster={toy.poster}
            aria-label={`${toy.name}, one of its looks`}
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      ) : (
        <div className="screen">
          <img
            src={toy.poster}
            alt={`${toy.name}, one of its looks`}
            width={1280}
            height={800}
            fetchPriority="high"
          />
        </div>
      )}
      {toy.story && <div className="prose story" dangerouslySetInnerHTML={{ __html: toy.story }} />}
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
                <a href={p.src} aria-label={p.alt}>
                  <img
                    className={isLoop(p.src) ? 'loop' : isPhoto(p.src) ? 'photo' : undefined}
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
                <figcaption>{p.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
