export type VehicleCategory = 'india' | 'upcoming';
export type BodyType = 'suv' | 'sedan' | 'sports';
export type DrivetrainFilter = 'rwd' | 'awd';

export interface VehicleModel {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: VehicleCategory;
  categoryLabel: string;
  drivetrain: DrivetrainFilter;
  drivetrainLabel: string;
  bodyType: BodyType;
  priceDisplay: string;
  priceCompact: string;
  priceLakhs: number;
  rangeKm: number;
  rangeLabel: string;
  zeroToHundred: number;
  topSpeedKmh: number;
  peakChargingKw: number;
  seating: string;
  powertrainNote: string;
  image: string;
  alt: string;
  description: string;
  features: string[];
  accentColor: 'cyan' | 'red';
  searchText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PaintFinish {
  id: string;
  name: string;
  swatch: string;
  filterCss: string;
}

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'studio',
    name: 'Signature Studio',
    swatch: '#9CA3AF',
    filterCss: 'none',
  },
  {
    id: 'stealth',
    name: 'Stealth Grey',
    swatch: '#374151',
    filterCss: 'saturate(0.35) brightness(0.86) contrast(1.08)',
  },
  {
    id: 'crimson',
    name: 'Ultra Red',
    swatch: '#C00015',
    filterCss: 'sepia(0.35) hue-rotate(-38deg) saturate(1.85) contrast(1.06)',
  },
  {
    id: 'glacier',
    name: 'Deep Glacier',
    swatch: '#3B82F6',
    filterCss: 'hue-rotate(175deg) saturate(1.2) brightness(0.95)',
  },
];

