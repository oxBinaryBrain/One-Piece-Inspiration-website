export const siteName = 'ONE PIECE';
export const heroWordmark = 'Monkey D. Luffy';
export const siteDescription =
  'An unofficial One Piece tribute to Monkey D. Luffy and the Straw Hat Pirates: their crew, their fights, and the scenes worth replaying.';
export const momentsTitle = 'Moments We Replay';
export const quote = {
  lines: ["I'M GONNA BE", 'KING OF THE PIRATES'],
  text: "I'm gonna be King of the Pirates!",
  context: 'The dream Luffy declares in Foosha Village, carried all the way to the Grand Line.',
};
export const footerNote = 'Unofficial fan tribute';
export const notFoundCopy = 'Nothing here but open sea. Head back to the Grand Line.';
export const sectionDescriptions: Record<string, string> = {
  'on-field': 'Gear Five, Nothing Happened, Ifrit Jambe — five scenes from the Grand Line that still land.',
  'off-field': "Captains, swordsmen, navigators, and the rest of the Grand Line's strangest company.",
  foundation: 'Five Straw Hats at the center of it all: Luffy, Zoro, Nami, Sanji, and Robin.',
  partnerships: 'Rivals, allies, and legends the Straw Hats meet on the way to the One Piece.',
  journal: 'Notes from the voyage, logged as the crew crosses the Grand Line.',
  inquiries: 'Questions, corrections, or a moment we missed? Send word to the crew.',
  privacy:
    'One Piece and its characters belong to Eiichiro Oda, Shueisha, and Toei Animation. This is an unofficial fan tribute.',
  terms:
    'One Piece and its characters belong to Eiichiro Oda, Shueisha, and Toei Animation. This fan tribute is not affiliated with or endorsed by the rights holders.',
};

export type Moment = {
  id: string;
  label: string;
  stat: string;
  image: string;
  frame: string;
  opening: string;
  imagePosition: string;
  aspect: string;
  video: string;
};

export const moments: Moment[] = [
  {
    id: 'peach-bowl',
    aspect: '1036 / 1519',
    label: 'Gear Five',
    stat: 'Wano · EP 1071',
    frame: '/cards/hero-rookie-card.webp',
    image: '/one-piece/moments/gear-five-awakening-portrait.webp',
    imagePosition: '50% center',
    opening: '3.2% 3.2%, 4.4% 2.3%, 95.8% 2.3%, 96.8% 3.2%, 96.8% 24.9%, 89.4% 32.3%, 89.4% 61.4%, 96.8% 68.5%, 96.8% 96.1%, 95.7% 97.2%, 42.5% 97.2%, 31.6% 90.2%, 3.2% 90.2%',
    video: '/video/moments/gear-five-awakening.mp4',
  },
  {
    id: 'the-catch',
    aspect: '1036 / 1519',
    label: 'Nothing Happened',
    stat: 'Thriller Bark · EP 377',
    frame: '/cards/the-catch.webp',
    image: '/one-piece/moments/zoro-nothing-happened-portrait.webp',
    imagePosition: '50% center',
    opening: '3.2% 3.1%, 4.3% 2.2%, 95.8% 2.2%, 96.8% 3.1%, 96.8% 27.2%, 89.3% 34%, 89.3% 66.2%, 96.8% 72.9%, 96.8% 97.5%, 95.7% 98.1%, 40.8% 98.1%, 31.5% 92.1%, 3.2% 92.1%',
    video: '/video/moments/zoro-nothing-happened.mp4',
  },
  {
    id: 'single-season',
    aspect: '1046 / 1503',
    label: "Sanji's Ifrit Jambe",
    stat: 'Wano · EP 1061',
    frame: '/cards/single-season-record.webp',
    image: '/one-piece/moments/sanji-ifrit-jambe-portrait.webp',
    imagePosition: '50% center',
    opening: '3.4% 3.1%, 4.5% 2.3%, 95.8% 2.3%, 96.8% 3.2%, 96.8% 26.8%, 89% 33.9%, 89% 65.9%, 96.8% 73.3%, 96.8% 97.9%, 95.8% 98.5%, 43.5% 98.5%, 34.7% 92.9%, 3.4% 92.9%',
    video: '/video/moments/sanji-ifrit-jambe.mp4',
  },
  {
    id: 'opoy',
    aspect: '1039 / 1514',
    label: 'I Want to Live',
    stat: 'Enies Lobby · EP 278',
    frame: '/cards/offensive-player-of-the-year.webp',
    image: '/one-piece/moments/robin-enies-lobby-portrait.webp',
    imagePosition: '50% center',
    opening: '3.4% 3.1%, 4.5% 2.3%, 95.5% 2.3%, 96.7% 3.1%, 96.7% 27%, 89.1% 34.4%, 89.1% 66.4%, 96.7% 73%, 96.7% 97.2%, 95.6% 97.8%, 44.1% 97.8%, 33.2% 91.8%, 3.4% 91.8%',
    video: '/video/moments/robin-i-want-to-live.mp4',
  },
  {
    id: 'pro-bowl',
    aspect: '1023 / 1537',
    label: 'Shanks Ends the War',
    stat: 'Marineford · EP 489',
    frame: '/cards/pro-bowl-selection.webp',
    image: '/one-piece/moments/shanks-marineford-portrait.webp',
    imagePosition: '50% center',
    opening: '3.5% 3.1%, 4.6% 2.3%, 95.5% 2.3%, 96.7% 3.1%, 96.7% 26%, 89.8% 32.2%, 89.8% 64.2%, 96.7% 70.8%, 96.7% 97%, 95.7% 97.8%, 41% 97.8%, 29% 90.5%, 3.5% 90.5%',
    video: '/video/moments/shanks-ends-the-war.mp4',
  },
];

