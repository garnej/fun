export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  jobType: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageColor: string; // used for placeholder bg color
  category: string;
}

export interface Tradie {
  id: string;
  name: string;
  businessName: string;
  trade: string;
  location: string;
  suburb: string;
  state: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  description: string;
  shortBio: string;
  verified: boolean;
  licensed: boolean;
  insured: boolean;
  yearsExperience: number;
  completedJobs: number;
  responseTime: string;
  specialties: string[];
  avatar: string;
  coverColor: string;
  portfolioItems: PortfolioItem[];
  reviews: Review[];
  phone: string;
  email: string;
  website?: string;
  availability: string;
  badges: string[];
}

export const TRADE_CATEGORIES = [
  { id: "plumber", label: "Plumber", icon: "🔧" },
  { id: "electrician", label: "Electrician", icon: "⚡" },
  { id: "builder", label: "Builder", icon: "🏗️" },
  { id: "carpenter", label: "Carpenter", icon: "🪵" },
  { id: "painter", label: "Painter", icon: "🎨" },
  { id: "landscaper", label: "Landscaper", icon: "🌿" },
  { id: "tiler", label: "Tiler", icon: "🔲" },
  { id: "roofer", label: "Roofer", icon: "🏠" },
  { id: "hvac", label: "HVAC", icon: "❄️" },
  { id: "cleaner", label: "Cleaner", icon: "🧹" },
  { id: "concreter", label: "Concreter", icon: "🪨" },
  { id: "fencer", label: "Fencer", icon: "🏕️" },
];

