import { Project, Testimonial } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'dev-emerald-estates',
    title: 'Dev Emerald Estates',
    subtitle: 'Ultra-Luxury Gated Plot Community near International Airport Corridor',
    category: 'Gated Communities',
    location: 'North Airport Boulevard, Sector 14',
    city: 'Bengaluru / Hyderabad Corridor',
    reraId: 'PRM/KA/RERA/1251/309/PR/240112/006541',
    dtcpApprovalNo: 'DTCP/NPA/APPROVAL/2023/884',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    startingPrice: 48.5,
    priceUnit: 'Lakhs',
    totalLandArea: '38 Acres',
    totalPlots: 180,
    availablePlotsCount: 24,
    possessionDate: 'Ready for Immediate Registration',
    description: 'Dev Emerald Estates represents the pinnacle of land investment. Nestled along the prime 8-lane Expressway Corridor, this 38-acre gated sanctuary offers DTCP & RERA approved villa plots equipped with underground electrical cabling, avenue plantation, 60-ft blacktop roads, and a 15,000 sq ft luxury clubhouse.',
    highlights: [
      '100% Clear Title Deed with Bank Loan Approval from SBI, HDFC & ICICI',
      'Underground Drainage, Water & Fiber Optic Lines directly to plot boundary',
      '60 Feet & 40 Feet Grand Avenue Blacktop Roads with LED Streetscapes',
      'Vastu Compliant Orientations with East & North Facing Premium Plots',
      'Grand Entrance Archway with 24/7 Security & CCTV Surveillance',
      '2.5 Acres Central Park with Organic Jogging Track & Children Play Zone'
    ],
    amenities: [
      { name: 'Clubhouse & Lounge', iconName: 'Building' },
      { name: 'Underground Utilities', iconName: 'Zap' },
      { name: '60-ft Wide Roads', iconName: 'Road' },
      { name: '24/7 Security & CCTV', iconName: 'ShieldCheck' },
      { name: 'Landscaping & Parks', iconName: 'Trees' },
      { name: 'EV Charging Bay', iconName: 'BatteryCharging' }
    ],
    landmarks: [
      { name: 'International Airport', distance: '12 km', time: '14 Mins', category: 'Airport/Transit' },
      { name: '8-Lane Expressway Junction', distance: '1.5 km', time: '2 Mins', category: 'Highways/Expressways' },
      { name: 'Global Tech Park', distance: '8.5 km', time: '10 Mins', category: 'Tech Parks' },
      { name: 'International Academy & Hospital', distance: '3.2 km', time: '4 Mins', category: 'Schools/Hospitals' }
    ],
    masterplanImage: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    isTrending: true,
    plots: [
      { id: 'p101', plotNumber: 'E-101', sizeSqFt: 1200, dimensions: '30 x 40', facing: 'East', pricePerSqFt: 4050, totalPrice: 4860000, status: 'available', isParkFacing: true, isVastuCompliant: true },
      { id: 'p102', plotNumber: 'E-102', sizeSqFt: 1200, dimensions: '30 x 40', facing: 'East', pricePerSqFt: 4050, totalPrice: 4860000, status: 'available', isVastuCompliant: true },
      { id: 'p103', plotNumber: 'E-103', sizeSqFt: 1500, dimensions: '30 x 50', facing: 'North', pricePerSqFt: 4100, totalPrice: 6150000, status: 'available', isCornerPlot: true, isVastuCompliant: true },
      { id: 'p104', plotNumber: 'E-104', sizeSqFt: 1500, dimensions: '30 x 50', facing: 'North', pricePerSqFt: 4100, totalPrice: 6150000, status: 'reserved' },
      { id: 'p105', plotNumber: 'E-105', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'East', pricePerSqFt: 4200, totalPrice: 10080000, status: 'available', isParkFacing: true, isVastuCompliant: true },
      { id: 'p106', plotNumber: 'E-106', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'North-East', pricePerSqFt: 4350, totalPrice: 10440000, status: 'available', isCornerPlot: true, isVastuCompliant: true },
      { id: 'p107', plotNumber: 'E-107', sizeSqFt: 1200, dimensions: '30 x 40', facing: 'West', pricePerSqFt: 3950, totalPrice: 4740000, status: 'sold' },
      { id: 'p108', plotNumber: 'E-108', sizeSqFt: 1800, dimensions: '30 x 60', facing: 'North', pricePerSqFt: 4100, totalPrice: 7380000, status: 'available', isVastuCompliant: true },
      { id: 'p109', plotNumber: 'E-109', sizeSqFt: 4000, dimensions: '50 x 80', facing: 'East', pricePerSqFt: 4400, totalPrice: 17600000, status: 'available', isParkFacing: true, isVastuCompliant: true },
      { id: 'p110', plotNumber: 'E-110', sizeSqFt: 1200, dimensions: '30 x 40', facing: 'South', pricePerSqFt: 3900, totalPrice: 4680000, status: 'sold' },
      { id: 'p111', plotNumber: 'E-111', sizeSqFt: 1500, dimensions: '30 x 50', facing: 'East', pricePerSqFt: 4050, totalPrice: 6075000, status: 'available', isVastuCompliant: true },
      { id: 'p112', plotNumber: 'E-112', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'North', pricePerSqFt: 4200, totalPrice: 10080000, status: 'available', isParkFacing: true, isVastuCompliant: true },
    ]
  },
  {
    id: 'dev-grand-greens',
    title: 'Dev Grand Greens',
    subtitle: 'Exquisite Organic Eco-Plot Sanctuary & Weekend Haven',
    category: 'Weekend Villa Plots',
    location: 'Lakeside Hills Estate Corridor',
    city: 'Valley Greenbelt',
    reraId: 'PRM/KA/RERA/1251/310/PR/240218/007112',
    dtcpApprovalNo: 'DTCP/BDA/APPROVED/2023/1029',
    heroImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
    ],
    startingPrice: 32.0,
    priceUnit: 'Lakhs',
    totalLandArea: '52 Acres',
    totalPlots: 210,
    availablePlotsCount: 18,
    possessionDate: 'Immediate Possession Available',
    description: 'Surrounded by tranquil lake views and lush pine tree plantations, Dev Grand Greens offers peaceful luxury farmland and weekend villa plots. Enjoy private organic farming setups, solar street lamps, fruit orchards, and an eco-wellness pavilion.',
    highlights: [
      'Organic Soil Certified Farm Plots with Complimentary Fruit Plantation',
      'Private 40-ft Wide Tree-Lined Cobblestone Pathways',
      'Perimeter Fencing with Automated Gate Pass Access Control',
      'Individual Borewell Connections & Hydro-Pneumatic Irrigation Systems',
      '100% Guaranteed Land Value Appreciation along the upcoming Green Highway'
    ],
    amenities: [
      { name: 'Organic Orchard', iconName: 'Sprout' },
      { name: 'Lakeside Pavilion', iconName: 'Compass' },
      { name: 'Solar Street Lights', iconName: 'Sun' },
      { name: '24/7 Gate Patrol', iconName: 'Shield' },
      { name: 'Walking Trail', iconName: 'Footprints' }
    ],
    landmarks: [
      { name: 'National Highway 44', distance: '4 km', time: '5 Mins', category: 'Highways/Expressways' },
      { name: 'Ecotourism Lake & Resort', distance: '1 km', time: '2 Mins', category: 'Airport/Transit' },
      { name: 'Proposed Ring Road Exit', distance: '3 km', time: '4 Mins', category: 'Highways/Expressways' }
    ],
    masterplanImage: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    plots: [
      { id: 'g201', plotNumber: 'G-201', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'East', pricePerSqFt: 2800, totalPrice: 6720000, status: 'available', isVastuCompliant: true },
      { id: 'g202', plotNumber: 'G-202', sizeSqFt: 4000, dimensions: '50 x 80', facing: 'North', pricePerSqFt: 2950, totalPrice: 11800000, status: 'available', isCornerPlot: true, isParkFacing: true },
      { id: 'g203', plotNumber: 'G-203', sizeSqFt: 1800, dimensions: '30 x 60', facing: 'East', pricePerSqFt: 2800, totalPrice: 5040000, status: 'reserved' },
      { id: 'g204', plotNumber: 'G-204', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'North-East', pricePerSqFt: 2900, totalPrice: 6960000, status: 'available', isVastuCompliant: true }
    ]
  },
  {
    id: 'dev-crest-valley',
    title: 'Dev Crest Valley',
    subtitle: 'Prime Residential & Commercial Plots along High-Growth Tech Hub',
    category: 'Commercial Land',
    location: 'Outer Ring Road Extension',
    city: 'Tech Hub South',
    reraId: 'PRM/KA/RERA/1251/311/PR/240305/008234',
    dtcpApprovalNo: 'DTCP/KUDA/APPROVAL/2024/012',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80'
    ],
    startingPrice: 65.0,
    priceUnit: 'Lakhs',
    totalLandArea: '25 Acres',
    totalPlots: 95,
    availablePlotsCount: 11,
    possessionDate: 'Ready For Development',
    description: 'Positioned right opposite the new 150-acre IT & Bio-Innovation Park, Dev Crest Valley offers high-yield commercial and mixed-use development plots ideal for corporate offices, retail plazas, or premium luxury apartments.',
    highlights: [
      'Dual Road Frontage with Direct 100-ft Main Arterial Road Access',
      'High FAR (Floor Area Ratio) Zone Approved for Multi-Story Commercial Use',
      'Surrounded by 15,000+ Corporate Tech Workforce Residential Areas',
      'Clear Commercial Conversion Certificates & Single Window Approval'
    ],
    amenities: [
      { name: '100-ft Wide Arterial Road', iconName: 'Road' },
      { name: 'High Speed Fiber Network', iconName: 'Wifi' },
      { name: 'High Load Transformer Grid', iconName: 'Zap' },
      { name: 'Security Tower', iconName: 'Shield' }
    ],
    landmarks: [
      { name: 'Upcoming Metro Junction', distance: '800 meters', time: '1 Min', category: 'Airport/Transit' },
      { name: 'Tech Park Phase 2', distance: '1.2 km', time: '2 Mins', category: 'Tech Parks' },
      { name: 'National Highway Interchange', distance: '2.5 km', time: '3 Mins', category: 'Highways/Expressways' }
    ],
    masterplanImage: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    plots: [
      { id: 'c301', plotNumber: 'C-01', sizeSqFt: 4000, dimensions: '50 x 80', facing: 'East', pricePerSqFt: 5800, totalPrice: 23200000, status: 'available', isCornerPlot: true },
      { id: 'c302', plotNumber: 'C-02', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'North', pricePerSqFt: 5600, totalPrice: 13440000, status: 'available' },
      { id: 'c303', plotNumber: 'C-03', sizeSqFt: 6000, dimensions: '60 x 100', facing: 'East', pricePerSqFt: 6100, totalPrice: 36600000, status: 'reserved' }
    ]
  },
  {
    id: 'dev-horizon-heights',
    title: 'Dev Horizon Heights',
    subtitle: 'Boutique Residential Hillview Plot Enclave with Sunset Views',
    category: 'Residential Plots',
    location: 'Hillside Sanctuary Road',
    city: 'Suburban Crest Zone',
    reraId: 'PRM/KA/RERA/1251/312/PR/240410/009105',
    dtcpApprovalNo: 'DTCP/BPA/2024/441',
    heroImage: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    startingPrice: 38.0,
    priceUnit: 'Lakhs',
    totalLandArea: '18 Acres',
    totalPlots: 110,
    availablePlotsCount: 19,
    possessionDate: 'Ready For Registration',
    description: 'Dev Horizon Heights blends tranquility with high land value growth. Elevated plot layouts with panoramic hill views, fresh air, crystal water table, and fast access to major city centers.',
    highlights: [
      'Elevated Ridge View Plots with Natural Drainage & Green Vistas',
      'Underground Overhead Tank and Dedicated 24/7 Pumping Grid',
      'Avenue Trees with Drip Irrigation & Rainwater Harvesting Pit for Every Plot'
    ],
    amenities: [
      { name: 'Hillside Overlook', iconName: 'Compass' },
      { name: 'Rainwater Grid', iconName: 'Droplet' },
      { name: 'Children Play Park', iconName: 'Trees' },
      { name: 'Gated Archway', iconName: 'ShieldCheck' }
    ],
    landmarks: [
      { name: 'Crestline Highway Entrance', distance: '1 km', time: '2 Mins', category: 'Highways/Expressways' },
      { name: 'Central District Hospital', distance: '4 km', time: '6 Mins', category: 'Schools/Hospitals' }
    ],
    masterplanImage: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    plots: [
      { id: 'h401', plotNumber: 'H-10', sizeSqFt: 1200, dimensions: '30 x 40', facing: 'East', pricePerSqFt: 3450, totalPrice: 4140000, status: 'available', isVastuCompliant: true },
      { id: 'h402', plotNumber: 'H-11', sizeSqFt: 1500, dimensions: '30 x 50', facing: 'North', pricePerSqFt: 3500, totalPrice: 5250000, status: 'available', isVastuCompliant: true },
      { id: 'h403', plotNumber: 'H-12', sizeSqFt: 2400, dimensions: '40 x 60', facing: 'East', pricePerSqFt: 3600, totalPrice: 8640000, status: 'reserved' }
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Vikram & Radhika Sethi',
    role: 'Managing Director & Investor',
    location: 'Bengaluru & Dubai',
    purchasedProject: 'Dev Emerald Estates',
    plotNumber: 'Plot E-105 (2,400 Sq. Ft)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    quote: 'Investing with Shree Dev Developers was the most transparent real estate transaction I have experienced in 15 years. Every DTCP paper and title clearance document was presented upfront. My plot value appreciated by 42% in just 18 months.',
    appreciationAchieved: '+42% Value Growth',
    rating: 5,
    verifiedInvestor: true
  },
  {
    id: 't2',
    clientName: 'Dr. Anand Kumar',
    role: 'Senior Consultant Surgeon',
    location: 'Hyderabad',
    purchasedProject: 'Dev Grand Greens',
    plotNumber: 'Plot G-202 (4,000 Sq. Ft)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    quote: 'We wanted a safe, serene weekend plot for our family villa. Shree Dev Developers delivered 60-ft wide roads, underground electricity, and lush avenue trees exactly as promised on the blueprint. Truly a developer of unmatched integrity.',
    appreciationAchieved: '100% Clear Title Registry',
    rating: 5,
    verifiedInvestor: true
  },
  {
    id: 't3',
    clientName: 'Suresh Menon',
    role: 'NRI Tech Executive',
    location: 'Singapore',
    purchasedProject: 'Dev Crest Valley',
    plotNumber: 'Plot C-01 Commercial',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    quote: 'Being overseas, I needed a trusted partner. The Shree Dev team arranged a live video walk-through, coordinated power-of-attorney registration smoothly, and sent video updates every fortnight. Highly recommended for NRI land buyers.',
    appreciationAchieved: 'NRI Priority Support',
    rating: 5,
    verifiedInvestor: true
  }
];

