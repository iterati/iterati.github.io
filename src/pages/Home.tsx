import { MirrorBall } from '../components/Motion';
import { NoteList } from '../components/NoteList';
import { ToyCard } from '../components/ToyCard';
import type { NoteSummary } from '../site';
import { hello, toys } from '../words';

export function Home({ notes, toyPages }: { notes: NoteSummary[]; toyPages: string[] }) {
  return (
    <>
      <section className="hero">
        <MirrorBall />
        <div className="wrap">
          <h1 className="hello own">{hello.line}</h1>
          <p className="day">{hello.day}</p>
        </div>
      </section>
      <section className="block" id="toys">
        <div className="wrap">
          <div className="head">
            <h2>Toys</h2>
            <span className="label">things I&apos;ve made, and some I&apos;m making</span>
          </div>
          <div className="toys">
            {toys.map((t) => (
              <ToyCard
                key={t.key}
                toy={t.key}
                name={t.name}
                what={t.what}
                status={t.status}
                live={t.live}
                play={t.play}
                href={toyPages.includes(t.key) ? `/toys/${t.key}/` : undefined}
              />
            ))}
          </div>
        </div>
      </section>
      {notes.length > 0 && (
        <section className="block">
          <div className="wrap">
            <div className="head">
              <h2>Notes</h2>
              <a className="label" href="/notes/">
                all notes
              </a>
            </div>
            <NoteList notes={notes.slice(0, 3)} />
          </div>
        </section>
      )}
    </>
  );
}
