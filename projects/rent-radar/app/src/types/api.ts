// API request/response types

import type { Property, Review, Landlord, SearchResult } from './app';

export interface ApiError {
  error: string;
  code?: string;
}

export interface PropertySearchResponse {
  results: SearchResult[];
  total: number;
}

export interface PropertyDetailResponse {
  property: Property;
  reviews: Review[];
  landlord: Landlord | null;
}

export interface ReviewSubmitRequest {
  propertyId?: string;
  addressLine1: string;
  city: string;
  state: string;
  zip: string;
  tenancyStart: string;
  tenancyEnd?: string;
  isCurrent: boolean;
  overallRating: number;
  maintenanceRating: number;
  communicationRating: number;
  depositRating: number;
  conditionRating: number;
  reviewText: string;
}

export interface ReviewSubmitResponse {
  reviewId: string;
  status: 'pending';
  message: string;
}

export interface LandlordResponseRequest {
  responseText: string;
}

export interface PropertyClaimRequest {
  propertyId: string;
  landlordName: string;
  companyName?: string;
  // Verification document handled as multipart upload
}

export interface DataExportResponse {
  exportedAt: string;
  reviews: Review[];
  savedProperties: Array<{ propertyId: string; address: string }>;
}
