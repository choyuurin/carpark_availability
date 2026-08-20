import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { EnrichedCarPark, UserLocation } from '../types';
import { formatLotType, getStatusBadgeClasses } from '../utils/carparkUtils';
import { Layers, Locate, Maximize2, Navigation, Compass, ExternalLink, Info, Heart } from 'lucide-react';

interface CarparkMapProps {
  carparks: EnrichedCarPark[];
  selectedCarpark: EnrichedCarPark | null;
  onSelectCarpark: (carpark: EnrichedCarPark) => void;
  userLocation: UserLocation | null;
  onToggleFavorite: (id: string) => void;
  favoriteIds: Set<string>;
}

type MapTheme = 'voyager' | 'dark' | 'streets';

export const CarparkMap: React.FC<CarparkMapProps> = ({
  carparks,
  selectedCarpark,
  onSelectCarpark,
  userLocation,
  onToggleFavorite,
  favoriteIds,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const [mapTheme, setMapTheme] = useState<MapTheme>('dark');
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Singapore default center: [1.3521, 103.8198], zoom 12
    const map = L.map(mapContainerRef.current, {
      center: [1.295, 103.855],
      zoom: 13,
      zoomControl: false,
      minZoom: 10,
      maxZoom: 19,
    });

    // Add Tile Layer
    const tileUrl = getTileUrl(mapTheme);
    const tileLayer = L.tileLayer(tileUrl, {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    tileLayerRef.current = tileLayer;

    // Layer group for carpark markers
    const markersGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = markersGroup;

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer when theme changes
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const newUrl = getTileUrl(mapTheme);
    tileLayerRef.current.setUrl(newUrl);
  }, [mapTheme]);

  // Helper for tile URLs
  function getTileUrl(theme: MapTheme) {
    switch (theme) {
      case 'voyager':
        return 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
      case 'streets':
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      case 'dark':
      default:
        return 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    }
  }

  // Update User Location Marker
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    if (userLocation) {
      const { lat, lng } = userLocation;

      const userIcon = L.divIcon({
        className: 'user-location-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="pulse-ring bg-sky-400 opacity-75"></div>
            <div class="w-5 h-5 rounded-full bg-sky-500 border-2 border-white shadow-lg flex items-center justify-center">
              <div class="w-2 h-2 rounded-full bg-white"></div>
            </div>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      if (userMarkerRef.current) {
        userMarkerRef.current.setLatLng([lat, lng]);
      } else {
        userMarkerRef.current = L.marker([lat, lng], { icon: userIcon, zIndexOffset: 1000 }).addTo(mapInstanceRef.current);
        userMarkerRef.current.bindTooltip('You are here', { permanent: false, direction: 'top' });
      }
    } else if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }
  }, [userLocation]);

  // Update Carpark Markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    const layerGroup = markersLayerRef.current;
    layerGroup.clearLayers();

    carparks.forEach((cp) => {
      const isSelected = selectedCarpark?.uniqueId === cp.uniqueId;
      const isFav = favoriteIds.has(cp.CarParkID) || favoriteIds.has(cp.uniqueId);

      // Status color styles
      let badgeBg = 'bg-emerald-600 text-white border-emerald-400';
      let ringColor = 'ring-emerald-400';
      if (cp.status === 'full') {
        badgeBg = 'bg-slate-700 text-slate-300 border-slate-500';
        ringColor = 'ring-slate-400';
      } else if (cp.status === 'limited') {
        badgeBg = 'bg-amber-600 text-white border-amber-400';
        ringColor = 'ring-amber-400';
      }

      const markerHtml = `
        <div class="custom-pin-marker relative flex items-center group cursor-pointer">
          ${isSelected ? `<div class="pulse-ring ${ringColor}"></div>` : ''}
          <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg border ${badgeBg} ${
            isSelected ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-slate-900 z-50' : ''
          } transition-all">
            <span class="text-[10px] uppercase font-mono tracking-wider opacity-90">${cp.LotType || 'C'}</span>
            <span class="text-sm font-black">${cp.AvailableLots > 999 ? '999+' : cp.AvailableLots}</span>
            ${isFav ? '<span class="text-rose-300">★</span>' : ''}
          </div>
          <!-- Pin Pointer Tip -->
          <div class="w-2 h-2 rotate-45 mx-auto -mt-1 ${badgeBg.split(' ')[0]} border-r border-b ${badgeBg.split(' ')[2] || ''}"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'carpark-marker-wrapper',
        html: markerHtml,
        iconSize: [60, 32],
        iconAnchor: [30, 32],
        popupAnchor: [0, -32],
      });

      const marker = L.marker([cp.latitude, cp.longitude], {
        icon: customIcon,
        zIndexOffset: isSelected ? 500 : cp.AvailableLots > 50 ? 100 : 10,
      });

      // Custom Popup Card
      const popupContent = document.createElement('div');
      popupContent.className = 'p-3.5 text-slate-100 text-xs select-none';
      popupContent.innerHTML = `
        <div class="flex items-start justify-between gap-2 mb-2">
          <div>
            <div class="flex items-center gap-1.5 mb-1">
              <span class="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-800 text-slate-300 border border-slate-700">
                ${cp.Area || 'Singapore'}
              </span>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                ${cp.Agency || 'LTA'}
              </span>
            </div>
            <h4 class="font-bold text-sm text-white leading-snug">${cp.Development}</h4>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 my-2.5 p-2 rounded-lg bg-slate-800/80 border border-slate-700/60">
          <div>
            <div class="text-[10px] text-slate-400 uppercase font-semibold">Available Lots</div>
            <div class="text-lg font-black ${cp.status === 'available' ? 'text-emerald-400' : cp.status === 'limited' ? 'text-amber-400' : 'text-rose-400'}">
              ${cp.AvailableLots} <span class="text-xs font-normal text-slate-400">lots</span>
            </div>
          </div>
          <div>
            <div class="text-[10px] text-slate-400 uppercase font-semibold">Lot Type</div>
            <div class="text-xs font-bold text-slate-200 mt-1">${formatLotType(cp.LotType)}</div>
          </div>
        </div>

        ${cp.distanceKm !== undefined ? `
          <div class="flex items-center gap-1 text-[11px] text-sky-400 mb-2">
            <span>📍 ${cp.distanceKm} km from your GPS</span>
          </div>
        ` : ''}

        <div class="flex items-center gap-2 pt-1">
          <button class="popup-btn-detail flex-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-center transition-colors">
            View Details & Rates
          </button>
          <a href="https://www.google.com/maps/dir/?api=1&destination=${cp.latitude},${cp.longitude}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center justify-center" title="Open Google Maps">
            🧭
          </a>
        </div>
      `;

      // Attach event listener to detail button inside popup
      popupContent.querySelector('.popup-btn-detail')?.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectCarpark(cp);
      });

      marker.bindPopup(popupContent, { maxWidth: 300 });

      marker.on('click', () => {
        onSelectCarpark(cp);
      });

      layerGroup.addLayer(marker);

      // If this carpark is currently selected, open its popup
      if (isSelected) {
        setTimeout(() => {
          marker.openPopup();
        }, 50);
      }
    });
  }, [carparks, selectedCarpark, favoriteIds]);

  // Pan to selected carpark when changed
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedCarpark) return;
    mapInstanceRef.current.flyTo([selectedCarpark.latitude, selectedCarpark.longitude], 16, {
      duration: 0.8,
    });
  }, [selectedCarpark]);

  // Reset to full Singapore view
  const handleResetSingaporeView = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo([1.3521, 103.8198], 12, { duration: 0.8 });
  };

  // Center on user location
  const handleCenterOnUser = () => {
    if (!mapInstanceRef.current || !userLocation) return;
    mapInstanceRef.current.flyTo([userLocation.lat, userLocation.lng], 15, { duration: 0.8 });
  };

  return (
    <div className="relative w-full h-full flex-1 overflow-hidden bg-slate-950">
      {/* The Leaflet Container */}
      <div id="leaflet-map" ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Floating Map Controls - Top Right */}
      <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
        {/* Layer / Theme Switcher */}
        <div className="bg-slate-900/90 backdrop-blur-md rounded-xl border border-slate-700/80 p-1 shadow-xl flex items-center gap-1">
          <button
            onClick={() => setMapTheme('dark')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              mapTheme === 'dark'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Dark Theme Map"
          >
            Dark
          </button>
          <button
            onClick={() => setMapTheme('voyager')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              mapTheme === 'voyager'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Voyager Theme Map"
          >
            Voyager
          </button>
          <button
            onClick={() => setMapTheme('streets')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              mapTheme === 'streets'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Standard Street Map"
          >
            Streets
          </button>
        </div>

        {/* Action Controls */}
        <div className="bg-slate-900/90 backdrop-blur-md rounded-xl border border-slate-700/80 p-1 shadow-xl flex flex-col gap-1">
          <button
            id="map-btn-recenter"
            onClick={handleResetSingaporeView}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center justify-center"
            title="Fit Full Singapore View"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {userLocation && (
            <button
              id="map-btn-user-location"
              onClick={handleCenterOnUser}
              className="p-2 text-sky-400 hover:text-sky-300 hover:bg-slate-800 rounded-lg transition-colors flex items-center justify-center"
              title="Center on My Location"
            >
              <Locate className="w-4 h-4" />
            </button>
          )}

          <div className="w-full h-px bg-slate-800 my-0.5" />

          <button
            onClick={() => mapInstanceRef.current?.zoomIn()}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors font-bold text-sm flex items-center justify-center"
            title="Zoom In"
          >
            +
          </button>
          <button
            onClick={() => mapInstanceRef.current?.zoomOut()}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors font-bold text-sm flex items-center justify-center"
            title="Zoom Out"
          >
            -
          </button>
        </div>
      </div>

      {/* Floating Legend / Map Guide - Bottom Left */}
      <div className="absolute bottom-4 left-4 z-[400] bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-700/80 shadow-2xl hidden sm:flex items-center gap-4 text-xs">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Availability:</div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span className="text-slate-300">&gt;30 lots</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span className="text-slate-300">1 - 29 lots</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
          <span className="text-slate-300">Full (0)</span>
        </div>
      </div>
    </div>
  );
};
