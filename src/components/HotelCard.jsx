import React from 'react';
import { Star, MapPin, Snowflake, Wind, CheckCircle2, Navigation, Compass, ExternalLink, Car, Camera, Utensils, Coffee, Waves, ShoppingBag } from 'lucide-react';

const iconMap = {
  Utensils,
  Coffee,
  Bus: Compass,
  Train: Compass,
  Waves,
  ShoppingBag,
  Compass
};

export default function HotelCard({
  hotel,
  isSelected,
  onSelectHotel,
  isNearbyExpanded,
  onToggleNearby,
  onOpenTravelHub,
  onOpenBeautifulSpots
}) {
  const { name, tagline, location, state, rating, reviewsCount, image, pricing, room_features, nearby_attractions, google_maps_url, coordinates, transit_info } = hotel;

  const mapsQueryUrl = google_maps_url || `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;

  return (
    <div
      className={`group glass-card rounded-2xl overflow-hidden glass-card-hover border transition-all duration-300 ${
        isSelected
          ? 'border-emerald-500 ring-2 ring-emerald-500/30 bg-slate-900/95 shadow-2xl scale-[1.01]'
          : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      {/* Rearranged Image Container (Proportional 16:9 Aspect Ratio) */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
        
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 text-xs font-bold text-white shadow-lg">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span className="text-sm">{rating}</span>
          <span className="text-slate-400 text-xs font-normal">({reviewsCount} reviews)</span>
        </div>

        {/* State / Location Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-emerald-500/40 text-xs font-semibold text-emerald-300 shadow-lg">
          <span className="text-xs">🟡🔴</span>
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          <span className="tracking-wide">{location}</span>
        </div>

        {/* Title & Tagline Overlay */}
        <div className="absolute bottom-3 left-4 right-4 space-y-0.5">
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight group-hover:text-emerald-300 transition-colors drop-shadow-md">
            {name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-medium line-clamp-1 opacity-90">{tagline}</p>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 space-y-4">
        
        {/* Side-by-Side AC vs Non-AC Room Pricing Comparison Box */}
        <div className="bg-slate-900/95 rounded-xl p-3.5 border border-slate-800 grid grid-cols-2 gap-3 shadow-inner">
          
          {/* AC Room Option */}
          <div className="relative p-3 rounded-xl bg-gradient-to-b from-sky-950/50 to-slate-900 border border-sky-500/40 flex flex-col justify-between space-y-1">
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40">
                <Snowflake className="w-3.5 h-3.5 text-cyan-300" /> AC Room
              </span>
              <span className="text-[11px] text-emerald-400 font-semibold">Climate Control</span>
            </div>
            <div className="pt-1">
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">{pricing.ac_rooms.currency}{pricing.ac_rooms.price.toLocaleString('en-IN')}</span>
                <span className="text-xs text-slate-400 font-medium">{pricing.ac_rooms.unit}</span>
              </div>
              <p className="text-[11px] text-slate-400">Included Full AC & Purifier</p>
            </div>
          </div>

          {/* Non-AC Room Option */}
          <div className="relative p-3 rounded-xl bg-gradient-to-b from-amber-950/40 to-slate-900 border border-amber-500/30 flex flex-col justify-between space-y-1">
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                <Wind className="w-3.5 h-3.5 text-amber-300" /> Non-AC Room
              </span>
              <span className="text-[11px] text-amber-400 font-semibold">Eco Heritage</span>
            </div>
            <div className="pt-1">
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">{pricing.non_ac_rooms.currency}{pricing.non_ac_rooms.price.toLocaleString('en-IN')}</span>
                <span className="text-xs text-slate-400 font-medium">{pricing.non_ac_rooms.unit}</span>
              </div>
              <p className="text-[11px] text-slate-400">Natural Ventilation Room</p>
            </div>
          </div>

        </div>

        {/* Nearest Beautiful Spots Quick Action Banner */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/40 via-slate-950 to-slate-950 border border-amber-500/30 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">Nearest Beautiful Spots Guide</span>
              <span className="text-[11px] text-slate-400">{nearby_attractions.length} scenic viewpoints & attractions</span>
            </div>
          </div>

          <button
            onClick={() => onOpenBeautifulSpots(hotel)}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md transition-all shrink-0 flex items-center gap-1"
          >
            <span>Scenic Spots</span>
            <Compass className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Transit & Online Taxi Quick Preview Badge */}
        {transit_info && (
          <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300">
                <Car className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block">Online Cab & Transit Hub</span>
                <span className="text-[11px] text-slate-400">Uber: {transit_info.est_uber_fare} • Rapido: {transit_info.est_rapido_fare}</span>
              </div>
            </div>

            <button
              onClick={() => onOpenTravelHub(hotel)}
              className="px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-md border border-emerald-400/30 transition-all shrink-0 flex items-center gap-1"
            >
              <span>Book Ride</span>
              <Car className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Room Features */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Room Features & Amenities
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {room_features.map((feature, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-200 border border-slate-700/60 font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onSelectHotel(hotel);
                onOpenBeautifulSpots(hotel);
              }}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              <Navigation className="w-4 h-4 text-emerald-300" />
              <span>{isSelected ? 'Focused on Map' : 'Show on Map'}</span>
            </button>

            <button
              onClick={() => onToggleNearby(hotel.id)}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all border ${
                isNearbyExpanded
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4 text-sky-400" />
              <span>Nearby ({nearby_attractions.length})</span>
            </button>

            {/* Direct Google Maps Connect Link */}
            <a
              href={mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-md border border-red-400/30 transition-all shrink-0"
              title="Open location in Google Maps"
            >
              <ExternalLink className="w-4 h-4 text-red-200" />
              <span className="hidden sm:inline">Google Maps</span>
            </a>
          </div>

          {/* Expandable Nearby Places Section */}
          {isNearbyExpanded && (
            <div className="mt-2 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> Nearby Highlights (Karnataka)
                </span>
                <span className="text-xs text-slate-500 font-medium">Pinned on Map</span>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                {nearby_attractions.map((place) => {
                  const IconComponent = iconMap[place.icon] || Compass;
                  const placeMapUrl = `https://www.google.com/maps/search/?api=1&query=${place.coordinates.lat},${place.coordinates.lng}`;
                  return (
                    <div
                      key={place.id}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/40 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span className="font-semibold text-slate-200 text-xs sm:text-sm">{place.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 font-mono bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                          {place.distance}
                        </span>
                        <a
                          href={placeMapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 hover:text-emerald-300 p-1"
                          title="View attraction in Google Maps"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
