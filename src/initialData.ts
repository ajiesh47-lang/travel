/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WebsiteData } from './types';

export const INITIAL_WEBSITE_DATA: WebsiteData = {
  theme: {
    primaryColor: '#020617', // Elegant Dark Blue/Slate
    secondaryColor: '#D4AF37', // Gold
    fontSansTheme: 'Inter',
    fontDisplayTheme: 'Space Grotesk',
    buttonStyle: 'rounded-md',
    colorMode: 'dark',
    logoText: 'Worldclass',
  },
  homepage: {
    heroTitle: 'Discover Extraordinary Destinations Around the Globe',
    heroSubheadline: 'Your trusted travel partner for unforgettable experiences worldwide. Explore the world without limits.',
    heroBgImage: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1920&q=80',
    whyChooseUsTitle: 'Why Travelers Choose Worldclass',
    whyChooseUsDesc: 'With decades of experience and a vast global network, we transform travels into lifelong extraordinary memories.',
    ctaTitle: 'Ready to Plan Your Next Extraordinary Adventure?',
    ctaButtonText: 'Talk to an Expert',
  },
  destinations: [
    {
      id: 'dest-1',
      name: 'Paris, France',
      region: 'Europe',
      description: 'The City of Light is a global center for art, fashion, gastronomy, and culture. Stroll along the Seine, visit world-class museums, or capture the panoramic city views from Eiffel Tower.',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      highlights: ['Eiffel Tower Guided Ascent', 'Seine River Sunset Cruise', 'Louvre Museum VIP Tour', 'Charming Seine-side dinner'],
      price: '$1,299',
      duration: '7 Days',
      travelType: 'Luxury',
      featured: true,
    },
    {
      id: 'dest-2',
      name: 'Dubai, UAE',
      region: 'Middle East',
      description: 'An oasis of luxury that blends futuristic architecture with rich traditional Arabian heritage. Experience hyper-modern malls, high-speed desert dune driving, and luxury hotels.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      highlights: ['Burj Khalifa Sky-Deck Entry', 'Luxury Desert Safari with BBQ', 'Palm Jumeirah Helicopter Ride', 'Dubai Marina Yacht cruise'],
      price: '$1,850',
      duration: '5 Days',
      travelType: 'Luxury',
      featured: true,
    },
    {
      id: 'dest-3',
      name: 'Maldives',
      region: 'Asia',
      description: 'Indulge in a paradise of pristine white-sand beaches, crystal clear aquamarine lagoons, and magnificent overwater luxury bungalows designed for ultimate relaxation and romantic honeymoons.',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
      highlights: ['Private Overwater Ocean Villa', 'Sunset Dolphin Watching Yacht', 'Premium Undersea Dinner', 'Reef Snorkeling Experience'],
      price: '$2,400',
      duration: '6 Days',
      travelType: 'Honeymoon',
      featured: true,
    },
    {
      id: 'dest-4',
      name: 'Tokyo, Japan',
      region: 'Asia',
      description: 'Enjoy an immersive experience blending ultra-modern neon-lit skyscrapers with ancient historic shrines. Discover remarkable culinary excellence, gaming hubs, and historical neighborhoods.',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      highlights: ['Shibuya Sky Observation Deck', 'Tsukiji Fish Market Food Journey', 'Kyoto Day Tour via Shinkansen', 'Mount Fuji Scenic Excursion'],
      price: '$1,650',
      duration: '8 Days',
      travelType: 'Adventure',
      featured: true,
    },
    {
      id: 'dest-5',
      name: 'Swiss Alps, Switzerland',
      region: 'Europe',
      description: 'Journey to the breathtaking alpine wonderland. Admire majestic peaks, hike crystal valleys, and board iconic mountain railways in cities like Interlaken, Zermatt, and Lucerne.',
      image: 'https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80',
      highlights: ['Jungfraujoch Peak Railway Ticket', 'Lake Geneva Elegant Boat Cruise', 'Zermatt Matterhorn Glacier Hike', 'Luxury Swiss Fondue Tasting'],
      price: '$1,999',
      duration: '7 Days',
      travelType: 'Adventure',
      featured: true,
    },
    {
      id: 'dest-6',
      name: 'New York City, USA',
      region: 'North America',
      description: 'Experience the electric lifestyle of the Big Apple. Immerse yourself in the world’s financial, theatrical, and architectural core with Broadway shows, high-end shopping and scenic parks.',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
      highlights: ['Broadway Hit Show Ticket', 'Central Park Guided Bike Tour', 'Top of the Rock Observation Dec', 'Statue of Liberty Ferry Tour'],
      price: '$1,150',
      duration: '5 Days',
      travelType: 'Family',
      featured: true,
    },
    {
      id: 'dest-7',
      name: 'Serengeti, Tanzania',
      region: 'Africa',
      description: 'Witness the iconic Great Migration on these sweeping golden savannah grasslands. Spot lions, leopards, rhinos, elephants, and cape buffalo on pristine wilderness safari pathways.',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
      highlights: ['Sunrise Hot Air Balloon Safari', 'Premium 4WD Private Game Drives', 'Maasai Cultural Village Visit', 'Luxury Eco-Lodge Retreat'],
      price: '$2,800',
      duration: '6 Days',
      travelType: 'Adventure',
      featured: false,
    },
    {
      id: 'dest-8',
      name: 'Sydney, Australia',
      region: 'Australia',
      description: 'Indulge in Sydney’s harbor aesthetics, glittering beaches, and active central parks. Tour the Opera House and hike the dramatic landscapes of the nearby Blue Mountains.',
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
      highlights: ['Opera House Inside Tour', 'Sydney Harbour Luxury Cruise', 'Bondi to Coogee Coastal Walk', 'Blue Mountains Scenic Cableway'],
      price: '$1,590',
      duration: '8 Days',
      travelType: 'Family',
      featured: false,
    },
    {
      id: 'dest-9',
      name: 'Rio de Janeiro, Brazil',
      region: 'South America',
      description: 'A city framed by dramatic mountains, soft sandy beaches, and spirited samba rhythms. Visit Christ the Redeemer, ride cable cars, and feel the local carnival culture.',
      image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80',
      highlights: ['Christ the Redeemer Cog Train', 'Sugarloaf Mountain Cable Car', 'Copacabana Beach Paddle Boarding', 'Tijuca Rainforest Jeep Tour'],
      price: '$1,400',
      duration: '7 Days',
      travelType: 'Adventure',
      featured: false,
    }
  ],
  services: [
    {
      id: 'srv-1',
      title: 'Holiday Packages',
      iconName: 'Compass',
      description: 'Fully guided and self-guided overseas tours tailored for couples, families, and solo explorers with premium accommodation.',
      ctaText: 'View Packages',
    },
    {
      id: 'srv-2',
      title: 'Flight Booking',
      iconName: 'Plane',
      description: 'Instant ticket issuance with optimal route mapping, business tier upgrades, and priority check-in assistance globally.',
      ctaText: 'Search Flights',
    },
    {
      id: 'srv-3',
      title: 'Hotel Reservations',
      iconName: 'Hotel',
      description: 'Exclusive corporate and leisure partnerships with elite 5-star resorts, private villas, and handpicked boutique stays.',
      ctaText: 'Book Stays',
    },
    {
      id: 'srv-4',
      title: 'Visa Assistance',
      iconName: 'FileText',
      description: 'Surgical visa documentation review, mock interviews, and express visa processing with high success rates across embassies.',
      ctaText: 'Apply Now',
    },
    {
      id: 'srv-5',
      title: 'Cruise Packages',
      iconName: 'Ship',
      description: 'Breathtaking ocean journeys and river expeditions aboard modern premium megaships with fine dining and curated ports of call.',
      ctaText: 'Explore Cruises',
    },
    {
      id: 'srv-6',
      title: 'Travel Insurance',
      iconName: 'Shield',
      description: 'Comprehensive medical emergency protection, luggage losses, trip cancellation buffers, and global 24/7 rescue support.',
      ctaText: 'Get Quote',
    },
    {
      id: 'srv-7',
      title: 'Business Travel Solutions',
      iconName: 'Briefcase',
      description: 'Consolidated corporate rate travel desks, travel spend analytics, elite lounge accesses, and expedited flight rebookings.',
      ctaText: 'Contact Enterprise',
    },
    {
      id: 'srv-8',
      title: 'Group Tours',
      iconName: 'Users',
      description: 'Exciting custom itineraries tailored for school, corporate incentive programs, family reunions, and themed hobbies.',
      ctaText: 'Inquire Group',
    },
    {
      id: 'srv-9',
      title: 'Adventure Travel',
      iconName: 'Map',
      description: 'Thrilling off-road paths, mountain treks, polar cruises, and wildlife safaris curated for true thrill-seekers.',
      ctaText: 'Explore Expeditions',
    },
    {
      id: 'srv-10',
      title: 'Luxury Travel Planning',
      iconName: 'Sparkles',
      description: 'Exquisite, bespoke itineraries with private jet charters, private island buyouts, and dedicated concierge dispatch.',
      ctaText: 'Bespoke Inquiry',
    }
  ],
  team: [
    {
      id: 'team-1',
      name: 'Eleanor Vance',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      bio: 'Alumna of luxury travel institutions with 20+ years navigating the global hospitality map to craft the concept of Worldclass.',
    },
    {
      id: 'team-2',
      name: 'Marcus Sterling',
      role: 'Director of Global Partnerships',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      bio: 'Establishes exclusive relationships with key boutique resorts, commercial airlines, and local concierge providers across 110 countries.',
    },
    {
      id: 'team-3',
      name: 'Siddharth Mehta',
      role: 'Senior Adventure Expedition Specialist',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      bio: 'Ardent mountaineer who has planned and guided polar explorations, high-altitude treks, and luxury safaris across Africa.',
    },
    {
      id: 'team-4',
      name: 'Aria Takahashi',
      role: 'Lead Concierge & Custom Planner',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      bio: 'Specialist in tailor-made honeymoon vacations, private luxury island bookings, and high-tier personalized excursions.',
    }
  ],
  achievements: [
    { id: 'ach-1', label: 'Happy Travelers served', value: '45k+', iconName: 'Award' },
    { id: 'ach-2', label: 'Countries visited', value: '120+', iconName: 'Globe' },
    { id: 'ach-3', label: 'Premium destinations', value: '500+', iconName: 'MapPin' },
    { id: 'ach-4', label: 'Customer rating average', value: '4.9/5', iconName: 'ThumbsUp' }
  ],
  testimonials: [
    {
      id: 'test-1',
      name: 'Sophia Laurent',
      role: 'Luxury Traveler',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      comment: 'Worldclass organized our custom honeymoon trip to the Maldives. The attention to detail, private yacht arrangements, and VIP services were beyond what we ever imagined possible!',
      rating: 5,
    },
    {
      id: 'test-2',
      name: 'David Jenkins',
      role: 'Corporate Executive',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      comment: 'Managing our international executive travels used to be a nightmare. Worldclass consolidated our flight mapping, hotel bookings, and upgraded our travel support 24/7 seamlessly.',
      rating: 5,
    },
    {
      id: 'test-3',
      name: 'The Patel Family',
      role: 'Family Vacations',
      avatar: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=150&q=80',
      comment: 'Visiting Tokyo with young children can be daunting. Worldclass provided a private bilingual local guide, wheelchair and stroller-optimized tracks, and family dining bookings.',
      rating: 5,
    }
  ],
  blogPosts: [
    {
      id: 'blog-1',
      title: 'Top 10 Travel Destinations For Your 2026 Bucket List',
      slug: 'top-10-travel-destinations-2026',
      excerpt: 'From hidden architectural islets in Greece to the futuristic tech centers of East Asia, discover the defining coordinates for travelers this year.',
      content: `## A Brand New Era of Travel

The year 2026 brings an exciting return to exploring pristine coordinates. Modern travelers are moving away from overcrowded hotspots and seeking authentic, immersive cultural encounters, stunning natural elements, and sustainable luxury. Below are our curated top travel coordinates of the year.

---

### 1. Kyoto, Japan: Seamless Harmony
Kyoto captures a poetic junction where modern bullet trains glide past ancient wooden temples and quiet bamboo groves. Spring brings the spectacular pink shade of cherry blossoms, while autumn frames temple lanterns in fiery crimson maples.

### 2. Santorini, Greece: Clifftop Luxury
Known for its classic blue-domed white houses perched high above the azure Aegean Sea, Santorini remains the ultimate romantic setting. For an exceptional view, look past the crowded sunset in Oia and experience private catamaran cruises in the central caldera.

### 3. Amalfi Coast, Italy: Coastal Grandeur
Looming cliffs, cascading pastel towns, and sweet lemon groves. Driving the high Amalfi road offers premium panoramas, while historic boutique hotels built directly inside medieval monasteries provide a rich immersion into European legacy.

### 4. Banff National Park, Canada: Alpine Majesty
For adventure enthusiasts, Lake Louise represents the absolute pinnacle of scenic natural beauty. Glacial waters reflect jagged rock towers, inviting deep canoe exploration, world-class snowboarding, and rustic chalet stays.

---

### Pro Travelers Guidelines

1. **Travel Off-Peak**: Plan your visits during the mid-season months of April-May or September-October for pleasant weather with fewer crowds.
2. **Support Local Commerce**: Hire licensed local guides and dine in traditional family-owned diners.
3. **Commit to Insurance**: Never cross borders without a verified comprehensive assistance coverage plan.

Explore the world with an open mind, and let Worldclass design your custom itinerary!`,
      coverImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
      author: 'Eleanor Vance',
      date: '2026-05-18',
      readTime: '6 min read',
      category: 'Travel Inspiration',
      tags: ['Luxury', 'Guide', 'Kyoto', '2026'],
      status: 'Published',
      seoTitle: 'Top 10 Travel Destinations For Your 2026 Bucket List | Worldclass',
      seoDescription: 'Check out the absolute best coordinates for your global vacation in 2026, featuring Kyoto, Santorini, Banff, and more premium travel guides.',
      seoKeywords: 'travel goals, 2026 destinations, Kyoto, Santorini, luxury vacation planning'
    },
    {
      id: 'blog-2',
      title: 'Best Honeymoon Locations for Ultimate Seclusion and Romance',
      slug: 'best-honeymoon-locations-romance',
      excerpt: 'Indulge in private sandspits, romantic overwater ocean villas, high-elevation candlelit dinners, and serene infinity pools away from the world.',
      content: `## Romance on Your Terms

Your honeymoon should represent an oasis of absolute relaxation and connection after the whirlwind of wedding coordination. These meticulously chosen locations offer unparalleled natural landscapes, highly refined privacy, and elite five-star hospitality.

---

### 1. Maldives: Sublimely Floating
The Maldives remains the world standard for newlyweds. Each luxury resort occupies its own private coral island. Enjoy wooden docks leading directly into crystal turquoise waters, individual temperature-regulated private plunge pools, and direct marine reef snorkel paths.

### 2. Bora Bora, French Polynesia: Tropical Dream
Framed by Mount Otemanu, the turquoise central lagoon is teeming with rays, garden eels, and tropical fish. Enjoy private beach dining, traditional outrigger canoe breakfast delivery, and deep sensory volcanic mud spa treatments.

### 3. Amalfi Coast, Italy: Vintage Romance
Stroll down colorful coastal winding paths, share fresh premium gelato on historic sun-bleached piers, and dine in lemon-tree filled orchards. Stay in romantic hotels overlooking Positano cliffside profiles with absolute premium privacy.

---

### Worldclass Honey Custom Inclusions

- **Bespoke VIP Welcome**: Champagne and tropical fruit platters waiting in your oceanfront room.
- **Scenic Helicopter Charters**: Soar through breathtaking mountain backdrops directly to your luxury resort.
- **Dedicated Private Butler**: Experience 24-hour service to map excursions, coordinate yacht rentals, and prepare spa events.`,
      coverImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
      author: 'Aria Takahashi',
      date: '2026-05-24',
      readTime: '5 min read',
      category: 'Honeymoon',
      tags: ['Maldives', 'Romance', 'Bora Bora', 'Luxury'],
      status: 'Published',
      seoTitle: 'Best Honeymoon Locations for Couples in 2026 | Worldclass',
      seoDescription: 'Find the ultimate premium honeymoon coordinates of the year, detailing Maldives overwater villas and romantic Mediterranean cliffside estates.',
      seoKeywords: 'honeymoon maldives, romantic resorts, luxury couples packages, Bora Bora'
    },
    {
      id: 'blog-3',
      title: 'Travel Tips for Beginners: A Stress-Free Departure Guide',
      slug: 'travel-tips-beginners-guide',
      excerpt: 'Mastering passport backups, navigating high-density international airports, smart digital packing, and keeping local cash reserves handy.',
      content: `## Demystifying International Borders

Global exploration is incredibly rewarding, but for beginner travelers, dealing with custom immigration forms, luggage weight limits, and foreign languages can trigger anxiety. Use this simple preparation timeline to travel like a season professional.

---

### Step 1: Secure Your Digital Footprint
- **Passport Copies**: Store photographic scans of your passport, visa confirmations, and hotel vouchers in an offline cloud folder.
- **Local Banking Alerts**: Inform your bank of your visual itinerary dates so your cards don’t trigger safety locks during overseas checkouts.
- **Offline Maps**: Download the Google Map files of your destination city to ensure navigation functions even without phone service.

### Step 2: Smart Packing Discipline
- **The Roll Rule**: Rolling clothing instead of folding saves substantial suitcase volume and reduces wrinkles.
- **Medicine Kit**: Bring essential over-the-counter pain relievers, digestive pills, and allergy medicine, keeping prescription containers clearly labeled.
- **Universal Adapters**: Purchase a reliable multi-port wall charger that supports UK, EU, and AU plug shapes.

### Step 3: Navigating Airports Easily
Always arrive **3 hours early** for international departures. Keep your passport, boarding passes, and custom declarations in an easily accessible front pocket. Wear slip-on shoes to clear airport screening lines without delay!`,
      coverImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
      author: 'Eleanor Vance',
      date: '2026-05-02',
      readTime: '4 min read',
      category: 'Travel Tips',
      tags: ['Guide', 'Beginner', 'Packing', 'Planning'],
      status: 'Published',
      seoTitle: 'Travel Tips for Beginners: Stress-Free Departure Guide | Worldclass',
      seoDescription: 'Master international travel easily: learn about passport backups, emergency preparation, smart packing, and effortless airport navigation.',
      seoKeywords: 'travel tips beginners, airport protocol, passport copies, offline navigation'
    },
    {
      id: 'blog-4',
      title: 'The Smart Budget Travel Guide: Maximizing Every Dollar',
      slug: 'smart-budget-travel-guide',
      excerpt: 'Travelling the world does not require a fortune. Learn to find cheap flights, seek boutique hostels, and enjoy spectacular free activities.',
      content: `## Adventure Travel on a Budget

Who says a magnificent vacation requires five-star luxury pricing? With creative destination planning, clever booking strategies, and a focus on authentic local immersion, you can easily travel the world on a modest budget.

---

### 1. Master Flight Search Engines
- **Incognito Mode Browsing**: Use secure incognito search pages to compare tickets, preventing tracking cookies from driving up prices.
- **Mid-Week Departures**: Flying on Tuesdays and Wednesdays typically yields the absolute lowest ticket rates.
- **Transit Buffers**: Choosing budget layover connections over absolute direct flights can shave up to 50% off flight expenses.

### 2. Dive into Street Gastronomy
Skip the multi-course tourist trap diners adjacent to main avenues. Instead, head to bustling street vendor alleyways. In places like Bangkok, Mexico City, or Palermo, the street food stands provide the most authentic, flavorful culinary delicacies at a fraction of restaurant prices.

### 3. Seek Elegant Alternatives
- **Boutique Hostels**: Modern hostels feature private en-suite rooms, offering a community atmosphere, free morning walks, and sleek designs.
- **Free Museum Days**: Many historic global institutions offer free entry on select days of the month. Perfect for budget culture exploration!`,
      coverImage: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
      author: 'Siddharth Mehta',
      date: '2026-04-12',
      readTime: '5 min read',
      category: 'Budget Travel',
      tags: ['Budget', 'Tips', 'Flights', 'Street Food'],
      status: 'Published'
    },
    {
      id: 'blog-5',
      title: 'Luxury Travel Experiences: Beyond Five Stars',
      slug: 'luxury-travel-experiences-premium',
      excerpt: 'Plunge into private polar yachts, butler-serviced island rentals, and custom culinary safaris designed for the ultimate elite traveler.',
      content: `## Defining Ultra-Luxury

Elite luxury travel in 2026 has evolved beyond crystal chandeliers, golden bathroom fixtures, or classic white-glove dining. Today’s premier explorers seek rarity, absolute seclusion, and unique, custom-designed experiences tailored exclusively to their personal tastes.

---

### 1. Private Island Buyouts
For multi-generational families or private celebrity couples, renting a complete private coral resort in the Seychelles or Fiji ensures complete security, flexible scheduling, and completely customized beaches.

### 2. Tailor-Made Culinary Expeditions
Experience culinary adventures guided by Michelin-starred culinary masters. Retrieve rare white truffles in Piedmont forests, or dine in ancient temples with traditional musical ensembles arranged exclusively for your small circle.

### 3. High-Latitude Yacht Journeys
Explore the pristine, icy wilderness of Antarctica aboard high-tier luxury icebreaker ships. Unwind in heated glass observation domes, soak in premium hot tubs, and view majestic glaciers alongside marine scientists.

At Worldclass, we construct customized itineraries that turn your unique travel dreams into reality. Get in touch with our luxury concierges to start your journey today.`,
      coverImage: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
      author: 'Marcus Sterling',
      date: '2026-05-30',
      readTime: '7 min read',
      category: 'Luxury Travel',
      tags: ['Luxury', 'Expedition', 'Yacht', 'Exclusive'],
      status: 'Published'
    }
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: 'Julianne Thorne',
      email: 'j.thorne@example.com',
      phone: '+1 (555) 432-8765',
      destination: 'Paris, France',
      message: 'Hello! I am planning a surprise 10th anniversary trip to France for this October. We would love a custom itinerary with a private photographer, Seine cruise, and 5-star hotel options.',
      date: '2026-06-02T14:24:00Z',
      status: 'Pending',
    },
    {
      id: 'inq-2',
      name: 'Oliver Vance',
      email: 'oliver.vance@techcorp.com',
      phone: '+1 (555) 987-1234',
      destination: 'Swiss Alps, Switzerland',
      message: 'Looking for a premium corporate team retreat in Zermatt for 12 department heads. Need conference facilities paired with mountain activities (skiing/fondue nights).',
      date: '2026-06-03T09:12:00Z',
      status: 'Pending',
    },
    {
      id: 'inq-3',
      name: 'Amara Lopez',
      email: 'amara.l@example.com',
      phone: '+1 (555) 303-9182',
      destination: 'Maldives',
      message: 'I would love to get a quote for the overwater lagoon bungalows. Are airport seaplane transfers fully included in the travel package price?',
      date: '2026-05-29T11:05:00Z',
      status: 'Reviewed',
    }
  ],
  seo: {
    metaTitle: 'Worldclass Travel Agency - Explore the World Without Limits',
    metaDescription: 'Worldclass is an elite international travel agency specializing in custom luxury stays, adventure tours, family vacations, business travel, and world tours.',
    canonicalUrl: 'https://worldclass-travel.com',
    robotsTxt: `User-agent: *\nDisallow: /admin\n\nSitemap: https://worldclass-travel.com/sitemap.xml`,
    sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://worldclass-travel.com/</loc>\n    <lastmod>2026-06-04</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://worldclass-travel.com/about</loc>\n    <lastmod>2026-06-04</lastmod>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://worldclass-travel.com/destinations</loc>\n    <lastmod>2026-06-04</lastmod>\n    <priority>0.9</priority>\n  </url>\n</urlset>`,
  }
};
