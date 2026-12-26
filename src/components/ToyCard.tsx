import { twinky } from '../disco/previews';
import type { ToyKey } from '../words';
import { CanvasLoop, Facets, Fade } from './Motion';

const rhodecs = ['rhodec', 's2-1', 's2-2', 's2-3'].map((n) => ({
  src: `/media/elements-${n}.webp`,
  srcSet: `/media/elements-${n}-400.webp 400w, /media/elements-${n}.webp 800w`,
}));
// lossless copies of the app's own gallery PNGs, which its build owns
const baubles = ['Bulb_1', 'Potion_1', 'Outside_In_1', 'Drop_1'].map((n) => ({
  src: `/media/bauble-${n}.webp`,
}));
// how wide a card's picture is drawn: the whole column on a phone, else a third of the row
const cardSizes = '(max-width: 700px) calc(100vw - 46px), 331px';
// the fading pictures sit 6% in from each side
const fadeSizes = '(max-width: 700px) calc(88vw - 40px), 291px';

function Preview({ toy }: { toy: ToyKey }) {
  switch (toy) {
    case 'tapestry':
      return (
        <div className="shot">
          <img
            src="/media/bermuda-look3.jpg"
            alt="The Tapestry 3 look"
            width={1280}
            height={800}
            loading="lazy"
          />
        </div>
      );
    case 'space':
      return (
        <div className="shot">
          <img
            sizes={cardSizes}
            srcSet="/media/space-poincare-640.webp 640w, /media/space-poincare.jpg 1280w"
            src="/media/space-poincare.jpg"
            alt="Space, a dark faceted solid among glowing tubes in the Poincaré space"
            width={1280}
            height={800}
            loading="lazy"
          />
        </div>
      );
    case 'bauble':
      return <Fade pictures={baubles} every={3600} />;
    case 'rhodec':
      return <Fade pictures={rhodecs} sizes={fadeSizes} every={3600} />;
    case 'skies-and-seasons':
      return (
        <div className="shot">
          <img
            src="/media/skies-first-snow.jpg"
            alt="First snow on an autumn forest"
            width={1280}
            height={800}
            loading="lazy"
          />
        </div>
      );
    case 'twinky':
      return (
        <div className="shot">
          <CanvasLoop draw={twinky} />
        </div>
      );
  }
}

export function ToyCard(props: {
  toy: ToyKey;
  name: string;
  what: string;
  status: string;
  live?: boolean;
  href?: string;
  play?: { href: string; action: string };
}) {
  const body = (
    <>
      <Facets />
      <Preview toy={props.toy} />
      <div className="txt">
        <h3>{props.name}</h3>
        <p>{props.what}</p>
        <span className={props.live ? 'status live' : 'status'}>{props.status}</span>
      </div>
    </>
  );
  // two links can't nest: the card's own covers it, and the way into the toy sits above that
  if (props.play && props.href)
    return (
      <div className="toy playable">
        <a className="cover" href={props.href} aria-label={props.name} />
        {body}
        <a className="go" href={props.play.href}>
          {props.play.action}
        </a>
      </div>
    );
  return props.href ? (
    <a className="toy" href={props.href}>
      {body}
    </a>
  ) : (
    <div className="toy">{body}</div>
  );
}
