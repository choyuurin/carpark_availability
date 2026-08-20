export interface LTADataMallCarParkItem {
  CarParkID: string;
  Area: string;
  Development: string;
  Location: string; // "1.29375 103.85718"
  AvailableLots: number;
  LotType: 'C' | 'H' | 'Y' | string; // C = Car, H = Heavy, Y = Motorcycle
  Agency: 'LTA' | 'HDB' | 'URA' | string;
  // Optional enriched fields
  TotalLots?: number;
  Rates?: {
    weekday?: string;
    saturday?: string;
    sunday?: string;
  };
  Category?: 'Mall' | 'Commercial' | 'HDB' | 'Hotel' | 'Attraction' | 'Transport';
}

export interface EnrichedCarPark extends LTADataMallCarParkItem {
  uniqueId: string;
  latitude: number;
  longitude: number;
  status: 'available' | 'limited' | 'full';
  occupancyPercent?: number;
  distanceKm?: number;
  isFavorite?: boolean;
  lastUpdated?: string;
}

export interface CarParkApiResponse {
  source: 'lta_datamall' | 'datagov' | 'cached' | 'fallback_live';
  timestamp: string;
  count: number;
  value: LTADataMallCarParkItem[];
  error?: string;
}

export type LotTypeFilter = 'ALL' | 'C' | 'Y' | 'H';
export type AvailabilityFilter = 'ALL' | 'AVAILABLE' | 'PLENTY' | 'LOW' | 'FULL';
export type AgencyFilter = 'ALL' | 'LTA' | 'HDB' | 'URA';

export interface FilterState {
  searchQuery: string;
  area: string;
  lotType: LotTypeFilter;
  availability: AvailabilityFilter;
  agency: AgencyFilter;
  onlyFavorites: boolean;
  sortBy: 'availability-desc' | 'availability-asc' | 'name-asc' | 'distance-asc';
}

export interface UserLocation {
  lat: number;
  lng: number;
  accuracy?: number;
}