export const COMPANY_STATS = [
  { label: 'Years of Heritage', value: '15+', subtitle: 'Unblemished Reputation' },
  { label: 'Land Handed Over', value: '2,500+', subtitle: 'Happy Plot Owners' },
  { label: 'DTCP & RERA Approved', value: '100%', subtitle: 'Zero Risk Clear Titles' },
  { label: 'Average Value Growth', value: '3.2x', subtitle: 'Over 5-Year Holding' }
];

export const LEGAL_BLUEPRINT_POINTS = [
  {
    title: '100% Clear & Encumbrance-Free Titles',
    desc: 'Thoroughly verified 30-year legal search reports conducted by senior High Court advocates prior to project launch.',
    badge: 'Legal Certified'
  },
  {
    title: 'DTCP & RERA Approved Layouts',
    desc: 'Sanctioned master plans adhering strictly to urban development authority norms, road width requirements, and open green space allocations.',
    badge: 'Govt. Approved'
  },
  {
    title: 'Instant Registration & Spot Demarcation',
    desc: 'Complete plot boundary stone markings with immediate sub-registrar office deed execution on payment.',
    badge: 'Spot Possession'
  },
  {
    title: 'Nationalized Bank Loan Assistance',
    desc: 'Pre-approved plot loans with SBI, HDFC, ICICI, and Axis Bank for up to 80% financing with easy EMI options.',
    badge: '80% Financing'
  },
  {
    title: 'Plug & Play Underground Infrastructure',
    desc: 'Underground power cabling, water pipeline connection points, sewage systems, and high-speed fiber conduits at every plot corner.',
    badge: 'Future Proof'
  },
  {
    title: '24/7 Maintenance & Security Guarantee',
    desc: 'Perimeter fencing, manned security checkpoints, and dedicated layout maintenance teams to protect your plot investment long term.',
    badge: 'Gated Protection'
  }
];
