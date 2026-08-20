import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { StatsBar } from './components/StatsBar';
import { CarparkMap } from './components/CarparkMap';
import { CarparkSidebar } from './components/CarparkSidebar';
import { CarparkDetailModal } from './components/CarparkDetailModal';
import { ApiSettingsModal } from './components/ApiSettingsModal';
import { LTADataMallCarParkItem, EnrichedCarPark, CarParkApiResponse, FilterState, UserLocation } from './types';
import { enrichCarpark } from './utils/carparkUtils';
import { SINGAPORE_CARPARKS_BASE } from './data/defaultCarparks';
import { List, Map as MapIcon } from 'lucide-react';

const REFRESH_INTERVAL_SECONDS = 30;

export default function App() {
  const [rawData, setRawData] = useState<LTADataMallCarParkItem[]>([]);
  const [apiResponse, setApiResponse] = useState<CarParkApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCarpark, setSelectedCarpark] = useState<EnrichedCarPark | null>(null);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [isApiSettingsOpen, setIsApiSettingsOpen] = useState<boolean>(false);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState<number>(REFRESH_INTERVAL_SECONDS);
  const [isAutoRefreshActive, setIsAutoRefreshActive] = useState<boolean>(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Favorites stored in localStorage
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('sg_carpark_favorites');
      return saved ? new Set(JSON.parse(saved)) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  });

  // AccountKey stored in localStorage (optional override for server env key)
  const [accountKey, setAccountKey] = useState<string>(() => {
    try {
      return localStorage.getItem('sg_lta_account_key') || '';
    } catch {
      return '';
    }
  });

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    area: '',
    lotType: 'ALL',
    availability: 'ALL',
    agency: 'ALL',
    onlyFavorites: false,
    sortBy: 'availability-desc',
  });

  // Save favorites to localStorage
  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        localStorage.setItem('sg_carpark_favorites', JSON.stringify(Array.from(next)));
      } catch (err) {
        console.error('Failed to save favorites to localStorage', err);
      }
      return next;
    });
  }, []);

  // Save AccountKey to localStorage
  const handleSaveAccountKey = useCallback((key: string) => {
    setAccountKey(key);
    try {
      localStorage.setItem('sg_lta_account_key', key);
    } catch (err) {
      console.error('Failed to save account key', err);
    }
    // Refresh immediately with new key
    fetchCarparkData(key);
  }, []);

  // Fetch Carpark Data from backend proxy
  const fetchCarparkData = useCallback(async (customKey?: string) => {
    setIsLoading(true);
    const keyToUse = customKey !== undefined ? customKey : accountKey;

    try {
      const headers: Record<string, string> = {};
      if (keyToUse) {
        headers['x-account-key'] = keyToUse;
      }

      const res = await fetch('/api/carparks', { headers });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data: CarParkApiResponse = await res.json();

      setApiResponse(data);
      if (data && Array.isArray(data.value)) {
        setRawData(data.value);
      }
    } catch (err) {
      console.warn('Could not reach backend /api/carparks, loading client-side base dataset', err);
      setRawData(SINGAPORE_CARPARKS_BASE);
      setApiResponse({
        source: 'cached',
        timestamp: new Date().toISOString(),
        count: SINGAPORE_CARPARKS_BASE.length,
        value: SINGAPORE_CARPARKS_BASE,
      });
    } finally {
      setIsLoading(false);
      setSecondsUntilRefresh(REFRESH_INTERVAL_SECONDS);
    }
  }, [accountKey]);

  // Test LTA Connection
  const handleTestLtaConnection = useCallback(async (testKey: string) => {
    const res = await fetch('/api/test-lta-connection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountKey: testKey }),
    });
    return await res.json();
  }, []);

  // User Geolocation
  const handleLocateMe = useCallback(() => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        // Auto-switch sort to distance
        setFilters((prev) => ({ ...prev, sortBy: 'distance-asc' }));
      },
      (err) => {
        setIsLocating(false);
        console.warn('Geolocation error or permission denied:', err.message);
        // Default to Marina Bay Sands if permission denied for testing
        setUserLocation({ lat: 1.2834, lng: 103.8607 });
        setFilters((prev) => ({ ...prev, sortBy: 'distance-asc' }));
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  // Initial load
  useEffect(() => {
    fetchCarparkData();
  }, [fetchCarparkData]);

  // Auto-refresh countdown timer
  useEffect(() => {
    if (!isAutoRefreshActive) return;

    const interval = setInterval(() => {
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          fetchCarparkData();
          return REFRESH_INTERVAL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAutoRefreshActive, fetchCarparkData]);

  // Enrich raw carparks
  const enrichedCarparks: EnrichedCarPark[] = useMemo(() => {
    return rawData
      .map((item, index) => enrichCarpark(item, userLocation, favoriteIds, index))
      .filter((cp): cp is EnrichedCarPark => cp !== null);
  }, [rawData, userLocation, favoriteIds]);

  // Update selectedCarpark reference if rawData refreshes
  useEffect(() => {
    if (selectedCarpark) {
      const updated = enrichedCarparks.find((c) => c.uniqueId === selectedCarpark.uniqueId);
      if (updated) {
        setSelectedCarpark(updated);
      }
    }
  }, [enrichedCarparks]);

  // Filter and Sort Carparks
  const filteredCarparks = useMemo(() => {
    return enrichedCarparks
      .filter((cp) => {
        // Search query
        if (filters.searchQuery) {
          const q = filters.searchQuery.toLowerCase().trim();
          const matchDev = cp.Development.toLowerCase().includes(q);
          const matchArea = (cp.Area || '').toLowerCase().includes(q);
          const matchId = cp.CarParkID.toLowerCase().includes(q);
          if (!matchDev && !matchArea && !matchId) return false;
        }

        // Area filter
        if (filters.area && cp.Area.toLowerCase() !== filters.area.toLowerCase()) {
          return false;
        }

        // Lot Type filter
        if (filters.lotType !== 'ALL' && cp.LotType !== filters.lotType) {
          return false;
        }

        // Availability filter
        if (filters.availability === 'AVAILABLE' && cp.status !== 'available') return false;
        if (filters.availability === 'LOW' && cp.status !== 'limited') return false;
        if (filters.availability === 'FULL' && cp.status !== 'full') return false;

        // Agency filter
        if (filters.agency !== 'ALL' && cp.Agency !== filters.agency) {
          return false;
        }

        // Favorites only filter
        if (filters.onlyFavorites && !cp.isFavorite) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'availability-desc':
            return b.AvailableLots - a.AvailableLots;
          case 'availability-asc':
            return a.AvailableLots - b.AvailableLots;
          case 'distance-asc':
            if (a.distanceKm !== undefined && b.distanceKm !== undefined) {
              return a.distanceKm - b.distanceKm;
            }
            return 0;
          case 'name-asc':
            return a.Development.localeCompare(b.Development);
          default:
            return 0;
        }
      });
  }, [enrichedCarparks, filters]);

  const totalLots = useMemo(() => {
    return enrichedCarparks.reduce((sum, cp) => sum + cp.AvailableLots, 0);
  }, [enrichedCarparks]);

  const updateFilters = (updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-950 text-slate-100 overflow-hidden select-none">
      {/* Top Navigation Bar */}
      <Navbar
        apiResponse={apiResponse}
        isLoading={isLoading}
        onRefresh={() => fetchCarparkData()}
        secondsUntilRefresh={secondsUntilRefresh}
        isAutoRefreshActive={isAutoRefreshActive}
        onToggleAutoRefresh={() => setIsAutoRefreshActive(!isAutoRefreshActive)}
        onLocateMe={handleLocateMe}
        isLocating={isLocating}
        hasUserLocation={userLocation !== null}
        onOpenApiSettings={() => setIsApiSettingsOpen(true)}
        totalCarparks={enrichedCarparks.length}
        totalAvailableLots={totalLots}
        showFavoritesOnly={filters.onlyFavorites}
        onToggleFavoritesOnly={() => updateFilters({ onlyFavorites: !filters.onlyFavorites })}
        favoritesCount={favoriteIds.size}
      />

      {/* Quick Status Bar & Area Filter Chips */}
      <StatsBar
        carparks={enrichedCarparks}
        selectedArea={filters.area}
        onSelectArea={(area) => updateFilters({ area })}
        selectedAvailability={filters.availability}
        onSelectAvailability={(avail) => updateFilters({ availability: avail })}
      />

      {/* Main Workspace: Sidebar & Interactive Map */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Sidebar: Carpark Explorer List */}
        <CarparkSidebar
          carparks={filteredCarparks}
          selectedCarpark={selectedCarpark}
          onSelectCarpark={(cp) => {
            setSelectedCarpark(cp);
            setIsMobileSidebarOpen(false);
          }}
          filters={filters}
          onUpdateFilters={updateFilters}
          onToggleFavorite={handleToggleFavorite}
          userLocation={userLocation}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Center/Right: Interactive Leaflet Map */}
        <div className="flex-1 h-full relative">
          <CarparkMap
            carparks={filteredCarparks}
            selectedCarpark={selectedCarpark}
            onSelectCarpark={(cp) => setSelectedCarpark(cp)}
            userLocation={userLocation}
            onToggleFavorite={handleToggleFavorite}
            favoriteIds={favoriteIds}
          />

          {/* Floating Mobile Toggle Button */}
          <div className="md:hidden absolute bottom-5 right-5 z-[450]">
            <button
              onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl shadow-emerald-950/80 border border-emerald-400 transition-all"
            >
              {isMobileSidebarOpen ? (
                <>
                  <MapIcon className="w-4 h-4" />
                  <span>Show Map</span>
                </>
              ) : (
                <>
                  <List className="w-4 h-4" />
                  <span>List View ({filteredCarparks.length})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Carpark Detail Drawer / Modal */}
      {selectedCarpark && (
        <CarparkDetailModal
          carpark={selectedCarpark}
          onClose={() => setSelectedCarpark(null)}
          onToggleFavorite={handleToggleFavorite}
          allCarparks={enrichedCarparks}
          onSelectAlternative={(alt) => setSelectedCarpark(alt)}
        />
      )}

      {/* LTA DataMall API Key & Diagnostic Modal */}
      <ApiSettingsModal
        isOpen={isApiSettingsOpen}
        onClose={() => setIsApiSettingsOpen(false)}
        accountKey={accountKey}
        onSaveAccountKey={handleSaveAccountKey}
        onTestConnection={handleTestLtaConnection}
      />
    </div>
  );
}
