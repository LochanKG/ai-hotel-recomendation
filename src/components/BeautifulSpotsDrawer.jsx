import React from 'react';
import { X, Compass, MapPin, ExternalLink, Sparkles, Sun, Camera, Waves } from 'lucide-react';

export default function BeautifulSpotsDrawer({ isOpen, onClose, selectedHotel }) {
  if (!isOpen || !selectedHotel) return null;

  const { name, location, nearby_attractions, coordinates } = selectedHotel;

  // Additional scenic highlight info per hotel
  const spotDetails = nearby_attractions.map(attr => {
    return {
      ...attr,
      bestTime: "6:00 AM - 9:00 AM & 5:00 PM - 7:00 PM (Sunrise / Sunset)",
      gmapsDirections: `https://www.google.com/maps/dir/?api=1&origin=${coordinates.lat},${coordinates.lng}&destination=${attr.coordinates.lat},${attr.coordinates.lng}`
    };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden glass-panel">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-amber-500 via-emerald-600 to-sky-400 text-white shadow-lg">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>Nearest Beautiful Spots & Sightseeing Guide</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold">Scenic Spots</span>
              </h3>
              <p className="text-xs text-slate-400">Top attractions near {name} ({location})</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Feed */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-1 text-xs text-emerald-300">
            <span className="font-extrabold flex items-center gap-1.5 text-emerald-200">
              <Sparkles className="w-4 h-4 text-emerald-400" /> Curated Scenic Attractions
            </span>
            <p className="text-slate-300 text-[11px]">
              Explore top beaches, temples, waterfalls, and sunset viewpoints near {location}. Click directions for live Google Maps turn-by-turn navigation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {spotDetails.map((spot) => (
              <div
                key={spot.id}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 hover:border-slate-700 transition-all shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      <Camera className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{spot.name}</h4>
                      <p className="text-xs text-slate-400 capitalize flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        <span>Category: {spot.type} • Distance: {spot.distance}</span>
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-emerald-300 border border-slate-800 shrink-0">
                    {spot.distance} Away
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-900 text-slate-400">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Sun className="w-3.5 h-3.5 text-amber-400" /> Best Visit Time: {spot.bestTime}
                  </span>

                  <a
                    href={spot.gmapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
