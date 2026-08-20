import React from 'react';
import { EnrichedCarPark } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, TrendingUp, Compass } from 'lucide-react';

interface StatsBarProps {
  carparks: EnrichedCarPark[];
  selectedArea: string;
  onSelectArea: (area: string) => void;
  selectedAvailability: string;
  onSelectAvailability: (avail: any) => void;
}

export const StatsBar: React.FC<StatsBarProps> = ({
  carparks,
  selectedArea,
  onSelectArea,
  selectedAvailability,
  onSelectAvailability,
}) => {
  const totalLots = carparks.reduce((sum, cp) => sum + cp.AvailableLots, 0);
  const availableCount = carparks.filter(cp => cp.status === 'available').length;
  const limitedCount = carparks.filter(cp => cp.status === 'limited').length;
  const fullCount = carparks.filter(cp => cp.status === 'full').length;

  const topAvailable = [...carparks].sort((a, b) => b.AvailableLots - a.AvailableLots)[0];

  const popularAreas = [
    { id: 'ALL', label: 'All Singapore' },
    { id: 'Marina', label: 'Marina Bay' },
    { id: 'Orchard', label: 'Orchard Rd' },
    { id: 'HarbourFront', label: 'HarbourFront' },
    { id: 'Bugis', label: 'Bugis' },
    { id: 'Jurong', label: 'Jurong' },
    { id: 'Changi', label: 'Changi' },
    { id: 'Tampines', label: 'Tampines' },
  ];

  return (
    <div className="bg-slate-900/80 border-b border-slate-800 px-4 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-3 overflow-x-auto text-xs shrink-0 select-none">
      {/* Quick Status Chips */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => onSelectAvailability('ALL')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all ${
            selectedAvailability === 'ALL'
              ? 'bg-slate-700 text-white border-slate-500 font-semibold'
              : 'bg-slate-800/60 text-slate-300 hover:text-white border-slate-700/50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-slate-400"></span>
          <span>All ({carparks.length})</span>
        </button>

        <button
          onClick={() => onSelectAvailability('AVAILABLE')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all ${
            selectedAvailability === 'AVAILABLE'
              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500 font-semibold shadow-sm'
              : 'bg-emerald-950/30 text-emerald-400 hover:bg-emerald-950/50 border-emerald-800/40'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Plenty ({availableCount})</span>
        </button>

        <button
          onClick={() => onSelectAvailability('LOW')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all ${
            selectedAvailability === 'LOW'
              ? 'bg-amber-950/80 text-amber-300 border-amber-500 font-semibold shadow-sm'
              : 'bg-amber-950/30 text-amber-400 hover:bg-amber-950/50 border-amber-800/40'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          <span>Limited ({limitedCount})</span>
        </button>

        <button
          onClick={() => onSelectAvailability('FULL')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all ${
            selectedAvailability === 'FULL'
              ? 'bg-rose-950/80 text-rose-300 border-rose-500 font-semibold shadow-sm'
              : 'bg-rose-950/30 text-rose-400 hover:bg-rose-950/50 border-rose-800/40'
          }`}
        >
          <XCircle className="w-3.5 h-3.5 text-rose-400" />
          <span>Full ({fullCount})</span>
        </button>
      </div>

      {/* Area Navigator Pills */}
      <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto pb-1 md:pb-0">
        <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1">
          <Compass className="w-3 h-3" /> Area:
        </span>
        {popularAreas.map(area => (
          <button
            key={area.id}
            onClick={() => onSelectArea(area.id === 'ALL' ? '' : area.id)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              (area.id === 'ALL' && !selectedArea) || selectedArea.toLowerCase() === area.id.toLowerCase()
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
          >
            {area.label}
          </button>
        ))}
      </div>
    </div>
  );
};
