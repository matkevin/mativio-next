// Listing data, ported from matkevin/mativio-website index.html (P, LOC, NB, CONTACT, VIEWING, photo lists) on 8 Dec 2026.
// Facts come only from the owner (see the main repo docs/property-data.md). Unknown values show as "TBC"; rent null = "Price on request".

export type Status = "now" | "soon" | "let" | "reno" | "build";
export type PhotoRef = string | { f: string; title?: string; cat?: string };

export interface Home {
  id: string; title: string; name: string; area: string; addr?: string; near?: string; map?: string; hint?: string; units?: string;
  type: string; bhk: string; baths: string | null; sqft: number | null; parking: string | null; furn: string;
  rent: number | null; fromPrice?: boolean; deposit: string; status: Status; from?: string; added?: number | string; listed?: string; featured?: boolean;
  about: string; seo?: string; amen: string[]; card: [string, string]; photos: PhotoRef[];
  floorplan?: string; tour: { title: string; src: string }[]; video?: string; youtube?: string;
}
export interface Locality { id: string; fact?: string; name: string; area: string; img?: string; tagline?: string; about: string; hl: [string, string][]; seo?: string }
export type GuideSection = [icon: string, title: string, items: string[]];

export const HOMES: Home[] = [
  {
    "id": "devasandra",
    "title": "Devasandra Residence",
    "map": "https://maps.app.goo.gl/Pbh5tyYMyPwbS9TV8",
    "hint": "1 of 2 units available · Near New BEL Road",
    "units": "2 apartments (1 available now)",
    "baths": null,
    "sqft": null,
    "parking": "Available",
    "floorplan": "",
    "name": "Devasandra",
    "area": "Devasandra, New BEL Road, Bengaluru",
    "type": "Apartment",
    "bhk": "2 BHK",
    "furn": "Semi-furnished",
    "rent": 32000,
    "fromPrice": false,
    "status": "now",
    "from": "",
    "added": 3,
    "deposit": "To be confirmed",
    "about": "A semi-furnished apartment in an established residential neighbourhood near New BEL Road, close to Ramaiah Institute of Technology, Ramaiah Medical College and Ramaiah Memorial Hospital, with cafés, shops and everyday conveniences nearby. The building has 2 apartments at ₹32,000 per month each, with parking; 1 apartment is available now.",
    "seo": "Apartment for rent in Devasandra, Bengaluru, near New BEL Road and MS Ramaiah College.",
    "amen": [
      "Parking available",
      "Balcony",
      "Power backup",
      "Water supply 24×7",
      "CCTV"
    ],
    "card": [
      "dev_l",
      "dev_d"
    ],
    "photos": [
      "dev_l",
      "dev_d",
      "hero_light"
    ],
    "tour": [],
    "video": "",
    "youtube": ""
  },
  {
    "id": "coffee-board",
    "title": "Coffee Board Residence, #568",
    "addr": "#568, Coffee Board Layout, Hebbal Kempapura, Bengaluru 560024",
    "hint": "3 × 3 BHK apartments",
    "units": "3 × 3 BHK apartments (all occupied)",
    "baths": "1 + WC",
    "sqft": null,
    "parking": "Available",
    "floorplan": "",
    "name": "Coffee Board",
    "area": "Coffee Board Layout, Hebbal, Bengaluru",
    "type": "Apartment",
    "bhk": "3 BHK",
    "furn": "Semi-furnished",
    "rent": 40000,
    "fromPrice": false,
    "status": "let",
    "from": "",
    "added": 2,
    "deposit": "To be confirmed",
    "about": "Spacious semi-furnished 3 BHK family apartments in Coffee Board Layout, Hebbal, an established residential neighbourhood with green spaces, reputed schools and easy access to Embassy Manyata Business Park. Each apartment has 1 bathroom and 1 separate toilet. The building has parking. All apartments are currently occupied.",
    "seo": "Family apartment for rent in Coffee Board Layout, Hebbal, North Bengaluru.",
    "amen": [
      "1 bathroom + 1 toilet",
      "Parking available",
      "Balconies",
      "Power backup",
      "CCTV"
    ],
    "card": [
      "cof_l",
      "cof_d"
    ],
    "photos": [
      "cof_l",
      "cof_d",
      "hero_dark"
    ],
    "tour": [],
    "video": "",
    "youtube": ""
  },
  {
    "id": "coffee-board-1hk",
    "title": "Coffee Board Residence, #568 (1 HK)",
    "addr": "#568, Coffee Board Layout, Hebbal Kempapura, Bengaluru 560024",
    "hint": "1 HK unit",
    "units": "1 × 1 HK (occupied)",
    "baths": "1 toilet",
    "sqft": null,
    "parking": "Available",
    "floorplan": "",
    "name": "Coffee Board",
    "area": "Coffee Board Layout, Hebbal, Bengaluru",
    "type": "Apartment",
    "bhk": "1 HK",
    "furn": "Semi-furnished",
    "rent": 20000,
    "fromPrice": false,
    "status": "let",
    "from": "",
    "added": 2,
    "deposit": "To be confirmed",
    "about": "A compact semi-furnished 1 HK (hall and kitchen) unit with 1 toilet in our #568 building in Coffee Board Layout, Hebbal, sharing the building's parking. Currently occupied.",
    "seo": "1 HK for rent in Coffee Board Layout, Hebbal, North Bengaluru.",
    "amen": [
      "1 toilet",
      "Parking available",
      "Power backup",
      "CCTV"
    ],
    "card": [
      "cof_d",
      "cof_l"
    ],
    "photos": [
      "cof_d",
      "cof_l"
    ],
    "tour": [],
    "video": "",
    "youtube": ""
  },
  {
    "id": "coffee-board-674",
    "title": "Coffee Board Residence, #674",
    "addr": "#674, Coffee Board Layout, Hebbal Kempapura, Bengaluru 560024",
    "map": "https://maps.app.goo.gl/1DsC1DBcLu2BLS2V6",
    "hint": "New building · 2 × 2 BHK, 5 × 1 BHK",
    "units": "7 apartments: 2 × 2 BHK and 5 × 1 BHK",
    "baths": null,
    "sqft": null,
    "parking": "TBC",
    "floorplan": "",
    "name": "Coffee Board",
    "area": "Coffee Board Layout, Hebbal, Bengaluru",
    "type": "Apartment",
    "bhk": "1 & 2 BHK",
    "furn": "TBC",
    "rent": null,
    "fromPrice": false,
    "status": "build",
    "from": "",
    "added": 4,
    "featured": true,
    "deposit": "To be confirmed",
    "about": "A new residential building under construction in Coffee Board Layout, Hebbal, with 7 apartments: 2 two-bedroom (2 BHK) and 5 one-bedroom (1 BHK) homes. It sits in the same established neighbourhood as our #568 residence, with green spaces, reputed schools and easy access to Embassy Manyata Business Park. Rents will be announced closer to completion. Register your interest to hear first.",
    "seo": "New apartments for rent in Coffee Board Layout, Hebbal: 2 BHK and 1 BHK homes, under construction.",
    "amen": [
      "New building",
      "2 × 2 BHK",
      "5 × 1 BHK"
    ],
    "card": [
      "cof674_wide",
      "cof674_wide"
    ],
    "photos": [
      "cof674",
      "cof674_wide"
    ],
    "tour": [],
    "video": "",
    "youtube": ""
  },
  {
    "id": "kempapura",
    "title": "Kempapura Hostel",
    "addr": "1st Cross Road, Vinayaka Layout 2nd Stage, Hebbal Kempapura, Bengaluru 560024",
    "near": "Near Treat restaurant. Presidency College and St Mary's College are close by.",
    "map": "https://maps.app.goo.gl/YaLAnFr4UK3qQGUf6",
    "hint": "Hostel · 30 rooms · Whole building",
    "units": "Whole hostel building: 30 rooms with hostel dining, leased as one unit",
    "baths": null,
    "sqft": null,
    "parking": "Bike parking",
    "floorplan": "",
    "name": "Kempapura",
    "area": "Vinayaka Layout, Hebbal Kempapura, Bengaluru",
    "type": "Hostel",
    "bhk": "30 rooms",
    "furn": "Semi-furnished",
    "rent": 185000,
    "fromPrice": false,
    "status": "let",
    "from": "",
    "added": 1,
    "deposit": "To be confirmed",
    "about": "A 30-room hostel building with hostel dining and bike parking on 1st Cross Road, Vinayaka Layout 2nd Stage, Hebbal Kempapura, with Presidency College and St Mary's College close by. It is leased as one whole unit at ₹1,85,000 per month and is currently occupied.",
    "seo": "Hostel accommodation in Kempapura, Hebbal, near Presidency College, St Mary's College and Manyata Tech Park.",
    "amen": [
      "30 rooms",
      "Hostel dining",
      "Bike parking",
      "Leased as a whole unit"
    ],
    "card": [
      "kem_l",
      "kem_l"
    ],
    "photos": [
      "kem_l",
      "kem_d"
    ],
    "tour": [],
    "video": "",
    "youtube": ""
  }
];

