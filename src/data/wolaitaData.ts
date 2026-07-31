import { Destination, RouteDestination, Accommodation, EventItem, HeritageSite, TravelTip } from '../types';

import heroImg from '../assets/images/wolaita_hero_landscape_1785519689961.jpg';
import waterfallsImg from '../assets/images/ajora_waterfalls_1785519712028.jpg';
import cultureImg from '../assets/images/wolaita_culture_1785519732415.jpg';
import hotelResortImg from '../assets/images/wolaita_resort_hotel_1785519751737.jpg';
import mocheBoragoImg from '../assets/images/moche_borago_cave_1785521244114.jpg';

export { heroImg, waterfallsImg, cultureImg, hotelResortImg, mocheBoragoImg };

export const WOLAITA_DESTINATIONS: Destination[] = [
  {
    id: 'dest-1',
    name: 'Mount Damota Summit & Cloud Forest',
    category: 'Mountains & Trails',
    tagline: 'The Guardian Mountain of Wolaita',
    description: 'Rising to nearly 3,000 meters above sea level, Mount Damota towers above Wolaita Sodo. It offers panoramic Rift Valley views, endemic flora, cold mountain springs, and premier hiking trails.',
    image: heroImg,
    rating: 4.9,
    reviewsCount: 128,
    location: 'Wolaita Sodo, 12 km from city center',
    highlights: ['3,000m Panoramic Viewpoint', 'Endemic Flora & Fauna', 'Prehistoric Cave Access', 'Birdwatching Trails']
  },
  {
    id: 'dest-2',
    name: 'Ajora Twin Waterfalls (Ajora Chaffe)',
    category: 'Nature & Waterfalls',
    tagline: 'Majestic Cascading Twin Falls',
    description: 'Two spectacular rivers fall over 100 meters down dramatic basaltic basalt rock cliffs into a lush green canyon. A stunning spectacle surrounded by dense natural foliage.',
    image: waterfallsImg,
    rating: 4.95,
    reviewsCount: 210,
    location: 'Areka District, 45 km from Sodo',
    highlights: ['Twin Cascading Waterfalls', 'Hiking Canyon Trails', 'Basalt Rock Formations', 'Photography Hotspot']
  },
  {
    id: 'dest-3',
    name: 'Moche Borago Rock Shelter',
    category: 'Heritage & Caves',
    tagline: '50,000+ Years of Human History',
    description: 'A world-famous archaeological site located at the base of Mount Damota. Excavations have revealed Middle Stone Age artifacts, cave overhang shelters, and continuous human habitation for tens of thousands of years.',
    image: mocheBoragoImg,
    rating: 4.8,
    reviewsCount: 94,
    location: 'Mount Damota Foothills',
    highlights: ['Archaeological Heritage', 'Stone Age Artifacts', 'Guided Excavation Tours', 'Ancient Cave Formations']
  },
  {
    id: 'dest-4',
    name: 'Lake Abaya & Abaya Reserve',
    category: 'Nature & Waterfalls',
    tagline: 'Rift Valley Red Water Oasis',
    description: 'Ethiopia’s second largest lake, famed for its distinct reddish-brown waters, hippopotamus colonies, giant Nile crocodiles, and scenic sunset boat cruises.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    rating: 4.75,
    reviewsCount: 165,
    location: 'Humbo / Lake Abaya Border',
    highlights: ['Sunset Boat Cruises', 'Hippo & Crocodile Safaris', 'Lakeside Eco-Lodges', 'Rift Valley Sunset']
  },
  {
    id: 'dest-5',
    name: 'Tebela Thermal Springs & Spa',
    category: 'Wellness & Springs',
    tagline: 'Healing Mineral Hot Waters',
    description: 'Natural volcanic thermal springs renowned across Ethiopia for therapeutic mineral waters, natural steam baths, and scenic valley surroundings.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    rating: 4.85,
    reviewsCount: 142,
    location: 'Tebela Town, Humbo Woreda',
    highlights: ['Natural Mineral Baths', 'Therapeutic Thermal Waters', 'Wellness Spa Services', 'Riverside Relaxation']
  },
  {
    id: 'dest-6',
    name: 'Wolaita Cultural Village & Heritage Hall',
    category: 'Culture',
    tagline: 'Living Tradition & Oral History',
    description: 'Immerse in authentic Wolaita culture—experience traditional bamboo house architecture (Gole), traditional handweaving, music performance, and Bulla culinary preparation.',
    image: cultureImg,
    rating: 4.9,
    reviewsCount: 188,
    location: 'Wolaita Sodo City Center',
    highlights: ['Traditional Music & Dance', 'Bulla & Mucho Cooking Demo', 'Handwoven Textiles', 'Museum Artifacts']
  }
];