export const TRADIES: Tradie[] = [
  {
    id: "1",
    name: "Jake Morrison",
    businessName: "Morrison Plumbing Co.",
    trade: "Plumber",
    location: "Sydney, NSW",
    suburb: "Surry Hills",
    state: "NSW",
    rating: 4.9,
    reviewCount: 142,
    hourlyRate: 120,
    description:
      "With over 15 years of experience in residential and commercial plumbing, Morrison Plumbing Co. is your trusted partner for all plumbing needs. We specialize in bathroom renovations, hot water systems, and emergency repairs. All work is guaranteed and fully licensed.",
    shortBio: "15+ years experience. Fast, reliable, and fully licensed.",
    verified: true,
    licensed: true,
    insured: true,
    yearsExperience: 15,
    completedJobs: 890,
    responseTime: "Within 1 hour",
    specialties: ["Bathroom Renovation", "Hot Water Systems", "Emergency Repairs", "Drain Clearing"],
    avatar: "JM",
    coverColor: "bg-blue-600",
    portfolioItems: [
      { id: "p1", title: "Master Bathroom Reno", description: "Complete bathroom renovation with new fixtures and tiling.", imageColor: "bg-blue-200", category: "Renovation" },
      { id: "p2", title: "Kitchen Plumbing Overhaul", description: "Full kitchen plumbing replacement and upgrade.", imageColor: "bg-blue-300", category: "Kitchen" },
      { id: "p3", title: "Hot Water System Install", description: "Installed new Rheem solar hot water system.", imageColor: "bg-blue-100", category: "Hot Water" },
      { id: "p4", title: "Laundry Room Setup", description: "New laundry room plumbing from scratch.", imageColor: "bg-sky-200", category: "Laundry" },
      { id: "p5", title: "Outdoor Shower", description: "Custom outdoor shower installation.", imageColor: "bg-cyan-200", category: "Outdoor" },
      { id: "p6", title: "Burst Pipe Emergency", description: "Same-day emergency burst pipe repair.", imageColor: "bg-blue-400", category: "Emergency" },
    ],
    reviews: [
      { id: "r1", author: "Sarah T.", avatar: "ST", rating: 5, date: "Feb 2026", comment: "Jake was fantastic — showed up on time, fixed our blocked drain in under an hour, and was incredibly professional. Would 100% recommend!", jobType: "Drain Clearing" },
      { id: "r2", author: "Michael R.", avatar: "MR", rating: 5, date: "Jan 2026", comment: "Used Morrison Plumbing for a full bathroom renovation. The work was top quality and on budget. Very happy with the result.", jobType: "Bathroom Renovation" },
      { id: "r3", author: "Linda K.", avatar: "LK", rating: 4, date: "Dec 2025", comment: "Great service for our hot water system replacement. Took a bit longer than quoted but the quality was excellent.", jobType: "Hot Water Systems" },
    ],
    phone: "0412 345 678",
    email: "jake@morrisonplumbing.com.au",
    website: "www.morrisonplumbing.com.au",
    availability: "Mon–Sat, 7am–6pm",
    badges: ["Top Rated", "Quick Responder", "1000+ Jobs"],
  },
  {
    id: "2",
    name: "Emma Chen",
    businessName: "Bright Spark Electrical",
    trade: "Electrician",
    location: "Melbourne, VIC",
    suburb: "Fitzroy",
    state: "VIC",
    rating: 4.8,
    reviewCount: 98,
    hourlyRate: 135,
    description:
      "Bright Spark Electrical provides premium electrical services for homes and businesses across Melbourne. From switchboard upgrades to solar installations, our licensed electricians deliver safe, reliable work with a 100% satisfaction guarantee.",
    shortBio: "Premium electrical services. Licensed, insured, and on time.",
    verified: true,
    licensed: true,
    insured: true,
    yearsExperience: 10,
    completedJobs: 620,
    responseTime: "Within 2 hours",
    specialties: ["Solar Installation", "Switchboard Upgrades", "EV Charger Install", "Safety Inspections"],
    avatar: "EC",
    coverColor: "bg-yellow-500",
    portfolioItems: [
      { id: "p1", title: "Solar Panel Install", description: "10kW solar system for residential home.", imageColor: "bg-yellow-200", category: "Solar" },
      { id: "p2", title: "EV Charger Setup", description: "Tesla Wall Connector installation for home garage.", imageColor: "bg-yellow-300", category: "EV" },
      { id: "p3", title: "Switchboard Upgrade", description: "Old fuse box replaced with modern switchboard.", imageColor: "bg-amber-200", category: "Electrical" },
      { id: "p4", title: "Smart Home Wiring", description: "Complete smart home electrical system setup.", imageColor: "bg-yellow-100", category: "Smart Home" },
    ],
    reviews: [
      { id: "r1", author: "Tom B.", avatar: "TB", rating: 5, date: "Mar 2026", comment: "Emma installed our solar system and EV charger. Absolutely professional, clean work, and she explained everything clearly.", jobType: "Solar Installation" },
      { id: "r2", author: "Priya M.", avatar: "PM", rating: 5, date: "Feb 2026", comment: "Fast, efficient switchboard upgrade. Very happy with the service.", jobType: "Switchboard Upgrades" },
      { id: "r3", author: "James H.", avatar: "JH", rating: 4, date: "Jan 2026", comment: "Good service overall. Pricing was fair and the work was done neatly.", jobType: "Safety Inspections" },
    ],
    phone: "0423 456 789",
    email: "emma@brightspark.com.au",
    availability: "Mon–Fri, 8am–5pm",
    badges: ["Top Rated", "Eco Friendly"],
  },
  {
    id: "3",
    name: "Dan Walsh",
    businessName: "Walsh Builds",
    trade: "Builder",
    location: "Brisbane, QLD",
    suburb: "New Farm",
    state: "QLD",
    rating: 4.7,
    reviewCount: 76,
    hourlyRate: 95,
    description:
      "Walsh Builds has been crafting quality homes and renovations in Brisbane for over 20 years. From extensions and new builds to full home renovations, we bring your vision to life with quality craftsmanship and transparent pricing.",
    shortBio: "20 years building Brisbane homes. Quality you can see.",
    verified: true,
    licensed: true,
    insured: true,
    yearsExperience: 20,
    completedJobs: 410,
    responseTime: "Within 4 hours",
    specialties: ["Home Extensions", "Renovations", "Decks & Pergolas", "New Builds"],
    avatar: "DW",
    coverColor: "bg-orange-600",
    portfolioItems: [
      { id: "p1", title: "Queenslander Restoration", description: "Full restoration of a heritage Queenslander home.", imageColor: "bg-orange-200", category: "Renovation" },
      { id: "p2", title: "Rear Extension", description: "40sqm rear extension with open plan living.", imageColor: "bg-orange-300", category: "Extension" },
      { id: "p3", title: "Alfresco Deck", description: "Spotted gum hardwood deck with pergola.", imageColor: "bg-amber-300", category: "Outdoor" },
      { id: "p4", title: "Granny Flat Build", description: "Self-contained granny flat on existing property.", imageColor: "bg-orange-100", category: "New Build" },
      { id: "p5", title: "Kitchen & Living Reno", description: "Complete kitchen and open plan living renovation.", imageColor: "bg-red-200", category: "Renovation" },
    ],
    reviews: [
      { id: "r1", author: "Karen S.", avatar: "KS", rating: 5, date: "Jan 2026", comment: "Dan and his team built our rear extension beautifully. On time, on budget, and the quality is exceptional.", jobType: "Home Extensions" },
      { id: "r2", author: "Brett C.", avatar: "BC", rating: 4, date: "Nov 2025", comment: "Great work on our deck. Had a small delay but Dan communicated throughout. Would use again.", jobType: "Decks & Pergolas" },
    ],
    phone: "0434 567 890",
    email: "dan@walshbuilds.com.au",
    website: "www.walshbuilds.com.au",
    availability: "Mon–Sat, 7am–5pm",
    badges: ["Verified Business", "20+ Years Experience"],
  },
  {
    id: "4",
    name: "Aisha Patel",
    businessName: "Green Thumb Landscaping",
    trade: "Landscaper",
    location: "Perth, WA",
    suburb: "Nedlands",
    state: "WA",
    rating: 5.0,
    reviewCount: 54,
    hourlyRate: 85,
    description:
      "Green Thumb Landscaping transforms outdoor spaces into stunning, low-maintenance gardens. We specialise in native Australian gardens, irrigation systems, and outdoor living areas. Based in Perth, we service all metro suburbs.",
    shortBio: "Transforming Perth gardens since 2018. Native plant specialists.",
    verified: true,
    licensed: false,
    insured: true,
    yearsExperience: 8,
    completedJobs: 290,
    responseTime: "Within 3 hours",
    specialties: ["Native Gardens", "Irrigation Systems", "Lawn Installation", "Retaining Walls"],
    avatar: "AP",
    coverColor: "bg-green-600",
    portfolioItems: [
      { id: "p1", title: "Native Garden Design", description: "Full front yard native garden with drip irrigation.", imageColor: "bg-green-200", category: "Garden" },
      { id: "p2", title: "Backyard Transformation", description: "Dead lawn transformed into lush outdoor living space.", imageColor: "bg-green-300", category: "Outdoor Living" },
      { id: "p3", title: "Retaining Wall", description: "Limestone retaining wall with stepped garden beds.", imageColor: "bg-lime-200", category: "Hardscape" },
    ],
    reviews: [
      { id: "r1", author: "Nick F.", avatar: "NF", rating: 5, date: "Mar 2026", comment: "Aisha turned our dead backyard into something incredible. The native garden is stunning and barely needs watering!", jobType: "Native Gardens" },
      { id: "r2", author: "Sue L.", avatar: "SL", rating: 5, date: "Feb 2026", comment: "Perfect irrigation setup. Our lawn has never looked better.", jobType: "Irrigation Systems" },
    ],
    phone: "0445 678 901",
    email: "aisha@greenthumb.com.au",
    availability: "Mon–Fri, 7am–4pm",
    badges: ["5-Star Rated", "Eco Friendly", "Quick Responder"],
  },
  {
    id: "5",
    name: "Ryan O'Brien",
    businessName: "O'Brien Painting & Decorating",
    trade: "Painter",
    location: "Adelaide, SA",
    suburb: "Glenelg",
    state: "SA",
    rating: 4.6,
    reviewCount: 88,
    hourlyRate: 75,
    description:
      "O'Brien Painting & Decorating brings colour and life to homes and businesses across Adelaide. We use premium paints and meticulous preparation techniques to deliver a flawless finish every time. Interior, exterior, and heritage restorations.",
    shortBio: "Flawless finishes inside and out. Colour consultation included.",
    verified: true,
    licensed: false,
    insured: true,
    yearsExperience: 12,
    completedJobs: 530,
    responseTime: "Same day",
    specialties: ["Interior Painting", "Exterior Painting", "Heritage Restoration", "Colour Consulting"],
    avatar: "RO",
    coverColor: "bg-purple-600",
    portfolioItems: [
      { id: "p1", title: "Victorian Terrace Exterior", description: "Full exterior repaint of 1900s terrace house.", imageColor: "bg-purple-200", category: "Exterior" },
      { id: "p2", title: "Modern Interior", description: "Open plan living area with textured feature wall.", imageColor: "bg-purple-300", category: "Interior" },
      { id: "p3", title: "Heritage Shopfront", description: "Restoration of heritage listed shopfront facade.", imageColor: "bg-violet-200", category: "Heritage" },
      { id: "p4", title: "New Build Interior", description: "Complete interior paint for new 4-bed home.", imageColor: "bg-purple-100", category: "Interior" },
    ],
    reviews: [
      { id: "r1", author: "Mel D.", avatar: "MD", rating: 5, date: "Feb 2026", comment: "Ryan's attention to detail is second to none. Our home looks like a magazine shoot. Highly recommend!", jobType: "Interior Painting" },
      { id: "r2", author: "Steve W.", avatar: "SW", rating: 4, date: "Dec 2025", comment: "Good quality work on our exterior. The preparation was very thorough.", jobType: "Exterior Painting" },
    ],
    phone: "0456 789 012",
    email: "ryan@obrienpainting.com.au",
    availability: "Mon–Sat, 7:30am–5:30pm",
    badges: ["Quick Responder", "Heritage Specialist"],
  },
  {
    id: "6",
    name: "Sam Nguyen",
    businessName: "Precision Tiling",
    trade: "Tiler",
    location: "Sydney, NSW",
    suburb: "Parramatta",
    state: "NSW",
    rating: 4.8,
    reviewCount: 63,
    hourlyRate: 90,
    description:
      "Precision Tiling delivers flawless tile installations for bathrooms, kitchens, floors, and outdoor areas. With an eye for detail and a passion for quality, we handle everything from simple repairs to full room transformations.",
    shortBio: "Flawless tile work for kitchens, bathrooms and beyond.",
    verified: false,
    licensed: false,
    insured: true,
    yearsExperience: 9,
    completedJobs: 340,
    responseTime: "Within 2 hours",
    specialties: ["Bathroom Tiling", "Kitchen Splashbacks", "Floor Tiling", "Outdoor Areas"],
    avatar: "SN",
    coverColor: "bg-teal-600",
    portfolioItems: [
      { id: "p1", title: "Luxe Bathroom", description: "Floor-to-ceiling large format tiles in master en suite.", imageColor: "bg-teal-200", category: "Bathroom" },
      { id: "p2", title: "Herringbone Kitchen", description: "Herringbone pattern subway tile splashback.", imageColor: "bg-teal-300", category: "Kitchen" },
      { id: "p3", title: "Alfresco Paving", description: "Outdoor entertaining area with slate tiles.", imageColor: "bg-cyan-300", category: "Outdoor" },
    ],
    reviews: [
      { id: "r1", author: "Anna P.", avatar: "AP", rating: 5, date: "Mar 2026", comment: "Sam did an incredible job on our bathroom. The grout lines are perfectly even and the finish is immaculate.", jobType: "Bathroom Tiling" },
      { id: "r2", author: "Chris T.", avatar: "CT", rating: 5, date: "Jan 2026", comment: "Amazing splashback for our new kitchen. Very tidy, efficient and professional.", jobType: "Kitchen Splashbacks" },
    ],
    phone: "0467 890 123",
    email: "sam@precisiontiling.com.au",
    availability: "Mon–Sat, 7am–5pm",
    badges: ["Top Rated"],
  },
];
