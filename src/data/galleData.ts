import { ArrivalMode, Itinerary, Listing, MapPin } from '../types';

const img = (file: string) =>
  `${import.meta.env.BASE_URL}src/assets/images/${file}`;

export const IMAGES = {
  // Real Wikimedia Commons photographs of Galle & Sri Lankan cuisine
  lighthouseReal: img('galle_lighthouse_real.jpg'),
  oldGateReal: img('old_gate_galle_real.jpg'),
  clockTowerReal: img('galle_fort_main_gate.jpg'),
  dutchChurchReal: img('dutch_reformed_church_real.jpg'),
  dutchChurchYardReal: img('dutch_church_yard_real.jpg'),
  maritimeMuseumReal: img('maritime_interior_real.jpg'),
  unawatunaReal: img('unawatuna_beach_real.jpg'),
  jungleBeachReal: img('jungle_beach_real.jpg'),
  flagRockReal: img('flag_rock_bastion_real.jpg'),
  galleSunsetReal: img('galle_sunset_real.jpg'),
  amangallaReal: img('amangalla_facade_real.jpg'),
  rampartHotelReal: img('rampart_inn_real.jpg'),
  peacePagodaReal: img('peace_pagoda_real.jpg'),
  cricketStadiumReal: img('cricket_stadium_real.jpg'),
  koggalaLakeReal: img('koggala_lake_real.jpg'),
  dalawellaBeachReal: img('dalawella_beach_real.jpg'),
  eggHoppersReal: img('egg_hoppers_real.jpg'),
  riceAndCurryReal: img('rice_and_curry_real.jpg'),
  vadaiReal: img('vadai_street_food_real.jpg'),
  // Existing courtyard & crab curry photos
  fortPrinters: img('hotel_fort_printers_1797912135393.jpg'),
  crabCurry: img('food_crab_curry_1797912136534.jpg'),
  // Cinematic hero aerial sunset photograph
  heroAerial: img('galle_hero_lighthouse_1797912134664.jpg'),
  // Keep lighthouse hero shortcut
  lighthouse: img('galle_lighthouse_real.jpg'),
} as const;

export const ARRIVAL_MODES: ArrivalMode[] = [
  {
    id: 'train',
    label: 'Train',
    description:
      'Coastal Line trains arrive at Galle Railway Station, 400 m from Fort Main Gate (6 min walk).',
  },
  {
    id: 'road',
    label: 'Expressway',
    description:
      'Take the Southern Expressway to Pinnaduwa Exit (14 min drive) or express buses to Galle Central.',
  },
  {
    id: 'local',
    label: 'Car / Tuk-Tuk',
    description:
      'Direct scenic transfers from Colombo (2 hrs), Mirissa (45 min), and Unawatuna (15 min).',
  },
];

export const MAP_PINS: MapPin[] = [
  {
    id: 'galle-fort',
    number: 1,
    label: 'Galle Fort',
    color: '#134E4A',
    title: 'Galle Fort Main Gate',
    meta: 'UNESCO Walled Town · Open 24h',
    description:
      'Walkable 16th-century fortified town with coral-stone ramparts, boutiques, galleries, and cafés.',
    listingId: 'galle-fort',
    mapQuery: 'Galle Fort Main Gate, Galle, Sri Lanka',
    lat: 6.0268,
    lng: 80.2170,
    zoom: 16,
  },
  {
    id: 'galle-lighthouse',
    number: 2,
    label: 'Lighthouse',
    color: '#9A4D2A',
    title: 'Galle Lighthouse',
    meta: 'Utrecht Bastion · Free entry',
    description:
      'Iconic 1939 coastal light station overlooking coconut palms and the Indian Ocean.',
    listingId: 'galle-lighthouse',
    mapQuery: 'Galle Lighthouse, Galle Fort, Sri Lanka',
    lat: 6.0247,
    lng: 80.2194,
    zoom: 17,
  },
  {
    id: 'dutch-reformed-church',
    number: 3,
    label: 'Dutch Church',
    color: '#D95D39',
    title: 'Dutch Reformed Church',
    meta: 'Church Street · Free entry',
    description:
      'Historic 1755 Groote Kerk known for carved floor gravestones and a baroque white gable.',
    listingId: 'dutch-reformed-church',
    mapQuery: 'Dutch Reformed Church, Galle Fort, Sri Lanka',
    lat: 6.0273,
    lng: 80.2178,
    zoom: 17,
  },
  {
    id: 'maritime-museum',
    number: 4,
    label: 'Museum',
    color: '#134E4A',
    title: 'National Maritime Museum',
    meta: "Queen's St · LKR 1,500",
    description:
      '1671 Dutch East India warehouse exhibiting southern Sri Lankan coastal heritage.',
    listingId: 'maritime-museum',
    mapQuery: 'National Maritime Museum, Galle Fort, Sri Lanka',
    lat: 6.0285,
    lng: 80.2176,
    zoom: 17,
  },
  {
    id: 'flag-rock-bastion',
    number: 5,
    label: 'Flag Rock',
    color: '#D95D39',
    title: 'Flag Rock Bastion',
    meta: 'Southern Rampart · Sunset Spot',
    description:
      'Galle Fort’s favorite cliffside bastion for golden-hour ocean views and street snacks.',
    listingId: 'flag-rock-bastion',
    mapQuery: 'Flag Rock Bastion, Galle Fort, Sri Lanka',
    lat: 6.0235,
    lng: 80.2176,
    zoom: 17,
  },
  {
    id: 'unawatuna-bay',
    number: 6,
    label: 'Unawatuna',
    color: '#9A4D2A',
    title: 'Unawatuna Bay',
    meta: '15 min south · Free entry',
    description:
      'Reef-sheltered golden crescent beach ideal for calm swimming and snorkelling.',
    listingId: 'unawatuna-bay',
    mapQuery: 'Unawatuna Beach, Galle, Sri Lanka',
    lat: 6.0094,
    lng: 80.2498,
    zoom: 15,
  },
  {
    id: 'japanese-peace-pagoda',
    number: 7,
    label: 'Peace Pagoda',
    color: '#134E4A',
    title: 'Japanese Peace Pagoda',
    meta: 'Rumassala Hill · Free entry',
    description:
      'Gleaming white hilltop stupa overlooking Galle Bay and Unawatuna coastline.',
    listingId: 'japanese-peace-pagoda',
    mapQuery: 'Japanese Peace Pagoda, Rumassala, Unawatuna, Sri Lanka',
    lat: 6.0170,
    lng: 80.2389,
    zoom: 16,
  },
  {
    id: 'dalawella-beach',
    number: 8,
    label: 'Dalawella',
    color: '#9A4D2A',
    title: 'Dalawella Beach',
    meta: '20 min south · Sea turtles',
    description:
      'Golden reef lagoon famous for wild sea turtles, palm swings, and sunset reflections.',
    listingId: 'dalawella-beach',
    mapQuery: 'Dalawella Beach, Unawatuna, Sri Lanka',
    lat: 6.0029,
    lng: 80.2647,
    zoom: 16,
  },
  {
    id: 'galle-cricket-stadium',
    number: 9,
    label: 'Cricket Stadium',
    color: '#134E4A',
    title: 'Galle International Stadium',
    meta: 'Beside Main Gate · Iconic ground',
    description:
      'World-famous Test cricket arena framed directly beneath the historic fort ramparts.',
    listingId: 'galle-cricket-stadium',
    mapQuery: 'Galle International Cricket Stadium, Galle, Sri Lanka',
    lat: 6.0315,
    lng: 80.2159,
    zoom: 16,
  },
  {
    id: 'koggala-lake',
    number: 10,
    label: 'Koggala Lake',
    color: '#9A4D2A',
    title: 'Koggala Lake',
    meta: '30 min east · Boat safaris',
    description:
      'Expansive coastal lagoon dotted with mangrove islets and traditional cinnamon gardens.',
    listingId: 'koggala-lake',
    mapQuery: 'Koggala Lake, Koggala, Sri Lanka',
    lat: 5.9936,
    lng: 80.3264,
    zoom: 13,
  },
];

