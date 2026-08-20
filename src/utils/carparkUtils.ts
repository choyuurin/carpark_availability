import { LTADataMallCarParkItem, EnrichedCarPark, UserLocation } from '../types';

/**
 * Parses LTA coordinate format "1.29375 103.85718" into { lat, lng }
 */
export function parseLocation(locationStr: string): { lat: number; lng: number } | null {
  if (!locationStr || typeof locationStr !== 'string') return null;
  const parts = locationStr.trim().split(/\s+/);
  if (parts.length >= 2) {
    const lat = parseFloat(parts[0]);
    const lng = parseFloat(parts[1]);
    if (!isNaN(lat) && !isNaN(lng)) {
      return { lat, lng };
    }
  }
  return null;
}

/**
 * Calculates Haversine distance between two coordinates in kilometers
 */
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Enriches raw LTA carpark item with parsed coordinates, status, and distance
 */
export function enrichCarpark(
  item: LTADataMallCarParkItem,
  userLocation: UserLocation | null,
  favoriteIds: Set<string>,
  index: number = 0
): EnrichedCarPark | null {
  const coords = parseLocation(item.Location);
  if (!coords) return null;

  const lots = Number(item.AvailableLots) || 0;
  let status: 'available' | 'limited' | 'full' = 'available';
  if (lots <= 0) {
    status = 'full';
  } else if (lots < 30) {
    status = 'limited';
  } else {
    status = 'available';
  }

  let distanceKm: number | undefined;
  if (userLocation) {
    distanceKm = calculateDistanceKm(userLocation.lat, userLocation.lng, coords.lat, coords.lng);
  }

  const uniqueId = `${item.CarParkID}_${item.LotType || 'C'}_${index}`;
  const isFavorite = favoriteIds.has(item.CarParkID) || favoriteIds.has(uniqueId);

  // Estimate total capacity if not provided by LTA feed
  const total = item.TotalLots || (lots > 100 ? Math.round(lots * 3.5) : Math.max(100, lots * 4));
  const occupancyPercent = total > 0 ? Math.min(100, Math.max(0, Math.round(((total - lots) / total) * 100))) : undefined;

  return {
    ...item,
    uniqueId,
    AvailableLots: lots,
    latitude: coords.lat,
    longitude: coords.lng,
    status,
    occupancyPercent,
    distanceKm,
    isFavorite,
    lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  };
}

export function formatLotType(type: string): string {
  switch (type?.toUpperCase()) {
    case 'C':
      return 'Car';
    case 'Y':
      return 'Motorcycle';
    case 'H':
      return 'Heavy Vehicle';
    default:
      return type || 'Vehicle';
  }
}

export function getStatusBadgeClasses(status: 'available' | 'limited' | 'full'): {
  bg: string;
  text: string;
  border: string;
  dot: string;
  label: string;
} {
  switch (status) {
    case 'available':
      return {
        bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
        text: 'text-emerald-700 dark:text-emerald-300',
        border: 'border-emerald-500/30',
        dot: 'bg-emerald-500',
        label: 'Available'
      };
    case 'limited':
      return {
        bg: 'bg-amber-500/10 dark:bg-amber-500/20',
        text: 'text-amber-700 dark:text-amber-300',
        border: 'border-amber-500/30',
        dot: 'bg-amber-500',
        label: 'Limited'
      };
    case 'full':
      return {
        bg: 'bg-rose-500/10 dark:bg-rose-500/20',
        text: 'text-rose-700 dark:text-rose-300',
        border: 'border-rose-500/30',
        dot: 'bg-rose-500',
        label: 'Full'
      };
  }
}
