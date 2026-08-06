export type PlotStatus = 'available' | 'reserved' | 'sold';
export type PlotFacing = 'East' | 'West' | 'North' | 'South' | 'North-East' | 'North-West';
export type ProjectCategory = 'Residential Plots' | 'Gated Communities' | 'Commercial Land' | 'Weekend Villa Plots';

export interface Plot {
  id: string;
  plotNumber: string;
  sizeSqFt: number;
  dimensions: string; // e.g. "30 x 40"
  facing: PlotFacing;
  pricePerSqFt: number;
  totalPrice: number;
  status: PlotStatus;
  isCornerPlot?: boolean;
  isParkFacing?: boolean;
  isVastuCompliant?: boolean;
}

export interface LandmarkDistance {
  name: string;
  distance: string;
  time: string;
  category: 'Airport/Transit' | 'Highways/Expressways' | 'Tech Parks' | 'Schools/Hospitals';
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  location: string;
  city: string;
  reraId: string;
  dtcpApprovalNo: string;
  heroImage: string;
  galleryImages: string[];
  startingPrice: number;
  priceUnit: string; // e.g., "Lakhs" or "Cr"
  totalLandArea: string; // e.g. "45 Acres"
  totalPlots: number;
  availablePlotsCount: number;
  possessionDate: string;
  description: string;
  highlights: string[];
  amenities: { name: string; iconName: string }[];
  landmarks: LandmarkDistance[];
  plots: Plot[];
  masterplanImage: string;
  isFeatured?: boolean;
  isTrending?: boolean;
}

export interface VipBookingFormData {
  fullName: string;
  email: string;
  phone: string;
  preferredProject: string;
  preferredDate: string;
  preferredTime: string;
  pickupRequired: boolean;
  pickupLocation?: string;
  notes?: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  interest: 'Buy Residential Plot' | 'Buy Commercial Plot' | 'Investment Consultation' | 'Bulk Land Deal';
  budgetRange: string;
  message: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  location: string;
  purchasedProject: string;
  plotNumber: string;
  avatarUrl: string;
  quote: string;
  appreciationAchieved: string; // e.g. "+85% in 3 Years"
  rating: number;
  verifiedInvestor: boolean;
}
