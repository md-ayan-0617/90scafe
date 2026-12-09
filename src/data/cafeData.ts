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
  rating: string;
  reviewCount: string;
  coordinates: string;
  dietary: string;
  features: string[];
  photoSlots: {
    vinylWall: string;
    malgudiMural: string;
  };
}

export const CAFE_INFO: CafeInfo = {
  name: "The 90's Cafe",
  shortName: "THE 90'S CAFE",
  descriptor: '1990S VINYL, MALGUDI NOSTALGIA & PURE VEG CAFE • BHILAI',
  address: 'Shivaji Chowk, Nehru Nagar East, Bhilai, Chhattisgarh 490020',
  landmark: 'Shivaji Chowk • Nehru Nagar East',
  city: 'Bhilai',
  pincode: '490020',
  phone: '+91 77710 11990',
  whatsappRaw: '917771011990',
  timings: 'Monday – Sunday, 11:00 AM – 11:00 PM',
  rating: '4.4★',
  reviewCount: '1,600+ diners',
  coordinates: '21.2094° N, 81.3260° E • BHILAI',
  dietary: '100% Pure Vegetarian • Vegan & Jain Friendly',
  features: [
    'Free Parking',
    'Wheelchair Accessible',
    'Private Dining Room',
    'High-Speed Wi-Fi',
    'Birthday & Group Hosting',
    'UPI / Card / NFC Accepted',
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
  photoSrc?: string;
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

export const VINYL_WALL_TILES: WallTile[] = [
  // Row 1
  {
    id: 'tile-1',
    row: 1,
    col: 1,
    kind: 'frame',
    title: 'VINYL & STAGE',
    subtitle: 'Our Iconic Checkerboard Wall',
    year: '1998',
    labelColor: '#D93829',
    accentColor: '#E59A3C',
    photoSrc: '/images/vinyl-wall.jpg',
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
    title: 'ESPRESSO AFFOGATO',
    subtitle: 'House Signature Pour',
    year: '90S',
    labelColor: '#D93829',
    accentColor: '#8B5233',
    photoSrc: '/images/affogato.jpg',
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
    title: 'ACOUSTIC STAGE',
    subtitle: 'Live Unplugged Fridays',
    year: '1996',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    photoSrc: '/images/cafe-acoustic-corner.jpg',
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
    title: 'GARLIC SOURDOUGH',
    subtitle: 'Oven-Blistered Pull Apart',
    year: '90S',
    labelColor: '#6E4730',
    accentColor: '#D93829',
    photoSrc: '/images/garlic-bread.jpg',
    motif: 'harmonium',
  },
  {
    id: 'tile-8',
    row: 1,
    col: 8,
    kind: 'vinyl',
    title: 'BHILAI DUB LP',
    subtitle: 'The 90s Cafe House Pressing',
    year: '1999',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    motif: 'tape',
  },

  // Row 2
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
    title: 'MALGUDI MURAL',
    subtitle: 'Swami & Red Kite Wall',
    year: '1993',
    labelColor: '#181818',
    accentColor: '#E59A3C',
    photoSrc: '/images/malgudi-mural.jpg',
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
    title: 'ANALOG TURNTABLE',
    subtitle: '33 RPM Warmth',
    year: '1995',
    labelColor: '#A64B38',
    accentColor: '#F2EFE9',
    photoSrc: '/images/cafe-retro-wall.jpg',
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
    title: 'SLIDER PLATTER',
    subtitle: 'Brioche Mini Burgers',
    year: '90S',
    labelColor: '#E59A3C',
    accentColor: '#181818',
    photoSrc: '/images/sliders.jpg',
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
    title: 'AC LOUNGE BOOTHS',
    subtitle: 'Quilted Leather & Wood',
    year: '1991',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    photoSrc: '/images/cafe-ac-booths.jpg',
    motif: 'station',
  },

  // Row 3
  {
    id: 'tile-17',
    row: 3,
    col: 1,
    kind: 'frame',
    title: 'MASALA CHAI',
    subtitle: 'Cardamom & Kesar Steep',
    year: '1992',
    labelColor: '#1E5641',
    accentColor: '#E59A3C',
    photoSrc: '/images/masala-chai.jpg',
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
    title: 'FAIRY-LIT PATIO',
    subtitle: 'Evening Hangout Deck',
    year: '1996',
    labelColor: '#2563EB',
    accentColor: '#F2EFE9',
    photoSrc: '/images/cafe-outdoor-patio.jpg',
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
    title: 'WOOD-FIRED PIZZA',
    subtitle: 'Blistered Basil Crust',
    year: '1995',
    labelColor: '#D93829',
    accentColor: '#E59A3C',
    photoSrc: '/images/wood-fired-pizza.jpg',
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
    title: 'BROWNIE SUNDAE',
    subtitle: 'Warm Walnut Fudge',
    year: '1996',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    photoSrc: '/images/brownie-sundae.jpg',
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

  // Extended Columns 9–12 for Pinned Horizontal Scroll Track
  // Row 1 (frame, vinyl, frame, vinyl)
  {
    id: 'tile-25',
    row: 1,
    col: 9,
    kind: 'frame',
    title: 'COLD BREW TONIC',
    subtitle: '18-Hr Chikmagalur Steep',
    year: '90S',
    labelColor: '#6E4730',
    accentColor: '#E59A3C',
    photoSrc: '/images/cold-brew-tonic.jpg',
    motif: 'radio',
  },
  {
    id: 'tile-26',
    row: 1,
    col: 10,
    kind: 'vinyl',
    title: 'LUCKY ALI — SUNOH',
    subtitle: 'Acoustic Monsoon Pressing',
    year: '1996',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    motif: 'guitar',
  },
  {
    id: 'tile-27',
    row: 1,
    col: 11,
    kind: 'frame',
    title: 'VEGAN BUDDHA BOWL',
    subtitle: 'Quinoa, Avocado & Tahini',
    year: 'VEGAN',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    photoSrc: '/images/vegan-bowl.jpg',
    motif: 'kite',
  },
  {
    id: 'tile-28',
    row: 1,
    col: 12,
    kind: 'vinyl',
    title: 'EUPHORIA — DHOOM',
    subtitle: '1998 Indipop Collector LP',
    year: '1998',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    motif: 'stage',
  },

  // Row 2 (vinyl, frame, vinyl, frame)
  {
    id: 'tile-29',
    row: 2,
    col: 9,
    kind: 'vinyl',
    title: 'TAAL — MONSOON LP',
    subtitle: 'Stereo Cassette Remaster',
    year: '1999',
    labelColor: '#2563EB',
    accentColor: '#F2EFE9',
    motif: 'cassette',
  },
  {
    id: 'tile-30',
    row: 2,
    col: 10,
    kind: 'frame',
    title: 'PESTO PENNE PASTA',
    subtitle: 'Walnut Basil & Garlic Toast',
    year: '90S',
    labelColor: '#1E5641',
    accentColor: '#E59A3C',
    photoSrc: '/images/pesto-pasta.jpg',
    motif: 'mic',
  },
  {
    id: 'tile-31',
    row: 2,
    col: 11,
    kind: 'vinyl',
    title: 'MALGUDI — SIDE B',
    subtitle: 'Doordarshan Evening Theme',
    year: '1988',
    labelColor: '#E59A3C',
    accentColor: '#181818',
    motif: 'station',
  },
  {
    id: 'tile-32',
    row: 2,
    col: 12,
    kind: 'frame',
    title: 'PERI-PERI FRIES',
    subtitle: 'Match Night Nacho Platter',
    year: '90S',
    labelColor: '#D93829',
    accentColor: '#F2EFE9',
    photoSrc: '/images/peri-peri-fries.jpg',
    motif: 'tv',
  },

  // Row 3 (frame, vinyl, frame, vinyl)
  {
    id: 'tile-33',
    row: 3,
    col: 9,
    kind: 'frame',
    title: 'OAT HAZELNUT AFFOGATO',
    subtitle: '100% Plant-Based Gelato',
    year: 'VEGAN',
    labelColor: '#1E5641',
    accentColor: '#F2EFE9',
    photoSrc: '/images/vegan-affogato.jpg',
    motif: 'camera',
  },
  {
    id: 'tile-34',
    row: 3,
    col: 10,
    kind: 'vinyl',
    title: 'STRINGS — DUUR LP',
    subtitle: 'Unplugged Guitar Sessions',
    year: '2000',
    labelColor: '#8B5233',
    accentColor: '#F2EFE9',
    motif: 'guitar',
  },
  {
    id: 'tile-35',
    row: 3,
    col: 11,
    kind: 'frame',
    title: 'BISCOFF THICK SHAKE',
    subtitle: 'Caramelized Cocoa Pour',
    year: '90S',
    labelColor: '#6E4730',
    accentColor: '#E59A3C',
    photoSrc: '/images/biscoff-shake.jpg',
    motif: 'walkman',
  },
  {
    id: 'tile-36',
    row: 3,
    col: 12,
    kind: 'vinyl',
    title: 'BHILAI LATE NIGHT',
    subtitle: 'Track-Light Acoustic Dub',
    year: '1999',
    labelColor: '#D93829',
    accentColor: '#EFECE4',
    motif: 'tape',
  },
];

export interface MenuItem {
  id: string;
  trackNo: string;
  name: string;
  category: Exclude<MenuCategory, 'ALL'>;
  price: number;
  description: string;
  tastingNotes: string;
  profileTag: string;
  tags: string[];
  isVegan: boolean;
  isSignature?: boolean;
  prepTime: string;
  accentColor: string;
  image: string;
  fallbackImage: string;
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
    tastingNotes: 'Velvety bittersweet crema melting into cold vanilla bean & crunchy walnuts.',
    profileTag: 'BITTERSWEET • CREAMY',
    tags: ['BESTSELLER', 'SIGNATURE', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '5 MIN',
    accentColor: '#6E4730',
    image: '/images/affogato.jpg',
    fallbackImage: '/images/vegan-affogato.jpg',
  },
  {
    id: 'track-02',
    trackNo: 'TRACK 02',
    name: 'LOADED CHEESE GARLIC BREAD',
    category: 'GARLIC BREADS & TOASTS',
    price: 210,
    description:
      'Golden-brown artisan sourdough garlic loaf pulling apart with melted mozzarella, confit garlic cloves, chili flakes & oregano.',
    tastingNotes: 'Crisp blistered crust outside, molten herb-garlic mozzarella pull inside.',
    profileTag: 'SAVORY • EXTRA CHEESY',
    tags: ['BESTSELLER', 'SIGNATURE', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '10 MIN',
    accentColor: '#D93829',
    image: '/images/garlic-bread.jpg',
    fallbackImage: '/images/chilli-garlic-toast.jpg',
  },
  {
    id: 'track-03',
    trackNo: 'TRACK 03',
    name: '90S RETRO VEG SLIDER PLATTER',
    category: 'BURGERS & PLATTERS',
    price: 260,
    description:
      'Three gourmet mini brioche veggie burgers stacked with crispy herb patties, melted cheddar, caramelized onions & peri-peri fries.',
    tastingNotes: 'Buttery toasted brioche paired with spiced cottage cheese & crunchy masala fries.',
    profileTag: 'SPICED • SHARING PLATTER',
    tags: ['BESTSELLER', 'SIGNATURE', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '14 MIN',
    accentColor: '#1E5641',
    image: '/images/sliders.jpg',
    fallbackImage: '/images/peri-peri-fries.jpg',
  },
  {
    id: 'track-04',
    trackNo: 'TRACK 04',
    name: 'BOMBAY MASALA & KESAR CHAI',
    category: 'CHAI & SHAKES',
    price: 95,
    description:
      'Steaming cutting chai glasses brewed with Assam CTC leaves, saffron strands, crushed cardamom, fresh ginger & crispy bun maska.',
    tastingNotes: 'Aromatic spice warmth balanced with caramelized cardamom sweetness.',
    profileTag: 'SPICED • NOSTALGIC',
    tags: ['MALGUDI PICK', 'SIGNATURE', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '6 MIN',
    accentColor: '#8B5233',
    image: '/images/masala-chai.jpg',
    fallbackImage: '/images/affogato.jpg',
  },
  {
    id: 'track-05',
    trackNo: 'TRACK 05',
    name: 'PLANT-POWERED VEGAN BUDDHA BOWL',
    category: 'DESSERTS & VEGAN',
    price: 265,
    description:
      'Vibrant bowl of herbed quinoa, crispy roasted chickpeas, fresh avocado slices, charred sweet corn, pickled onions & tahini drizzle.',
    tastingNotes: 'Bright lemon-tahini creaminess with roasted nutty crunch & fresh greens.',
    profileTag: '100% VEGAN • WHOLESOME',
    tags: ['100% VEGAN', 'CHEF SPECIAL', 'HIGH PROTEIN'],
    isVegan: true,
    isSignature: true,
    prepTime: '12 MIN',
    accentColor: '#1E5641',
    image: '/images/vegan-bowl.jpg',
    fallbackImage: '/images/vegan-affogato.jpg',
  },
  {
    id: 'track-06',
    trackNo: 'TRACK 06',
    name: 'NOSTALGIA HOT FUDGE BROWNIE SUNDAE',
    category: 'DESSERTS & VEGAN',
    price: 240,
    description:
      'Warm fudgy walnut brownie served in a cast-iron skillet topped with vanilla bean gelato, glossy dark chocolate sauce & roasted almonds.',
    tastingNotes: '70% single-origin dark cocoa warmth contrasting with cold Madagascar vanilla.',
    profileTag: 'RICH • DECADENT SWEET',
    tags: ['BESTSELLER', 'SIGNATURE', 'PURE VEG'],
    isVegan: false,
    isSignature: true,
    prepTime: '9 MIN',
    accentColor: '#4A2E1E',
    image: '/images/brownie-sundae.jpg',
    fallbackImage: '/images/affogato.jpg',
  },
  {
    id: 'track-07',
    trackNo: 'TRACK 07',
    name: 'OAT MILK HAZELNUT AFFOGATO',
    category: 'COFFEE & AFFOGATO',
    price: 210,
    description:
      '100% dairy-free coconut-oat vanilla gelato drowned in double Chikmagalur espresso and roasted Piedmont hazelnut praline.',
    tastingNotes: 'Nutty roasted hazelnut finish with silky plant-based gelato.',
    profileTag: '100% VEGAN • NUTTY',
    tags: ['100% VEGAN', 'DAIRY FREE'],
    isVegan: true,
    prepTime: '6 MIN',
    accentColor: '#1E5641',
    image: '/images/vegan-affogato.jpg',
    fallbackImage: '/images/affogato.jpg',
  },
  {
    id: 'track-08',
    trackNo: 'TRACK 08',
    name: 'COLD BREW TONIC & ICED CARAMEL LATTE',
    category: 'COFFEE & AFFOGATO',
    price: 190,
    description:
      '18-hour slow-steeped Chikmagalur cold brew layered with sparkling botanical tonic, charred orange peel & house salted caramel.',
    tastingNotes: 'Crisp citrus effervescence meets smooth slow-extracted chocolatey espresso.',
    profileTag: 'REFRESHING • CITRUS',
    tags: ['CHEF SPECIAL', 'VEGAN OPTION'],
    isVegan: true,
    prepTime: '5 MIN',
    accentColor: '#6E4730',
    image: '/images/cold-brew-tonic.jpg',
    fallbackImage: '/images/affogato.jpg',
  },
  {
    id: 'track-09',
    trackNo: 'TRACK 09',
    name: 'CHILLI CORN EXOTICA GARLIC TOAST',
    category: 'GARLIC BREADS & TOASTS',
    price: 225,
    description:
      'Thick-cut rustic sourdough topped with charred sweet corn, bird-eye green chilli, roasted red peppers & triple mozzarella melt.',
    tastingNotes: 'Fiery green chilli kick balanced by sweet golden corn and melted cheese.',
    profileTag: 'SPICY • CRUNCHY',
    tags: ['SPICY PICK', 'PURE VEG'],
    isVegan: false,
    prepTime: '11 MIN',
    accentColor: '#D93829',
    image: '/images/chilli-garlic-toast.jpg',
    fallbackImage: '/images/garlic-bread.jpg',
  },
  {
    id: 'track-10',
    trackNo: 'TRACK 10',
    name: 'VEGAN PESTO & OLIVE BRUSCHETTA LOAF',
    category: 'GARLIC BREADS & TOASTS',
    price: 220,
    description:
      'Extra-virgin olive oil roasted garlic sourdough layered with walnut-basil pesto, Kalamata olives & slow-roasted cherry tomatoes.',
    tastingNotes: 'Bright garden basil and roasted garlic oil on crunchy artisan crumb.',
    profileTag: '100% VEGAN • HERBY',
    tags: ['100% VEGAN', 'JAIN OPTION'],
    isVegan: true,
    prepTime: '10 MIN',
    accentColor: '#1E5641',
    image: '/images/garlic-bread.jpg',
    fallbackImage: '/images/chilli-garlic-toast.jpg',
  },
  {
    id: 'track-11',
    trackNo: 'TRACK 11',
    name: 'PERI-PERI CHEESE FRIES & NACHOS SUPREME',
    category: 'BURGERS & PLATTERS',
    price: 235,
    description:
      'Double-cooked skin-on fries and crispy corn tortillas loaded with aged cheddar sauce, jalapeños, fresh pico salsa & sour cream.',
    tastingNotes: 'Smoky peri-peri spice dust with cool salsa & rich cheese drizzle.',
    profileTag: 'SPICY • MATCH NIGHT PICK',
    tags: ['BESTSELLER', 'PURE VEG'],
    isVegan: false,
    prepTime: '10 MIN',
    accentColor: '#D93829',
    image: '/images/peri-peri-fries.jpg',
    fallbackImage: '/images/sliders.jpg',
  },
  {
    id: 'track-12',
    trackNo: 'TRACK 12',
    name: 'TANDOORI PANEER CRUNCH BURGER',
    category: 'BURGERS & PLATTERS',
    price: 245,
    description:
      'Char-grilled smoky tandoori cottage cheese slab, mint-coriander mayo, pickled red cabbage & crispy lettuce in toasted brioche.',
    tastingNotes: 'Charred smoky paneer with cool herbed chutney crema.',
    profileTag: 'SMOKY • MEDIUM SPICE',
    tags: ['CHEF SPECIAL', 'PURE VEG'],
    isVegan: false,
    prepTime: '13 MIN',
    accentColor: '#8B5233',
    image: '/images/sliders.jpg',
    fallbackImage: '/images/peri-peri-fries.jpg',
  },
  {
    id: 'track-13',
    trackNo: 'TRACK 13',
    name: 'WOOD-FIRED MARGHERITA & BASIL PIZZA',
    category: 'PASTA & WOOD-FIRED',
    price: 295,
    description:
      'Hand-stretched 48-hour fermented thin crust topped with San Marzano tomato sauce, fior di latte mozzarella, fresh basil & EVOO.',
    tastingNotes: 'Charred leopard-spotted crust with sweet tomato & fragrant sweet basil.',
    profileTag: 'CLASSIC • STONE BAKED',
    tags: ['BESTSELLER', 'PURE VEG'],
    isVegan: false,
    prepTime: '16 MIN',
    accentColor: '#D93829',
    image: '/images/wood-fired-pizza.jpg',
    fallbackImage: '/images/chilli-garlic-toast.jpg',
  },
  {
    id: 'track-14',
    trackNo: 'TRACK 14',
    name: 'FARMHOUSE ROASTED VEGGIE THIN CRUST',
    category: 'PASTA & WOOD-FIRED',
    price: 335,
    description:
      'Wood-fired thin crust loaded with charred bell peppers, baby corn, sautéed mushrooms, black olives, red onion & oregano.',
    tastingNotes: 'Sweet roasted garden vegetables over crisp wood-blistered dough.',
    profileTag: 'SHARING SIZE • PURE VEG',
    tags: ['GROUP PICK', 'JAIN OPTION'],
    isVegan: false,
    prepTime: '17 MIN',
    accentColor: '#1E5641',
    image: '/images/wood-fired-pizza.jpg',
    fallbackImage: '/images/garlic-bread.jpg',
  },
  {
    id: 'track-15',
    trackNo: 'TRACK 15',
    name: 'CREAMY BASIL PESTO PENNE PASTA',
    category: 'PASTA & WOOD-FIRED',
    price: 285,
    description:
      'Al dente bronze-die penne tossed in walnut-basil pesto cream with blistered cherry tomatoes, olives & two herb garlic bread slices.',
    tastingNotes: 'Fragrant fresh basil creaminess served with warm crisp garlic toast.',
    profileTag: 'HERBY • COMFORTING',
    tags: ['CHEF SPECIAL', 'PURE VEG'],
    isVegan: false,
    prepTime: '14 MIN',
    accentColor: '#1E5641',
    image: '/images/pesto-pasta.jpg',
    fallbackImage: '/images/arrabbiata-pasta.jpg',
  },
  {
    id: 'track-16',
    trackNo: 'TRACK 16',
    name: 'SPICY ARRABBIATA PENNE & HERB TOAST',
    category: 'PASTA & WOOD-FIRED',
    price: 270,
    description:
      'Slow-simmered crushed tomato, roasted garlic & red chilli pasta finished with black olives, fresh basil & toasted sourdough slices.',
    tastingNotes: 'Bold garlicky heat balanced by sweet plum tomatoes.',
    profileTag: 'SPICY • VEGAN FRIENDLY',
    tags: ['100% VEGAN', 'JAIN OPTION'],
    isVegan: true,
    prepTime: '13 MIN',
    accentColor: '#D93829',
    image: '/images/arrabbiata-pasta.jpg',
    fallbackImage: '/images/pesto-pasta.jpg',
  },
  {
    id: 'track-17',
    trackNo: 'TRACK 17',
    name: 'BISCOFF & NUTELLA THICK SHAKE',
    category: 'CHAI & SHAKES',
    price: 220,
    description:
      'Velvety Belgian Lotus Biscoff & roasted hazelnut cocoa spun thick with vanilla gelato, whipped cream & crushed caramelized biscuits.',
    tastingNotes: 'Spiced caramelized biscuit crunch with silky hazelnut chocolate.',
    profileTag: 'INDULGENT • SWEET',
    tags: ['BESTSELLER', '90S TREAT'],
    isVegan: false,
    prepTime: '6 MIN',
    accentColor: '#6E4730',
    image: '/images/biscoff-shake.jpg',
    fallbackImage: '/images/brownie-sundae.jpg',
  },
  {
    id: 'track-18',
    trackNo: 'TRACK 18',
    name: 'OLD-SCHOOL CANTEEN COLD COFFEE',
    category: 'CHAI & SHAKES',
    price: 165,
    description:
      'Frothy 1990s college-canteen style blended coffee in a tall frosted glass topped with dark cocoa dust & coffee jelly.',
    tastingNotes: 'Nostalgic frothy coffee sweetness with crisp dark cocoa finish.',
    profileTag: 'CLASSIC • CHILLED',
    tags: ['BESTSELLER', 'PURE VEG'],
    isVegan: false,
    prepTime: '5 MIN',
    accentColor: '#8B5233',
    image: '/images/cold-brew-tonic.jpg',
    fallbackImage: '/images/biscoff-shake.jpg',
  },
  {
    id: 'track-19',
    trackNo: 'TRACK 19',
    name: 'DARK FUDGE VEGAN AVOCADO MOUSSE',
    category: 'DESSERTS & VEGAN',
    price: 205,
    description:
      'Silky 70% dark chocolate coconut-avocado mousse layered with crushed digestive crumble, toasted hazelnuts & flaky sea salt.',
    tastingNotes: 'Decadent bittersweet dark chocolate with zero dairy or eggs.',
    profileTag: '100% VEGAN • ZERO EGG',
    tags: ['100% VEGAN', 'CHEF SPECIAL'],
    isVegan: true,
    prepTime: '5 MIN',
    accentColor: '#181818',
    image: '/images/brownie-sundae.jpg',
    fallbackImage: '/images/vegan-affogato.jpg',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'ALL',
  'COFFEE & AFFOGATO',
  'GARLIC BREADS & TOASTS',
  'BURGERS & PLATTERS',
  'PASTA & WOOD-FIRED',
  'CHAI & SHAKES',
  'DESSERTS & VEGAN',
];

export interface LookbookPhoto {
  id: string;
  tag: string;
  title: string;
  caption: string;
  image: string;
  fallbackImage: string;
  aspect: 'landscape' | 'portrait';
}

export const LOOKBOOK_GALLERY: LookbookPhoto[] = [
  {
    id: 'look-1',
    tag: 'INTERIOR • 01',
    title: 'VINYL CHECKERBOARD WALL',
    caption: '24 black-framed 12-inch vinyl records & 90s Indian music legends lit by track lights.',
    image: '/images/vinyl-wall.jpg',
    fallbackImage: '/images/cafe-retro-wall.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-2',
    tag: 'MURAL • 02',
    title: 'MALGUDI STATION SKETCH WALL',
    caption: 'Hand-inked Swami, Postbox Red kite & "ता ना ना ताना ना ना..." above leather booths.',
    image: '/images/malgudi-mural.jpg',
    fallbackImage: '/images/cafe-ac-booths.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-3',
    tag: 'SIGNATURE POUR • 03',
    title: 'ESPRESSO AFFOGATO POUR',
    caption: 'Hot Chikmagalur dark roast poured tableside over Madagascar vanilla bean gelato.',
    image: '/images/affogato.jpg',
    fallbackImage: '/images/vegan-affogato.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-4',
    tag: 'INDOOR AC • 04',
    title: 'WARM AC LOUNGE & BOOTHS',
    caption: 'Quilted saddle leather booths and rustic walnut tables for unhurried catch-ups.',
    image: '/images/cafe-ac-booths.jpg',
    fallbackImage: '/images/vinyl-wall.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-5',
    tag: 'EVENING PATIO • 05',
    title: 'FAIRY-LIT OUTDOOR PATIO',
    caption: 'Breezy Bhilai evenings under warm Edison string lights and acoustic playlists.',
    image: '/images/cafe-outdoor-patio.jpg',
    fallbackImage: '/images/cafe-ac-booths.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-6',
    tag: 'LIVE STAGE • 06',
    title: 'ACOUSTIC GUITAR CORNER',
    caption: 'Our emerald guitar & walnut platform ready for Friday night unplugged sessions.',
    image: '/images/cafe-acoustic-corner.jpg',
    fallbackImage: '/images/vinyl-wall.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-7',
    tag: 'OVEN FRESH • 07',
    title: 'LOADED CHEESE GARLIC BREAD',
    caption: 'Blistered golden sourdough brushed with roasted garlic herb butter and molten cheese.',
    image: '/images/garlic-bread.jpg',
    fallbackImage: '/images/chilli-garlic-toast.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-8',
    tag: 'SHARING PLATTER • 08',
    title: '90S VEG SLIDER & FRIES BASKET',
    caption: 'Crispy herb-patty sliders with masala fries — built for college squads & match nights.',
    image: '/images/sliders.jpg',
    fallbackImage: '/images/peri-peri-fries.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-9',
    tag: 'CHAI TIME • 09',
    title: 'BOMBAY MASALA & KESAR CHAI',
    caption: 'Slow-simmered spiced cutting chai served steaming during 4 PM – 7 PM Sunset Hours.',
    image: '/images/masala-chai.jpg',
    fallbackImage: '/images/affogato.jpg',
    aspect: 'landscape',
  },
  {
    id: 'look-10',
    tag: 'ANALOG SOUL • 10',
    title: 'VINYL TURNTABLE & MEMORABILIA',
    caption: 'Real grooves, warm stylus crackle & 1990s nostalgia spinning daily 11 AM – 11 PM.',
    image: '/images/cafe-retro-wall.jpg',
    fallbackImage: '/images/vinyl-wall.jpg',
    aspect: 'landscape',
  },
];

export interface ExperiencePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    title: '100% PURE VEG & VEGAN KITCHEN',
    subtitle: 'Zero Meat • Dedicated Prep • Jain Customizations',
    description:
      'Every single bake, burger, pasta, and dessert comes from a strict 100% pure-vegetarian kitchen with dedicated vegan plant-milk and Jain no-onion-no-garlic options.',
    badge: 'PURE VEG CERTIFIED',
  },
  {
    number: '02',
    title: 'SPECIALTY COFFEE & ARTISANAL CHAI BAR',
    subtitle: 'Chikmagalur Roast • Oat/Almond Milk • Kesar Chai',
    description:
      'From double-shot Espresso Affogato poured tableside over vanilla gelato to slow-simmered Bombay Masala Chai and 18-hour cold brew tonics.',
    badge: 'BARISTA CRAFTED',
  },
  {
    number: '03',
    title: 'WEEKEND LIVE ACOUSTIC UNPLUGGED',
    subtitle: 'Friday 8 PM Sets • Open Mic Saturdays',
    description:
      'Our wooden stage platform and acoustic guitar corner host Bhilai songwriters, indie bands, and nostalgic 90s Bollywood unplugged sing-alongs.',
    badge: 'LIVE MUSIC STAGE',
  },
  {
    number: '04',
    title: 'LIVE CRICKET & FOOTBALL SCREENINGS',
    subtitle: 'Big Screen Projector • Surround Commentary',
    description:
      'Cheer through IPL, ICC finals, and Premier League derbies on our projector screen with peri-peri nachos, sliders, and zero-wait booth service.',
    badge: 'BIG SCREEN SPORTS',
  },
];

export interface StageEvent {
  id: string;
  day: string;
  time: string;
  title: string;
  performer: string;
  type: 'LIVE ACOUSTIC' | 'SPORTS SCREENING' | 'HAPPY HOURS';
  note: string;
}

export const STAGE_SCHEDULE: StageEvent[] = [
  {
    id: 'ev-1',
    day: 'FRIDAY NIGHTS',
    time: '8:00 PM ONWARDS',
    title: 'UNPLUGGED ACOUSTIC & RETRO BOLLYWOOD JAM',
    performer: 'Bhilai Acoustic Collective (Green Guitar Stage)',
    type: 'LIVE ACOUSTIC',
    note: 'Requests open for Lucky Ali, Euphoria, Silk Route & A.R. Rahman classics.',
  },
  {
    id: 'ev-2',
    day: 'WEEKENDS & MATCH NIGHTS',
    time: '7:00 PM ONWARDS',
    title: 'LIVE CRICKET & PREMIER LEAGUE ON BIG SCREEN',
    performer: 'HD Projector Lounge • Surround Sound',
    type: 'SPORTS SCREENING',
    note: 'Pair live overs with Loaded Cheese Garlic Bread, Veg Sliders & Cold Brew.',
  },
  {
    id: 'ev-3',
    day: 'DAILY SUNSET HOURS',
    time: '4:00 PM – 7:00 PM',
    title: 'SUNSET CHAI & GARLIC BREAD HAPPY HOURS',
    performer: 'All Indoor Booths & Fairy-Lit Patio',
    type: 'HAPPY HOURS',
    note: 'Special combo pricing on Bombay Masala Chai + Classic Cheese Garlic Bread.',
  },
];

export interface CelebrationPackage {
  id: string;
  tag: string;
  title: string;
  capacity: string;
  highlights: string[];
}

export const CELEBRATION_PACKAGES: CelebrationPackage[] = [
  {
    id: 'pkg-1',
    tag: 'BIRTHDAYS & MILESTONES',
    title: 'RETRO BIRTHDAY JAM & DECOR',
    capacity: '8 – 25 GUESTS',
    highlights: [
      'Reserved Malgudi Leather Booth cluster or full Vinyl Wall zone',
      'Custom 90s Polaroid backdrop, warm fairy lights & dedicated song playlist',
      'Eggless designer cake coordination + curated pure-veg starter platters',
    ],
  },
  {
    id: 'pkg-2',
    tag: 'PRIVATE DINING ROOM',
    title: 'PRIVATE LOUNGE & COLLEGE REUNIONS',
    capacity: '12 – 35 GUESTS',
    highlights: [
      'Enclosed AC private dining space with acoustic mic & projector access',
      'Fixed per-head pure-veg & vegan buffet or à-la-carte table tabs',
      'Complimentary Espresso Affogato or Masala Chai welcome round',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is The 90’s Cafe 100% Pure Vegetarian?',
    answer:
      'Yes — 100% pure vegetarian. Our kitchen, ovens, fryers, and cold dessert prep are strictly meat-free and egg-free across every single menu item.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer Vegan and Jain (no onion / no garlic) food options?',
    answer:
      'Absolutely! We stock Oat, Almond, and Soy milk for all coffees and affogatos, offer plant-based Buddha Bowls, Vegan Pesto toast, and Dark Fudge Avocado Mousse, and gladly customize pizzas, pastas, and fries for Jain preferences.',
  },
  {
    id: 'faq-3',
    question: 'Is parking available near Shivaji Chowk?',
    answer:
      'Yes, free dedicated two-wheeler and four-wheeler parking is available right outside the cafe in Nehru Nagar East.',
  },
  {
    id: 'faq-4',
    question: 'Do I need a table reservation for weekend evenings?',
    answer:
      'Walk-ins are always welcome daily from 11:00 AM to 11:00 PM, though we strongly recommend booking ahead via our Reserve page or WhatsApp (+91 77710 11990) for Friday live music nights, big-screen matches, and groups of 5+.',
  },
  {
    id: 'faq-5',
    question: 'Can we book the Private Dining Room for birthdays or college farewells?',
    answer:
      'Yes! Groups of 8 to 35 can reserve our Private Dining Room or booth clusters with custom decor, Polaroid photo corners, and curated vegetarian party combos.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer takeaway and direct delivery in Bhilai?',
    answer:
      'Yes, you can pick up freshly baked garlic breads, pizzas, and cold brews at the counter or place a direct WhatsApp takeaway inquiry right from our Menu page.',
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
    caption: 'Zero meat. Zero egg. Vegan & Jain friendly kitchen.',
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
      'Walking past the vinyl wall and seeing the Malgudi mural felt like stepping straight into my childhood Sundays. The Espresso Affogato and Loaded Cheese Garlic Bread are unbeatable in Bhilai.',
    ordered: 'Espresso Affogato + Loaded Cheese Garlic Bread',
    date: 'DINER REVIEW 01',
  },
  {
    id: 'rev-2',
    guest: 'Rohan Kulkarni',
    handle: 'Civic Centre, Bhilai',
    rating: 5,
    quote:
      'Finally a 100% pure veg spot with real soul. Friday night acoustic jamming with the green guitar on stage gave our whole college gang goosebumps.',
    ordered: '90s Veg Slider Platter + Bombay Masala Chai',
    date: 'DINER REVIEW 02',
  },
  {
    id: 'rev-3',
    guest: 'Meera & Kabir',
    handle: 'Supela, Bhilai',
    rating: 5,
    quote:
      'Super accommodating for vegan friends without losing that buttery 90s comfort vibe. Their Oat Milk Hazelnut Affogato and Vegan Buddha Bowl are genuinely chef-level.',
    ordered: 'Oat Milk Hazelnut Affogato + Vegan Buddha Bowl',
    date: 'DINER REVIEW 03',
  },
  {
    id: 'rev-4',
    guest: 'Siddharth Tiwari',
    handle: 'Sector 10, Bhilai',
    rating: 5,
    quote:
      'Hosted my sister’s birthday in the Private Dining Room — warm fairy lights, 90s Bollywood acoustic requests, and zero compromises on pure vegetarian hygiene.',
    ordered: 'Wood-Fired Margherita + Hot Fudge Brownie Sundae',
    date: 'DINER REVIEW 04',
  },
  {
    id: 'rev-5',
    guest: 'Priya & Family',
    handle: 'Smriti Nagar, Bhilai',
    rating: 5,
    quote:
      'Even our grandparents loved the Malgudi Days station wall and Jain-customized Arrabbiata pasta. Free parking right outside Shivaji Chowk makes family visits effortless.',
    ordered: 'Jain Arrabbiata Penne + Kesar Masala Chai',
    date: 'DINER REVIEW 05',
  },
  {
    id: 'rev-6',
    guest: 'Aryan Saxena',
    handle: 'NIT / BIT Squad, Bhilai',
    rating: 4,
    quote:
      'Match screening nights here are unmatched. Crisp projector, roaring crowd for every sixer, and hot Peri-Peri Cheese Fries delivered straight to our booth.',
    ordered: 'Peri-Peri Cheese Fries + Biscoff Thick Shake',
    date: 'DINER REVIEW 06',
  },
];

export interface TurntableTrack {
  id: string;
  shortNo: string;
  title: string;
  pairing: string;
}

export const TURNTABLE_TRACKS: TurntableTrack[] = [
  {
    id: 'tt-01',
    shortNo: 'TRACK 01',
    title: 'MALGUDI MORNINGS',
    pairing: 'ESPRESSO AFFOGATO',
  },
  {
    id: 'tt-02',
    shortNo: 'TRACK 02',
    title: 'RAINY CHAI & ACOUSTICS',
    pairing: 'BOMBAY MASALA CHAI',
  },
  {
    id: 'tt-03',
    shortNo: 'TRACK 03',
    title: '90S BOLLYWOOD UNPLUGGED',
    pairing: 'LOADED GARLIC BREAD',
  },
];

export interface PanoramaHotspot {
  id: string;
  label: string;
  detail: string;
  position: [number, number, number];
}

export interface PanoramaView {
  id: 'vinyl-stage' | 'malgudi-lounge' | 'shivaji-map';
  mode: 'pano' | 'map';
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
  hotspots: PanoramaHotspot[];
}

export const PANORAMA_VIEWS: PanoramaView[] = [
  {
    id: 'vinyl-stage',
    mode: 'pano',
    tabLabel: '01 / VINYL & GUITAR STAGE',
    title: 'VINYL WALL & ACOUSTIC GUITAR STAGE',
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
    hotspots: [
      {
        id: 'hs-vinyl',
        label: 'VINYL RECORD WALL',
        detail: '24 square-framed vinyl pressings & 90s legends',
        position: [120, 18, -110],
      },
      {
        id: 'hs-stage',
        label: 'LIVE ACOUSTIC STAGE',
        detail: 'Friday 8 PM unplugged & emerald acoustic guitar',
        position: [-115, -10, -115],
      },
    ],
  },
  {
    id: 'malgudi-lounge',
    mode: 'pano',
    tabLabel: '02 / MALGUDI MURAL LOUNGE',
    title: 'MALGUDI DAYS MURAL & BOOTH SEATING',
    subtitle: 'Hand-inked Swami kite sketch, "ता ना ना..." motif & quilted saddle-leather booths',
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
    hotspots: [
      {
        id: 'hs-malgudi',
        label: 'MALGUDI STATION SKETCH',
        detail: 'Hand-inked railway station & Postbox Red kite',
        position: [40, 26, -155],
      },
      {
        id: 'hs-booths',
        label: 'QUILTED LEATHER BOOTHS',
        detail: 'Saddle-leather AC seating for groups & dates',
        position: [-95, -24, -125],
      },
    ],
  },
  {
    id: 'shivaji-map',
    mode: 'map',
    tabLabel: '03 / CAFE AMBIENCE & STREET VIEW',
    title: 'SHIVAJI CHOWK 3D MAP & STREET EXPLORER',
    subtitle: "The 90's Cafe, Shivaji Chowk, Nehru Nagar East, Bhilai • Free Parking at Gate",
    panoId: 'SHIVAJI-CHOWK-3D',
    lat: 21.2096714,
    lng: 81.3260478,
    heading: 0,
    pitch: 0,
    textureUrl: '',
    embedUrl:
      'https://maps.google.com/maps?q=21.2096714,81.3260478+(The+90%27s+Cafe,+Shivaji+Chowk,+Bhilai)&t=k&z=19&output=embed',
    accentColor: '#E59A3C',
    hotspots: [],
  },
];