export const LOCALITIES: Locality[] = [
  {
    "id": "devasandra",
    "fact": "Near Ramaiah Institute of Technology and Ramaiah Memorial Hospital, off New BEL Road.",
    "name": "Devasandra",
    "area": "Devasandra, off New BEL Road, near Mathikere, North Bengaluru",
    "img": "dev_d",
    "tagline": "Live close to everything",
    "about": "Experience the vibrancy of North Bengaluru in an established residential neighbourhood near New BEL Road. Renowned educational institutions, healthcare facilities, cafés, restaurants and everyday conveniences bring together accessibility, comfort and urban living.",
    "hl": [
      [
        "sprout",
        "Vibrant urban living with education, healthcare and lifestyle conveniences"
      ],
      [
        "cap",
        "Ramaiah Institute of Technology, Ramaiah Medical College and IISc nearby"
      ],
      [
        "pin",
        "New BEL Road, M.S. Ramaiah Road and Yeshwanthpur Metro Station"
      ],
      [
        "home",
        "Ideal for students, researchers, medical professionals, working professionals and families"
      ]
    ],
    "seo": "Apartments for rent in Devasandra, Bengaluru, near New BEL Road and MS Ramaiah College. Family-owned homes close to Ramaiah Medical College, IISc and Ramaiah Memorial Hospital."
  },
  {
    "id": "coffee-board",
    "fact": "Easy access to Embassy Manyata Business Park and the Outer Ring Road.",
    "name": "Coffee Board",
    "area": "Coffee Board Layout, Hebbal Kempapura, North Bengaluru",
    "img": "cof_l",
    "tagline": "A neighbourhood to call home",
    "about": "Enjoy the charm of an established residential neighbourhood with green spaces and everyday conveniences. With neighbourhood parks, reputed schools, healthcare facilities and access to major business hubs, Coffee Board Layout offers an inviting setting for family living and long-term comfort.",
    "hl": [
      [
        "sprout",
        "Established residential living with green spaces and family-oriented conveniences"
      ],
      [
        "cap",
        "Jain Heritage School, Vidya Niketan School, Presidency College and Sindhi College nearby"
      ],
      [
        "bldg",
        "Access to Embassy Manyata Business Park, Kirloskar Business Park and Brigade Magnum"
      ],
      [
        "home",
        "Ideal for families, working professionals and long-term residential tenants"
      ]
    ],
    "seo": "Apartments for rent in Coffee Board Layout, Hebbal. Family apartments in North Bengaluru near Manyata Tech Park, reputed schools and Manipal Hospital Hebbal."
  },
  {
    "id": "kempapura",
    "fact": "Close to Presidency College and St Mary's College, with BMTC and airport buses on Bellary Road (NH 44).",
    "name": "Kempapura",
    "area": "Hebbal Kempapura, North Bengaluru",
    "img": "kem_l",
    "tagline": "Stay connected to opportunity",
    "about": "Discover well-connected living within Hebbal's thriving residential and commercial corridor. Access to major technology parks, educational institutions, healthcare facilities and the airport corridor makes Kempapura a convenient location for students and working professionals.",
    "hl": [
      [
        "sprout",
        "Connected living with access to employment and educational opportunities"
      ],
      [
        "bldg",
        "Embassy Manyata Business Park, Kirloskar Business Park and Brigade Magnum nearby"
      ],
      [
        "pin",
        "Hebbal Flyover, Outer Ring Road, Bellary Road (NH 44) and the airport corridor"
      ],
      [
        "home",
        "Ideal for IT professionals, corporate employees, college students and hostel residents"
      ]
    ],
    "seo": "Accommodation in Kempapura, Hebbal. Hostel accommodation in Hebbal near Manyata Tech Park, with easy access to Bellary Road, the Outer Ring Road and the airport corridor."
  }
];

