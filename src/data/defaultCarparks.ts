import { LTADataMallCarParkItem } from '../types';

export const SINGAPORE_CARPARKS_BASE: (LTADataMallCarParkItem & { TotalLots: number; Rates: { weekday: string; saturday: string; sunday: string }; Category: 'Mall' | 'Commercial' | 'HDB' | 'Hotel' | 'Attraction' | 'Transport' })[] = [
  // --- MARINA & DOWNTOWN / CBD ---
  {
    CarParkID: "1",
    Area: "Marina",
    Development: "Suntec City Mall",
    Location: "1.29375 103.85718",
    AvailableLots: 342,
    TotalLots: 3100,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.60/hr (7am-5pm), $3.20/entry (5pm-7am)",
      saturday: "$2.60/hr for 1st 2hr, then $0.60/30min",
      sunday: "$2.60/hr for 1st 2hr, then $0.60/30min"
    }
  },
  {
    CarParkID: "2",
    Area: "Marina",
    Development: "Marina Square",
    Location: "1.29130 103.85780",
    AvailableLots: 185,
    TotalLots: 1400,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.40 for 1st 2hr, then $1.20/30min",
      saturday: "$2.40 for 1st 2hr, then $1.20/30min",
      sunday: "$2.40 for 1st 2hr, then $1.20/30min"
    }
  },
  {
    CarParkID: "3",
    Area: "Marina",
    Development: "Millenia Walk",
    Location: "1.29290 103.85960",
    AvailableLots: 94,
    TotalLots: 800,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.30 for 1st hr, then $1.10/15min",
      saturday: "$2.20 for 1st 2hr, then $1.10/hr",
      sunday: "$2.20 for 1st 2hr, then $1.10/hr"
    }
  },
  {
    CarParkID: "4",
    Area: "Marina",
    Development: "Marina Bay Sands (MBS)",
    Location: "1.28340 103.86070",
    AvailableLots: 420,
    TotalLots: 2500,
    LotType: "C",
    Agency: "LTA",
    Category: "Attraction",
    Rates: {
      weekday: "$14.00 for 1st hr, $1.50/30min (Max $32.00)",
      saturday: "$14.00 for 1st hr, $1.50/30min",
      sunday: "$14.00 for 1st hr, $1.50/30min"
    }
  },
  {
    CarParkID: "5",
    Area: "Marina",
    Development: "Esplanade - Theatres on the Bay",
    Location: "1.28980 103.85580",
    AvailableLots: 88,
    TotalLots: 820,
    LotType: "C",
    Agency: "LTA",
    Category: "Attraction",
    Rates: {
      weekday: "$2.30/hr (6am-6pm), $7.00/entry (6pm-6am)",
      saturday: "$2.30/hr (6am-6pm), $7.00/entry (6pm-6am)",
      sunday: "$2.30/hr (6am-6pm), $7.00/entry (6pm-6am)"
    }
  },
  {
    CarParkID: "6",
    Area: "Marina",
    Development: "Singapore Flyer",
    Location: "1.28930 103.86310",
    AvailableLots: 120,
    TotalLots: 300,
    LotType: "C",
    Agency: "LTA",
    Category: "Attraction",
    Rates: {
      weekday: "$2.50/hr (6am-12am)",
      saturday: "$2.50/hr (6am-12am)",
      sunday: "$2.50/hr (6am-12am)"
    }
  },
  {
    CarParkID: "7",
    Area: "Marina",
    Development: "Gardens by the Bay (Main)",
    Location: "1.28160 103.86360",
    AvailableLots: 215,
    TotalLots: 1200,
    LotType: "C",
    Agency: "LTA",
    Category: "Attraction",
    Rates: {
      weekday: "$0.035/min ($2.10/hr, Max $30)",
      saturday: "$0.035/min ($2.10/hr)",
      sunday: "$0.035/min ($2.10/hr)"
    }
  },
  {
    CarParkID: "8",
    Area: "Marina",
    Development: "Raffles City Shopping Centre",
    Location: "1.29380 103.85320",
    AvailableLots: 160,
    TotalLots: 1050,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.00 for 1st hr, $0.60/15min",
      saturday: "$3.00 for 1st 2hr, $0.60/15min",
      sunday: "$3.00 for 1st 2hr, $0.60/15min"
    }
  },
  {
    CarParkID: "9",
    Area: "Marina",
    Development: "Marina One",
    Location: "1.27780 103.85370",
    AvailableLots: 280,
    TotalLots: 1500,
    LotType: "C",
    Agency: "LTA",
    Category: "Commercial",
    Rates: {
      weekday: "$3.60 for 1st hr, $1.80/30min",
      saturday: "$3.20/entry after 1pm",
      sunday: "$3.20/entry whole day"
    }
  },
  {
    CarParkID: "10",
    Area: "Marina",
    Development: "One Raffles Quay",
    Location: "1.28180 103.85220",
    AvailableLots: 45,
    TotalLots: 450,
    LotType: "C",
    Agency: "LTA",
    Category: "Commercial",
    Rates: {
      weekday: "$4.50 for 1st hr, $2.25/30min",
      saturday: "$3.50/entry after 1pm",
      sunday: "$3.50/entry whole day"
    }
  },

  // --- ORCHARD ROAD PRECINCT ---
  {
    CarParkID: "11",
    Area: "Orchard",
    Development: "ION Orchard",
    Location: "1.30400 103.83190",
    AvailableLots: 84,
    TotalLots: 650,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.00 for 1st hr, $1.50/30min (8am-5pm), $4.50/entry (5pm-12am)",
      saturday: "$4.00 for 1st 2hr, $1.50/30min",
      sunday: "$4.00 for 1st 2hr, $1.50/30min"
    }
  },
  {
    CarParkID: "12",
    Area: "Orchard",
    Development: "Takashimaya / Ngee Ann City",
    Location: "1.30240 103.83470",
    AvailableLots: 32,
    TotalLots: 1100,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.27 for 1st hr, $1.64/30min",
      saturday: "$4.36 for 1st 2hr, $1.64/30min",
      sunday: "$4.36 for 1st 2hr, $1.64/30min"
    }
  },
  {
    CarParkID: "13",
    Area: "Orchard",
    Development: "Paragon Shopping Centre",
    Location: "1.30390 103.83580",
    AvailableLots: 18,
    TotalLots: 500,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.30 for 1st hr, $1.80/30min",
      saturday: "$4.90 for 1st 2hr, $1.80/30min",
      sunday: "$4.90 for 1st 2hr, $1.80/30min"
    }
  },
  {
    CarParkID: "14",
    Area: "Orchard",
    Development: "313@somerset",
    Location: "1.30100 103.83840",
    AvailableLots: 46,
    TotalLots: 280,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.00 for 1st hr, $1.50/30min",
      saturday: "$3.80 for 1st 2hr, $1.60/30min",
      sunday: "$3.80 for 1st 2hr, $1.60/30min"
    }
  },
  {
    CarParkID: "15",
    Area: "Orchard",
    Development: "Plaza Singapura",
    Location: "1.30060 103.84510",
    AvailableLots: 112,
    TotalLots: 700,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.60 for 1st hr, $0.65/15min (12am-6pm), $3.50/entry (6pm-12am)",
      saturday: "$3.20 for 1st 2hr, $0.65/15min",
      sunday: "$3.20 for 1st 2hr, $0.65/15min"
    }
  },
  {
    CarParkID: "16",
    Area: "Orchard",
    Development: "Wisma Atria",
    Location: "1.30360 103.83330",
    AvailableLots: 5,
    TotalLots: 240,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.80 for 1st hr, $1.40/30min",
      saturday: "$3.60 for 1st hr, $1.60/30min",
      sunday: "$3.60 for 1st hr, $1.60/30min"
    }
  },
  {
    CarParkID: "17",
    Area: "Orchard",
    Development: "Orchard Central",
    Location: "1.30070 103.83980",
    AvailableLots: 78,
    TotalLots: 450,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.80 for 1st hr, $1.40/30min",
      saturday: "$3.50 for 1st hr, $1.50/30min",
      sunday: "$3.50 for 1st hr, $1.50/30min"
    }
  },
  {
    CarParkID: "18",
    Area: "Orchard",
    Development: "Forum The Shopping Mall",
    Location: "1.30600 103.82900",
    AvailableLots: 53,
    TotalLots: 250,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.60 for 1st hr, $1.30/30min",
      saturday: "$3.20 for 1st hr, $1.50/30min",
      sunday: "$3.20 for 1st hr, $1.50/30min"
    }
  },
  {
    CarParkID: "19",
    Area: "Orchard",
    Development: "Wheelock Place",
    Location: "1.30480 103.83060",
    AvailableLots: 67,
    TotalLots: 210,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$3.00 for 1st hr, $1.50/30min",
      saturday: "$4.00 for 1st 2hr, $1.50/30min",
      sunday: "$4.00 for 1st 2hr, $1.50/30min"
    }
  },
  {
    CarParkID: "20",
    Area: "Orchard",
    Development: "Tanglin Mall",
    Location: "1.30510 103.82420",
    AvailableLots: 140,
    TotalLots: 500,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.50 for 1st hr, $1.20/30min",
      saturday: "$2.50 for 1st hr, $1.20/30min",
      sunday: "$2.50 for 1st hr, $1.20/30min"
    }
  },

  // --- HARBOURFRONT & SENTOSA ---
  {
    CarParkID: "21",
    Area: "HarbourFront",
    Development: "VivoCity (Basement / Multi-Storey)",
    Location: "1.26440 103.82220",
    AvailableLots: 290,
    TotalLots: 2179,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.60 for 1st hr, $0.80/30min (7am-6pm), $3.50/entry (6pm-4am)",
      saturday: "$1.90 for 1st hr, $0.95/30min",
      sunday: "$1.90 for 1st hr, $0.95/30min"
    }
  },
  {
    CarParkID: "22",
    Area: "HarbourFront",
    Development: "HarbourFront Centre",
    Location: "1.26350 103.82020",
    AvailableLots: 154,
    TotalLots: 880,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.60 for 1st hr, $0.80/30min",
      saturday: "$1.80 for 1st hr, $0.90/30min",
      sunday: "$1.80 for 1st hr, $0.90/30min"
    }
  },
  {
    CarParkID: "23",
    Area: "HarbourFront",
    Development: "Resorts World Sentosa (RWS B1)",
    Location: "1.25600 103.82000",
    AvailableLots: 610,
    TotalLots: 3500,
    LotType: "C",
    Agency: "LTA",
    Category: "Attraction",
    Rates: {
      weekday: "$6.50 for 1st hr, $1.10/30min (Max $28)",
      saturday: "$9.50 for 1st hr, $1.10/30min",
      sunday: "$9.50 for 1st hr, $1.10/30min"
    }
  },
  {
    CarParkID: "24",
    Area: "HarbourFront",
    Development: "Sentosa Beach Station Carpark",
    Location: "1.25130 103.81750",
    AvailableLots: 195,
    TotalLots: 850,
    LotType: "C",
    Agency: "LTA",
    Category: "Attraction",
    Rates: {
      weekday: "$0.04/min ($2.40/hr)",
      saturday: "$0.04/min ($2.40/hr)",
      sunday: "$0.04/min ($2.40/hr)"
    }
  },

  // --- BUGIS & BRAS BASAH & CENTRAL ---
  {
    CarParkID: "25",
    Area: "Bugis",
    Development: "Bugis Junction",
    Location: "1.29980 103.85540",
    AvailableLots: 75,
    TotalLots: 600,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.60 for 1st hr, $0.65/15min",
      saturday: "$2.60 for 1st 2hr, $0.65/15min",
      sunday: "$2.60 for 1st 2hr, $0.65/15min"
    }
  },
  {
    CarParkID: "26",
    Area: "Bugis",
    Development: "Bugis+ (Bugis Plus)",
    Location: "1.30060 103.85410",
    AvailableLots: 62,
    TotalLots: 325,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$2.60 for 1st hr, $0.65/15min",
      saturday: "$2.60 for 1st 2hr, $0.65/15min",
      sunday: "$2.60 for 1st 2hr, $0.65/15min"
    }
  },
  {
    CarParkID: "27",
    Area: "Bugis",
    Development: "DUO Galleria / DUO Tower",
    Location: "1.30010 103.85800",
    AvailableLots: 145,
    TotalLots: 550,
    LotType: "C",
    Agency: "LTA",
    Category: "Commercial",
    Rates: {
      weekday: "$3.50 for 1st hr, $1.75/30min",
      saturday: "$3.00/entry after 1pm",
      sunday: "$3.00/entry whole day"
    }
  },
  {
    CarParkID: "28",
    Area: "Bugis",
    Development: "National Library (Victoria St)",
    Location: "1.29760 103.85430",
    AvailableLots: 88,
    TotalLots: 240,
    LotType: "C",
    Agency: "URA",
    Category: "Commercial",
    Rates: {
      weekday: "$1.40 for 1st hr, $0.70/30min",
      saturday: "$1.40 for 1st hr, $0.70/30min",
      sunday: "$1.40 for 1st hr, $0.70/30min"
    }
  },

  // --- JURONG LAKE DISTRICT & WEST ---
  {
    CarParkID: "29",
    Area: "Jurong",
    Development: "Jem Shopping Mall",
    Location: "1.33330 103.74340",
    AvailableLots: 135,
    TotalLots: 690,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.70 for 1st hr, $0.60/15min (6am-6pm), $3.00/entry (6pm-6am)",
      saturday: "$2.50 for 1st 2hr, $0.60/15min",
      sunday: "$2.50 for 1st 2hr, $0.60/15min"
    }
  },
  {
    CarParkID: "30",
    Area: "Jurong",
    Development: "Westgate",
    Location: "1.33400 103.74230",
    AvailableLots: 98,
    TotalLots: 610,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.60 for 1st hr, $0.55/15min",
      saturday: "$2.50 for 1st 2hr, $0.55/15min",
      sunday: "$2.50 for 1st 2hr, $0.55/15min"
    }
  },
  {
    CarParkID: "31",
    Area: "Jurong",
    Development: "IMM Building",
    Location: "1.33470 103.74680",
    AvailableLots: 220,
    TotalLots: 1300,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "1st hr FREE, then $1.50/hr",
      saturday: "$1.60 for 1st hr, $0.50/15min",
      sunday: "$1.60 for 1st hr, $0.50/15min"
    }
  },
  {
    CarParkID: "32",
    Area: "Jurong",
    Development: "Jurong Point Shopping Centre",
    Location: "1.33980 103.70670",
    AvailableLots: 175,
    TotalLots: 1420,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.40 for 1st 2hr, $0.60/30min",
      saturday: "$2.40 for 1st 2hr, $0.70/30min",
      sunday: "$2.40 for 1st 2hr, $0.70/30min"
    }
  },

  // --- CHANGI & EAST ---
  {
    CarParkID: "33",
    Area: "Changi",
    Development: "Jewel Changi Airport (General 2M-B2M)",
    Location: "1.36020 103.98970",
    AvailableLots: 390,
    TotalLots: 2500,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$0.04/min for 1st 90min, $5.00/30min thereafter",
      saturday: "$0.04/min for 1st 90min, $5.00/30min thereafter",
      sunday: "$0.04/min for 1st 90min, $5.00/30min thereafter"
    }
  },
  {
    CarParkID: "34",
    Area: "Changi",
    Development: "Changi Airport Terminal 3 (Car Park 3A)",
    Location: "1.35560 103.98600",
    AvailableLots: 410,
    TotalLots: 1800,
    LotType: "C",
    Agency: "LTA",
    Category: "Transport",
    Rates: {
      weekday: "$0.04/min ($2.40/hr)",
      saturday: "$0.04/min ($2.40/hr)",
      sunday: "$0.04/min ($2.40/hr)"
    }
  },
  {
    CarParkID: "35",
    Area: "Tampines",
    Development: "Tampines Mall",
    Location: "1.35260 103.94470",
    AvailableLots: 65,
    TotalLots: 620,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.60 for 1st hr, $0.55/15min",
      saturday: "$2.40 for 1st 2hr, $0.60/15min",
      sunday: "$2.40 for 1st 2hr, $0.60/15min"
    }
  },
  {
    CarParkID: "36",
    Area: "Tampines",
    Development: "Our Tampines Hub (OTH)",
    Location: "1.35330 103.94040",
    AvailableLots: 148,
    TotalLots: 1400,
    LotType: "C",
    Agency: "URA",
    Category: "Commercial",
    Rates: {
      weekday: "$0.02/min ($1.20/hr, 12am-6pm), $2.40/entry (6pm-12am)",
      saturday: "$0.02/min ($1.20/hr)",
      sunday: "$0.02/min ($1.20/hr)"
    }
  },
  {
    CarParkID: "37",
    Area: "Bedok",
    Development: "Bedok Mall",
    Location: "1.32430 103.92980",
    AvailableLots: 82,
    TotalLots: 560,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.60 for 1st hr, $0.55/15min",
      saturday: "$2.40 for 1st 2hr, $0.55/15min",
      sunday: "$2.40 for 1st 2hr, $0.55/15min"
    }
  },
  {
    CarParkID: "38",
    Area: "Punggol",
    Development: "Waterway Point",
    Location: "1.40670 103.90220",
    AvailableLots: 195,
    TotalLots: 880,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.40 for 1st hr, $0.50/15min",
      saturday: "$1.60 for 1st hr, $0.50/15min",
      sunday: "$1.60 for 1st hr, $0.50/15min"
    }
  },
  {
    CarParkID: "39",
    Area: "Woodlands",
    Development: "Causeway Point",
    Location: "1.43610 103.78590",
    AvailableLots: 120,
    TotalLots: 840,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.50 for 1st hr, $0.50/15min",
      saturday: "$1.80 for 1st hr, $0.50/15min",
      sunday: "$1.80 for 1st hr, $0.50/15min"
    }
  },
  {
    CarParkID: "40",
    Area: "Serangoon",
    Development: "NEX Shopping Mall",
    Location: "1.35080 103.87230",
    AvailableLots: 110,
    TotalLots: 760,
    LotType: "C",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.60 for 1st hr, $0.55/15min",
      saturday: "$2.20 for 1st 2hr, $0.55/15min",
      sunday: "$2.20 for 1st 2hr, $0.55/15min"
    }
  },

  // --- MOTORCYCLE & HEAVY VEHICLE LOTS SAMPLE ---
  {
    CarParkID: "41",
    Area: "Marina",
    Development: "Suntec City (Motorcycle Bay)",
    Location: "1.29380 103.85710",
    AvailableLots: 42,
    TotalLots: 120,
    LotType: "Y",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.50/entry per day",
      saturday: "$1.50/entry per day",
      sunday: "$1.50/entry per day"
    }
  },
  {
    CarParkID: "42",
    Area: "Orchard",
    Development: "ION Orchard (Motorcycle Bay)",
    Location: "1.30410 103.83200",
    AvailableLots: 14,
    TotalLots: 60,
    LotType: "Y",
    Agency: "LTA",
    Category: "Mall",
    Rates: {
      weekday: "$1.50/entry per day",
      saturday: "$1.50/entry per day",
      sunday: "$1.50/entry per day"
    }
  },
  {
    CarParkID: "43",
    Area: "Jurong",
    Development: "Jurong Industrial Heavy Vehicle Park",
    Location: "1.32000 103.71500",
    AvailableLots: 35,
    TotalLots: 90,
    LotType: "H",
    Agency: "URA",
    Category: "Transport",
    Rates: {
      weekday: "$1.20/30min (Heavy Vehicle)",
      saturday: "$1.20/30min",
      sunday: "$1.20/30min"
    }
  },
  {
    CarParkID: "44",
    Area: "Changi",
    Development: "Changi Logistics Heavy Park",
    Location: "1.36800 103.97200",
    AvailableLots: 28,
    TotalLots: 80,
    LotType: "H",
    Agency: "URA",
    Category: "Transport",
    Rates: {
      weekday: "$1.20/30min (Heavy Vehicle)",
      saturday: "$1.20/30min",
      sunday: "$1.20/30min"
    }
  },

  // --- HDB RESIDENTIAL HUBS ---
  {
    CarParkID: "HDB_TP2",
    Area: "Toa Payoh",
    Development: "Toa Payoh Central HDB Hub (TP2)",
    Location: "1.33240 103.84750",
    AvailableLots: 210,
    TotalLots: 650,
    LotType: "C",
    Agency: "HDB",
    Category: "HDB",
    Rates: {
      weekday: "$1.20/hr (7am-10:30pm), $0.60/hr (10:30pm-7am)",
      saturday: "$1.20/hr (7am-10:30pm)",
      sunday: "$1.20/hr (7am-10:30pm)"
    }
  },
  {
    CarParkID: "HDB_AMK",
    Area: "Ang Mo Kio",
    Development: "AMK Hub / Central HDB Carpark",
    Location: "1.36920 103.84850",
    AvailableLots: 130,
    TotalLots: 520,
    LotType: "C",
    Agency: "HDB",
    Category: "HDB",
    Rates: {
      weekday: "$1.20/hr ($0.60/30min)",
      saturday: "$1.20/hr",
      sunday: "$1.20/hr"
    }
  },
  {
    CarParkID: "HDB_BISHAN",
    Area: "Bishan",
    Development: "Bishan Junction 8 / HDB Multi-Storey",
    Location: "1.35030 103.84880",
    AvailableLots: 92,
    TotalLots: 480,
    LotType: "C",
    Agency: "HDB",
    Category: "HDB",
    Rates: {
      weekday: "$1.20/hr ($0.60/30min)",
      saturday: "$1.20/hr",
      sunday: "$1.20/hr"
    }
  }
];
