import type { MenuCategory } from '../store/useCafeStore';

export interface CafeInfo {
  name: string;
  shortName: string;
  descriptor: string;
  address: string;
  landmark: string;
  city: string;
  pincode: string;
  phone: string;
  whatsappRaw: string;
  timings: string;
  openHour: number;
  closeHour: number;
  coordinates: string;
  dietary: string;
  features: string[];
  photoSlots: {
    vinylWall: string;
    malgudiMural: string;
  };
}

export const CAFE_INFO: CafeInfo = {
  name: "The 90's Cafe - Chapter 2",
  shortName: "THE 90'S CAFE — CHAPTER 2",
  descriptor: '1990S VINYL, MALGUDI NOSTALGIA & PURE VEG CAFE • BHILAI',
  address: 'Shivaji Chowk, Nehru Nagar East, Bhilai, Chhattisgarh 490020',
  landmark: 'Shivaji Chowk • Nehru Nagar East',
  city: 'Bhilai',
  pincode: '490020',
  phone: '+91 77710 11990',
  whatsappRaw: '917771011990',
  timings: 'Daily 11:00 AM – 11:00 PM',
  openHour: 11,
  closeHour: 23,
  coordinates: '21.2094° N, 81.3412° E • BHILAI',
  dietary: '100% Pure Vegetarian • Vegan Friendly',
  features: [
    '100% Pure Vegetarian',
    'Vegan Options Available',
    'Signature Espresso Affogato',
    'Loaded Garlic Breads',
    'Live Acoustic Music Stage',
    'Live Sports Screening',
    'Free Parking',
    'Wheelchair Accessible',
  ],
  photoSlots: {
    vinylWall: '/images/vinyl-wall.jpg',
    malgudiMural: '/images/malgudi-mural.jpg',
  },
};

export interface WallTile {
  id: string;
  row: 1 | 2 | 3;
  col: number;
  kind: 'vinyl' | 'frame';
  title: string;
  subtitle: string;
  year: string;
  labelColor: string;
  accentColor: string;
  motif:
    | 'mic'
    | 'cassette'
    | 'guitar'
    | 'radio'
    | 'walkman'
    | 'kite'
    | 'tv'
    | 'camera'
    | 'station'
    | 'harmonium'
    | 'tape'
    | 'stage';
}