/** Neighbourhood guide by locality (owner-verified master list; no distances until measured). */
export const GUIDE: Record<string, GuideSection[]> = {
  "devasandra": [
    [
      "cap",
      "Education",
      [
        "Ramaiah Institute of Technology",
        "Ramaiah Medical College",
        "Ramaiah University of Applied Sciences",
        "Indian Institute of Science (IISc)"
      ]
    ],
    [
      "plus",
      "Healthcare",
      [
        "Ramaiah Memorial Hospital",
        "Ramaiah Medical College Hospital",
        "Local clinics and pharmacies"
      ]
    ],
    [
      "cart",
      "Lifestyle and essentials",
      [
        "New BEL Road shopping district",
        "Cafés and restaurants",
        "Supermarkets and grocery stores",
        "Bakeries",
        "Gyms and wellness centres",
        "Banks and ATMs"
      ]
    ],
    [
      "bus",
      "Connectivity",
      [
        "New BEL Road",
        "M.S. Ramaiah Road",
        "Yeshwanthpur Metro Station",
        "Yesvantpur Railway Junction",
        "BMTC bus services",
        "Mathikere, Sanjaynagar, Dollars Colony and Hebbal"
      ]
    ]
  ],
  "coffee-board": [
    [
      "sprout",
      "Parks and recreation",
      [
        "Neighbourhood parks and green spaces",
        "Walking and jogging areas",
        "Outdoor recreational facilities"
      ]
    ],
    [
      "cap",
      "Education",
      [
        "Jain Heritage School",
        "Vidya Niketan School",
        "Presidency College",
        "Sindhi College",
        "Nearby preschools"
      ]
    ],
    [
      "bldg",
      "Business and employment",
      [
        "Embassy Manyata Business Park",
        "Kirloskar Business Park",
        "Brigade Magnum",
        "Hebbal and Nagawara business corridors"
      ]
    ],
    [
      "plus",
      "Healthcare",
      [
        "Manipal Hospital Hebbal",
        "Aster CMI Hospital",
        "Bangalore Baptist Hospital"
      ]
    ],
    [
      "cart",
      "Lifestyle and essentials",
      [
        "Neighbourhood supermarkets",
        "Fresh produce and grocery stores",
        "Restaurants and cafés",
        "Bakeries",
        "Pharmacies",
        "Banks and ATMs",
        "Shopping centres"
      ]
    ],
    [
      "bus",
      "Connectivity",
      [
        "Kempapura Main Road",
        "Outer Ring Road",
        "Hebbal Junction",
        "Bellary Road",
        "Kempegowda International Airport corridor",
        "Sahakar Nagar, Amruthahalli and Nagawara"
      ]
    ]
  ],
  "kempapura": [
    [
      "bldg",
      "Business and employment",
      [
        "Embassy Manyata Business Park",
        "Kirloskar Business Park",
        "Brigade Magnum",
        "Hebbal corporate corridor"
      ]
    ],
    [
      "cap",
      "Education",
      [
        "Presidency College",
        "St Mary's College",
        "Sindhi College",
        "Vidya Niketan School",
        "Jain Heritage School"
      ]
    ],
    [
      "plus",
      "Healthcare",
      [
        "Manipal Hospital Hebbal",
        "Aster CMI Hospital",
        "Bangalore Baptist Hospital"
      ]
    ],
    [
      "cart",
      "Lifestyle and recreation",
      [
        "Esteem Mall",
        "Elements Mall",
        "Hebbal Lake",
        "Restaurants and cafés",
        "Supermarkets",
        "Fitness centres"
      ]
    ],
    [
      "bus",
      "Connectivity",
      [
        "Hebbal Flyover",
        "Outer Ring Road",
        "Bellary Road (NH 44)",
        "Kempegowda International Airport corridor",
        "BMTC and airport bus services",
        "Nagawara, Sahakar Nagar and Amruthahalli"
      ]
    ]
  ]
};

