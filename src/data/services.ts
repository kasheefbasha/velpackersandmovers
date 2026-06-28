import { Home, Building2, CarFront, Bike, PackageOpen, Users2, Warehouse, Map, PlaneTakeoff, Ship } from 'lucide-react';

export const servicesData = [
  { 
    id: 1, 
    slug: 'home-shifting',
    icon: Home, 
    title: "Home Shifting", 
    desc: "Complete household shifting services with safe packing and transportation.",
    details: "Our home shifting services are designed to provide you with a smooth and hassle-free relocation experience. Our trained professionals treat your belongings with the utmost care, from secure packing to unpacking at your new destination.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Zero-damage guarantee",
      "Premium multi-layer packing",
      "Dedicated moving coordinator",
      "Free transit insurance up to ₹1 Lakh",
      "Unpacking and rearranging setup"
    ],
    process: [
      { title: "Pre-Move Survey", desc: "Our expert visits your home to assess the volume of goods and provide a precise estimate." },
      { title: "Secure Packing", desc: "We use high-grade bubble wrap, corrugated sheets, and customized boxes for all your items." },
      { title: "Safe Transit", desc: "Your goods are transported in weather-proof closed containers driven by verified professionals." },
      { title: "Unpacking & Setup", desc: "Upon arrival, we carefully unpack and place your furniture and boxes as per your instructions." }
    ]
  },
  { 
    id: 2, 
    slug: 'office-relocation',
    icon: Building2, 
    title: "Office Relocation", 
    desc: "Professional office relocation solutions with minimum downtime.",
    details: "We understand that time is money. Our priority during office relocation is to minimize downtime and ensure a swift, organized move. IT equipment, furniture, and documents are securely transported and arranged to your specifications.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Weekend & after-hours moving",
      "Specialized IT infrastructure handling",
      "Color-coded departmental tagging",
      "Confidential document security",
      "Heavy equipment lifting setup"
    ],
    process: [
      { title: "Strategic Planning", desc: "We draft a customized relocation blueprint to ensure zero disruption to your business." },
      { title: "IT Disconnect", desc: "Our tech experts carefully dismantle servers, computers, and complex IT networks." },
      { title: "Categorized Packing", desc: "Every item is tagged and packed department-wise for seamless tracking." },
      { title: "Reinstallation", desc: "We set up your new office exactly to layout specifications, ready for immediate use." }
    ]
  },
  { 
    id: 3, 
    slug: 'car-transportation',
    icon: CarFront, 
    title: "Car Transportation", 
    desc: "Safe enclosed vehicle transportation across India.",
    details: "Ship your valuable vehicle with confidence. We use specialized enclosed carriers with advanced securement methods to transport your car anywhere in India without a single scratch.",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Enclosed custom car carriers",
      "Hydraulic loading ramps",
      "Wheel-chock securement system",
      "GPS live tracking",
      "Door-to-door delivery"
    ],
    process: [
      { title: "Condition Report", desc: "We conduct a thorough pre-transit inspection and document the current state of your vehicle." },
      { title: "Safe Loading", desc: "Your car is carefully driven onto our specialized carrier using secure hydraulic ramps." },
      { title: "Transit Monitoring", desc: "The vehicle is tracked 24/7 during transit, and you receive daily status updates." },
      { title: "Final Handover", desc: "We deliver your car to the destination and conduct a joint final inspection." }
    ]
  },
  { 
    id: 4, 
    slug: 'bike-transportation',
    icon: Bike, 
    title: "Bike Transportation", 
    desc: "Damage-free bike transportation with secure handling.",
    details: "Your two-wheeler is in safe hands. We offer custom packing and specialized transport options designed specifically for motorcycles, ensuring they reach the destination safely.",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Multi-layer scratch-proof packing",
      "Dedicated two-wheeler carriers",
      "Mirror and indicator protection",
      "Fast-track delivery options",
      "Comprehensive insurance"
    ],
    process: [
      { title: "Pre-Check", desc: "We document the bike's condition and remove loose accessories for safety." },
      { title: "Protective Wrapping", desc: "The bike is wrapped in bubble wrap, foam sheets, and corrugated boxes." },
      { title: "Secured Loading", desc: "We use nylon straps to firmly secure the bike inside the carrier, preventing movement." },
      { title: "Safe Unloading", desc: "At the destination, the bike is unpacked and handed over in pristine condition." }
    ]
  },
  { 
    id: 5, 
    slug: 'packing-and-moving',
    icon: PackageOpen, 
    title: "Packing & Moving", 
    desc: "Premium packing materials with trained professionals.",
    details: "Our packing experts use high-quality, international-grade packing materials to ensure every item, fragile or bulky, is protected against dust and impact during transit.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Export-quality materials",
      "Custom wooden crating for antiques",
      "Specialized glassware packing",
      "Eco-friendly packing options",
      "Inventory labeling system"
    ],
    process: [
      { title: "Material Selection", desc: "We select the right packing materials based on the fragility and size of your items." },
      { title: "Systematic Packing", desc: "Items are packed room-by-room to maintain organization and ease of unpacking." },
      { title: "Inventory Listing", desc: "A detailed inventory list is created and matched against loaded items." },
      { title: "Secure Sealing", desc: "All boxes are double-taped and shrink-wrapped for maximum security." }
    ]
  },
  { 
    id: 6, 
    slug: 'loading-and-unloading',
    icon: Users2, 
    title: "Loading & Unloading", 
    desc: "Safe loading and unloading with expert labor support.",
    details: "Our experienced moving crews use state-of-the-art equipment to handle the heavy lifting, securing your items properly while loading and carefully offloading them upon arrival.",
    image: "https://images.unsplash.com/photo-1622473590773-f588134b6ce7?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Trained and verified workforce",
      "Modern handling equipment (dollies, ramps)",
      "Strategic weight distribution in trucks",
      "Careful handling of heavy furniture",
      "Safety gear protocols"
    ],
    process: [
      { title: "Route Assessment", desc: "We check the pathways for obstacles and plan the safest route for moving items." },
      { title: "Equipment Deployment", desc: "Appropriate moving equipment like hand trucks and sliders are prepared." },
      { title: "Strategic Loading", desc: "Heavy items are loaded first to balance the truck, followed by lighter boxes." },
      { title: "Careful Offloading", desc: "Items are offloaded systematically and placed directly in their designated rooms." }
    ]
  },
  { 
    id: 7, 
    slug: 'warehousing-and-storage',
    icon: Warehouse, 
    title: "Warehousing & Storage", 
    desc: "Secure warehouse and storage facilities with monitoring.",
    details: "Whether you need short-term or long-term storage, our warehousing facilities are 24/7 monitored, climate-controlled, and fully secure, giving you complete peace of mind.",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2940&auto=format&fit=crop",
    features: [
      "24/7 CCTV surveillance",
      "Climate-controlled units",
      "Fire and pest protection",
      "Flexible storage durations",
      "Palletized storage systems"
    ],
    process: [
      { title: "Inventory Check", desc: "Goods are inspected and an inward inventory receipt is generated." },
      { title: "Protective Storage Packing", desc: "Items are given an extra layer of protective wrap suitable for long-term storage." },
      { title: "Secure Placement", desc: "Goods are placed in designated zones or private units within our warehouse." },
      { title: "Easy Retrieval", desc: "When you need your items, just notify us and we arrange swift retrieval and delivery." }
    ]
  },
  { 
    id: 8, 
    slug: 'domestic-relocation',
    icon: Map, 
    title: "Domestic Relocation", 
    desc: "Affordable domestic relocation services with timely delivery.",
    details: "Moving across the country? No problem. We provide an extensive network across India and provide GPS-enabled fleets for real-time tracking of your shipment.",
    image: "https://images.unsplash.com/photo-1620330101768-450f3f6c8d7e?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Pan-India network coverage",
      "Dedicated or part-load transport options",
      "Real-time GPS tracking",
      "Inter-state permit management",
      "Guaranteed transit times"
    ],
    process: [
      { title: "Nationwide Planning", desc: "We calculate the best route and estimate exact transit times." },
      { title: "End-to-End Handling", desc: "From packing at origin to unpacking at destination, we manage it all." },
      { title: "Journey Updates", desc: "You receive proactive updates as your goods cross state borders." },
      { title: "Final Settlement", desc: "We ensure all items arrive safely and assist with final setup in your new city." }
    ]
  },
  { 
    id: 9, 
    slug: 'air-cargo-services',
    icon: PlaneTakeoff, 
    title: "Air Cargo Services", 
    desc: "Fast and secure air freight solutions for urgent transportation.",
    details: "When time is of the essence, our air cargo services deliver rapid logistics solutions safely and efficiently at competitive pricing.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2940&auto=format&fit=crop",
    features: [
      "Express delivery options",
      "Door-to-door or airport-to-airport",
      "Customs clearance assistance",
      "High-value goods handling",
      "Priority boarding for shipments"
    ],
    process: [
      { title: "Express Pickup", desc: "We offer priority pickup services directly from your location." },
      { title: "Air-Safe Packing", desc: "Goods are packed according to strict airline safety and dimension regulations." },
      { title: "Flight Transit", desc: "Your shipment is loaded onto the earliest available commercial or cargo flight." },
      { title: "Rapid Delivery", desc: "Upon landing, goods are quickly cleared and dispatched for final delivery." }
    ]
  },
  { 
    id: 10, 
    slug: 'sea-freight-services',
    icon: Ship, 
    title: "Sea Freight Services", 
    desc: "International shipping and logistics management services.",
    details: "Moving globally? Partner with our extensive sea freight network. We provide seamless end-to-end management for container shipping and international relocation.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2940&auto=format&fit=crop",
    features: [
      "FCL (Full Container) & LCL (Less Container)",
      "Global destination network",
      "International customs brokering",
      "Marine insurance coverage",
      "Port-to-port and door-to-door"
    ],
    process: [
      { title: "Volume Assessment", desc: "We determine whether your goods require a full container or partial space." },
      { title: "Export Packing", desc: "Items are packed using international standard moisture-resistant materials." },
      { title: "Customs & Documentation", desc: "We handle all complex export paperwork and customs clearance." },
      { title: "Ocean Transit", desc: "Your goods sail safely with regular tracking updates until they reach the destination port." }
    ]
  }
];
