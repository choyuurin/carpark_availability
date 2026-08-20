import React from 'react';
import { RefreshCw, MapPin, Key, Car, Sparkles, Navigation, Layers, ShieldCheck, Heart } from 'lucide-react';
import { CarParkApiResponse } from '../types';

interface NavbarProps {
  apiResponse: CarParkApiResponse | null;
  isLoading: boolean;
  onRefresh: () => void;
  secondsUntilRefresh: number;
  isAutoRefreshActive: boolean;
  onToggleAutoRefresh: () => void;
  onLocateMe: () => void;
  isLocating: boolean;
  hasUserLocation: boolean;
  onOpenApiSettings: () => void;
  totalCarparks: number;
  totalAvailableLots: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  favoritesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  apiResponse,
  isLoading,
  onRefresh,
  secondsUntilRefresh,
  isAutoRefreshActive,
  onToggleAutoRefresh,
  onLocateMe,
  isLocating,
  hasUserLocation,
  onOpenApiSettings,
  totalCarparks,
  totalAvailableLots,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  favoritesCount,
}) => {
  const isLtaSource = apiResponse?.source === 'lta_datamall';

  return (
    <header className="h-16 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 md:px-6 flex items-center justify-between z-30 shrink-0 select-none">
      {/* Brand & Live status */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-lg shadow-emerald-950/40">
          <Car className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
              <span>SG Parking Live</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                LTA DataMall
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {isLtaSource ? (
                <span className="text-emerald-400 font-medium">LTA v2 Live Feed</span>
              ) : (
                <span className="text-slate-300">Live Monitored</span>
              )}
            </span>
            <span className="text-slate-600">•</span>
            <span>{totalCarparks} carparks</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 font-semibold">{totalAvailableLots.toLocaleString()} lots</span>
          </div>
        </div>
      </div>

      {/* Action Buttons & Controls */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Favorites Filter Button */}
        <button
          id="btn-toggle-favorites"
          onClick={onToggleFavoritesOnly}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            showFavoritesOnly
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
              : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
          }`}
          title="Filter saved favorites"
        >
          <Heart className={`w-3.5 h-3.5 ${showFavoritesOnly ? 'fill-rose-400 text-rose-400' : ''}`} />
          <span className="hidden sm:inline">Favorites</span>
          {favoritesCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px]">
              {favoritesCount}
            </span>
          )}
        </button>

        {/* Locate User Button */}
        <button
          id="btn-locate-user"
          onClick={onLocateMe}
          disabled={isLocating}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
            hasUserLocation
              ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
              : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700/60'
          }`}
          title={hasUserLocation ? "Re-center on my location" : "Find carparks near me"}
        >
          <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin text-sky-400' : hasUserLocation ? 'text-sky-400 fill-sky-400' : ''}`} />
          <span className="hidden sm:inline">
            {isLocating ? 'Locating...' : hasUserLocation ? 'My GPS Active' : 'Near Me'}
          </span>
        </button>

        {/* Auto-Refresh Timer & Button */}
        <div className="flex items-center bg-slate-800/90 rounded-lg p-0.5 border border-slate-700/60">
          <button
            id="btn-manual-refresh"
            onClick={onRefresh}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 hover:text-white hover:bg-slate-700/60 rounded-md transition-colors disabled:opacity-50"
            title="Refresh carpark lots now"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          
          <button
            id="btn-toggle-auto-refresh"
            onClick={onToggleAutoRefresh}
            className="px-2 py-1 text-[11px] font-mono text-slate-400 hover:text-slate-200 border-l border-slate-700/60 rounded-r-md transition-colors"
            title={isAutoRefreshActive ? `Auto-refreshes in ${secondsUntilRefresh}s (click to pause)` : "Auto-refresh paused (click to resume)"}
          >
            {isAutoRefreshActive ? `${secondsUntilRefresh}s` : 'Paused'}
          </button>
        </div>

        {/* LTA API Key / Settings */}
        <button
          id="btn-api-settings"
          onClick={onOpenApiSettings}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700/90 text-slate-200 hover:text-white border border-slate-700 transition-all"
          title="LTA DataMall API Connection & Key Settings"
        >
          <Key className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden md:inline">LTA API</span>
        </button>
      </div>
    </header>
  );
};
