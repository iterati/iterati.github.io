// The site's own words, as the captain settled them. A note's or a toy page's words live in content/.

export const hello = {
  line: 'Trying my best to reflect the beauty in the world, one experiment at a time.',
  day: 'Staff engineer by day, mad scientist and artist at night.',
};

export const links = [
  { name: 'GitHub', href: 'https://github.com/iterati' },
  { name: 'MakerWorld', href: 'https://makerworld.com/en/@iterati' },
];

export type CardKey = 'bermuda' | 'bauble' | 'rhodec' | 'twinky' | 'skies-and-seasons';
export type ToyKey =
  CardKey | 'tapestry' | 'space' | 'tori' | 'infinities' | 'particles' | 'perspectives';

// Bermuda's renderers with a page of their own: no card, but a note can be about one.
export const renderers: { key: ToyKey; name: string }[] = [
  {
    key: 'tapestry',
    name: 'Tapestries',
  },
  {
    key: 'space',
    name: 'Manifolds',
  },
  {
    key: 'tori',
    name: 'Tori',
  },
  {
    key: 'infinities',
    name: 'Infinities',
  },
  {
    key: 'particles',
    name: 'Particles',
  },
  {
    key: 'perspectives',
    name: 'Perspectives',
  },
];

export interface Toy {
  key: CardKey;
  name: string;
  what: string;
  status: string;
  live?: boolean;
  /** Links straight into what can be opened, under the card's words. */
  play?: { href: string; action: string }[];
}

// The toy strip, in order; a toy with a content/toys/<key>.md page links to it.
export const toys: Toy[] = [
  {
    key: 'bermuda',
    name: 'Bermuda',
    what: 'An experiment in visualizers that move to music. One day, an art installation at my house.',
    play: [
      { href: '/bermuda/tapestry/', action: 'Tapestries' },
      { href: '/bermuda/space/', action: 'Manifolds' },
      { href: '/bermuda/tori/', action: 'Tori' },
      { href: '/bermuda/infinity/', action: 'Infinities' },
      { href: '/bermuda/particles/', action: 'Particles' },
      { href: '/bermuda/perspective/', action: 'Perspectives' },
    ],
    status: 'play it',
    live: true,
  },
  {
    key: 'bauble',
    name: 'Bauble Playground',
    what: 'Design a Christmas bauble in the browser, then print it. It spins.',
    play: [{ href: '/bauble/', action: 'Open Bauble Playground' }],
    status: 'play it',
    live: true,
  },
  {
    key: 'rhodec',
    name: 'RhoDec',
    what: 'Rhombic dodecahedra I print and give away at festivals. Design your own.',
    play: [{ href: '/rhodec/', action: 'Open the designer' }],
    status: 'play it',
    live: true,
  },
  {
    key: 'twinky',
    name: 'twinky',
    what: 'My animated Christmas tree lights.',
    play: [{ href: '/twinky/', action: 'Open twinky' }],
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