// Mirrors the 3-row checkerboard wall in public/images/vinyl-wall.jpg
export const VINYL_WALL_TILES: WallTile[] = [
  // Row 1 (frame, vinyl, frame, vinyl, frame, vinyl, frame, vinyl)
  {
    id: 'tile-1',
    row: 1,
    col: 1,
    kind: 'frame',
    title: 'INDIPOP BANDS',
    subtitle: 'Euphoria & Silk Route Era',
    year: '1998',
    labelColor: '#D93829',
    accentColor: '#E59A3C',
    motif: 'stage',
  },
  {
    id: 'tile-2',
    row: 1,
    col: 2,
    kind: 'vinyl',
    title: 'ROJA — SIDE A',
    subtitle: 'A.R. Rahman Cassette Classics',
    year: '1992',
    labelColor: '#2563EB',
    accentColor: '#F2EFE9',
    motif: 'cassette',
  },
  {
    id: 'tile-3',
    row: 1,
    col: 3,
    kind: 'frame',
    title: 'ALKA & KAVITA',
    subtitle: 'Golden Melodies on Doordarshan',
    year: '1994',
    labelColor: '#D93829',
    accentColor: '#8B5233',
    motif: 'mic',
  },
  {
    id: 'tile-4',
    row: 1,
    col: 4,
    kind: 'vinyl',
    title: 'BOMBAY — 45 RPM',
    subtitle: 'Monsoon Acoustic Sessions',
    year: '1995',
    labelColor: '#1E5641',
    accentColor: '#E59A3C',
    motif: 'guitar',
  },
  {
    id: 'tile-5',
    row: 1,
    col: 5,
    kind: 'frame',
    title: 'UNPLUGGED 90S',
    subtitle: 'Lucky Ali & Strings Corner',
    year: '1996',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    motif: 'guitar',
  },
  {
    id: 'tile-6',
    row: 1,
    col: 6,
    kind: 'vinyl',
    title: 'SILVER JUBILEE LP',
    subtitle: 'All India Radio Late Night',
    year: '1991',
    labelColor: '#CFCAC0',
    accentColor: '#181818',
    motif: 'radio',
  },
  {
    id: 'tile-7',
    row: 1,
    col: 7,
    kind: 'frame',
    title: 'KISHORE & PANCHAM',
    subtitle: 'Timeless Vinyl Legacy',
    year: '1990',
    labelColor: '#6E4730',
    accentColor: '#D93829',
    motif: 'harmonium',
  },
  {
    id: 'tile-8',
    row: 1,
    col: 8,
    kind: 'vinyl',
    title: 'CHAPTER 2 DUB',
    subtitle: 'Bhilai Acoustic Jam LP',
    year: '1999',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    motif: 'tape',
  },

  // Row 2 (vinyl, frame, vinyl, frame, vinyl, frame, vinyl, frame)
  {
    id: 'tile-9',
    row: 2,
    col: 1,
    kind: 'vinyl',
    title: 'MALGUDI THEME LP',
    subtitle: 'Ta Na Na Tana Na Na...',
    year: '1987',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    motif: 'kite',
  },
  {
    id: 'tile-10',
    row: 2,
    col: 2,
    kind: 'frame',
    title: 'CHITRAHAAR 8PM',
    subtitle: 'Wednesday CRT Television Glow',
    year: '1993',
    labelColor: '#181818',
    accentColor: '#E59A3C',
    motif: 'tv',
  },
  {
    id: 'tile-11',
    row: 2,
    col: 3,
    kind: 'vinyl',
    title: 'DIL SE — SIDE B',
    subtitle: 'Chaiyya Chaiyya Rail Rhythm',
    year: '1998',
    labelColor: '#E59A3C',
    accentColor: '#181818',
    motif: 'station',
  },
  {
    id: 'tile-12',
    row: 2,
    col: 4,
    kind: 'frame',
    title: 'WALKMAN TAPES',
    subtitle: 'TDK 90-Minute Mixtapes',
    year: '1995',
    labelColor: '#A64B38',
    accentColor: '#F2EFE9',
    motif: 'walkman',
  },
  {
    id: 'tile-13',
    row: 2,
    col: 5,
    kind: 'vinyl',
    title: 'RANGOLI SUNDAY',
    subtitle: 'Morning Chai & Vinyl Static',
    year: '1994',
    labelColor: '#F2EFE9',
    accentColor: '#D93829',
    motif: 'radio',
  },
  {
    id: 'tile-14',
    row: 2,
    col: 6,
    kind: 'frame',
    title: 'KODAK 35MM FILM',
    subtitle: 'Bhilai Civic Centre Memories',
    year: '1997',
    labelColor: '#E59A3C',
    accentColor: '#181818',
    motif: 'camera',
  },
  {
    id: 'tile-15',
    row: 2,
    col: 7,
    kind: 'vinyl',
    title: 'DD METRO GROOVE',
    subtitle: 'Superhit Muqabla Sessions',
    year: '1993',
    labelColor: '#8B5233',
    accentColor: '#F2EFE9',
    motif: 'tape',
  },
  {
    id: 'tile-16',
    row: 2,
    col: 8,
    kind: 'frame',
    title: 'SWAMI & FRIENDS',
    subtitle: 'Malgudi Junction Station',
    year: '1991',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    motif: 'station',
  },

  // Row 3 (frame, vinyl, frame, vinyl, frame, vinyl, frame, vinyl)
  {
    id: 'tile-17',
    row: 3,
    col: 1,
    kind: 'frame',
    title: 'ROCK MACHINE',
    subtitle: 'Indian Indie Rock Roots',
    year: '1992',
    labelColor: '#1E5641',
    accentColor: '#E59A3C',
    motif: 'guitar',
  },
  {
    id: 'tile-18',
    row: 3,
    col: 2,
    kind: 'vinyl',
    title: 'MAAERI ACOUSTIC',
    subtitle: 'Euphoria Unplugged Pressing',
    year: '1999',
    labelColor: '#6E4730',
    accentColor: '#EFECE4',
    motif: 'mic',
  },
  {
    id: 'tile-19',
    row: 3,
    col: 3,
    kind: 'frame',
    title: 'OOOH SANAM',
    subtitle: 'Oceanside Nylon Guitar',
    year: '1996',
    labelColor: '#2563EB',
    accentColor: '#F2EFE9',
    motif: 'cassette',
  },
  {
    id: 'tile-20',
    row: 3,
    col: 4,
    kind: 'vinyl',
    title: 'SHIVAJI CHOWK FM',
    subtitle: '90.4 Bhilai Evening Spin',
    year: '1998',
    labelColor: '#D93829',
    accentColor: '#181818',
    motif: 'radio',
  },
  {
    id: 'tile-21',
    row: 3,
    col: 5,
    kind: 'frame',
    title: 'MADE IN INDIA',
    subtitle: 'Alisha Chinai Pop Era',
    year: '1995',
    labelColor: '#D93829',
    accentColor: '#E59A3C',
    motif: 'tv',
  },
  {
    id: 'tile-22',
    row: 3,
    col: 6,
    kind: 'vinyl',
    title: 'SWAR & TAAL',
    subtitle: 'Classical Fusion Collector LP',
    year: '1994',
    labelColor: '#1A1918',
    accentColor: '#E59A3C',
    motif: 'harmonium',
  },
  {
    id: 'tile-23',
    row: 3,
    col: 7,
    kind: 'frame',
    title: 'COLONIAL COUSINS',
    subtitle: 'MTV Unplugged Pioneers',
    year: '1996',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    motif: 'stage',
  },
  {
    id: 'tile-24',
    row: 3,
    col: 8,
    kind: 'vinyl',
    title: 'SIDE B — ENCORE',
    subtitle: 'Late Night Track-Light Dub',
    year: '1999',
    labelColor: '#E59A3C',
    accentColor: '#111111',
    motif: 'walkman',
  },
];