export const ROUTE_DESTINATIONS: RouteDestination[] = [
  {
    id: 'route-1',
    title: 'Wolaita Sodo & Central Urban Hub',
    subtitle: 'Gateway to Southern Hospitality',
    description: 'Explore the vibrant capital of Wolaita, boasting lively coffee houses, cultural craft markets, modern hotels, and warm local hospitality.',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1000&q=80',
    span: 'col-span-1 md:col-span-2 lg:col-span-1'
  },
  {
    id: 'route-2',
    title: 'Mount Damota High-Altitude Eco Route',
    subtitle: 'Peaks, Springs & Cloud Forests',
    description: 'Ascend the lush trails of Damota, trekking through bamboo groves, encountering endemic bird species, and taking in breathtaking Rift Valley vistas.',
    image: heroImg,
    span: 'col-span-1 md:col-span-1 lg:col-span-1'
  },
  {
    id: 'route-3',
    title: 'Ajora Twin Waterfalls Expedition',
    subtitle: 'Waterfalls & River Canyon Trails',
    description: 'Traverse scenic rural roads to witness the awe-inspiring dual waterfalls of Ajora Chaffe spilling dramatically over 100-meter cliffs.',
    image: waterfallsImg,
    span: 'col-span-1 md:col-span-1 lg:col-span-1'
  },
  {
    id: 'route-4',
    title: 'Rift Valley & Lake Abaya Safari Route',
    subtitle: 'Lakeside Wildlife & Sunset Cruises',
    description: 'Journey south toward the reddish shores of Lake Abaya, where hippo spotters and birdwatchers enjoy peaceful boat safaris.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=80',
    span: 'col-span-1 md:col-span-2 lg:col-span-2'
  },
  {
    id: 'route-5',
    title: 'Tebela Thermal Waters & Spa Wellness',
    subtitle: 'Relaxation in Volcanic Mineral Baths',
    description: 'Indulge in natural hot spring therapy surrounded by tranquil green hillsides, famous for rejuvenating body and mind.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    span: 'col-span-1 md:col-span-1 lg:col-span-1'
  }
];