export const CONTACT = {
  "phone": "",
  "whatsapp": "",
  "email": "",
  "address": "Bengaluru, Karnataka"
};

export const VIEWING = {
  "days": 14,
  "closed": [],
  "times": [
    "10:00",
    "11:00",
    "12:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00"
  ],
  "taken": [],
  "zone": "India Standard Time (IST)"
};

export const STATUS: Record<Status, { label: string; cls: string }> = {
  now: { label: "Available now", cls: "b-now" },
  soon: { label: "Available soon", cls: "b-soon" },
  let: { label: "Currently occupied", cls: "b-occ" },
  reno: { label: "Under renovation", cls: "b-reno" },
  build: { label: "Under construction", cls: "b-build" },
};

/** Photo titles and categories for galleries. */
export const PHOTO_META: Record<string, [title: string, category: string]> = {
  "cof674": [
    "Front elevation (artist's impression)",
    "Exterior"
  ],
  "cof674_wide": [
    "Front elevation (artist's impression)",
    "Exterior"
  ],
  "dev_l": [
    "Living room",
    "Living room"
  ],
  "dev_d": [
    "Building and garden",
    "Exterior"
  ],
  "cof_l": [
    "Tree-lined entrance",
    "Exterior"
  ],
  "cof_d": [
    "Building at dusk",
    "Exterior"
  ],
  "kem_l": [
    "Bedroom",
    "Bedroom"
  ],
  "kem_d": [
    "Garden entrance",
    "Exterior"
  ],
  "hero_light": [
    "Residence in daylight",
    "Exterior"
  ],
  "hero_dark": [
    "Residence at dusk",
    "Exterior"
  ]
};

/** Photos shown whole (not cropped), e.g. renders. */
export const PHOTO_WHOLE: string[] = [
  "cof674",
  "cof674_wide"
];

/** REAL photos of our homes confirmed by the owner. Until a home has one, "Available now" shows "Photos of this home are coming soon". */
export const PHOTO_CONFIRMED: string[] = [];

/** Supabase project (Mumbai). The publishable key is public by design; never put the secret/service_role key here. */
/** Photos live in Supabase Storage (public bucket "site-assets", Mumbai) so they can be replaced without a site deploy.
 *  public/assets/photos keeps identical copies as the fallback if Supabase is unreachable. */
export const ASSETS = "https://ctzlfdfshdbhkydmwuss.supabase.co/storage/v1/object/public/site-assets";
export const SUPABASE = {
  "url": "https://ctzlfdfshdbhkydmwuss.supabase.co",
  "key": "sb_publishable_s9ilTrx3yBfmuI_OjVe-mg_5g2WZXPm"
};

/** Privacy policy and terms live on the current site until this one replaces it. */
export const PRIVACY_URL = "https://mativio-website.netlify.app/#privacy";
export const SITE = "https://manek-next.netlify.app";