export const partnerAnimeArt = {
  kizaru: {
    src: '/one-piece/partnerships/admirals-trio.webp',
    alt: 'The three Marineford admirals in formation: Kizaru on the left, Sakazuki in the middle, and Aokiji on the right',
  },
  shanks: {
    src: '/one-piece/partnerships/shanks-profile.webp',
    alt: 'Shanks in grayscale profile with purple droplets on his face',
  },
  sanji: {
    src: '/one-piece/partnerships/sanji-interview.webp',
    alt: 'Sanji wearing blue sunglasses and a green track jacket, holding a microphone',
  },
  luffy: {
    src: '/one-piece/partnerships/luffy-wano.webp',
    alt: 'Luffy looking up and grinning in his red Wano kimono',
  },
  cereal: {
    src: '/one-piece/partnerships/grand-line-crunch.webp',
    alt: 'Three Grand Line Crunch cereal boxes featuring Zoro, Luffy, and Chopper',
  },
  uta: {
    src: '/one-piece/partnerships/shanks-cutout.webp',
    alt: 'Shanks in an open white shirt and black cape, cut out against the Grand Line stage',
  },
  zoro: {
    src: '/one-piece/partnerships/zoro-eyewear.webp',
    alt: 'Zoro tilting his chin up in magenta wraparound sunglasses and a black jacket',
  },
};

export type PartnerArt = { src: string; alt?: string; x: number; y: number; w: number; rot: number };

export type Partner = {
  name: string;
  /* mobile carousel art, source px at 390x844 (x/w -> vw, y -> % of the 805px slide) */
  mobile: PartnerArt[];
};

export const partners: Partner[] = [
  {
    name: 'Three Admirals',
    mobile: [{ ...partnerAnimeArt.kizaru, x: -35, y: 300, w: 460, rot: 0 }],
  },
  {
    name: 'Shanks & Sanji',
    mobile: [
      { ...partnerAnimeArt.shanks, x: 30, y: 261, w: 199, rot: -4 },
      { ...partnerAnimeArt.sanji, x: 164, y: 262, w: 194, rot: 3 },
    ],
  },
  {
    name: 'Luffy',
    mobile: [{ ...partnerAnimeArt.luffy, x: -57, y: 175, w: 465, rot: -2 }],
  },
  {
    name: 'Grand Line Crunch',
    mobile: [{ ...partnerAnimeArt.cereal, x: 17, y: 240, w: 373, rot: 2 }],
  },
  {
    name: 'Zoro',
    mobile: [{ ...partnerAnimeArt.zoro, x: 14, y: 163, w: 364, rot: -2 }],
  },
  {
    name: 'Shanks',
    mobile: [{ ...partnerAnimeArt.uta, x: 64, y: 187, w: 262, rot: 1 }],
  },
];