export const WOLAITA_ACCOMMODATIONS: Accommodation[] = [
  {
    id: 'hotel-1',
    name: 'Lewi Resort & Spa Sodo',
    type: 'Resort',
    location: 'Sodo City Foothills, Wolaita Sodo',
    priceUSD: 85,
    priceETB: 4800,
    rating: 4.9,
    reviewsCount: 48,
    image: hotelResortImg,
    amenities: ['Swimming Pool', 'Luxury Spa', 'Mountain View', 'Free Wi-Fi', 'Restaurant & Bar', 'Airport Shuttle'],
    featured: true
  },
  {
    id: 'hotel-2',
    name: 'Damota International Hotel',
    type: 'Hotel',
    location: 'Central Boulevard, Wolaita Sodo',
    priceUSD: 65,
    priceETB: 3600,
    rating: 4.8,
    reviewsCount: 36,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Conference Rooms', 'Fine Dining', 'Bar & Lounge', '24/7 Room Service', 'Fitness Center'],
    featured: true
  },
  {
    id: 'hotel-3',
    name: 'Hotel Gutara Sodo',
    type: 'Hotel',
    location: 'Commercial District, Wolaita Sodo',
    priceUSD: 50,
    priceETB: 2800,
    rating: 4.7,
    reviewsCount: 29,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Traditional Restaurant', 'Free Wi-Fi', 'Secure Parking', 'Laundry Service'],
    featured: true
  },
  {
    id: 'hotel-4',
    name: 'Central Hotel Sodo',
    type: 'Hotel',
    location: 'Main Highway Plaza, Wolaita Sodo',
    priceUSD: 45,
    priceETB: 2500,
    rating: 4.6,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80',
    amenities: ['City View Suites', 'Breakfast Included', 'Free Wi-Fi', 'Tour Desk'],
    featured: true
  },
  {
    id: 'hotel-5',
    name: 'Paradise Lake Abaya Eco Lodge',
    type: 'Lodge',
    location: 'Lake Abaya Shoreline, 35 km Sodo',
    priceUSD: 90,
    priceETB: 5000,
    rating: 4.85,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Lakeside Bungalows', 'Boat Safaris', 'Organic Farm Dining', 'Campfire Lounge'],
    featured: true
  },
  {
    id: 'hotel-6',
    name: 'Bekele Molla Hotel Sodo',
    type: 'Guest House',
    location: 'Damota Scenic Drive, Wolaita Sodo',
    priceUSD: 40,
    priceETB: 2200,
    rating: 4.5,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Garden Terraces', 'Traditional Barbecue', 'Free Wi-Fi', 'Pet Friendly'],
    featured: true
  }
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'event-1',
    title: 'Gifata (Wolaita New Year Festival)',
    subtitle: 'The Greatest Cultural Celebration of Wolaita',
    date: 'Sep 20, 2026',
    time: '09:00 AM - 10:00 PM',
    location: 'Wolaita Sodo Grand Arena & Cultural Grounds',
    description: 'Join thousands of locals in celebrating Gifata! Experience traditional Gera music, energetic Guillia folk dancing, ceremonial feast with Bulla and Mucho, and rich cultural traditions.',
    image: cultureImg,
    priceUSD: 25,
    priceETB: 1400
  },
  {
    id: 'event-2',
    title: 'Mount Damota Summit Trail & Hike Expedition',
    subtitle: 'Eco-Trekking & Sunrise Camping',
    date: 'Oct 15, 2026',
    time: '06:00 AM - 05:00 PM',
    location: 'Mount Damota Base Camp, Sodo',
    description: 'A guided high-altitude mountain trekking event. Conquer the 3,000m peak, discover hidden springs, and enjoy a mountaintop coffee ceremony with local guides.',
    image: heroImg,
    priceUSD: 30,
    priceETB: 1700
  },
  {
    id: 'event-3',
    title: 'Ajora Waterfalls Cultural Arts & Eco Fair',
    subtitle: 'Nature, Music & Local Artisan Market',
    date: 'Nov 05, 2026',
    time: '10:00 AM - 06:00 PM',
    location: 'Ajora Twin Falls Valley Park',
    description: 'An outdoor festival highlighting Wolaita pottery, bamboo craftsmanship, traditional weaving, organic honey tasting, and live acoustic music by the cascading waterfalls.',
    image: waterfallsImg,
    priceUSD: 20,
    priceETB: 1100
  },
  {
    id: 'event-4',
    title: 'Wolaita Culinary & Traditional Coffee Festival',
    subtitle: 'Taste Authentic South Ethiopian Flavors',
    date: 'Dec 12, 2026',
    time: '11:00 AM - 08:00 PM',
    location: 'Lewi Resort & Spa Gardens, Sodo',
    description: 'Masterclass workshops and tasting booths for Wolaita’s signature delicacies: Bulla porridge, Kocho bread, Mucho roasted beef, and ceremonial clay pot coffee.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
    priceUSD: 15,
    priceETB: 850
  }
];

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: 'her-1',
    title: 'Moche Borago Prehistoric Rock Shelter',
    subtitle: 'Stone Age Human Settlement',
    description: 'Continuous excavations by international palaeoanthropologists have uncovered obsidian tools, rock shelter overhangs, fire hearths, and ancient artifacts spanning over 50 millennia of human occupation.',
    image: mocheBoragoImg,
    type: 'Archaeological'
  },
  {
    id: 'her-2',
    title: 'Ancient Gutara Defense Walls',
    subtitle: 'Kingdom Fortification Legacy',
    description: 'Massive stone defensive ramparts erected across strategic mountain passes during the historic Kingdom of Wolaita, showcasing ancient engineering marvels.',
    image: 'https://images.unsplash.com/photo-1599557994966-24e525164996?auto=format&fit=crop&w=800&q=80',
    type: 'Cultural'
  },
  {
    id: 'her-3',
    title: 'Ajora Chaffe Gorge & Falls',
    subtitle: 'Natural Geologic Monument',
    description: 'Formed millions of years ago by Rift Valley faulting, creating two majestic 100m vertical drops into lush basaltic river canyons.',
    image: waterfallsImg,
    type: 'Natural'
  },
  {
    id: 'her-4',
    title: 'Wolaita Cultural Heritage & Living Museum',
    subtitle: 'Traditional Architecture & Customs',
    description: 'Preserving the iconic elephant-shaped bamboo houses (Gole), traditional musical instruments (Dinkia horn), and royal dynasty artifacts.',
    image: cultureImg,
    type: 'Cultural'
  }
];

