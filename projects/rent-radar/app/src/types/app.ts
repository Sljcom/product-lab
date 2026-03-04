// Application-level types for RentRadar

export type AccountType = 'renter' | 'landlord';
export type ModerationStatus = 'pending' | 'approved' | 'rejected';
export type RatingValue = 1 | 2 | 3 | 4 | 5;

export interface UserProfile {
  id: string;
  accountType: AccountType;
  email: string;
  createdAt: string;
}

export interface Property {
  id: string;
  addressLine1: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  lat: number | null;
  lng: number | null;
  landlordId: string | null;
  createdAt: string;
  // Computed aggregates
  avgRating?: number;
  reviewCount?: number;
  maintenanceScore?: number;
  depositScore?: number;
  communicationScore?: number;
}

export interface Landlord {
  id: string;
  name: string;
  companyName: string | null;
  verified: boolean;
  claimedAt: string | null;
  // Computed
  propertyCount?: number;
  avgRating?: number;
}

export interface Review {
  id: string;
  propertyId: string;
  userId: string;
  overallRating: RatingValue;
  maintenanceRating: RatingValue;
  communicationRating: RatingValue;
  depositRating: RatingValue;
  conditionRating: RatingValue;
  reviewText: string;
  tenancyStart: string;
  tenancyEnd: string | null;
  isCurrent: boolean;
  isVerified: boolean;
  moderationStatus: ModerationStatus;
  publishedAt: string | null;
  createdAt: string;
  // Relations
  photos?: ReviewPhoto[];
  landlordResponse?: LandlordResponse | null;
}

export interface ReviewPhoto {
  id: string;
  reviewId: string;
  storagePath: string;
  publicUrl?: string;
  createdAt: string;
}

export interface LandlordResponse {
  id: string;
  reviewId: string;
  landlordId: string;
  responseText: string;
  createdAt: string;
}

export interface SavedProperty {
  userId: string;
  propertyId: string;
  createdAt: string;
  property?: Property;
}

export interface SearchResult {
  type: 'property' | 'landlord';
  id: string;
  label: string;
  sublabel: string;
  avgRating?: number;
  reviewCount?: number;
}

export interface AddressSuggestion {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
}

// Review form data (multi-step)
export interface ReviewFormData {
  // Step 1: Property
  propertyId?: string;
  addressLine1: string;
  city: string;
  state: string;
  zip: string;
  tenancyStart: string;
  tenancyEnd: string;
  isCurrent: boolean;
  // Step 2: Ratings
  overallRating: number;
  maintenanceRating: number;
  communicationRating: number;
  depositRating: number;
  conditionRating: number;
  // Step 3: Text + Photos
  reviewText: string;
  photos: File[];
  // Step 4: Verification (optional)
  leaseDoc?: File;
}