export type CrewMember = {
  name: string;
  role: string;
  joined: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

/* The Straw Hats in the order they joined: Luffy first, Jinbe last. */
export const crewMembers: CrewMember[] = [
  { name: 'Monkey D. Luffy', role: 'Captain', joined: 'Foosha Village · Romance Dawn', image: '/one-piece/foundation/luffy.webp', imageAlt: 'Monkey D. Luffy', imagePosition: '50% 25%' },
  { name: 'Roronoa Zoro', role: 'Swordsman', joined: 'Shells Town · Romance Dawn', image: '/one-piece/foundation/zoro.webp', imageAlt: 'Roronoa Zoro', imagePosition: '43% 37%' },
  { name: 'Nami', role: 'Navigator', joined: 'Cocoyashi Village · Arlong Park', image: '/one-piece/foundation/nami.webp', imageAlt: 'Nami', imagePosition: '65% 39%' },
  { name: 'Usopp', role: 'Sniper', joined: 'Syrup Village', image: '/one-piece/usopp.jpg', imageAlt: 'Usopp', imagePosition: '50% 35%' },
  { name: 'Sanji', role: 'Cook', joined: 'Baratie', image: '/one-piece/foundation/sanji.webp', imageAlt: 'Sanji', imagePosition: '50% 30%' },
  { name: 'Tony Tony Chopper', role: 'Doctor', joined: 'Drum Island', image: '/one-piece/chopper.jpg', imageAlt: 'Tony Tony Chopper', imagePosition: '50% 40%' },
  { name: 'Nico Robin', role: 'Archaeologist', joined: 'Alabasta', image: '/one-piece/foundation/robin.webp', imageAlt: 'Nico Robin', imagePosition: '50% 18%' },
  { name: 'Franky', role: 'Shipwright', joined: 'Water 7', image: '/one-piece/franky.jpg', imageAlt: 'Franky', imagePosition: '50% 20%' },
  { name: 'Brook', role: 'Musician', joined: 'Thriller Bark', image: '/one-piece/brook.jpg', imageAlt: 'Brook', imagePosition: '50% 35%' },
  { name: 'Jinbe', role: 'Helmsman', joined: 'Fish-Man Island', image: '/one-piece/jinbe.jpg', imageAlt: 'Jinbe', imagePosition: '50% 25%' },
];

export type GalleryItem = { image: string; caption: string; href: string; label?: string; imagePosition?: string };

export const gallery: GalleryItem[] = [
  { image: '/one-piece/luffy.jpg', caption: 'Monkey D. Luffy', href: '/partnerships' },
  { image: '/one-piece/zoro.jpg', caption: 'Roronoa Zoro', href: '/on-field' },
  { image: '/one-piece/shanks.jpg', caption: 'Shanks', href: '/off-field' },
  { image: '/one-piece/sanji.jpg', caption: 'Sanji', href: '/off-field', imagePosition: '70% center' },
  { image: '/one-piece/ace.jpg', caption: 'Portgas D. Ace', href: '/foundation' },
  { image: '/one-piece/law.jpg', caption: 'Trafalgar Law', href: '/on-field' },
  { image: '/one-piece/robin.jpg', caption: 'Nico Robin', href: '/off-field' },
  { image: '/one-piece/chopper.jpg', caption: 'Tony Tony Chopper', href: '/partnerships' },
  { image: '/one-piece/yamato.jpg', caption: 'Yamato', href: '/off-field' },
  { image: '/one-piece/jinbe.jpg', caption: 'Jinbe', href: '/on-field' },
  { image: '/one-piece/franky.jpg', caption: 'Franky', href: '/off-field' },
  { image: '/one-piece/brook.jpg', caption: 'Brook', href: '/off-field' },
  { image: '/one-piece/usopp.jpg', caption: 'Usopp', href: '/off-field' },
  { image: '/one-piece/buggy.jpg', caption: 'Buggy', href: '/off-field' },
  { image: '/one-piece/mihawk.jpg', caption: 'Dracule Mihawk', href: '/on-field' },
  { image: '/one-piece/crocodile.jpg', caption: 'Crocodile', href: '/off-field' },
];

export const sectionTitles = {
  'on-field': momentsTitle,
  'off-field': 'The Cast',
  foundation: 'Straw Hat Crew',
  partnerships: 'Grand Line',
  journal: "Captain's Log",
  inquiries: 'Contact',
};

export const navLinks = [
  { label: 'Home Port', href: '/' },
  ...Object.entries(sectionTitles).map(([section, title]) => ({
    label: section === 'on-field' ? 'Moments' : title,
    href: `/${section}`,
  })),
];
