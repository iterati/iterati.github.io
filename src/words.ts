// The site's own words, as the captain settled them. A note's or a toy page's words live in content/.

export const hello = {
  line: 'Trying my best to reflect the beauty in the world, one experiment at a time.',
  day: 'Staff engineer by day, mad scientist and artist at night.',
};

export const links = [
  { name: 'GitHub', href: 'https://github.com/iterati' },
  { name: 'MakerWorld', href: 'https://makerworld.com/en/@iterati' },
];

export type ToyKey = 'tapestry' | 'space' | 'bauble' | 'rhodec' | 'twinky' | 'skies-and-seasons';

export interface Toy {
  key: ToyKey;
  name: string;
  what: string;
  status: string;
  live?: boolean;
  /** A link straight into the toy, under the card's words. */
  play?: { href: string; action: string };
}

// The toy strip, in order; a toy with a content/toys/<key>.md page links to it.
export const toys: Toy[] = [
  {
    key: 'tapestry',
    name: 'Tapestry',
    what: 'A shader instrument. Stack patterns, ride slow waves, play it with MIDI.',
    play: { href: '/bermuda/tapestry/', action: 'Open Tapestry' },
    status: 'play it',
    live: true,
  },
  {
    key: 'space',
    name: 'Space',
    what: 'Fly through rooms whose walls lead back into themselves.',
    play: { href: '/bermuda/space/', action: 'Open Space' },
    status: 'play it',
    live: true,
  },
  {
    key: 'bauble',
    name: 'Bauble Playground',
    what: 'Design a Christmas bauble in the browser, then print it. It spins.',
    play: { href: '/bauble/', action: 'Open Bauble Playground' },
    status: 'play it',
    live: true,
  },
  {
    key: 'rhodec',
    name: 'RhoDec',
    what: 'Rhombic dodecahedra I print and give away at festivals. Design your own.',
    play: { href: '/rhodec/', action: 'Open the designer' },
    status: 'play it',
    live: true,
  },
  {
    key: 'twinky',
    name: 'twinky',
    what: 'My animated Christmas tree lights.',
    play: { href: '/twinky/', action: 'Open twinky' },
    status: 'play it',
    live: true,
  },
  {
    key: 'skies-and-seasons',
    name: 'Skies & Seasons',
    what: 'Rain comes and goes, the trees turn in autumn, snow settles on the roofs in winter.',
    status: 'in the works',
  },
];
