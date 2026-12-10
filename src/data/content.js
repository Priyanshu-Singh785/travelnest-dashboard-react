/**
 * TravelNest Dashboard Content
 * Centralized real destination data, trust metrics, trip details, itineraries, and stories.
 */

export const IMAGE_FALLBACK_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23ede9fe'/%3E%3Cstop offset='100%25' stop-color='%23dbeafe'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g)'/%3E%3C/svg%3E";

export const SITE_META = {
  title: 'TravelNest',
  tagline: 'Curated Global Escapes',
  userInitials: 'AT',
  userName: 'Alex Taylor',
  userTier: 'Explorer Member',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'compass' },
  { id: 'gallery', label: 'Gallery', icon: 'image' },
  { id: 'bookings', label: 'Bookings', icon: 'calendar' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const CARD_TITLES = {
  c1: 'Featured Destinations',
  c2: 'Why TravelNest',
  c3: 'Top Picks This Week',
  c4: 'Destination Spotlight',
  c5: 'Plan Your Trip',
  c6: 'Traveler Stories',
};

// Container 1: Featured Destinations carousel (3 slides -> 3 clickable dots)
export const CAROUSEL_SLIDES = [
  {
    id: 'dest-santorini',
    name: 'Santorini',
    country: 'Greece',
    description:
      'Cliffside Cycladic suites overlooking the volcanic caldera and glowing Aegean sunsets.',
    price: 'From $1,249',
    rating: 4.9,
    duration: '5 days',
    badge: 'Popular',
    image: '/images/santorini.jpg',
    alt: 'Whitewashed buildings and blue domes overlooking the Aegean Sea in Santorini, Greece',
  },
  {
    id: 'dest-kyoto',
    name: 'Kyoto',
    country: 'Japan',
    description:
      'Lantern-lit wooden alleyways, bamboo groves, and centuries-old Zen temple gardens.',
    price: 'From $1,490',
    rating: 4.8,
    duration: '6 days',
    badge: 'New',
    image: '/images/kyoto.jpg',
    alt: 'Traditional pagoda and maple trees in Kyoto, Japan',
  },
  {
    id: 'dest-alps',
    name: 'Swiss Alps',
    country: 'Switzerland',
    description:
      'Panoramic glacier railways, alpine chalets, and crisp mountain trails above Zermatt.',
    price: 'From $1,680',
    rating: 4.9,
    duration: '5 days',
    badge: 'Popular',
    image: '/images/alps.jpg',
    alt: 'Snow-capped peaks and mountain valley in the Swiss Alps',
  },
];

// Container 2: Why TravelNest card
export const WHY_TRAVELNEST = {
  id: 'why-travelnest',
  title: CARD_TITLES.c2,
  image: '/images/paris.jpg',
  alt: 'Eiffel Tower rising over sunlit Parisian boulevards at golden hour',
  copy: 'Hand-vetted boutique stays, transparent all-in pricing, and 24/7 local concierges built around your pace—so every mile feels effortless.',
  stats: [
    { id: 'stat-dest', value: '120+', label: 'Destinations' },
    { id: 'stat-rating', value: '4.8', label: 'Avg Rating' },
    { id: 'stat-travelers', value: '10k+', label: 'Travelers' },
  ],
};

// Container 3: Top Picks This Week arrow slider
export const TOP_PICKS_SLIDES = [
  {
    id: 'pick-bali',
    name: 'Bali',
    country: 'Indonesia',
    description:
      'Emerald Ubud rice terraces, private infinity villas, and serene cliffside temples.',
    price: 'From $899',
    rating: 4.8,
    duration: '6 days',
    badge: 'Popular',
    image: '/images/bali.jpg',
    alt: 'Lush green rice terraces and tropical palms in Bali, Indonesia',
  },
  {
    id: 'pick-maldives',
    name: 'Maldives',
    country: 'Maldives',
    description:
      'Overwater lagoon bungalows with private reefs and turquoise Indian Ocean horizons.',
    price: 'From $1,899',
    rating: 5.0,
    duration: '5 days',
    badge: 'New',
    image: '/images/maldives.jpg',
    alt: 'Overwater villas stretching across crystal-clear turquoise water in the Maldives',
  },
  {
    id: 'pick-paris',
    name: 'Paris',
    country: 'France',
    description:
      'Boutique Left Bank stays, twilight Seine cruises, and private museum access.',
    price: 'From $1,150',
    rating: 4.7,
    duration: '4 days',
    badge: 'Popular',
    image: '/images/paris.jpg',
    alt: 'Classic Parisian skyline with the Eiffel Tower at dusk',
  },
  {
    id: 'pick-jaipur',
    name: 'Jaipur',
    country: 'India',
    description:
      'Sandstone hilltop forts, rose-tinted royal palaces, and vibrant heritage bazaars.',
    price: 'From $799',
    rating: 4.8,
    duration: '5 days',
    badge: 'New',
    image: '/images/jaipur.jpg',
    alt: 'Ornate sandstone facade of Hawa Mahal palace in Jaipur, India',
  },
];

// Container 4: Destination Spotlight (Static Feature)
export const SPOTLIGHT_DESTINATION = {
  id: 'spotlight-jaipur',
  title: CARD_TITLES.c4,
  name: 'Jaipur',
  country: 'India',
  badge: 'Editor’s Pick',
  price: 'From $799',
  rating: 4.9,
  duration: '5 days',
  description:
    'Step inside Rajasthan’s Pink City for sunrise views over Amber Fort, heritage courtyard havelis, and curated culinary walks.',
  image: '/images/jaipur.jpg',
  alt: 'Historic pink sandstone architecture of Jaipur in warm morning light',
};

// Container 5: Plan Your Trip (Tab A = Trip Details, Tab B = Itinerary)
export const TRIP_PLAN_TABS = {
  A: {
    key: 'A',
    label: 'Trip Details',
    destination: 'Santorini & Aegean Escape',
    price: 'From $1,249 / guest',
    duration: '5 days / 4 nights',
    groupSize: 'Max 10 travelers',
    included: [
      'Boutique caldera-view suite & daily breakfast',
      'Private sunset catamaran & volcanic cove swim',
      'Airport transfers & 24/7 local host support',
      'Guided Oia vineyard tasting experience',
    ],
  },
  B: {
    key: 'B',
    label: 'Itinerary',
    destination: '5-Day Highlights Preview',
    days: [
      {
        day: 'Day 1',
        title: 'Arrival in Fira & Caldera Sunset',
        detail: 'Private transfer to cliffside hotel, welcome mezze dinner overlooking the sea.',
      },
      {
        day: 'Day 2',
        title: 'Oia Walk & Catamaran Sail',
        detail: 'Morning village stroll, afternoon thermal springs and Red Beach cruise.',
      },
      {
        day: 'Day 3',
        title: 'Akrotiri Ruins & Vineyard Tasting',
        detail: 'Ancient Minoan heritage tour followed by volcanic Assyrtiko cellar tasting.',
      },
    ],
  },
};

// Container 6: Traveler Stories testimonials
export const TRAVELER_STORIES = [
  {
    id: 'story-1',
    name: 'Maya Lin',
    city: 'San Francisco, USA',
    trip: 'Santorini, Greece',
    rating: 5,
    avatarInitials: 'ML',
    quote:
      'TravelNest arranged our caldera terrace suite and private catamaran without a single hiccup. Every transfer arrived right on time.',
  },
  {
    id: 'story-2',
    name: 'Daniel Okafor',
    city: 'London, UK',
    trip: 'Kyoto, Japan',
    rating: 5,
    avatarInitials: 'DO',
    quote:
      'Our local guide knew quiet bamboo paths before the crowds arrived. It felt personal, unhurried, and worth every penny.',
  },
  {
    id: 'story-3',
    name: 'Priya Sharma',
    city: 'Singapore',
    trip: 'Swiss Alps, Switzerland',
    rating: 5,
    avatarInitials: 'PS',
    quote:
      'From glacier train seat reservations to our chalet check-in, the itinerary flowed seamlessly from day one.',
  },
  {
    id: 'story-4',
    name: 'Lucas Moreau',
    city: 'Toronto, Canada',
    trip: 'Bali, Indonesia',
    rating: 5,
    avatarInitials: 'LM',
    quote:
      'Clear pricing up front and responsive support whenever we tweaked our plans. Already booking our Maldives trip next!',
  },
];

export const FOOTER_LINKS = [
  { id: 'destinations', label: 'Destinations', href: '#destinations' },
  { id: 'support', label: 'Support', href: '#support' },
  { id: 'privacy', label: 'Privacy', href: '#privacy' },
  { id: 'terms', label: 'Terms', href: '#terms' },
];