export const LISTINGS: Listing[] = [
  // =========================================================================
  // HOTELS & STAYS (4)
  // =========================================================================
  {
    id: 'fort-printers-heritage',
    category: 'stays',
    name: 'Fort Printers Heritage',
    subtitle: 'Pedlar St · 6 min walk · Pool, Wi-Fi, Transfer',
    locationLabel: 'Pedlar St · 6 min walk',
    streetAddress: '39 Pedlar Street, Galle Fort',
    image: IMAGES.fortPrinters,
    imageAlt: 'Courtyard pool at Fort Printers Heritage in Galle Fort',
    primaryMeta: '4.8 ★',
    footerLeft: '$165–$240',
    rating: 4.8,
    reviewCount: 142,
    featuredOnHome: true,
    mapQuery: 'The Fort Printers, Pedlar Street, Galle Fort, Sri Lanka',
    lat: 6.0266,
    lng: 80.2175,
    stars: 4,
    stayPriceTier: 'boutique',
    facilities: ['pool', 'wifi', 'transfer'],
    about:
      'Restored 18th-century printing house on quiet Pedlar Street, 6 minutes on foot from Galle Fort Main Gate with tranquil courtyard suites and airport transfer options.',
    facts: [
      { label: 'Rating', value: '4.8 ★ (142)' },
      { label: 'Rate', value: '$165–$240 / night' },
      { label: 'From Main Gate', value: '6 min walk (520 m)' },
      { label: 'Desk Hours', value: '07:00–22:00', accent: 'primary' },
    ],
    gallery: [
      {
        src: IMAGES.fortPrinters,
        alt: 'Courtyard plunge pool at Fort Printers Heritage',
        caption: 'Inner courtyard and plunge pool, Pedlar Street.',
        attribution: 'Galle Heritage Archive',
      },
      {
        src: IMAGES.amangallaReal,
        alt: 'Historic colonial facade along nearby Church Street',
        caption: 'Dutch-period heritage architecture minutes away on Church Street.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.riceAndCurryReal,
        alt: 'Traditional Sri Lankan rice and curry lunch',
        caption: 'Local southern spice curries served for courtyard lunch.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '520 m walk',
    review: {
      rating: '4.8 / 5.0',
      quote:
        '"An easy stroll from the train station inside the fort walls. Cool stone rooms and an unhurried courtyard lunch."',
      author: 'M. Lindqvist',
    },
    enquiryTopic: 'Heritage stays',
  },
  {
    id: 'amangalla-verandah',
    category: 'stays',
    name: 'Amangalla Verandah',
    subtitle: 'Church St · 4 min walk · Pool, Spa, Transfer',
    locationLabel: 'Church St · 4 min walk',
    streetAddress: '10 Church Street, Galle Fort',
    image: IMAGES.amangallaReal,
    imageAlt: 'Historic whitewashed colonial facade of Amangalla in Galle Fort',
    primaryMeta: '4.9 ★',
    footerLeft: '$520–$780',
    rating: 4.9,
    reviewCount: 218,
    featuredOnHome: true,
    mapQuery: 'Amangalla, Church Street, Galle Fort, Sri Lanka',
    lat: 6.0270,
    lng: 80.2179,
    stars: 5,
    stayPriceTier: 'luxury',
    facilities: ['pool', 'wifi', 'transfer'],
    about:
      'Set opposite the Dutch Reformed Church, Amangalla occupies the 1684 New Oriental Hotel building with wide teak verandahs, tall sash windows, and afternoon tea service.',
    facts: [
      { label: 'Rating', value: '4.9 ★ (218)' },
      { label: 'Rate', value: '$520–$780 / night' },
      { label: 'From Main Gate', value: '4 min walk (350 m)' },
      { label: 'Desk Hours', value: 'Open 24h', accent: 'primary' },
    ],
    gallery: [
      {
        src: IMAGES.amangallaReal,
        alt: 'Amangalla hotel colonial facade in Galle Fort',
        caption: 'Historic 1684 New Oriental Hotel facade on Church Street.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.dutchChurchReal,
        alt: 'Dutch Reformed Church across Church Street',
        caption: 'Dutch Reformed Church directly opposite the front steps.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
      {
        src: IMAGES.dutchChurchYardReal,
        alt: 'Tranquil courtyard beside the Dutch Reformed Church',
        caption: 'Quiet coral-stone lanes and historic gardens nearby.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '350 m walk',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"The quietest verandah inside the ramparts. Steps away from Church Street cafés and the Dutch Reformed Church."',
      author: 'R. Senanayake',
    },
    enquiryTopic: 'Heritage stays',
  },
  {
    id: 'thaproban-cove-house',
    category: 'stays',
    name: 'Thaproban Cove House',
    subtitle: 'Unawatuna Bay · 15 min drive · Beach, Wi-Fi',
    locationLabel: 'Unawatuna · 15 min drive',
    streetAddress: 'Yaddehimulla Road, Unawatuna Bay',
    image: IMAGES.unawatunaReal,
    imageAlt: 'Golden sands and turquoise water at Unawatuna Bay',
    primaryMeta: '4.5 ★',
    footerLeft: '$95–$145',
    rating: 4.5,
    reviewCount: 96,
    featuredOnHome: true,
    mapQuery: 'Unawatuna Beach, Yaddehimulla Road, Galle, Sri Lanka',
    lat: 6.0094,
    lng: 80.2498,
    stars: 3,
    stayPriceTier: 'mid',
    facilities: ['wifi', 'beach'],
    about:
      'Relaxed timber-decked guesthouse directly on the calm western arc of Unawatuna Bay. Step straight from the breakfast terrace onto reef-protected swimming sands.',
    facts: [
      { label: 'Rating', value: '4.5 ★ (96)' },
      { label: 'Rate', value: '$95–$145 / night' },
      { label: 'From Galle Town', value: '15 min drive (5.4 km)' },
      { label: 'Check-in', value: '14:00–21:00', accent: 'primary' },
    ],
    gallery: [
      {
        src: IMAGES.unawatunaReal,
        alt: 'Main crescent beach of Unawatuna Bay',
        caption: 'Calm swimming conditions steps from the guesthouse.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.jungleBeachReal,
        alt: 'Sheltered emerald waters of Jungle Beach nearby',
        caption: 'Jungle Beach cove is a short walk over the headland.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.crabCurry,
        alt: 'Southern Sri Lankan seafood dinner',
        caption: 'Fresh line-caught fish and crab curry served nightly.',
        attribution: 'Galle Culinary Guild',
      },
    ],
    routeDistance: '5.4 km drive',
    review: {
      rating: '4.5 / 5.0',
      quote:
        '"Quick tuk-tuk ride from Galle Fort and calm turquoise water right in front of our deck before breakfast."',
      author: 'C. Henderson',
    },
    enquiryTopic: 'Heritage stays',
  },
  {
    id: 'rampart-bastion-inn',
    category: 'stays',
    name: 'Rampart Bastion Inn',
    subtitle: 'Rampart St · 8 min walk · Wi-Fi, Transfer',
    locationLabel: 'Rampart St · 8 min walk',
    streetAddress: 'Rampart Street, Galle Fort',
    image: IMAGES.rampartHotelReal,
    imageAlt: 'Whitewashed heritage villa of Rampart Hotel in Galle Fort',
    primaryMeta: '4.7 ★',
    footerLeft: '$155–$210',
    rating: 4.7,
    reviewCount: 114,
    featuredOnHome: false,
    mapQuery: 'Rampart Street, Galle Fort, Sri Lanka',
    lat: 6.0252,
    lng: 80.2156,
    stars: 4,
    stayPriceTier: 'boutique',
    facilities: ['wifi', 'transfer'],
    about:
      'Charming heritage townhouse perched beside the coral-stone southern ramparts with ocean breezes, coconut-shaded verandah views, and optional station or airport transfers.',
    facts: [
      { label: 'Rating', value: '4.7 ★ (114)' },
      { label: 'Rate', value: '$155–$210 / night' },
      { label: 'From Main Gate', value: '8 min walk (680 m)' },
      { label: 'Desk Hours', value: '06:30–22:00', accent: 'primary' },
    ],
    gallery: [
      {
        src: IMAGES.rampartHotelReal,
        alt: 'Whitewashed heritage hotel along Galle Fort ramparts',
        caption: 'Classic whitewashed Galle Fort villa facing the rampart lawn.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Sunset silhouette along the Fort ramparts',
        caption: 'Evening sunset strolls along the bastion wall right outside.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.lighthouseReal,
        alt: 'Galle Lighthouse along the southern rampart',
        caption: 'Five-minute walk along the sea wall to Galle Lighthouse.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '680 m walk',
    review: {
      rating: '4.7 / 5.0',
      quote:
        '"Hearing the Indian Ocean break against the fort wall all night is unforgettable. Warm hosts and great breakfast."',
      author: 'D. Takahashi',
    },
    enquiryTopic: 'Heritage stays',
  },

  // =========================================================================
  // LOCATIONS & ATTRACTIONS (7)
  // =========================================================================
  {
    id: 'galle-fort',
    category: 'attractions',
    name: 'Galle Fort',
    subtitle: 'Free entry · Open 24h',
    locationLabel: '6 min from Station',
    streetAddress: 'Main Gate, Galle Fort',
    image: IMAGES.oldGateReal,
    imageAlt: 'Historic Old Gate archway and crest of Galle Fort',
    primaryMeta: 'Heritage',
    footerLeft: '6 min from Station',
    featuredOnHome: false,
    mapQuery: 'Galle Fort, Galle, Sri Lanka',
    lat: 6.0268,
    lng: 80.2170,
    attractionType: 'heritage',
    fee: 'free',
    openNow: true,
    about:
      'Founded by the Portuguese in 1588 and extensively fortified by the Dutch from 1649, Galle Fort is a living UNESCO World Heritage walled town lined with coral-stone houses, museums, and sea-facing bastions.',
    facts: [
      { label: 'Entry Fee', value: 'Free entry' },
      { label: 'Hours', value: 'Open 24h', accent: 'primary' },
      { label: 'From Station', value: '6 min walk (400 m)' },
      { label: 'Era', value: '16th–17th century' },
    ],
    gallery: [
      {
        src: IMAGES.oldGateReal,
        alt: 'Carved coat of arms above the historic Old Gate of Galle Fort',
        caption: 'Historic Old Gate bearing the British & Dutch inscriptions.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.clockTowerReal,
        alt: 'Galle Fort Clock Tower at the northern rampart',
        caption: 'The 1883 coral-stone Clock Tower welcoming visitors near Main Gate.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Sunset promenade along Galle Fort ramparts',
        caption: 'Evening golden-hour walk along the coral-stone bastion walls.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '400 m walk',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"Start at Main Gate before 9 am to have the stone ramparts almost entirely to yourself with cool sea breezes."',
      author: 'A. Perera',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'galle-lighthouse',
    category: 'attractions',
    name: 'Galle Lighthouse',
    subtitle: 'Free entry · 06:00–20:00',
    locationLabel: 'Utrecht Bastion',
    streetAddress: 'Utrecht Bastion, Galle Fort',
    image: IMAGES.lighthouseReal,
    imageAlt: 'Whitewashed Galle Lighthouse tower framed by coconut palms',
    primaryMeta: 'Heritage',
    footerLeft: 'Utrecht Bastion',
    featuredOnHome: false,
    mapQuery: 'Galle Lighthouse, Utrecht Bastion, Galle Fort, Sri Lanka',
    lat: 6.0247,
    lng: 80.2194,
    attractionType: 'heritage',
    fee: 'free',
    openNow: true,
    about:
      'Rising 26.5 metres above the southeastern bastion, Sri Lanka’s oldest light station overlooks the Indian Ocean coast. The current whitewashed tower dates to 1939 and is framed by coconut palms and ocean spray.',
    facts: [
      { label: 'Entry Fee', value: 'Free (Grounds)' },
      { label: 'Hours', value: '06:00–20:00', accent: 'primary' },
      { label: 'From Main Gate', value: '5 min walk (480 m)' },
      { label: 'Height', value: '26.5 m tower' },
    ],
    gallery: [
      {
        src: IMAGES.lighthouseReal,
        alt: 'Galle Lighthouse standing tall above Utrecht Bastion',
        caption: 'The iconic 1939 whitewashed lighthouse tower framed by palms.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.flagRockReal,
        alt: 'Walkway leading west toward Flag Rock Bastion',
        caption: 'Coastal rampart path connecting the Lighthouse to Flag Rock.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Golden sunset viewed from the southern fort wall',
        caption: 'Warm sunset light behind the historic fort bastions.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '480 m walk',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"The landmark view of southern Sri Lanka. Sunset from the bastion curve takes your breath away."',
      author: 'S. Nair',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'dutch-reformed-church',
    category: 'attractions',
    name: 'Dutch Reformed Church',
    subtitle: 'Free entry · 08:30–17:30',
    locationLabel: 'Church St',
    streetAddress: 'Church Street, Galle Fort',
    image: IMAGES.dutchChurchReal,
    imageAlt: 'Baroque white gable facade of Dutch Reformed Church in Galle Fort',
    imagePosition: 'center 25%',
    primaryMeta: 'Heritage',
    footerLeft: 'Church St',
    featuredOnHome: true,
    mapQuery: 'Dutch Reformed Church, Church Street, Galle Fort, Sri Lanka',
    lat: 6.0273,
    lng: 80.2178,
    attractionType: 'heritage',
    fee: 'free',
    openNow: true,
    about:
      'Completed in 1755 as Groote Kerk, this whitewashed baroque church is paved with carved granite gravestones from older Dutch cemeteries and holds an intact 18th-century calamander pulpit.',
    facts: [
      { label: 'Entry Fee', value: 'Free (Donations)' },
      { label: 'Hours', value: '08:30–17:30', accent: 'primary' },
      { label: 'From Main Gate', value: '4 min walk (340 m)' },
      { label: 'Built', value: '1755 CE' },
    ],
    gallery: [
      {
        src: IMAGES.dutchChurchReal,
        alt: 'Front gable facade of the Dutch Reformed Church in Galle',
        caption: 'Curved baroque front gable overlooking Church Street.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
      {
        src: IMAGES.dutchChurchYardReal,
        alt: 'Historic gravestones and churchyard wall of Groote Kerk',
        caption: 'Carved memorials in the sunlit Dutch churchyard.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.amangallaReal,
        alt: 'Historic Amangalla building opposite the church',
        caption: 'Colonial verandah architecture right across the street.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '340 m walk',
    review: {
      rating: '4.7 / 5.0',
      quote:
        '"Quiet, cool, and full of history. Look closely at the carved floor slabs and the handcrafted wooden pews."',
      author: 'E. van Dijk',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'maritime-museum',
    category: 'attractions',
    name: 'Maritime Museum',
    subtitle: 'LKR 1,500 · 09:00–17:00',
    locationLabel: "Queen's St",
    streetAddress: "Queen's Street, Galle Fort",
    image: IMAGES.maritimeMuseumReal,
    imageAlt: 'Yellow-ochre Dutch warehouse facade of the National Maritime Museum in Galle Fort',
    primaryMeta: 'Museum',
    footerLeft: "Queen's St",
    featuredOnHome: true,
    mapQuery: 'National Maritime Museum, Queens Street, Galle Fort, Sri Lanka',
    lat: 6.0285,
    lng: 80.2176,
    attractionType: 'museum',
    fee: 'paid',
    openNow: true,
    about:
      'Housed inside a 1671 Dutch East India Company warehouse right above the Old Gate, the museum chronicles centuries of southern Sri Lankan boatbuilding, spice-route navigation, and coastal heritage.',
    facts: [
      { label: 'Entry Fee', value: 'LKR 1,500' },
      { label: 'Hours', value: '09:00–17:00', accent: 'primary' },
      { label: 'From Main Gate', value: '3 min walk (260 m)' },
      { label: 'Warehouse', value: 'Built 1671' },
    ],
    gallery: [
      {
        src: IMAGES.maritimeMuseumReal,
        alt: '1671 Dutch warehouse housing the National Maritime Museum',
        caption: 'Restored yellow-ochre Dutch East India Company warehouse.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.oldGateReal,
        alt: 'Historic Old Gate entrance right below the museum',
        caption: 'Original arched Old Gate entry directly adjacent to the museum.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.clockTowerReal,
        alt: 'Nearby Galle Fort Clock Tower',
        caption: 'Short walk from the Clock Tower along the inner rampart lane.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
    ],
    routeDistance: '260 m walk',
    review: {
      rating: '4.6 / 5.0',
      quote:
        '"Well worth a cool hour out of the midday sun—fascinating historic maps, trade routes, and coastal artifacts."',
      author: 'J. Fernando',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'unawatuna-bay',
    category: 'attractions',
    name: 'Unawatuna Bay',
    subtitle: 'Free entry · 06:00–20:00',
    locationLabel: '15 min drive',
    streetAddress: 'Unawatuna Beach, Galle District',
    image: IMAGES.unawatunaReal,
    imageAlt: 'Turquoise crescent beach of Unawatuna Bay in Galle',
    primaryMeta: 'Beach',
    footerLeft: '15 min drive',
    featuredOnHome: false,
    mapQuery: 'Unawatuna Beach, Galle, Sri Lanka',
    lat: 6.0094,
    lng: 80.2498,
    attractionType: 'beach',
    fee: 'free',
    openNow: true,
    about:
      'A sweeping golden crescent sheltered by a double offshore reef, offering calm clear water for swimming and snorkelling just fifteen minutes south of Galle Fort along the coastal road.',
    facts: [
      { label: 'Entry Fee', value: 'Free entry' },
      { label: 'Hours', value: '06:00–20:00', accent: 'primary' },
      { label: 'From Galle Town', value: '15 min drive (5.4 km)' },
      { label: 'Water', value: 'Reef-sheltered' },
    ],
    gallery: [
      {
        src: IMAGES.unawatunaReal,
        alt: 'Crescent turquoise bay at Unawatuna Beach',
        caption: 'Calm reef-protected water across the golden crescent bay.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.jungleBeachReal,
        alt: 'Quiet Jungle Beach cove beneath Rumassala Hill',
        caption: 'Hidden Jungle Beach cove just around the western headland.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Dusk along the southern Galle coast',
        caption: 'Golden sunset horizon facing west from Unawatuna.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '5.4 km drive',
    review: {
      rating: '4.7 / 5.0',
      quote:
        '"Crystal-clear water for a relaxed afternoon swim. Arrive before noon for quiet golden sand and great snorkelling."',
      author: 'L. Morales',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'jungle-beach',
    category: 'attractions',
    name: 'Jungle Beach',
    subtitle: 'Free entry · 06:00–18:30',
    locationLabel: 'Rumassala',
    streetAddress: 'Rumassala Headland, Unawatuna',
    image: IMAGES.jungleBeachReal,
    imageAlt: 'Calm emerald shoreline at Jungle Beach beneath Rumassala jungle slopes',
    primaryMeta: 'Beach',
    footerLeft: 'Rumassala',
    featuredOnHome: true,
    mapQuery: 'Jungle Beach, Rumassala, Unawatuna, Galle, Sri Lanka',
    lat: 6.0177,
    lng: 80.2392,
    attractionType: 'beach',
    fee: 'free',
    openNow: true,
    about:
      'Tucked beneath the forested Rumassala headland directly across the bay from Galle Fort, Jungle Beach is reached via a short shaded jungle trail leading to two quiet emerald swimming coves.',
    facts: [
      { label: 'Entry Fee', value: 'Free entry' },
      { label: 'Hours', value: '06:00–18:30', accent: 'primary' },
      { label: 'From Galle Town', value: '18 min drive + trail' },
      { label: 'Setting', value: 'Forested cove' },
    ],
    gallery: [
      {
        src: IMAGES.jungleBeachReal,
        alt: 'Green Rumassala slopes meeting calm waters at Jungle Beach',
        caption: 'Forested Rumassala headland dipping into sheltered emerald water.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.unawatunaReal,
        alt: 'Main bay of Unawatuna just south of Rumassala',
        caption: 'Unawatuna crescent bay around the southern trail.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.lighthouseReal,
        alt: 'Galle Fort lighthouse visible across the bay',
        caption: 'Clear views back across the bay toward Galle Fort.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '6.1 km drive',
    review: {
      rating: '4.8 / 5.0',
      quote:
        '"The five-minute shaded walk opens onto calm glassy water—bring snorkel masks for the rocky northern reef."',
      author: 'T. Wijesinghe',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'flag-rock-bastion',
    category: 'attractions',
    name: 'Flag Rock Bastion',
    subtitle: 'Free entry · Open 24h',
    locationLabel: 'Southern Rampart',
    streetAddress: 'Flag Rock Bastion, Galle Fort',
    image: IMAGES.flagRockReal,
    imageAlt: 'Rocky promontory and stone rampart path of Flag Rock Bastion in Galle Fort',
    primaryMeta: 'Viewpoint',
    footerLeft: 'Southern Rampart',
    featuredOnHome: false,
    mapQuery: 'Flag Rock Bastion, Galle Fort, Sri Lanka',
    lat: 6.0235,
    lng: 80.2176,
    attractionType: 'viewpoint',
    fee: 'free',
    openNow: true,
    about:
      'Galle Fort’s favorite sunset gathering point at the southernmost curve of the rampart wall. Visitors and locals sit on the coral-stone bastion to watch waves break over the rocks as golden hour fades.',
    facts: [
      { label: 'Entry Fee', value: 'Free entry' },
      { label: 'Hours', value: 'Open 24h', accent: 'primary' },
      { label: 'Best Time', value: '17:00–18:30' },
      { label: 'From Main Gate', value: '9 min walk (760 m)' },
    ],
    gallery: [
      {
        src: IMAGES.flagRockReal,
        alt: 'Southernmost rocky headland of Flag Rock Bastion',
        caption: 'Coral-stone rampart walk leading out onto Flag Rock.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Crowds enjoying golden hour sunset from the bastion wall',
        caption: 'Iconic golden-hour sunset silhouette at Flag Rock.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.vadaiReal,
        alt: 'Crispy lentil vadai snacks sold near the bastion',
        caption: 'Hot spiced vadai carts gather along the lawn each evening.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '760 m walk',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"The liveliest spot in Galle at sunset—bring a camera, grab hot street snacks, and enjoy the ocean breeze."',
      author: 'H. Jayawardena',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'galle-clock-tower',
    category: 'attractions',
    name: 'Galle Fort Clock Tower',
    subtitle: 'Free entry · Open 24h',
    locationLabel: 'Moon Bastion',
    streetAddress: 'Rampart Wall, Moon Bastion, Galle Fort',
    image: IMAGES.clockTowerReal,
    imageAlt: 'Historic stone Galle Fort Clock Tower rising above Moon Bastion',
    imagePosition: 'center 25%',
    primaryMeta: 'Heritage',
    footerLeft: 'Moon Bastion',
    featuredOnHome: false,
    mapQuery: 'Galle Fort Clock Tower, Galle, Sri Lanka',
    lat: 6.0269,
    lng: 80.2165,
    attractionType: 'heritage',
    fee: 'free',
    openNow: true,
    about:
      'Built in 1883 in tribute to Dr. Peter Daniel Anthonisz, this 25-metre stone clock tower crowns Moon Bastion right beside the Main Gate and oversees the cricket grounds and outer fort moat.',
    facts: [
      { label: 'Entry Fee', value: 'Free (Exterior)' },
      { label: 'Hours', value: 'Open 24h', accent: 'primary' },
      { label: 'Built', value: '1883 CE' },
      { label: 'From Main Gate', value: '1 min walk (90 m)' },
    ],
    gallery: [
      {
        src: IMAGES.clockTowerReal,
        alt: 'Galle Fort Clock Tower at golden hour',
        caption: 'The 1883 coral-stone Clock Tower standing atop Moon Bastion.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
      {
        src: IMAGES.oldGateReal,
        alt: 'Historic Old Gate near the clock tower',
        caption: 'Short stroll down Rampart Street toward the historic Old Gate.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.cricketStadiumReal,
        alt: 'Galle International Cricket Stadium seen beside Moon Bastion',
        caption: 'Panoramic views directly over Galle International Stadium.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '90 m walk',
    review: {
      rating: '4.7 / 5.0',
      quote:
        '"An unmistakable landmark welcoming you into the Fort—the stone texture glows warmly in late-afternoon light."',
      author: 'N. De Silva',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'japanese-peace-pagoda',
    category: 'attractions',
    name: 'Japanese Peace Pagoda',
    subtitle: 'Free entry · 06:00–18:30',
    locationLabel: 'Rumassala Hill',
    streetAddress: 'Rumassala Road, Unawatuna, Galle',
    image: IMAGES.peacePagodaReal,
    imageAlt: 'Whitewashed Japanese Peace Pagoda stupa on Rumassala Hill against a clear blue sky',
    imagePosition: 'center 30%',
    primaryMeta: 'Viewpoint',
    footerLeft: 'Rumassala Hill',
    featuredOnHome: false,
    mapQuery: 'Japanese Peace Pagoda, Rumassala, Unawatuna, Sri Lanka',
    lat: 6.0170,
    lng: 80.2389,
    attractionType: 'viewpoint',
    fee: 'free',
    openNow: true,
    about:
      'Constructed in 2004 by Japanese Buddhist monks atop forested Rumassala Hill, this serene white stupa offers sweeping panoramic views across Galle Bay, the Fort ramparts, and the Indian Ocean.',
    facts: [
      { label: 'Entry Fee', value: 'Free entry' },
      { label: 'Hours', value: '06:00–18:30', accent: 'primary' },
      { label: 'Dress Code', value: 'Modest (Shoulders/Knees)' },
      { label: 'From Galle Town', value: '16 min drive (5.6 km)' },
    ],
    gallery: [
      {
        src: IMAGES.peacePagodaReal,
        alt: 'White stupa of the Japanese Peace Pagoda on Rumassala Hill',
        caption: 'Peaceful hilltop stupa surrounded by coastal jungle.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 30%',
      },
      {
        src: IMAGES.jungleBeachReal,
        alt: 'Jungle Beach cove directly beneath Rumassala Hill',
        caption: 'Follow the shaded forest path down to Jungle Beach afterward.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.unawatunaReal,
        alt: 'Unawatuna crescent bay viewed from nearby Rumassala',
        caption: 'Unawatuna Bay lies just south along the headland.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '5.6 km drive',
    review: {
      rating: '4.8 / 5.0',
      quote:
        '"Quiet, breezy, and spiritually calming with one of the best views back across Galle Bay at sunset."',
      author: 'Y. Sato',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'dalawella-beach',
    category: 'attractions',
    name: 'Dalawella Beach',
    subtitle: 'Free entry · Turtle Lagoon',
    locationLabel: '20 min drive',
    streetAddress: 'Matara Road, Dalawella, Unawatuna',
    image: IMAGES.dalawellaBeachReal,
    imageAlt: 'Warm golden sunset over Dalawella Beach lagoon and leaning coconut palms',
    primaryMeta: 'Beach',
    footerLeft: '20 min drive',
    featuredOnHome: false,
    mapQuery: 'Dalawella Beach, Unawatuna, Sri Lanka',
    lat: 6.0029,
    lng: 80.2647,
    attractionType: 'beach',
    fee: 'free',
    openNow: true,
    about:
      'A picturesque palm-fringed shoreline south of Unawatuna sheltered by a shallow coral reef. Famous for wild green sea turtles gliding calmly through the lagoon at high tide and glowing sunsets.',
    facts: [
      { label: 'Entry Fee', value: 'Free entry' },
      { label: 'Best Time', value: '07:30–10:30 / Sunset', accent: 'primary' },
      { label: 'Highlight', value: 'Wild sea turtles' },
      { label: 'From Galle Town', value: '20 min drive (7.8 km)' },
    ],
    gallery: [
      {
        src: IMAGES.dalawellaBeachReal,
        alt: 'Sunset reflections and leaning palms along Dalawella Beach',
        caption: 'Tranquil evening reef lagoon at Dalawella / Wijaya Beach.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.unawatunaReal,
        alt: 'Nearby Unawatuna crescent beach',
        caption: 'Ten minutes north lies the golden crescent of Unawatuna Bay.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Southern Sri Lankan sunset sky',
        caption: 'Golden coastal light across Sri Lanka’s southern shores.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '7.8 km drive',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"Spotted three wild turtles swimming quietly in waist-deep reef water before sunset—keep a respectful distance!"',
      author: 'C. Bennett',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'galle-cricket-stadium',
    category: 'attractions',
    name: 'Galle International Stadium',
    subtitle: 'Exterior free · Match tickets vary',
    locationLabel: 'Beside Main Gate',
    streetAddress: 'Matara Road, Galle',
    image: IMAGES.cricketStadiumReal,
    imageAlt: 'Lush green outfield of Galle International Cricket Stadium',
    primaryMeta: 'Heritage',
    footerLeft: 'Beside Main Gate',
    featuredOnHome: false,
    mapQuery: 'Galle International Cricket Stadium, Galle, Sri Lanka',
    lat: 6.0315,
    lng: 80.2159,
    attractionType: 'heritage',
    fee: 'free',
    openNow: true,
    about:
      'Regarded as one of the world’s most scenic Test cricket venues, Galle International Stadium sits directly against the historic Dutch ramparts with ocean breezes sweeping across the lush green outfield.',
    facts: [
      { label: 'Rampart View', value: 'Free from Moon Bastion' },
      { label: 'Established', value: '1876 CE' },
      { label: 'Format', value: 'Test Cricket Venue', accent: 'primary' },
      { label: 'From Main Gate', value: '3 min walk (220 m)' },
    ],
    gallery: [
      {
        src: IMAGES.cricketStadiumReal,
        alt: 'Galle International Cricket Stadium pitch and grandstands',
        caption: 'Iconic Test cricket ground bordering the historic fort walls.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.clockTowerReal,
        alt: 'Galle Fort Clock Tower towering above the southern end',
        caption: 'Spectators often watch matches right from Moon Bastion.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
      {
        src: IMAGES.oldGateReal,
        alt: 'Main heritage entry directly opposite the stadium approach',
        caption: 'Easy stroll straight into Galle Fort’s cafés after play.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '220 m walk',
    review: {
      rating: '4.8 / 5.0',
      quote:
        '"No cricket stadium on earth has a backdrop like Galle Fort and the Indian Ocean right behind the bowler’s arm."',
      author: 'M. Vaughan',
    },
    enquiryTopic: 'Attractions',
  },
  {
    id: 'koggala-lake',
    category: 'attractions',
    name: 'Koggala Lake',
    subtitle: 'Free shore · Boat tours ~LKR 4,500',
    locationLabel: '30 min east',
    streetAddress: 'Koggala Lagoon, Southern Province',
    image: IMAGES.koggalaLakeReal,
    imageAlt: 'Calm waters and traditional outrigger boats beneath palms at Koggala Lake',
    primaryMeta: 'Viewpoint',
    footerLeft: '30 min east',
    featuredOnHome: false,
    mapQuery: 'Koggala Lake, Koggala, Sri Lanka',
    lat: 5.9936,
    lng: 80.3264,
    attractionType: 'viewpoint',
    fee: 'paid',
    openNow: true,
    about:
      'One of Sri Lanka’s largest coastal lagoons, surrounded by lush mangrove channels, serene temple islands, birdlife, and traditional family-run cinnamon peeling gardens accessible by wooden boat.',
    facts: [
      { label: 'Boat Safari', value: '~LKR 4,500 / boat' },
      { label: 'Hours', value: '06:30–17:30', accent: 'primary' },
      { label: 'Highlights', value: 'Cinnamon Island & Birds' },
      { label: 'From Galle Town', value: '30 min drive (14.5 km)' },
    ],
    gallery: [
      {
        src: IMAGES.koggalaLakeReal,
        alt: 'Traditional canoes and palm trees along Koggala Lake shore',
        caption: 'Peaceful mangrove shoreline and wooden boats along the lagoon.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.dalawellaBeachReal,
        alt: 'Coastal reef beach en route to Koggala',
        caption: 'Combine Koggala Lake with a sunset stop at Dalawella Beach.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.riceAndCurryReal,
        alt: 'Fresh southern Sri Lankan spices and curry',
        caption: 'Cinnamon bark peeled on Koggala’s islets flavors local cuisine.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '14.5 km drive',
    review: {
      rating: '4.7 / 5.0',
      quote:
        '"An unforgettable morning glide through mangroves, spotting kingfishers and learning how true Ceylon cinnamon is rolled."',
      author: 'R. Klein',
    },
    enquiryTopic: 'Attractions',
  },

  // =========================================================================
  // FOOD & RESTAURANTS (4)
  // =========================================================================
  {
    id: 'bastion-kitchen',
    category: 'dining',
    name: 'Bastion Kitchen',
    subtitle: 'Lagoon Crab Curry · Vegetarian & Halal',
    locationLabel: 'Lagoon Crab Curry · Halal & Veg',
    streetAddress: 'Lighthouse Street, Galle Fort',
    image: IMAGES.crabCurry,
    imageAlt: 'Sri Lankan lagoon crab curry in clay pot',
    imagePosition: 'left center',
    primaryMeta: '$$',
    footerLeft: '$$ · 11:30–22:30',
    featuredOnHome: true,
    mapQuery: 'Lighthouse Street, Galle Fort, Sri Lanka',
    lat: 6.0258,
    lng: 80.2185,
    cuisine: 'srilankan',
    diningPrice: 'mid',
    diningHours: 'lunch',
    diets: ['vegetarian', 'halal'],
    about:
      'Family-run courtyard kitchen tucked off Lighthouse Street specializing in clay-pot lagoon crab curry, morning-catch yellowfin tuna, and roasted southern spice vegetable platters.',
    facts: [
      { label: 'Price Range', value: '$$ · Mid-range' },
      { label: 'Hours', value: '11:30–22:30', accent: 'primary' },
      { label: 'From Main Gate', value: '5 min walk (420 m)' },
      { label: 'Dietary', value: 'Halal & Veg' },
    ],
    gallery: [
      {
        src: IMAGES.crabCurry,
        alt: 'Lagoon crab curry simmering in traditional clay pot',
        caption: 'Signature Koggala lagoon crab curry cooked in earthen clay.',
        attribution: 'Galle Culinary Guild',
      },
      {
        src: IMAGES.riceAndCurryReal,
        alt: 'Array of traditional Sri Lankan rice and curry dishes',
        caption: 'Daily market vegetable curries served alongside fresh seafood.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.fortPrinters,
        alt: 'Open-air courtyard seating',
        caption: 'Breezy lime-washed courtyard ideal for long lunches.',
        attribution: 'Galle Heritage Archive',
      },
    ],
    routeDistance: '420 m walk',
    review: {
      rating: '4.8 / 5.0',
      quote:
        '"The clay-pot crab curry with fresh lacy hoppers is a must when visiting Galle Fort. Warm, unhurried service."',
      author: 'P. Subramanian',
    },
    enquiryTopic: 'Dining',
  },
  {
    id: 'pedlars-verandah-cafe',
    category: 'dining',
    name: "Pedlar's Verandah Café",
    subtitle: 'Coconut Egg Hoppers · Vegetarian & Vegan',
    locationLabel: 'Coconut Egg Hoppers · Vegan',
    streetAddress: 'Pedlar Street, Galle Fort',
    image: IMAGES.eggHoppersReal,
    imageAlt: 'Traditional crispy Sri Lankan egg hopper served on a plate',
    primaryMeta: '$',
    footerLeft: '$ · 07:30–19:00',
    featuredOnHome: true,
    mapQuery: 'Pedlar Street, Galle Fort, Sri Lanka',
    lat: 6.0265,
    lng: 80.2172,
    cuisine: 'cafe',
    diningPrice: 'low',
    diningHours: 'morning',
    diets: ['vegetarian', 'vegan'],
    about:
      'Early-opening corner café serving crisp fermented rice-flour hoppers, spicy pol sambol, iced Ceylon tea, and single-estate southern hill-country coffee beneath shaded wooden eaves.',
    facts: [
      { label: 'Price Range', value: '$ · Casual' },
      { label: 'Hours', value: '07:30–19:00', accent: 'primary' },
      { label: 'From Main Gate', value: '6 min walk (520 m)' },
      { label: 'Dietary', value: 'Veg & Vegan' },
    ],
    gallery: [
      {
        src: IMAGES.eggHoppersReal,
        alt: 'Freshly cooked crispy Sri Lankan egg hopper',
        caption: 'Morning egg hoppers with peppered center and crisp lacy edges.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.riceAndCurryReal,
        alt: 'Midday rice and curry platters',
        caption: 'Light vegetarian lunch platters served from noon.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.dutchChurchReal,
        alt: 'Morning light near Church Street',
        caption: 'Quiet heritage corner minutes from Church Street.',
        attribution: 'Wikimedia Commons',
        objectPosition: 'center 25%',
      },
    ],
    routeDistance: '520 m walk',
    review: {
      rating: '4.7 / 5.0',
      quote:
        '"Perfect first stop on a morning walk inside the fort. Strong milk tea and crisp-edged coconut hoppers."',
      author: 'N. Gallagher',
    },
    enquiryTopic: 'Dining',
  },
  {
    id: 'flag-rock-street-carts',
    category: 'dining',
    name: 'Flag Rock Street Carts',
    subtitle: 'Isso Vade & Chili · Halal & Vegetarian',
    locationLabel: 'Isso Vade & Chili · Sea Wall',
    streetAddress: 'Flag Rock Bastion, Galle Fort',
    image: IMAGES.vadaiReal,
    imageAlt: 'Crispy spiced Sri Lankan lentil vadai fritters',
    primaryMeta: '$',
    footerLeft: '$ · 15:30–20:30',
    featuredOnHome: true,
    mapQuery: 'Flag Rock Bastion, Galle Fort, Sri Lanka',
    lat: 6.0235,
    lng: 80.2176,
    cuisine: 'street',
    diningPrice: 'low',
    diningHours: 'evening',
    diets: ['vegetarian', 'halal'],
    about:
      'Beloved sunset food carts lining the grassy promenade above Flag Rock Bastion. Hot spiced prawn lentil cakes (isso vade), lime-dressed mango slices, and masala chai served beside the crashing surf.',
    facts: [
      { label: 'Price Range', value: '$ · Street food' },
      { label: 'Hours', value: '15:30–20:30', accent: 'primary' },
      { label: 'From Main Gate', value: '9 min walk (760 m)' },
      { label: 'Dietary', value: 'Halal & Veg' },
    ],
    gallery: [
      {
        src: IMAGES.vadaiReal,
        alt: 'Golden fried spicy lentil vadai fritters on a steel tray',
        caption: 'Freshly fried spicy lentil vadai garnished with herbs and chili.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.flagRockReal,
        alt: 'Sunset promenade at Flag Rock Bastion',
        caption: 'Evening carts set up along the grass facing Flag Rock.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.galleSunsetReal,
        alt: 'Sunset ocean horizon viewed from the sea wall',
        caption: 'Watch the sun sink behind the Indian Ocean while snacking.',
        attribution: 'Wikimedia Commons',
      },
    ],
    routeDistance: '760 m walk',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"Grab hot isso vade straight from the pan and sit on the coral wall to watch the sun drop into the ocean."',
      author: 'K. Rajapakse',
    },
    enquiryTopic: 'Dining',
  },
  {
    id: 'church-street-dining-room',
    category: 'dining',
    name: 'Church Street Dining Room',
    subtitle: 'Spice-Route Rice & Curry · Veg, Vegan, Halal',
    locationLabel: 'Church St · Fine Dining',
    streetAddress: 'Church Street, Galle Fort',
    image: IMAGES.riceAndCurryReal,
    imageAlt: 'Colorful spread of traditional Sri Lankan rice and curry served on banana leaf',
    primaryMeta: '$$$',
    footerLeft: '$$$ · 12:00–22:00',
    featuredOnHome: false,
    mapQuery: 'Church Street, Galle Fort, Sri Lanka',
    lat: 6.0271,
    lng: 80.2179,
    cuisine: 'srilankan',
    diningPrice: 'high',
    diningHours: 'lunch',
    diets: ['vegetarian', 'vegan', 'halal'],
    about:
      'Candlelit colonial dining room serving heirloom southern rice-and-curry spreads—ten seasonal bowls prepared daily from cinnamon, black pepper, tamarind, and line-caught Indian Ocean seafood.',
    facts: [
      { label: 'Price Range', value: '$$$ · Fine dining' },
      { label: 'Hours', value: '12:00–22:00', accent: 'primary' },
      { label: 'From Main Gate', value: '4 min walk (360 m)' },
      { label: 'Dietary', value: 'Veg, Vegan, Halal' },
    ],
    gallery: [
      {
        src: IMAGES.riceAndCurryReal,
        alt: 'Heirloom Sri Lankan rice and curry spread on banana leaf',
        caption: 'Seasonal southern rice-and-curry spread with mallum and sambols.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.amangallaReal,
        alt: 'Heritage dining verandah along Church Street',
        caption: 'Situated opposite the historic Dutch Reformed Church.',
        attribution: 'Wikimedia Commons',
      },
      {
        src: IMAGES.crabCurry,
        alt: 'Clay-pot seafood curry',
        caption: 'Optional clay-pot lagoon crab supplement for evening menus.',
        attribution: 'Galle Culinary Guild',
      },
    ],
    routeDistance: '360 m walk',
    review: {
      rating: '4.9 / 5.0',
      quote:
        '"An unhurried, deeply fragrant rice and curry tasting under ceiling fans. Reserve a verandah table for sunset."',
      author: 'F. Al-Mansoor',
    },
    enquiryTopic: 'Dining',
  },
];

export const getListingById = (id: string): Listing =>
  LISTINGS.find((item) => item.id === id) ?? LISTINGS[0];

export const getFeaturedByCategory = (category: Listing['category']): Listing[] =>
  LISTINGS.filter((item) => item.category === category && item.featuredOnHome);

export const getByCategory = (category: Listing['category']): Listing[] =>
  LISTINGS.filter((item) => item.category === category);

export const SUGGESTED_ITINERARIES: Itinerary[] = [
  {
    id: 'half-day-fort-walk',
    title: 'Half-Day Fort Walk',
    duration: '3–4 hrs',
    distance: '1.8 km walk',
    summary:
      'Stroll through UNESCO coral-stone walls from Main Gate past museums, Dutch gables, and the lighthouse.',
    image: IMAGES.oldGateReal,
    imageAlt: 'Old Gate heritage entrance inside Galle Fort',
    stopIds: [
      'galle-fort',
      'maritime-museum',
      'dutch-reformed-church',
      'galle-lighthouse',
    ],
    accentTag: 'Heritage Loop',
  },
  {
    id: 'sunset-street-food',
    title: 'Sunset & Street Food',
    duration: '4–5 hrs',
    distance: '1.6 km walk',
    summary:
      'Start with hoppers and Ceylon tea, enjoy clay-pot crab curry, then catch golden hour with spicy vadai at Flag Rock.',
    image: IMAGES.galleSunsetReal,
    imageAlt: 'Golden sunset silhouette over Flag Rock Bastion in Galle Fort',
    stopIds: [
      'pedlars-verandah-cafe',
      'bastion-kitchen',
      'flag-rock-bastion',
      'flag-rock-street-carts',
    ],
    accentTag: 'Food & Sunset',
  },
  {
    id: 'beaches-of-unawatuna',
    title: 'Beaches of Unawatuna',
    duration: 'Half Day',
    distance: '6.1 km coast',
    summary:
      'Swap stone ramparts for calm reef-sheltered swimming sands and the forested emerald cove at Jungle Beach.',
    image: IMAGES.unawatunaReal,
    imageAlt: 'Turquoise crescent beach of Unawatuna Bay',
    stopIds: ['thaproban-cove-house', 'unawatuna-bay', 'jungle-beach'],
    accentTag: 'Coastal Escape',
  },
];

export function getListingNumericRating(listing: Listing): number {
  if (typeof listing.rating === 'number') return listing.rating;
  const match = listing.review.rating.match(/[\d.]+/);
  return match ? parseFloat(match[0]) : 0;
}

export function getListingDistanceMeters(listing: Listing): number {
  if (listing.id === 'galle-fort') return 0;
  const raw = listing.routeDistance.toLowerCase();
  const num = parseFloat(raw.replace(/,/g, ''));
  if (Number.isNaN(num)) return 99999;
  return raw.includes('km') ? num * 1000 : num;
}

export function getListingNumericPrice(listing: Listing): number {
  if (listing.category === 'stays') {
    const match = listing.footerLeft.match(/\d+/);
    return match ? parseInt(match[0], 10) : 9999;
  }
  if (listing.category === 'dining') {
    if (listing.diningPrice === 'low') return 1;
    if (listing.diningPrice === 'mid') return 2;
    return 3;
  }
  return listing.fee === 'free' ? 0 : 1500;
}

export function buildGoogleMapsDirectionsUrl(listings: Listing[]): string {
  if (listings.length === 0) {
    return 'https://www.google.com/maps/search/?api=1&query=Galle+Fort,+Sri+Lanka';
  }
  if (listings.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listings[0].mapQuery)}`;
  }
  const origin = `${listings[0].lat},${listings[0].lng}`;
  const destination = `${listings[listings.length - 1].lat},${listings[listings.length - 1].lng}`;
  const middle = listings.slice(1, -1);
  const waypoints = middle.map((l) => `${l.lat},${l.lng}`).join('|');
  const params = new URLSearchParams({
    api: '1',
    origin,
    destination,
    travelmode: listings.length >= 3 && listings.every((l) => l.lat > 6.02) ? 'walking' : 'driving',
  });
  if (waypoints) params.set('waypoints', waypoints);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
