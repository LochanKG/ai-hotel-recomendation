export const mockHotels = [
  {
    id: "h-kar-1",
    name: "The Leela Palace Bengaluru",
    tagline: "Grand Royal Palace Hotel in India's Tech Capital",
    location: "Bengaluru (HAL Airport Road)",
    state: "Karnataka",
    coordinates: { lat: 12.9606, lng: 77.6484 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=12.9606,77.6484",
    rating: 4.9,
    reviewsCount: 740,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 16500, currency: "₹", unit: "/night", price_usd: 198 },
      non_ac_rooms: { price: 11000, currency: "₹", unit: "/night", price_usd: 132 }
    },
    transit_info: {
      nearest_airport: "Kempegowda Int'l Airport (BLR) - 38 km",
      nearest_railway: "KSR Bengaluru City Station (SBC) - 10 km",
      est_uber_fare: "₹450 - ₹650",
      est_rapido_fare: "₹180 - ₹240"
    },
    room_features: [
      "Royal Garden View Balcony",
      "Whisper-Quiet Central AC",
      "Free High-Speed Wi-Fi",
      "Mysore Teak Interiors"
    ],
    amenities: ["Outdoor Pool", "Jiva Spa", "Citrus Fine Dining", "Valet Parking"],
    nearby_attractions: [
      { id: "kar101", name: "Indiranagar Shopping Hub", type: "shopping", distance: "2.1 km", coordinates: { lat: 12.9784, lng: 77.6408 }, icon: "ShoppingBag" },
      { id: "kar102", name: "MG Road Metro Station", type: "transit", distance: "4.5 km", coordinates: { lat: 12.9756, lng: 77.6066 }, icon: "Train" },
      { id: "kar103", name: "Cubbon Park Botanic Sanctuary", type: "tourist", distance: "5.8 km", coordinates: { lat: 12.9763, lng: 77.5929 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-mng",
    name: "The Gateway Hotel Mangalore (Taj)",
    tagline: "Coastal Luxury Hotel Overlooking Gurupura River & Arabian Sea",
    location: "Mangaluru (Old Port Road, Coastal Karnataka)",
    state: "Karnataka",
    coordinates: { lat: 12.8615, lng: 74.8340 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=12.8615,74.8340",
    rating: 4.8,
    reviewsCount: 340,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 8200, currency: "₹", unit: "/night", price_usd: 98 },
      non_ac_rooms: { price: 5400, currency: "₹", unit: "/night", price_usd: 65 }
    },
    transit_info: {
      nearest_airport: "Mangaluru Int'l Airport (IXE) - 13 km",
      nearest_railway: "Mangaluru Central Station (MAQ) - 1.5 km",
      est_uber_fare: "₹150 - ₹250",
      est_rapido_fare: "₹60 - ₹95"
    },
    room_features: [
      "Gurupura River & Sea View Balcony",
      "Central Climate AC",
      "Free High-Speed Wi-Fi",
      "Fresh Mangalorean Seafood"
    ],
    amenities: ["Swimming Pool", "Cardamom Restaurant", "Fitness Center"],
    nearby_attractions: [
      { id: "mng101", name: "Panambur Beach & Water Sports", type: "beach", distance: "9.5 km", coordinates: { lat: 12.9510, lng: 74.8020 }, icon: "Waves" },
      { id: "mng102", name: "Tannirbhavi Beach & Ferry Point", type: "beach", distance: "4.2 km", coordinates: { lat: 12.8900, lng: 74.8150 }, icon: "Waves" },
      { id: "mng103", name: "Mangaladevi Heritage Temple", type: "tourist", distance: "1.8 km", coordinates: { lat: 12.8520, lng: 74.8420 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-madikeri",
    name: "Taj Madikeri Resort & Spa, Coorg",
    tagline: "Rainforest Eco Sanctuary & Misty Hill Station Resort",
    location: "Madikeri (Coorg / Kodagu)",
    state: "Karnataka",
    coordinates: { lat: 12.4244, lng: 75.7382 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=12.4244,75.7382",
    rating: 4.9,
    reviewsCount: 610,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 21000, currency: "₹", unit: "/night", price_usd: 252 },
      non_ac_rooms: { price: 13500, currency: "₹", unit: "/night", price_usd: 162 }
    },
    transit_info: {
      nearest_airport: "Kannur Airport (CNN) - 90 km / Mysuru MYQ - 130 km",
      nearest_railway: "Mysuru Junction (MYS) - 118 km",
      est_uber_fare: "₹1,200 - ₹1,800",
      est_rapido_fare: "₹400 - ₹650"
    },
    room_features: [
      "Rainforest Valley View Balcony",
      "Fireplace & Climate AC",
      "Private Plunge Pool"
    ],
    amenities: ["Jiva Spa", "Indoor Heated Pool", "Nature Trails"],
    nearby_attractions: [
      { id: "mad101", name: "Raja's Seat Sunset Viewpoint", type: "tourist", distance: "3.5 km", coordinates: { lat: 12.4200, lng: 75.7350 }, icon: "Compass" },
      { id: "mad102", name: "Abbey Waterfalls Cascade", type: "tourist", distance: "7.2 km", coordinates: { lat: 12.4500, lng: 75.7200 }, icon: "Waves" }
    ]
  },
  {
    id: "h-kar-uttara",
    name: "Dandeli Jungle & River Resort",
    tagline: "Western Ghats Adventure Lodge & River Rafting Retreat",
    location: "Uttara Kannada (Dandeli / Western Ghats)",
    state: "Karnataka",
    coordinates: { lat: 15.2429, lng: 74.6247 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=15.2429,74.6247",
    rating: 4.7,
    reviewsCount: 380,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 9200, currency: "₹", unit: "/night", price_usd: 110 },
      non_ac_rooms: { price: 5800, currency: "₹", unit: "/night", price_usd: 70 }
    },
    transit_info: {
      nearest_airport: "Hubballi Airport (HBX) - 65 km",
      nearest_railway: "Alnavar Junction (LWR) - 32 km",
      est_uber_fare: "₹800 - ₹1,200",
      est_rapido_fare: "₹250 - ₹400"
    },
    room_features: [
      "Kali River Rapids View",
      "Jungle Breeze AC",
      "River Rafting Included"
    ],
    amenities: ["White Water Rafting", "Night Jungle Safari"],
    nearby_attractions: [
      { id: "utt101", name: "Kali River Rafting Point", type: "transit", distance: "0.5 km", coordinates: { lat: 15.2450, lng: 74.6260 }, icon: "Waves" },
      { id: "utt102", name: "Anshi Tiger Sanctuary", type: "tourist", distance: "12.0 km", coordinates: { lat: 15.2800, lng: 74.5500 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-udupi",
    name: "The Ocean Pearl Udupi",
    tagline: "Temple City & Coastal Beach Luxury Hotel",
    location: "Udupi (Malpe Coast / Kalsanka)",
    state: "Karnataka",
    coordinates: { lat: 13.3409, lng: 74.7421 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=13.3409,74.7421",
    rating: 4.8,
    reviewsCount: 410,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 7800, currency: "₹", unit: "/night", price_usd: 94 },
      non_ac_rooms: { price: 4900, currency: "₹", unit: "/night", price_usd: 59 }
    },
    transit_info: {
      nearest_airport: "Mangaluru Airport (IXE) - 55 km",
      nearest_railway: "Udupi Railway Station (UD) - 3.5 km",
      est_uber_fare: "₹180 - ₹300",
      est_rapido_fare: "₹70 - ₹110"
    },
    room_features: [
      "Temple & Sea View Balcony",
      "Central Climate AC",
      "Udupi Vegetarian Dining"
    ],
    amenities: ["Rooftop Restaurant", "Banquet Hall", "Fitness Center"],
    nearby_attractions: [
      { id: "udp101", name: "Malpe Beach & St. Mary's Island Ferry", type: "beach", distance: "6.5 km", coordinates: { lat: 13.3550, lng: 74.7020 }, icon: "Waves" },
      { id: "udp102", name: "Udupi Sri Krishna Heritage Temple", type: "tourist", distance: "1.2 km", coordinates: { lat: 13.3380, lng: 74.7460 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-badami",
    name: "Badami Heritage Cave Resort",
    tagline: "Ancient Chalukya Rock-Cut Cave Temple Sanctuary",
    location: "Badami (Bagalkot District)",
    state: "Karnataka",
    coordinates: { lat: 15.9149, lng: 75.6768 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=15.9149,75.6768",
    rating: 4.7,
    reviewsCount: 320,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 8500, currency: "₹", unit: "/night", price_usd: 102 },
      non_ac_rooms: { price: 5200, currency: "₹", unit: "/night", price_usd: 62 }
    },
    transit_info: {
      nearest_airport: "Hubballi Airport (HBX) - 105 km",
      nearest_railway: "Badami Railway Station (BDM) - 5.0 km",
      est_uber_fare: "₹250 - ₹400",
      est_rapido_fare: "₹90 - ₹150"
    },
    room_features: [
      "Red Sandstone Rock Cliff View",
      "Split Air Conditioner",
      "Free Wi-Fi",
      "Traditional North Karnataka Thali"
    ],
    amenities: ["Swimming Pool", "Heritage Walks", "Open Air Garden Restaurant"],
    nearby_attractions: [
      { id: "bad101", name: "Badami Cave Temples (6th Century)", type: "tourist", distance: "1.2 km", coordinates: { lat: 15.9180, lng: 75.6780 }, icon: "Compass" },
      { id: "bad102", name: "Agastya Lake & Bhoothanatha Temple", type: "tourist", distance: "1.5 km", coordinates: { lat: 15.9200, lng: 75.6820 }, icon: "Compass" },
      { id: "bad103", name: "Pattadakal UNESCO Temple Complex", type: "tourist", distance: "22.0 km", coordinates: { lat: 15.9480, lng: 75.8150 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-shivamogga",
    name: "Shivamogga Jog Falls Valley Resort",
    tagline: "Gateway to India's Highest Plunge Waterfall & Sharavathi Valley",
    location: "Shivamogga / Shimoga (Jog Falls)",
    state: "Karnataka",
    coordinates: { lat: 14.2285, lng: 74.8118 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=14.2285,74.8118",
    rating: 4.8,
    reviewsCount: 450,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 9800, currency: "₹", unit: "/night", price_usd: 118 },
      non_ac_rooms: { price: 6100, currency: "₹", unit: "/night", price_usd: 73 }
    },
    transit_info: {
      nearest_airport: "Shivamogga Kuvempu Airport (RQY) - 85 km",
      nearest_railway: "Talguppa Railway Station - 14.0 km",
      est_uber_fare: "₹400 - ₹650",
      est_rapido_fare: "₹150 - ₹240"
    },
    room_features: [
      "Sharavathi River Valley View",
      "Climate AC & Ceiling Fan",
      "Free Wi-Fi",
      "Fresh Malnad Bamboo Shoot Cuisine"
    ],
    amenities: ["Waterfall Trekking", "Infinity Pool", "Ayurvedic Spa"],
    nearby_attractions: [
      { id: "shv101", name: "Jog Falls (Raja, Rani, Roarer, Rocket)", type: "tourist", distance: "2.5 km", coordinates: { lat: 14.2270, lng: 74.8130 }, icon: "Waves" },
      { id: "shv102", name: "Sharavathi Adventure Boating Jetty", type: "transit", distance: "5.0 km", coordinates: { lat: 14.2100, lng: 74.8300 }, icon: "Waves" }
    ]
  },
  {
    id: "h-kar-vijayapura",
    name: "Bijapur Gol Gumbaz Heritage Hotel",
    tagline: "Adil Shahi Architectural Marvel & Whispering Gallery Sanctuary",
    location: "Vijayapura (Bijapur)",
    state: "Karnataka",
    coordinates: { lat: 16.8302, lng: 75.7100 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=16.8302,75.7100",
    rating: 4.6,
    reviewsCount: 310,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 7200, currency: "₹", unit: "/night", price_usd: 86 },
      non_ac_rooms: { price: 4500, currency: "₹", unit: "/night", price_usd: 54 }
    },
    transit_info: {
      nearest_airport: "Solapur Airport - 100 km / Belagavi - 210 km",
      nearest_railway: "Vijayapura Railway Station (BJP) - 2.0 km",
      est_uber_fare: "₹150 - ₹250",
      est_rapido_fare: "₹50 - ₹90"
    },
    room_features: [
      "Gol Gumbaz Dome View Balcony",
      "Central AC",
      "Free High-Speed Wi-Fi",
      "North Karnataka Jolada Rotti Feast"
    ],
    amenities: ["Rooftop Restaurant", "Cultural Tours", "Free Breakfast"],
    nearby_attractions: [
      { id: "vjp101", name: "Gol Gumbaz Whispering Gallery Dome", type: "tourist", distance: "1.0 km", coordinates: { lat: 16.8310, lng: 75.7350 }, icon: "Compass" },
      { id: "vjp102", name: "Ibrahim Rauza Black Stone Monument", type: "tourist", distance: "3.2 km", coordinates: { lat: 16.8200, lng: 75.6900 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-belagavi",
    name: "Belagavi Heritage Fort Lodge",
    tagline: "Waterfalls & Gateway to Western Ghats & Goa Border",
    location: "Belagavi (Belgaum)",
    state: "Karnataka",
    coordinates: { lat: 15.8497, lng: 74.4977 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=15.8497,74.4977",
    rating: 4.7,
    reviewsCount: 390,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 8100, currency: "₹", unit: "/night", price_usd: 97 },
      non_ac_rooms: { price: 5100, currency: "₹", unit: "/night", price_usd: 61 }
    },
    transit_info: {
      nearest_airport: "Belagavi Sambra Airport (IXG) - 12 km",
      nearest_railway: "Belagavi Railway Station (BGM) - 2.5 km",
      est_uber_fare: "₹180 - ₹280",
      est_rapido_fare: "₹70 - ₹120"
    },
    room_features: [
      "Fort Moat View Balcony",
      "Central AC",
      "Free High-Speed Wi-Fi",
      "Belagavi Kunda Sweet Room Service"
    ],
    amenities: ["Swimming Pool", "Multi-Cuisine Restaurant", "Gym"],
    nearby_attractions: [
      { id: "bgm101", name: "Gokak Waterfalls & Cable Suspension Bridge", type: "tourist", distance: "60.0 km", coordinates: { lat: 16.1800, lng: 74.8200 }, icon: "Waves" },
      { id: "bgm102", name: "Belagavi Historic Fort & Kamala Basti", type: "tourist", distance: "1.5 km", coordinates: { lat: 15.8550, lng: 74.5100 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-chitradurga",
    name: "Chitradurga Fort View Resort",
    tagline: "Impenetrable Seven-Ringed Rock Fort Landmark Hotel",
    location: "Chitradurga (Fort City)",
    state: "Karnataka",
    coordinates: { lat: 14.2251, lng: 76.3980 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=14.2251,76.3980",
    rating: 4.6,
    reviewsCount: 280,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 6800, currency: "₹", unit: "/night", price_usd: 81 },
      non_ac_rooms: { price: 4200, currency: "₹", unit: "/night", price_usd: 50 }
    },
    transit_info: {
      nearest_airport: "Shivamogga Airport (RQY) - 100 km / BLR - 200 km",
      nearest_railway: "Chitradurga Railway Station (CTA) - 2.0 km",
      est_uber_fare: "₹140 - ₹220",
      est_rapido_fare: "₹50 - ₹85"
    },
    room_features: [
      "Seven-Ringed Rock Fort View",
      "Split Air Conditioner",
      "Free High-Speed Wi-Fi"
    ],
    amenities: ["Fort Trekking Guide", "Lawn Dining", "Free Parking"],
    nearby_attractions: [
      { id: "cta101", name: "Chitradurga Kallina Kote Stone Fort", type: "tourist", distance: "1.5 km", coordinates: { lat: 14.2200, lng: 76.4000 }, icon: "Compass" },
      { id: "cta102", name: "Onake Obavva Kindi Pass Monument", type: "tourist", distance: "2.0 km", coordinates: { lat: 14.2180, lng: 76.4020 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-2",
    name: "Evolve Back, Kabini",
    tagline: "Eco-Luxury Wildlife Wilderness Lodge on Kabini River",
    location: "Kabini (Mysuru District)",
    state: "Karnataka",
    coordinates: { lat: 11.9167, lng: 76.2500 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=11.9167,76.2500",
    rating: 4.9,
    reviewsCount: 520,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 22500, currency: "₹", unit: "/night", price_usd: 270 },
      non_ac_rooms: { price: 14000, currency: "₹", unit: "/night", price_usd: 168 }
    },
    transit_info: {
      nearest_airport: "Mysuru Airport (MYQ) - 75 km",
      nearest_railway: "Mysuru Junction (MYS) - 80 km",
      est_uber_fare: "₹1,800 - ₹2,400",
      est_rapido_fare: "₹600 - ₹850"
    },
    room_features: [
      "Kabini River View Deck",
      "Private Courtyard Plunge Pool",
      "Climate AC & Fan"
    ],
    amenities: ["River Safari", "Infinity Pool", "Ayurveda Spa"],
    nearby_attractions: [
      { id: "kar201", name: "Nagarhole Tiger Reserve Safari", type: "tourist", distance: "3.5 km", coordinates: { lat: 11.9300, lng: 76.2700 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-3",
    name: "Grand Mercure Mysuru",
    tagline: "Heritage Luxury Hotel near Iconic Mysuru Palace",
    location: "Mysuru (Sayyaji Rao Road)",
    state: "Karnataka",
    coordinates: { lat: 12.3168, lng: 76.6500 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=12.3168,76.6500",
    rating: 4.7,
    reviewsCount: 410,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 9500, currency: "₹", unit: "/night", price_usd: 114 },
      non_ac_rooms: { price: 6200, currency: "₹", unit: "/night", price_usd: 75 }
    },
    transit_info: {
      nearest_airport: "Mysuru Airport (MYQ) - 14 km",
      nearest_railway: "Mysuru Junction Station - 1.2 km",
      est_uber_fare: "₹120 - ₹220",
      est_rapido_fare: "₹50 - ₹80"
    },
    room_features: [
      "Chamundi Hill View",
      "Climate Control AC",
      "Free High-Speed Wi-Fi"
    ],
    amenities: ["Rooftop Pool", "By the Blue Restaurant"],
    nearby_attractions: [
      { id: "kar301", name: "Mysuru Royal Palace Monument", type: "tourist", distance: "1.8 km", coordinates: { lat: 12.3052, lng: 76.6552 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-4",
    name: "Evolve Back, Kamalapura Palace Hampi",
    tagline: "UNESCO Vijayanagara Fortress Palace Resort",
    location: "Hampi (Vijayanagara District)",
    state: "Karnataka",
    coordinates: { lat: 15.3050, lng: 76.4750 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=15.3050,76.4750",
    rating: 4.9,
    reviewsCount: 485,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 24000, currency: "₹", unit: "/night", price_usd: 288 },
      non_ac_rooms: { price: 15500, currency: "₹", unit: "/night", price_usd: 186 }
    },
    transit_info: {
      nearest_airport: "Jindal Vijayanagar Airport (VDY) - 35 km",
      nearest_railway: "Hospet Junction (HPT) - 12 km",
      est_uber_fare: "₹350 - ₹500",
      est_rapido_fare: "₹150 - ₹220"
    },
    room_features: [
      "Vijayanagara Arched Suite",
      "Split Air Conditioner",
      "Private Jacuzzi & Terrace"
    ],
    amenities: ["Olympic Sized Pool", "Vanam Spa"],
    nearby_attractions: [
      { id: "kar401", name: "Virupaksha Temple & Stone Chariot", type: "tourist", distance: "4.2 km", coordinates: { lat: 15.3350, lng: 76.4600 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-5",
    name: "The Serai Chikmagalur",
    tagline: "Luxury Coffee Plantation Villa & Wellness Retreat",
    location: "Chikmagalur (Coffee Country)",
    state: "Karnataka",
    coordinates: { lat: 13.3150, lng: 75.7750 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=13.3150,75.7750",
    rating: 4.8,
    reviewsCount: 360,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 18000, currency: "₹", unit: "/night", price_usd: 216 },
      non_ac_rooms: { price: 12000, currency: "₹", unit: "/night", price_usd: 144 }
    },
    transit_info: {
      nearest_airport: "Mangaluru Int'l Airport (IXE) - 150 km",
      nearest_railway: "Kadur Station (DRU) - 40 km",
      est_uber_fare: "₹250 - ₹400",
      est_rapido_fare: "₹120 - ₹180"
    },
    room_features: [
      "Coffee Estate Canopy View",
      "Private Heated Pool",
      "Climate AC"
    ],
    amenities: ["Oma Spa", "Estate Coffee Tours"],
    nearby_attractions: [
      { id: "kar501", name: "Mullayanagiri Peak Trek (Highest in KA)", type: "tourist", distance: "14.0 km", coordinates: { lat: 13.3907, lng: 75.7214 }, icon: "Compass" }
    ]
  },
  {
    id: "h-kar-6",
    name: "Gokarna Beachfront Heritage Resort",
    tagline: "Coastal Beach Paradise & Temple Town Sanctuary",
    location: "Gokarna (Kudle Beach, Uttara Kannada)",
    state: "Karnataka",
    coordinates: { lat: 14.5350, lng: 74.3160 },
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=14.5350,74.3160",
    rating: 4.6,
    reviewsCount: 295,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    pricing: {
      ac_rooms: { price: 8500, currency: "₹", unit: "/night", price_usd: 102 },
      non_ac_rooms: { price: 4800, currency: "₹", unit: "/night", price_usd: 58 }
    },
    transit_info: {
      nearest_airport: "Goa Mopa / Dabolim - 140 km",
      nearest_railway: "Gokarna Road Railway (GOK) - 9.0 km",
      est_uber_fare: "₹200 - ₹350",
      est_rapido_fare: "₹90 - ₹140"
    },
    room_features: [
      "Kudle Beach Sea Breeze Balcony",
      "Air Conditioning / Fan",
      "Free Wi-Fi"
    ],
    amenities: ["Beachside Pool", "Namaste Cafe"],
    nearby_attractions: [
      { id: "kar601", name: "Kudle & Om Beach Coastal Trail", type: "beach", distance: "0.2 km", coordinates: { lat: 14.5340, lng: 74.3170 }, icon: "Waves" }
    ]
  }
];
