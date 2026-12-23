export type CategoryId =
  | 'all'
  | 'mirrorless-bodies'
  | 'lenses'
  | 'cinema-video'
  | 'drones-gimbals'
  | 'lighting-audio'
  | 'accessories'
  | 'pre-owned';

export type Condition = 'Brand New' | 'Certified Pre-Owned';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'all' | 'pre-owned'>;
  categoryLabel: string;
  condition: Condition;
  specLine: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  imageMode: 'cutout' | 'editorial';
  imagePosition?: string;
  stockNote: string;
  summary: string;
  specs: ProductSpec[];
  included: string[];
  warranty: string;
}

export interface CategoryCardItem {
  id: Exclude<CategoryId, 'all' | 'pre-owned'>;
  title: string;
  subtitle: string;
  image: string;
  imageMode: 'cutout' | 'editorial';
}

export const HERO_IMAGE =
  '/assets/aistudio/_______________________Don_t_forget_to_follow_and_like_37142aec.jpeg';

export const TRADE_IN_IMAGE =
  '/assets/aistudio/284712007689777068_84807dac.jpeg';

export const CATEGORIES: CategoryCardItem[] = [
  {
    id: 'mirrorless-bodies',
    title: 'Mirrorless Bodies',
    subtitle: 'Full-frame & hybrid',
    image: '/assets/aistudio/317433473730070912_1a006be7.jpeg',
    imageMode: 'cutout',
  },
  {
    id: 'lenses',
    title: 'Lenses',
    subtitle: 'Primes & telephoto zooms',
    image: '/assets/aistudio/Beauty_at_it_s_best_bc3f7826.jpeg',
    imageMode: 'cutout',
  },
  {
    id: 'cinema-video',
    title: 'Cinema & Video',
    subtitle: 'Camcorders & field rigs',
    image: '/assets/aistudio/493355334182574601_aa9f0c15.jpeg',
    imageMode: 'cutout',
  },
  {
    id: 'drones-gimbals',
    title: 'Drones & Gimbals',
    subtitle: '3-axis stabilization',
    image: '/assets/aistudio/799318633909004753_9ae0d715.jpeg',
    imageMode: 'editorial',
  },
  {
    id: 'lighting-audio',
    title: 'Lighting & Audio',
    subtitle: 'Wireless mics & links',
    image: '/assets/aistudio/_______________________Don_t_forget_to_follow_and_like_37142aec.jpeg',
    imageMode: 'editorial',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    subtitle: 'Cages, monitors & support',
    image: '/assets/aistudio/469570698645036723_36fc9029.jpeg',
    imageMode: 'editorial',
  },
];