export const TESLA_MODELS: VehicleModel[] = [
  {
    id: 'model-y-rwd',
    slug: '/models/tesla-model-y-premium-rwd',
    name: 'Tesla Model Y Premium RWD',
    shortName: 'Model Y RWD',
    category: 'india',
    categoryLabel: 'India Lineup',
    drivetrain: 'rwd',
    drivetrainLabel: 'Rear-Wheel Drive',
    bodyType: 'suv',
    priceDisplay: '₹64,00,000 Est.',
    priceCompact: '₹64.0L',
    priceLakhs: 64,
    rangeKm: 533,
    rangeLabel: 'WLTP',
    zeroToHundred: 5.9,
    topSpeedKmh: 217,
    peakChargingKw: 175,
    seating: '5 Seats',
    powertrainNote: 'Single rear permanent-magnet motor · 854L rear cargo',
    image: '/images/model_y_rwd.jpg',
    alt: 'Tesla Model Y Premium RWD electric SUV in pearl white three-quarter front view inside dark studio',
    description:
      'The entry flagship for Tesla cars in India. Features a single rear-mounted permanent-magnet motor, balanced handling, 15.4-inch central touchscreen, and generous 854L rear cargo space.',
    features: [
      'Rear-Wheel Drive',
      'Panoramic Glass Roof',
      'Autopilot Standard',
      '175 kW Peak Charge',
    ],
    accentColor: 'cyan',
    searchText:
      'tesla model y premium rwd india electric suv 533 km 5 seats rear wheel drive pearl white',
  },
  {
    id: 'model-y-l-awd',
    slug: '/models/tesla-model-y-l-premium-awd',
    name: 'Tesla Model Y L Premium AWD',
    shortName: 'Model Y L AWD',
    category: 'india',
    categoryLabel: 'India Lineup',
    drivetrain: 'awd',
    drivetrainLabel: 'Dual-Motor AWD',
    bodyType: 'suv',
    priceDisplay: '₹72,00,000 Est.',
    priceCompact: '₹72.0L',
    priceLakhs: 72,
    rangeKm: 600,
    rangeLabel: 'WLTP',
    zeroToHundred: 4.8,
    topSpeedKmh: 230,
    peakChargingKw: 250,
    seating: '5 / 7 Seats',
    powertrainNote: 'Dual-motor long-wheelbase AWD · Optional 7-seat cabin',
    image: '/images/model_y_l_awd.jpg',
    alt: 'Tesla Model Y L Premium AWD electric SUV in deep crimson red three-quarter front view inside dark studio',
    description:
      'Long-wheelbase dual-motor All-Wheel Drive SUV tailored for Indian families. Delivers 600 km WLTP range, optional 7-seat versatility, adaptive air suspension, and 250 kW Supercharging.',
    features: [
      'Dual-Motor AWD',
      '7-Seat Option',
      'HEPA Bioweapon Mode',
      '250 kW Supercharging',
    ],
    accentColor: 'red',
    searchText:
      'tesla model y l premium awd india electric suv 600 km 7 seats 7-seater dual motor all wheel drive crimson',
  },
  {
    id: 'model-3',
    slug: '/models/tesla-model-3',
    name: 'Tesla Model 3',
    shortName: 'Model 3',
    category: 'upcoming',
    categoryLabel: 'Upcoming Sedan',
    drivetrain: 'rwd',
    drivetrainLabel: 'RWD / Dual AWD',
    bodyType: 'sedan',
    priceDisplay: '₹52,00,000 Est.',
    priceCompact: '₹52.0L',
    priceLakhs: 52,
    rangeKm: 629,
    rangeLabel: 'WLTP',
    zeroToHundred: 4.4,
    topSpeedKmh: 201,
    peakChargingKw: 250,
    seating: '5 Seats',
    powertrainNote: 'Ventilated seats · Rear 8-inch passenger display',
    image: '/images/model_3.jpg',
    alt: 'Tesla Model 3 electric sedan in metallic stealth grey studio view',
    description:
      'Sleek aerodynamic electric sedan with ventilated seats, rear 8-inch passenger display, and whisper-quiet 360-degree acoustic cabin.',
    features: ['Acoustic Glass', 'Rear 8" Display', 'Ventilated Seats', '250 kW Charge'],
    accentColor: 'cyan',
    searchText: 'tesla model 3 sedan 629 km 5 seats upcoming global stealth grey rwd awd',
  },
  {
    id: 'model-s',
    slug: '/models/tesla-model-s',
    name: 'Tesla Model S',
    shortName: 'Model S',
    category: 'upcoming',
    categoryLabel: 'Flagship Sedan',
    drivetrain: 'awd',
    drivetrainLabel: 'Tri-Motor AWD',
    bodyType: 'sedan',
    priceDisplay: '₹1.15 Cr Est.',
    priceCompact: '₹1.15 Cr',
    priceLakhs: 115,
    rangeKm: 652,
    rangeLabel: 'WLTP',
    zeroToHundred: 2.1,
    topSpeedKmh: 322,
    peakChargingKw: 250,
    seating: '5 Seats',
    powertrainNote: '1,020 hp Plaid powertrain · 17-inch tilting display',
    image: '/images/model_s.jpg',
    alt: 'Tesla Model S Plaid flagship electric sedan in midnight silver metallic studio view',
    description:
      'Tri-motor Plaid performance sedan delivering 1,020 hp, 0–100 km/h in 2.1 seconds, and a 17-inch cinematic tilting display.',
    features: ['1,020 hp Plaid', '322 km/h Top Speed', '17" Tilting Display', 'Tri-Motor AWD'],
    accentColor: 'cyan',
    searchText: 'tesla model s plaid flagship sedan 652 km tri motor awd 5 seats 1020 hp',
  },
  {
    id: 'model-x',
    slug: '/models/tesla-model-x',
    name: 'Tesla Model X',
    shortName: 'Model X',
    category: 'upcoming',
    categoryLabel: 'Flagship SUV',
    drivetrain: 'awd',
    drivetrainLabel: 'Dual / Tri AWD',
    bodyType: 'suv',
    priceDisplay: '₹1.25 Cr Est.',
    priceCompact: '₹1.25 Cr',
    priceLakhs: 125,
    rangeKm: 576,
    rangeLabel: 'WLTP',
    zeroToHundred: 2.6,
    topSpeedKmh: 262,
    peakChargingKw: 250,
    seating: '7 Seats',
    powertrainNote: 'Falcon-Wing doors · Panoramic windshield',
    image: '/images/model_x.jpg',
    alt: 'Tesla Model X electric SUV in obsidian black with Falcon-Wing doors raised',
    description:
      'Iconic Falcon-Wing door luxury SUV with panoramic windshield, 6 or 7-seat cabin, and 2,250 kg towing capability.',
    features: ['Falcon-Wing Doors', 'Panoramic Windshield', '2,250 kg Towing', '6 / 7 Seats'],
    accentColor: 'cyan',
    searchText: 'tesla model x falcon wing suv 576 km 7 seats 7-seater awd obsidian black',
  },
  {
    id: 'cybertruck',
    slug: '/models/tesla-cybertruck',
    name: 'Tesla Cybertruck',
    shortName: 'Cybertruck',
    category: 'upcoming',
    categoryLabel: 'All-Terrain Truck',
    drivetrain: 'awd',
    drivetrainLabel: 'Tri-Motor AWD',
    bodyType: 'suv',
    priceDisplay: '₹95,00,000 Est.',
    priceCompact: '₹95.0L',
    priceLakhs: 95,
    rangeKm: 547,
    rangeLabel: 'Est.',
    zeroToHundred: 2.7,
    topSpeedKmh: 209,
    peakChargingKw: 350,
    seating: '5 Seats',
    powertrainNote: '30X cold-rolled stainless steel exoskeleton',
    image: '/images/cybertruck.jpg',
    alt: 'Tesla Cybertruck stainless steel electric pickup truck in dark concrete studio',
    description:
      'Ultra-hard 30X cold-rolled stainless steel exoskeleton, steer-by-wire four-wheel steering, and adaptive air suspension.',
    features: ['30X Steel Exoskeleton', 'Steer-by-Wire', 'Air Suspension', '350 kW Charge'],
    accentColor: 'cyan',
    searchText: 'tesla cybertruck stainless steel pickup truck 547 km awd cyberbeast 350 kw',
  },
  {
    id: 'roadster',
    slug: '/models/tesla-roadster',
    name: 'Tesla Roadster',
    shortName: 'Roadster',
    category: 'upcoming',
    categoryLabel: 'Next-Gen Supercar',
    drivetrain: 'awd',
    drivetrainLabel: 'Tri-Motor AWD',
    bodyType: 'sports',
    priceDisplay: '₹2.10 Cr Est.',
    priceCompact: '₹2.10 Cr',
    priceLakhs: 210,
    rangeKm: 1000,
    rangeLabel: 'Est.',
    zeroToHundred: 1.9,
    topSpeedKmh: 400,
    peakChargingKw: 350,
    seating: '2+2 Seats',
    powertrainNote: 'Removable glass roof · 400+ km/h target top speed',
    image: '/images/roadster.jpg',
    alt: 'Tesla Roadster glossy crimson red electric supercar in low-angle studio view',
    description:
      'All-electric hypercar targeting 0–100 km/h in 1.9 seconds, removable glass roof, and over 400 km/h top speed.',
    features: ['1.9s 0–100 km/h', '1,000 km Range', '400+ km/h Top Speed', 'Removable Roof'],
    accentColor: 'red',
    searchText: 'tesla roadster supercar hypercar 1000 km 2+2 seats awd 1.9s 400 kmh red',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-price',
    question: 'What is the expected price of Tesla Model Y in India?',
    answer:
      'The Tesla Model Y Premium RWD is estimated around ₹64,00,000 (ex-showroom), while the Model Y L Premium AWD is estimated near ₹72,00,000 depending on CBU import duties and local assembly incentives.',
  },
  {
    id: 'faq-charging',
    question: 'How can I charge a Tesla car in India?',
    answer:
      'Tesla vehicles in India use the universal CCS2 connector, making them compatible with both Tesla V4 Superchargers (up to 250 kW) and existing Indian highway DC fast chargers, plus 11 kW AC Wall Connectors at home.',
  },
  {
    id: 'faq-difference',
    question:
      'What is the difference between Model Y Premium RWD and Model Y L Premium AWD?',
    answer:
      'Model Y Premium RWD offers 533 km WLTP range with a single rear motor and 5 seats. Model Y L Premium AWD upgrades to dual-motor All-Wheel Drive, 600 km WLTP range, 4.8-second acceleration, and an optional 7-seat layout.',
  },
  {
    id: 'faq-availability',
    question:
      'Are Model 3, Model S, Model X, Cybertruck, and Roadster available in India?',
    answer:
      'Those five models are currently part of Tesla’s global lineup and are listed in our Upcoming & Global section for comparison. India launch timelines depend on right-hand-drive homologation and local showroom rollout.',
  },
];

export const MARQUEE_ITEMS = [
  { name: 'Model Y Premium RWD', spec: '533 km WLTP' },
  { name: 'Model Y L Premium AWD', spec: '600 km WLTP' },
  { name: 'Model 3', spec: '629 km WLTP' },
  { name: 'Model S Plaid', spec: '2.1s 0–100' },
  { name: 'Model X', spec: 'Falcon-Wing AWD' },
  { name: 'Cybertruck', spec: 'Stainless Exoskeleton' },
  { name: 'Roadster', spec: '1,000 km Est.' },
  { name: 'V4 Supercharger', spec: '250 kW DC' },
];