export const TRAVEL_TIPS: TravelTip[] = [
  {
    id: 'tip-1',
    icon: 'Info',
    title: 'General & Transport Info',
    summary: 'Accessible ~300 km south of Addis Ababa via scenic paved highway.',
    detail: 'Wolaita Sodo is easily accessible by highway from Addis Ababa (~5 hours drive) or via short domestic flights to nearby Arba Minch Airport (45 min drive to Sodo). Local taxis (Bajaj) and rental vehicles operate throughout Sodo city.'
  },
  {
    id: 'tip-2',
    icon: 'CreditCard',
    title: 'Currency and Payment',
    summary: 'Local currency is Ethiopian Birr (ETB). Cards & Mobile pay accepted.',
    detail: 'The Ethiopian Birr (ETB) is the official currency. Major hotels like Lewi Resort and Damota Hotel accept Visa and Mastercard. Mobile payments via Telebirr are widely used, and numerous ATMs are located throughout Wolaita Sodo.'
  },
  {
    id: 'tip-3',
    icon: 'FileText',
    title: 'Visa & Travel Regulations',
    summary: 'Tourist e-Visas are available online for international travelers.',
    detail: 'International tourists can conveniently apply for an Ethiopian tourist e-Visa prior to arrival at evisa.gov.et. Local tour guides in Sodo provide certified assistance for mountain trekking and cultural site visits.'
  },
  {
    id: 'tip-4',
    icon: 'Sun',
    title: 'Best Season to Visit',
    summary: 'September to May brings mild climate and clear blue skies.',
    detail: 'Wolaita enjoys a pleasant highland climate. The dry season from September through May is ideal for hiking Mount Damota, exploring Ajora Waterfalls, and participating in the grand Gifata New Year celebrations.'
  }
];

export const GALLERY_IMAGES = [
  { url: heroImg, title: 'Mount Damota Mountain Peak' },
  { url: waterfallsImg, title: 'Ajora Twin Waterfalls Gorge' },
  { url: cultureImg, title: 'Wolaita Cultural Dance & Attire' },
  { url: hotelResortImg, title: 'Lewi Resort & Spa Sodo' },
  { url: mocheBoragoImg, title: 'Moche Borago Rock Shelter & Cave' },
  { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80', title: 'Lake Abaya Sunset View' },
  { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80', title: 'Tebela Thermal Hot Springs' },
  { url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80', title: 'Traditional Wolaita Coffee Ceremony' }
];
