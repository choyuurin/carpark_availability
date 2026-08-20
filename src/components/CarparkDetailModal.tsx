import React, { useState } from 'react';
import { EnrichedCarPark } from '../types';
import { formatLotType, getStatusBadgeClasses } from '../utils/carparkUtils';
import { X, Navigation, Heart, ExternalLink, Clock, ShieldCheck, MapPin, Code, Copy, Check, Car, Compass, Share2 } from 'lucide-react';

interface CarparkDetailModalProps {
  carpark: EnrichedCarPark | null;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  allCarparks: EnrichedCarPark[];
  onSelectAlternative: (cp: EnrichedCarPark) => void;
}

export const CarparkDetailModal: React.FC<CarparkDetailModalProps> = ({
  carpark,
  onClose,
  onToggleFavorite,
  allCarparks,
  onSelectAlternative,
}) => {
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);

  if (!carpark) return null;

  const statusConfig = getStatusBadgeClasses(carpark.status);

  // Find nearby alternatives in the same area
  const alternatives = allCarparks
    .filter(cp => cp.uniqueId !== carpark.uniqueId && (cp.Area === carpark.Area || carpark.distanceKm !== undefined))
    .sort((a, b) => b.AvailableLots - a.AvailableLots)
    .slice(0, 3);

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${carpark.latitude},${carpark.longitude}`;
  const wazeUrl = `https://waze.com/ul?ll=${carpark.latitude},${carpark.longitude}&navigate=yes`;
  const appleMapsUrl = `https://maps.apple.com/?daddr=${carpark.latitude},${carpark.longitude}&dirflg=d`;

  const copyCoordinates = () => {
    navigator.clipboard.writeText(`${carpark.latitude}, ${carpark.longitude}`);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-start justify-between gap-3 bg-slate-950/60 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                {carpark.Area || 'Singapore'}
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-700/60">
                Agency: {carpark.Agency || 'LTA'}
              </span>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-800 text-slate-400">
                Lot Type: {formatLotType(carpark.LotType)} ({carpark.LotType || 'C'})
              </span>
            </div>
            <h2 className="text-xl font-black text-white tracking-tight leading-snug">
              {carpark.Development}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(carpark.CarParkID)}
              className={`p-2 rounded-xl border transition-all ${
                carpark.isFavorite
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
              title={carpark.isFavorite ? 'Remove from favorites' : 'Save as favorite'}
            >
              <Heart className={`w-5 h-5 ${carpark.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-5 overflow-y-auto flex-1 text-xs">
          {/* Real-Time Availability Hero Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                <span className={`w-2 h-2 rounded-full ${statusConfig.dot}`}></span>
                <span>Real-Time Status: {statusConfig.label}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`text-4xl font-black ${carpark.status === 'available' ? 'text-emerald-400' : carpark.status === 'limited' ? 'text-amber-400' : 'text-rose-400'}`}>
                  {carpark.AvailableLots}
                </span>
                <span className="text-sm font-semibold text-slate-400">
                  {carpark.TotalLots ? `of ${carpark.TotalLots} total lots` : 'lots available'}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Feed: LTA CarParkAvailabilityv2 • Refreshed at {carpark.lastUpdated}
              </div>
            </div>

            {/* Occupancy circular badge or info */}
            {carpark.occupancyPercent !== undefined && (
              <div className="text-center p-3 rounded-xl bg-slate-900 border border-slate-800 shrink-0">
                <div className="text-lg font-black text-white">{100 - carpark.occupancyPercent}%</div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Vacant</div>
              </div>
            )}
          </div>

          {/* Location & Navigation Actions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-emerald-400" /> Direct Navigation
              </span>
              <button
                onClick={copyCoordinates}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-emerald-400 transition-colors"
              >
                {copiedCoords ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedCoords ? 'Copied' : `${carpark.latitude.toFixed(4)}, ${carpark.longitude.toFixed(4)}`}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-lg shadow-emerald-950/50"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-colors shadow-lg shadow-sky-950/50"
              >
                <span>Waze</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
              >
                <span>Apple Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Parking Rates Information */}
          {carpark.Rates && (
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Estimated Parking Rates</span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-start justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400 font-medium">Monday – Friday:</span>
                  <span className="font-semibold text-slate-200 text-right max-w-[60%]">{carpark.Rates.weekday}</span>
                </div>
                <div className="flex items-start justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400 font-medium">Saturday:</span>
                  <span className="font-semibold text-slate-200 text-right max-w-[60%]">{carpark.Rates.saturday}</span>
                </div>
                <div className="flex items-start justify-between py-1">
                  <span className="text-slate-400 font-medium">Sunday & PH:</span>
                  <span className="font-semibold text-slate-200 text-right max-w-[60%]">{carpark.Rates.sunday}</span>
                </div>
              </div>
            </div>
          )}

          {/* Alternative Carparks Nearby */}
          {alternatives.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-400" />
                <span>Other Carparks in {carpark.Area || 'Singapore'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {alternatives.map((alt) => (
                  <button
                    key={alt.uniqueId}
                    onClick={() => onSelectAlternative(alt)}
                    className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 text-left transition-all group"
                  >
                    <div className="font-bold text-xs text-slate-200 group-hover:text-emerald-300 truncate">
                      {alt.Development}
                    </div>
                    <div className="text-xs font-black text-emerald-400 mt-1">
                      {alt.AvailableLots} <span className="text-[10px] font-normal text-slate-400">lots</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Raw LTA JSON Data View */}
          <div className="pt-2">
            <button
              onClick={() => setShowRawJson(!showRawJson)}
              className="text-[11px] font-mono text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors"
            >
              <Code className="w-3 h-3" />
              <span>{showRawJson ? 'Hide Raw LTA Payload' : 'Inspect Raw LTA DataMall JSON'}</span>
            </button>

            {showRawJson && (
              <pre className="mt-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto">
                {JSON.stringify({
                  CarParkID: carpark.CarParkID,
                  Area: carpark.Area,
                  Development: carpark.Development,
                  Location: carpark.Location,
                  AvailableLots: carpark.AvailableLots,
                  LotType: carpark.LotType,
                  Agency: carpark.Agency,
                }, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