export interface MenuItem {
  id: string;
  trackNo: string;
  name: string;
  category: Exclude<MenuCategory, 'ALL TRACKS'>;
  price: number;
  description: string;
  tags: string[];
  isVegan: boolean;
  isSignature?: boolean;
  prepTime: string;
  accentColor: string;
  illustration: 'affogato' | 'garlic-bread' | 'chai' | 'sliders' | 'cold-coffee' | 'pasta' | 'brownie' | 'vegan-bowl' | 'pizza' | 'shake';
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'track-01',
    trackNo: 'TRACK 01',
    name: 'ESPRESSO AFFOGATO',
    category: 'COFFEE & AFFOGATO',
    price: 180,
    description:
      'Double-shot Chikmagalur dark roast poured hot over hand-churned Madagascar vanilla bean gelato with toasted walnut crumble.',
    tags: ['BESTSELLER', 'SIGNATURE', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '5 MIN',
    accentColor: '#6E4730',
    illustration: 'affogato',
  },
  {
    id: 'track-02',
    trackNo: 'TRACK 02',
    name: 'LOADED CHEESE GARLIC BREAD',
    category: 'GARLIC BREADS',
    price: 210,
    description:
      'Oven-blistered sourdough baguette slathered in roasted confit garlic herb butter, aged mozzarella pull, jalapeños & oregano.',
    tags: ['HOUSE FAVORITE', 'OVEN FRESH'],
    isVegan: false,
    isSignature: true,
    prepTime: '10 MIN',
    accentColor: '#D93829',
    illustration: 'garlic-bread',
  },
  {
    id: 'track-03',
    trackNo: 'TRACK 03',
    name: 'BOMBAY MASALA CHAI',
    category: 'COFFEE & AFFOGATO',
    price: 90,
    description:
      'Slow-simmered Assam CTC leaf brewed with crushed green cardamom, fresh ginger, lemongrass & Parle-style glucose biscuit on the side.',
    tags: ['MALGUDI PICK', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '6 MIN',
    accentColor: '#8B5233',
    illustration: 'chai',
  },
  {
    id: 'track-04',
    trackNo: 'TRACK 04',
    name: '90S VEG SLIDER PLATTER',
    category: 'FAST FOOD',
    price: 260,
    description:
      'Trio of toasted brioche mini burgers: spiced paneer tikka, smoky peri-peri aloo crisp, and herb-corn melt with masala fries.',
    tags: ['GROUP PICK', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '14 MIN',
    accentColor: '#1E5641',
    illustration: 'sliders',
  },
  {
    id: 'track-05',
    trackNo: 'TRACK 05',
    name: 'OAT MILK HAZELNUT AFFOGATO',
    category: 'VEGAN',
    price: 210,
    description:
      '100% plant-based coconut-oat vanilla scoop drowned in nutty espresso and roasted Piedmont hazelnut praline.',
    tags: ['100% VEGAN', 'DAIRY FREE'],
    isVegan: true,
    prepTime: '6 MIN',
    accentColor: '#1E5641',
    illustration: 'affogato',
  },
  {
    id: 'track-06',
    trackNo: 'TRACK 06',
    name: 'CHILLI CORN EXOTICA GARLIC BREAD',
    category: 'GARLIC BREADS',
    price: 230,
    description:
      'Charred sweet corn, bird-eye green chilli, red bell pepper & triple cheese melt over thick garlic-toasted rustic loaf.',
    tags: ['SPICY', 'PURE VEG'],
    isVegan: false,
    prepTime: '11 MIN',
    accentColor: '#D93829',
    illustration: 'garlic-bread',
  },
  {
    id: 'track-07',
    trackNo: 'TRACK 07',
    name: 'VEGAN PESTO OLIVE GARLIC LOAF',
    category: 'VEGAN',
    price: 220,
    description:
      'Extra-virgin olive oil roasted garlic bread topped with house walnut-basil pesto, Kalamata olives & sun-dried tomatoes.',
    tags: ['100% VEGAN', 'HERB CRUST'],
    isVegan: true,
    prepTime: '10 MIN',
    accentColor: '#1E5641',
    illustration: 'garlic-bread',
  },
  {
    id: 'track-08',
    trackNo: 'TRACK 08',
    name: 'OLD-SCHOOL COLD COFFEE SHAKE',
    category: 'COFFEE & AFFOGATO',
    price: 160,
    description:
      'Thick, frothy 90s canteen-style blended coffee served in a tall frosted glass with dark cocoa dust and coffee jelly.',
    tags: ['NOSTALGIA', 'BESTSELLER'],
    isVegan: false,
    prepTime: '5 MIN',
    accentColor: '#6E4730',
    illustration: 'cold-coffee',
  },
  {
    id: 'track-09',
    trackNo: 'TRACK 09',
    name: 'TANDOORI PANEER WOOD-BAKED PIZZA',
    category: 'FAST FOOD',
    price: 310,
    description:
      'Hand-stretched crisp thin crust layered with smoky makhani marinara, char-grilled paneer cubes, red onion & coriander.',
    tags: ['SHARING SIZE', 'PURE VEG'],
    isVegan: false,
    prepTime: '16 MIN',
    accentColor: '#A64B38',
    illustration: 'pizza',
  },
  {
    id: 'track-10',
    trackNo: 'TRACK 10',
    name: 'ARRABBIATA PENNE & HERB TOAST',
    category: 'FAST FOOD',
    price: 270,
    description:
      'Al dente penne tossed in slow-simmered San Marzano tomato-garlic chilli sauce with black olives, basil & two garlic bread slices.',
    tags: ['COMFORT', 'VEGAN OPTION'],
    isVegan: true,
    prepTime: '14 MIN',
    accentColor: '#D93829',
    illustration: 'pasta',
  },
  {
    id: 'track-11',
    trackNo: 'TRACK 11',
    name: 'SIZZLING WALNUT BROWNIE & VANILLA',
    category: 'DESSERTS',
    price: 240,
    description:
      'Warm 70% dark chocolate fudgy walnut brownie on a cast-iron skillet, topped with vanilla scoop & hot fudge pour.',
    tags: ['LATE NIGHT', 'PURE VEG'],
    isVegan: false,
    prepTime: '9 MIN',
    accentColor: '#4A2E1E',
    illustration: 'brownie',
  },
  {
    id: 'track-12',
    trackNo: 'TRACK 12',
    name: 'ROASTED ALMOND VEGAN BOWL & CHAI',
    category: 'VEGAN',
    price: 250,
    description:
      'Crispy herb-roasted chickpeas, avocado-lemon hummus, charred pita triangles & spiced almond-milk kulhad chai.',
    tags: ['100% VEGAN', 'HIGH PROTEIN'],
    isVegan: true,
    prepTime: '12 MIN',
    accentColor: '#1E5641',
    illustration: 'vegan-bowl',
  },
  {
    id: 'track-13',
    trackNo: 'TRACK 13',
    name: 'BOURBON BISCUIT THICK SHAKE',
    category: 'DESSERTS',
    price: 190,
    description:
      'Every 90s kid’s favorite chocolate cream biscuit spun into velvety gelato shake with whipped cream & cocoa shard.',
    tags: ['90S KID HIT', 'PURE VEG'],
    isVegan: false,
    prepTime: '6 MIN',
    accentColor: '#8B5233',
    illustration: 'shake',
  },
  {
    id: 'track-14',
    trackNo: 'TRACK 14',
    name: 'DARK FUDGE VEGAN MOUSSE JAR',
    category: 'DESSERTS',
    price: 195,
    description:
      'Silky single-origin dark chocolate avocado-coconut mousse layered with crushed digestive crumble & sea salt.',
    tags: ['100% VEGAN', 'ZERO EGG'],
    isVegan: true,
    prepTime: '4 MIN',
    accentColor: '#181818',
    illustration: 'brownie',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'ALL TRACKS',
  'COFFEE & AFFOGATO',
  'GARLIC BREADS',
  'FAST FOOD',
  'DESSERTS',
  'VEGAN',
];

export interface StageEvent {
  id: string;
  day: string;
  time: string;
  title: string;
  performer: string;
  type: 'LIVE ACOUSTIC' | 'SPORTS SCREENING' | 'VINYL JAM';
  note: string;
}

export const STAGE_SCHEDULE: StageEvent[] = [
  {
    id: 'ev-1',
    day: 'EVERY FRIDAY',
    time: '7:30 PM – 10:30 PM',
    title: 'UNPLUGGED 90S INDIPOP & BOLLYWOOD',
    performer: 'Bhilai Acoustic Collective (Green Guitar Stage)',
    type: 'LIVE ACOUSTIC',
    note: 'Requests open for Lucky Ali, Euphoria & A.R. Rahman classics.',
  },
  {
    id: 'ev-2',
    day: 'SATURDAY NIGHT',
    time: '8:00 PM – 11:00 PM',
    title: 'OPEN MIC & JAMMING SESSIONS',
    performer: 'Student Bands & Local Songwriters',
    type: 'VINYL JAM',
    note: 'Plug into our emerald acoustic rig. Complimentary masala chai for performers.',
  },
  {
    id: 'ev-3',
    day: 'MATCH DAYS',
    time: '7:00 PM ONWARDS',
    title: 'BIG SCREEN CRICKET & UCL SCREENING',
    performer: 'HD Projector Wall • Surround Commentary',
    type: 'SPORTS SCREENING',
    note: 'Pair live overs with Loaded Cheese Garlic Bread & Sliders.',
  },
];

export interface ScrapbookItem {
  id: string;
  type: 'polaroid' | 'stamp' | 'cassette' | 'ticket';
  title: string;
  caption: string;
  tag: string;
  initialX: number;
  initialY: number;
  rotate: number;
  accent: string;
  image?: string;
}

export const SCRAPBOOK_ITEMS: ScrapbookItem[] = [
  {
    id: 'scrap-1',
    type: 'polaroid',
    title: 'THE VINYL WALL',
    caption: '24 black frames & spinning legends on our plaster wall.',
    tag: 'INTERIOR • 01',
    initialX: 40,
    initialY: 30,
    rotate: -5,
    accent: '#D93829',
    image: '/images/vinyl-wall.jpg',
  },
  {
    id: 'scrap-2',
    type: 'polaroid',
    title: 'MALGUDI STATION MURAL',
    caption: 'Hand-inked Swami, red kite & "ता ना ना ताना ना ना..."',
    tag: 'MURAL • 02',
    initialX: 310,
    initialY: 55,
    rotate: 4,
    accent: '#1E5641',
    image: '/images/malgudi-mural.jpg',
  },
  {
    id: 'scrap-3',
    type: 'cassette',
    title: 'TDK C-90 MIXTAPE',
    caption: 'SIDE A: 90s Monsoon Hits • SIDE B: Unplugged Bhilai',
    tag: '90 MIN • STEREO',
    initialX: 580,
    initialY: 25,
    rotate: -3,
    accent: '#E59A3C',
  },
  {
    id: 'scrap-4',
    type: 'ticket',
    title: 'MALGUDI EXPRESS',
    caption: 'PLATFORM 02 • SHIVAJI CHOWK TO 1995 • PURE VEG PASS',
    tag: 'ADMIT TWO',
    initialX: 160,
    initialY: 260,
    rotate: 6,
    accent: '#D93829',
  },
  {
    id: 'scrap-5',
    type: 'stamp',
    title: '100% PURE VEG',
    caption: 'Zero meat. Zero compromise. Vegan friendly kitchen.',
    tag: 'BHILAI • 490020',
    initialX: 470,
    initialY: 250,
    rotate: -7,
    accent: '#1E5641',
  },
];

export interface GuestReview {
  id: string;
  guest: string;
  handle: string;
  rating: number;
  quote: string;
  ordered: string;
  date: string;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    guest: 'Ananya Deshmukh',
    handle: 'Nehru Nagar, Bhilai',
    rating: 5,
    quote:
      'Walking past the vinyl wall and seeing the Malgudi mural felt like stepping straight into my childhood Sundays. The Espresso Affogato and Loaded Garlic Bread are unbeatable in Bhilai.',
    ordered: 'Espresso Affogato + Cheese Garlic Bread',
    date: 'TRACK REVIEW 01',
  },
  {
    id: 'rev-2',
    guest: 'Rohan Kulkarni',
    handle: 'Civic Centre, Bhilai',
    rating: 5,
    quote:
      'Finally a 100% pure veg spot with real soul. Friday night acoustic jamming with the green guitar on stage gave us goosebumps.',
    ordered: '90s Veg Slider Platter + Bombay Masala Chai',
    date: 'TRACK REVIEW 02',
  },
  {
    id: 'rev-3',
    guest: 'Meera & Kabir',
    handle: 'Supela, Bhilai',
    rating: 5,
    quote:
      'Super accommodating for vegan friends without losing that buttery 90s comfort vibe. Plus big-screen match nights here are always electric.',
    ordered: 'Oat Milk Hazelnut Affogato + Vegan Pesto Loaf',
    date: 'TRACK REVIEW 03',
  },
];

export interface PanoramaView {
  id: 'vinyl-stage' | 'malgudi-lounge';
  tabLabel: string;
  title: string;
  subtitle: string;
  panoId: string;
  lat: number;
  lng: number;
  heading: number;
  pitch: number;
  textureUrl: string;
  embedUrl: string;
  accentColor: string;
}

export const PANORAMA_VIEWS: PanoramaView[] = [
  {
    id: 'vinyl-stage',
    tabLabel: 'VIEW 01: VINYL & STAGE',
    title: 'VINYL WALL & ACOUSTIC STAGE CORNER',
    subtitle: '24-frame vinyl wall, matte-black track lights, emerald guitar & walnut benches',
    panoId: 'CIHM0ogKEICAgIDx8ITGnwE',
    lat: 21.2094462,
    lng: 81.3260196,
    heading: 101.76,
    pitch: 1.98,
    textureUrl:
      'https://lh3.googleusercontent.com/gpms-cs-s/AM4Q-U8eVpNRwtiJvmATgtmcMK-0BNDG5iFVqTuxpV7-alhzF6Ir0dZ4QBV-wdmOpX8Wdrwpq2N7_Y4XHS6-Cxdr7JUSztKbczX4MpaGW98fkNJTs4N5r21MlJHct953Hd9P3Vj-60djJA=w2048-h1024-k-no',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!4v1700000000000!6m8!1m7!1sCIHM0ogKEICAgIDx8ITGnwE!2m2!1d21.2094462!2d81.3260196!3f101.76!4f1.98!5f0.7820865974627469',
    accentColor: '#1E5641',
  },
  {
    id: 'malgudi-lounge',
    tabLabel: 'VIEW 02: MALGUDI LOUNGE',
    title: 'MALGUDI MURAL & SADDLE LEATHER BOOTHS',
    subtitle: 'Hand-inked Swami kite mural, "ता ना ना..." motif & quilted cognac booths',
    panoId: 'CIHM0ogKEICAgIDx8ISlgAE',
    lat: 21.2093931,
    lng: 81.3261025,
    heading: 347.18,
    pitch: -7.33,
    textureUrl:
      'https://lh3.googleusercontent.com/gpms-cs-s/AM4Q-U9jEQ6eR6mkQTEtpEeZ0QOMF8mZqbP0D-t7AbFDGfPbF_s6jddOnYtO82X3kzEfBHKiqxRnTKcj_ZGh0XxJTfmTKQE4Q2UrhRKXYRTUCEUkrGdXXWav9dNJSOer2EouxnGs67uj0g=w2048-h1024-k-no',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!4v1700000000000!6m8!1m7!1sCIHM0ogKEICAgIDx8ISlgAE!2m2!1d21.2093931!2d81.3261025!3f347.18!4f-7.33!5f0.7820865974627469',
    accentColor: '#D93829',
  },
];
