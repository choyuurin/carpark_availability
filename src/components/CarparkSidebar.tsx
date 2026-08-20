import React, { useState } from 'react';
import { EnrichedCarPark, FilterState, LotTypeFilter, AvailabilityFilter, AgencyFilter, UserLocation } from '../types';
import { formatLotType, getStatusBadgeClasses } from '../utils/carparkUtils';
import { Search, Heart, SlidersHorizontal, MapPin, Navigation, Car, Shield, ArrowUpDown, ChevronRight, X, Sparkles } from 'lucide-react';

interface CarparkSidebarProps {
  carparks: EnrichedCarPark[];
  selectedCarpark: EnrichedCarPark | null;
  onSelectCarpark: (carpark: EnrichedCarPark) => void;
  filters: FilterState;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
  onToggleFavorite: (id: string) => void;
  userLocation: UserLocation | null;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const CarparkSidebar: React.FC<CarparkSidebarProps> = ({
  carparks,
  selectedCarpark,
  onSelectCarpark,
  filters,
  onUpdateFilters,
  onToggleFavorite,
  userLocation,
  isOpenMobile,
  onCloseMobile,
}) => {
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // Available unique areas
  const uniqueAreas = Array.from(new Set(carparks.map(c => c.Area).filter(Boolean))).sort();

  return (
    <aside
      className={`fixed md:static inset-y-0 left-0 z-40 w-full md:w-96 lg:w-[420px] bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out ${
        isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      {/* Sidebar Header & Search */}
      <div className="p-3.5 border-b border-slate-800 space-y-3 shrink-0 bg-slate-900/90 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-white tracking-tight">Carpark Explorer</h2>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-emerald-400 border border-slate-700">
              {carparks.length} found
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowFilterDrawer(!showFilterDrawer)}
              className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-all ${
                showFilterDrawer
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
              title="Advanced Filters"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="text-[11px] hidden sm:inline">Filters</span>
            </button>

            {/* Mobile close button */}
            <button
              onClick={onCloseMobile}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800 border border-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="sidebar-search-input"
            type="text"
            placeholder="Search mall, building, area (e.g. Marina, ION, Jurong)..."
            value={filters.searchQuery}
            onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
            className="w-full pl-9 pr-8 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
          />
          {filters.searchQuery && (
            <button
              onClick={() => onUpdateFilters({ searchQuery: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Collapsible Filter Bar */}
        {showFilterDrawer && (
          <div className="pt-2 pb-1 space-y-2.5 border-t border-slate-800/80 text-xs">
            {/* Vehicle Lot Type */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Vehicle Lot Type</label>
              <div className="grid grid-cols-4 gap-1">
                {(['ALL', 'C', 'Y', 'H'] as LotTypeFilter[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => onUpdateFilters({ lotType: type })}
                    className={`py-1 px-2 rounded-lg text-center font-medium transition-all ${
                      filters.lotType === type
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {type === 'ALL' ? 'All Types' : type === 'C' ? 'Cars (C)' : type === 'Y' ? 'Motor (Y)' : 'Heavy (H)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Managing Agency */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Agency</label>
              <div className="grid grid-cols-4 gap-1">
                {(['ALL', 'LTA', 'HDB', 'URA'] as AgencyFilter[]).map((ag) => (
                  <button
                    key={ag}
                    onClick={() => onUpdateFilters({ agency: ag })}
                    className={`py-1 px-2 rounded-lg text-center font-medium transition-all ${
                      filters.agency === ag
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {ag}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Order */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Sort By</label>
              <select
                value={filters.sortBy}
                onChange={(e) => onUpdateFilters({ sortBy: e.target.value as any })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="availability-desc">Most Available Lots (High to Low)</option>
                <option value="availability-asc">Least Available Lots (Low to High)</option>
                {userLocation && <option value="distance-asc">Nearest Distance (GPS)</option>}
                <option value="name-asc">Alphabetical (A to Z)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Carpark List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {carparks.length === 0 ? (
          <div className="p-8 text-center text-slate-500 space-y-3">
            <Car className="w-10 h-10 mx-auto text-slate-600 opacity-60" />
            <p className="text-sm font-medium text-slate-400">No carparks match your filter criteria.</p>
            <button
              onClick={() => onUpdateFilters({ searchQuery: '', area: '', lotType: 'ALL', availability: 'ALL', agency: 'ALL', onlyFavorites: false })}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          carparks.map((cp) => {
            const isSelected = selectedCarpark?.uniqueId === cp.uniqueId;
            const statusConfig = getStatusBadgeClasses(cp.status);

            return (
              <div
                key={cp.uniqueId}
                id={`carpark-card-${cp.uniqueId}`}
                onClick={() => onSelectCarpark(cp)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer group ${
                  isSelected
                    ? 'bg-slate-800/95 border-emerald-500 ring-1 ring-emerald-500/50 shadow-lg shadow-emerald-950/30'
                    : 'bg-slate-800/50 hover:bg-slate-800/80 border-slate-700/50 hover:border-slate-600'
                }`}
              >
                {/* Top Row: Tags & Favorite button */}
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-900 text-slate-300 border border-slate-700">
                      {cp.Area || 'Singapore'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                      {cp.Agency || 'LTA'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-700/60 text-slate-300">
                      {formatLotType(cp.LotType)}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(cp.CarParkID);
                    }}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                    title={cp.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <Heart className={`w-4 h-4 ${cp.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Development Title */}
                <h3 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors leading-tight mb-2">
                  {cp.Development}
                </h3>

                {/* Big Lot Indicator & Occupancy */}
                <div className="flex items-end justify-between gap-2 pt-1 border-t border-slate-700/40 mt-2">
                  <div>
                    <div className="text-[10px] uppercase font-semibold text-slate-400 flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`}></span>
                      {statusConfig.label}
                    </div>
                    <div className="text-xl font-black tracking-tight text-white flex items-baseline gap-1">
                      <span className={cp.status === 'available' ? 'text-emerald-400' : cp.status === 'limited' ? 'text-amber-400' : 'text-rose-400'}>
                        {cp.AvailableLots}
                      </span>
                      <span className="text-xs font-normal text-slate-400">
                        {cp.TotalLots ? `/ ${cp.TotalLots} lots` : 'lots available'}
                      </span>
                    </div>
                  </div>

                  {/* Distance badge or Navigation trigger */}
                  <div className="text-right">
                    {cp.distanceKm !== undefined ? (
                      <div className="flex items-center gap-1 text-xs font-semibold text-sky-400 mb-1">
                        <MapPin className="w-3 h-3" />
                        <span>{cp.distanceKm} km</span>
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-500 font-mono">ID #{cp.CarParkID}</div>
                    )}

                    <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>View details</span>
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>

                {/* Occupancy bar */}
                {cp.occupancyPercent !== undefined && (
                  <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all ${
                        cp.occupancyPercent > 90
                          ? 'bg-rose-500'
                          : cp.occupancyPercent > 60
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${cp.occupancyPercent}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