export const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Gear' },
  { id: 'mirrorless-bodies', label: 'Bodies' },
  { id: 'lenses', label: 'Lenses' },
  { id: 'cinema-video', label: 'Cinema & Video' },
  { id: 'drones-gimbals', label: 'Drones & Gimbals' },
  { id: 'lighting-audio', label: 'Lighting & Audio' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'pre-owned', label: 'Pre-Owned' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'canon-5d-iv-kit',
    name: 'Canon EOS 5D Mark IV + 24-105mm f/4L II',
    brand: 'Canon',
    category: 'mirrorless-bodies',
    categoryLabel: 'Camera Body Kit',
    condition: 'Certified Pre-Owned',
    specLine: '30.4MP Full-Frame · Dual Pixel AF · 4K30',
    price: 2850000,
    compareAtPrice: 3150000,
    image: '/assets/aistudio/317433473730070912_1a006be7.jpeg',
    imageMode: 'cutout',
    stockNote: 'In stock at Ikeja store',
    summary:
      'Clean wedding and commercial workhorse paired with the weather-sealed EF 24-105mm f/4L IS II USM. Shutter count inspected and sensor cleaned on arrival.',
    specs: [
      { label: 'Sensor', value: '30.4MP Full-Frame CMOS (DIGIC 6+)' },
      { label: 'Lens Mount', value: 'Canon EF (24-105mm f/4L II included)' },
      { label: 'Video', value: 'DCI 4K up to 30p, 1080p up to 60p' },
      { label: 'Autofocus', value: '61-point AF / Dual Pixel CMOS AF' },
      { label: 'Card Slots', value: '1× CompactFlash, 1× SD/SDHC/SDXC' },
      { label: 'Condition Grade', value: 'Grade A (Low shutter, clean glass)' },
    ],
    included: [
      'Canon EOS 5D Mark IV Body',
      'EF 24-105mm f/4L IS II USM Lens + Hood',
      'Original LP-E6N Battery & LC-E6 Charger',
      'Wide Canon Neck Strap & Body/Lens Caps',
    ],
    warranty: '6-month opssyimages hardware warranty',
  },
  {
    id: 'canon-ef-70-200-ii',
    name: 'Canon EF 70-200mm f/2.8L IS II USM',
    brand: 'Canon',
    category: 'lenses',
    categoryLabel: 'Telephoto Lens',
    condition: 'Certified Pre-Owned',
    specLine: 'f/2.8 Constant · 4-Stop Optical IS · EF Mount',
    price: 2150000,
    compareAtPrice: 2450000,
    image: '/assets/aistudio/Beauty_at_it_s_best_bc3f7826.jpeg',
    imageMode: 'cutout',
    stockNote: 'Ready for pickup',
    summary:
      'Sharp corner-to-corner telephoto zoom built for events, portraits, and sports. Smooth zoom ring, zero fungus or haze, accurate IS locking.',
    specs: [
      { label: 'Focal Length', value: '70–200mm' },
      { label: 'Max Aperture', value: 'f/2.8 constant across zoom range' },
      { label: 'Stabilization', value: '4-stop Optical IS (Mode 1 & 2)' },
      { label: 'Filter Thread', value: '77mm' },
      { label: 'Minimum Focus', value: '1.2m (3.94 ft)' },
      { label: 'Condition Grade', value: 'Grade A (Clean barrel, zero haze)' },
    ],
    included: [
      'Canon EF 70-200mm f/2.8L IS II USM',
      'ET-87 Lens Hood & Tripod Collar',
      'Front & Rear Canon Caps',
      'Padded Carry Pouch',
    ],
    warranty: '6-month opssyimages optical & AF warranty',
  },
  {
    id: 'sony-pxw-z150',
    name: 'Sony PXW-Z150 4K XDCAM Camcorder',
    brand: 'Sony',
    category: 'cinema-video',
    categoryLabel: 'Broadcast Camcorder',
    condition: 'Certified Pre-Owned',
    specLine: '1.0" Stacked CMOS · 20× Clear Zoom · Dual XLR',
    price: 3950000,
    compareAtPrice: 4300000,
    image: '/assets/aistudio/493355334182574601_aa9f0c15.jpeg',
    imageMode: 'cutout',
    stockNote: '1 unit available',
    summary:
      'Run-and-gun broadcast camcorder with built-in ND filters, dual XLR audio inputs, and 3G-SDI output. Built for live church production, documentaries, and event teams.',
    specs: [
      { label: 'Sensor', value: '1.0-type Stacked Exmor RS CMOS' },
      { label: 'Recording', value: '4K QFHD (3840×2160) XAVC Long / 120fps FHD' },
      { label: 'Lens', value: '12× Optical / 24× Clear Image Zoom' },
      { label: 'ND Filters', value: 'Built-in 4-position mechanical ND' },
      { label: 'Outputs', value: '3G-SDI, HDMI, Dual SDXC Relay' },
      { label: 'Audio', value: 'Dual 3-pin XLR with +48V Phantom' },
    ],
    included: [
      'Sony PXW-Z150 Camcorder & Lens Hood',
      'NP-F970 Battery & AC Adapter/Charger',
      'Shotgun Microphone & Foam Windscreen',
      'Large Eyecup & Carry Handle',
    ],
    warranty: '6-month opssyimages hardware warranty',
  },
  {
    id: 'meike-12mm-f28',
    name: 'Meike 12mm f/2.8 Ultra-Wide Lens',
    brand: 'Meike',
    category: 'lenses',
    categoryLabel: 'Prime Lens',
    condition: 'Brand New',
    specLine: 'Multi-Coated Optics · 72mm Thread · Manual Focus',
    price: 340000,
    image: '/assets/aistudio/284712007689777068_84807dac.jpeg',
    imageMode: 'editorial',
    imagePosition: 'object-center',
    stockNote: 'In stock — E / RF / X mounts',
    summary:
      'All-metal wide-angle rectilinear prime for architecture, real estate, tight studio interiors, and wide handheld video. Low distortion with crisp corner control.',
    specs: [
      { label: 'Focal Length', value: '12mm Ultra-Wide (APS-C)' },
      { label: 'Aperture Range', value: 'f/2.8 – f/22 (9 blades)' },
      { label: 'Construction', value: '12 elements in 10 groups, multi-coated' },
      { label: 'Filter Thread', value: '72mm front thread' },
      { label: 'Closest Focus', value: '0.1m (0.33 ft)' },
      { label: 'Build', value: 'Anodized aluminum barrel' },
    ],
    included: [
      'Meike 12mm f/2.8 Lens',
      'Petal Lens Hood',
      'Front & Rear Metal/Plastic Caps',
      'Drawstring Pouch & Microfiber Cloth',
    ],
    warranty: '12-month manufacturer warranty',
  },
  {
    id: 'dji-rs4-sony-combo',
    name: 'DJI RS 4 Gimbal Stabilizer',
    brand: 'DJI',
    category: 'drones-gimbals',
    categoryLabel: '3-Axis Gimbal',
    condition: 'Brand New',
    specLine: '3kg Payload · Native Vertical · Automated Locks',
    price: 980000,
    compareAtPrice: 1080000,
    image: '/assets/aistudio/799318633909004753_9ae0d715.jpeg',
    imageMode: 'editorial',
    imagePosition: 'object-bottom',
    stockNote: 'In stock at Ikeja store',
    summary:
      'Next-generation handheld stabilizer supporting heavy mirrorless + G-Master setups with second-generation native vertical shooting and Bluetooth shutter control.',
    specs: [
      { label: 'Max Payload', value: '3.0 kg (6.6 lbs)' },
      { label: 'Vertical Mode', value: 'Native 2nd-gen quick-switch plate' },
      { label: 'Battery Runtime', value: 'Up to 12 hours (BG21 grip)' },
      { label: 'Axis Locks', value: 'Automated 2nd-gen 3-axis locks' },
      { label: 'Control', value: 'Dual-mode Bluetooth & RSA port' },
      { label: 'Weight', value: '1.07 kg (gimbal body only)' },
    ],
    included: [
      'DJI RS 4 Gimbal & BG21 Battery Grip',
      'Quick-Release Plate (Arca-Swiss / Manfrotto)',
      'Extended Grip Tripod & Lens Support',
      'USB-C Multi-Camera Control Cables',
    ],
    warranty: '12-month official warranty',
  },
  {
    id: 'dji-ronin-sc2-rig',
    name: 'DJI Ronin-SC2 Pro Stabilizer',
    brand: 'DJI',
    category: 'drones-gimbals',
    categoryLabel: 'Foldable Gimbal',
    condition: 'Certified Pre-Owned',
    specLine: 'Foldable Carbon Design · 14h Battery · 3kg Load',
    price: 620000,
    compareAtPrice: 710000,
    image: '/assets/aistudio/978266350284579188_055b2abe.jpeg',
    imageMode: 'editorial',
    imagePosition: 'object-center',
    stockNote: 'Tested with DSLR & mirrorless',
    summary:
      'Compact foldable 3-axis stabilizer built for solo shooters switching between tripod and gimbal shots. Motor balance, joystick, and OLED menu fully tested.',
    specs: [
      { label: 'Max Payload', value: '3.0 kg tested payload' },
      { label: 'Stabilization', value: 'Titan algorithm + SuperSmooth mode' },
      { label: 'Display', value: '1-inch built-in OLED parameter screen' },
      { label: 'Battery Life', value: 'Up to 14 hours (18W fast charge)' },
      { label: 'Folded Size', value: '260 × 210 × 75 mm' },
      { label: 'Condition Grade', value: 'Grade A- (Minor plate marks, clean motors)' },
    ],
    included: [
      'DJI Ronin-SC2 Gimbal',
      'Extended Grip Mini Tripod',
      'Quick-Release Plate & Camera Riser',
      'USB-C Charging & Control Cable Set',
    ],
    warranty: '6-month opssyimages hardware warranty',
  },
  {
    id: 'godox-movelink-rig',
    name: 'Godox MoveLink II Dual Wireless Mic',
    brand: 'Godox',
    category: 'lighting-audio',
    categoryLabel: 'Wireless Audio',
    condition: 'Brand New',
    specLine: '2.4GHz Dual TX · 100m Range · Charging Case',
    price: 185000,
    image: '/assets/aistudio/_______________________Don_t_forget_to_follow_and_like_37142aec.jpeg',
    imageMode: 'editorial',
    imagePosition: 'object-center',
    stockNote: 'Sealed box in stock',
    summary:
      'Compact dual-channel clip-on wireless microphone system tailored for interviews, weddings, and run-and-gun camera rigs. Charges both transmitters and receiver inside one case.',
    specs: [
      { label: 'Transmission', value: '2.4 GHz digital frequency-hopping' },
      { label: 'Channels', value: 'Dual-channel (2 TX + 1 RX)' },
      { label: 'Operating Range', value: 'Up to 100m line of sight' },
      { label: 'Battery Runtime', value: '8–10 hours per unit + case recharges' },
      { label: 'Audio Output', value: '3.5mm TRS/TRRS with headphone monitor' },
      { label: 'Extras', value: 'In-built omni mic + lavalier input' },
    ],
    included: [
      '2× Transmitters & 1× Receiver',
      'Portable Charging Case',
      '2× Omnidirectional Lavalier Mics',
      '3.5mm TRS & TRRS Camera Cables + Windmuffs',
    ],
    warranty: '12-month manufacturer warranty',
  },
  {
    id: 'hollyland-mars-kit',
    name: 'Hollyland Wireless Video & Monitor Kit',
    brand: 'Hollyland',
    category: 'lighting-audio',
    categoryLabel: 'Video Transmission',
    condition: 'Brand New',
    specLine: '1080p60 HDMI/SDI · 400ft Range · Low Latency',
    price: 740000,
    compareAtPrice: 820000,
    image: '/assets/aistudio/Make_awesome_films_with_these_tools_4db4b5d4.jpeg',
    imageMode: 'editorial',
    imagePosition: 'object-center',
    stockNote: 'Available for studio pickup',
    summary:
      'Complete client-monitoring transmission pair for gimbals and production rigs. Streams clean 1080p60 video to director monitors and up to 4 mobile devices simultaneously.',
    specs: [
      { label: 'Range', value: '400 ft (120m) line of sight' },
      { label: 'Resolution', value: 'Up to 1080p60 over HDMI & 3G-SDI' },
      { label: 'Latency', value: '0.08s ultra-low delay' },
      { label: 'App Support', value: 'Up to 4 iOS/Android monitoring screens' },
      { label: 'Power Options', value: 'NP-F battery plate, DC, or USB-C' },
      { label: 'Build', value: 'Cold-shoe mounted aluminum chassis' },
    ],
    included: [
      'Transmitter & Receiver Pair',
      '5× High-Gain Dual Antennas',
      'Cold-Shoe Mounts & Expansion Bracket',
      'DC Power Adapter & User Manual',
    ],
    warranty: '12-month manufacturer warranty',
  },
  {
    id: 'smallrig-shogun-rig',
    name: 'SmallRig Cinema Cage + 4K Monitor Rig',
    brand: 'SmallRig',
    category: 'accessories',
    categoryLabel: 'Rig & Monitoring',
    condition: 'Brand New',
    specLine: 'Modular 15mm Rails · Top Handle · HDMI Clamp',
    price: 1180000,
    image: '/assets/aistudio/469570698645036723_36fc9029.jpeg',
    imageMode: 'editorial',
    imagePosition: 'object-center',
    stockNote: 'Built to order in store',
    summary:
      'Production-ready cage bundle featuring top handle, 15mm rod baseplate, cable lock clamp, and high-brightness 4K HDMI monitor mount for handheld and tripod shoots.',
    specs: [
      { label: 'Compatibility', value: 'Sony Alpha a7 / FX3 / a7S III cages' },
      { label: 'Support System', value: 'Dual 15mm carbon rod baseplate' },
      { label: 'Top Handle', value: 'NATO quick-release cheese handle' },
      { label: 'Monitor Output', value: '4K HDMI loop-through w/ waveform' },
      { label: 'Mounting Threads', value: '1/4"-20, 3/8"-16 ARRI locating holes' },
      { label: 'Material', value: 'CNC aluminum alloy matte black' },
    ],
    included: [
      'Full Camera Cage & Cable Clamp',
      'NATO Top Handle & Monitor Mount',
      '15mm Dual Rod Rail System',
      'High-Speed Right-Angle HDMI Cable',
    ],
    warranty: '12-month accessory warranty',
  },
];

export const TRUST_ITEMS = [
  {
    id: 'tested',
    title: 'Tested Hardware',
    subtitle: 'Shutter, AF & sensor verified',
  },
  {
    id: 'warranty',
    title: 'Genuine Warranty',
    subtitle: 'Serial-tracked store coverage',
  },
  {
    id: 'dispatch',
    title: 'Lagos Same-Day Dispatch',
    subtitle: 'Courier delivery & Ikeja pickup',
  },
  {
    id: 'tradein',
    title: 'Trade-In & Upgrades',
    subtitle: 'Swap bodies & lenses in store',
  },
] as const;
