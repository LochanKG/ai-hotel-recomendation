import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { Star, MapPin, ExternalLink, Compass, Layers, Globe, Eye } from 'lucide-react';

// Controller component to automatically pan & zoom map to selected hotel
function MapFlyTo({ selectedHotel }) {
  const map = useMap();
  useEffect(() => {
    if (selectedHotel && selectedHotel.coordinates) {
      map.flyTo(
        [selectedHotel.coordinates.lat, selectedHotel.coordinates.lng],
        13,
        { duration: 1.5 }
      );
    }
  }, [selectedHotel, map]);
  return null;
}

// Custom HTML DivIcon Generator for Karnataka Hotels on Natural Google Map
const createHotelIcon = (isSelected, hotelName) => {
  // Format pin label cleanly (e.g., "The Leela Palace" instead of truncated "The")
  const words = hotelName.split(' ');
  const displayLabel = words.length > 2 ? `${words[0]} ${words[1]}` : hotelName;

  return L.divIcon({
    className: 'custom-hotel-pin',
    html: `
      <div class="relative flex items-center justify-center cursor-pointer group">
        <div class="${
          isSelected
            ? 'w-10 h-10 bg-red-600 border-2 border-white ring-4 ring-red-500/50 shadow-2xl scale-110'
            : 'w-8 h-8 bg-slate-900 border-2 border-red-500 hover:scale-110 shadow-lg'
        } rounded-full flex items-center justify-center text-white transition-all duration-300">
          <span class="${isSelected ? 'text-xs' : 'text-[10px]'} font-bold">📍</span>
        </div>
        ${
          isSelected
            ? `<div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-md shadow-xl border border-white/40">${displayLabel}</div>`
            : ''
        }
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
};

// Custom HTML DivIcon Generator for Nearby Attractions on Natural Google Map
const createAttractionIcon = (type) => {
  const colorClass = 
    type === 'restaurant' ? 'bg-amber-500 text-white' :
    type === 'cafe' ? 'bg-emerald-600 text-white' :
    type === 'transit' ? 'bg-blue-600 text-white' :
    type === 'beach' ? 'bg-cyan-600 text-white' : 'bg-purple-600 text-white';

  return L.divIcon({
    className: 'custom-attraction-pin',
    html: `
      <div class="w-6.5 h-6.5 rounded-full ${colorClass} border-2 border-white shadow-md flex items-center justify-center text-[10px] transform hover:scale-125 transition-transform">
        <span>📍</span>
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -13]
  });
};

export default function InteractiveMap({
  hotels,
  selectedHotel,
  onSelectHotel,
  expandedNearbyHotelId,
  selectedAttractionTypes
}) {
  const [mapStyle, setMapStyle] = useState('google_natural');

  const tileProviders = {
    google_natural: {
      name: "Natural Google Map",
      url: "https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
      attribution: '&copy; Google Maps'
    },
    google_terrain: {
      name: "Natural Terrain",
      url: "https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}",
      attribution: '&copy; Google Maps Terrain'
    },
    google_satellite: {
      name: "Natural Satellite",
      url: "https://mt1.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}",
      attribution: '&copy; Google Maps Satellite'
    },
    dark: {
      name: "Dark Mode",
      url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      attribution: '&copy; CARTO'
    }
  };

  const defaultCenter = selectedHotel?.coordinates || { lat: 12.9606, lng: 77.6484 };

  const activeNearbyAttractions = hotels.flatMap(h => {
    const isExpanded = expandedNearbyHotelId === h.id || selectedHotel?.id === h.id;
    if (!isExpanded && selectedAttractionTypes.length === 0) return [];
    
    return h.nearby_attractions.filter(attr => {
      if (selectedAttractionTypes.length > 0) {
        return selectedAttractionTypes.includes(attr.type);
      }
      return isExpanded;
    }).map(attr => ({ ...attr, hotelName: h.name }));
  });

  const activeGoogleMapsUrl = selectedHotel
    ? `https://www.google.com/maps/search/?api=1&query=${selectedHotel.coordinates.lat},${selectedHotel.coordinates.lng}`
    : `https://www.google.com/maps/search/?api=1&query=Hotels+in+Karnataka+India`;

  return (
    <div className="relative w-full h-full min-h-[500px] lg:min-h-full rounded-2xl overflow-hidden glass-panel border border-slate-800 shadow-2xl">
      
      {/* Top Left Overlay Legend (Padded away from map edges to prevent clipping) */}
      <div className="absolute top-4 left-4 z-[1000] bg-slate-950/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 shadow-2xl w-64 space-y-2.5">
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-emerald-400 shrink-0" /> Natural Google Maps
          </span>
          <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full font-bold shrink-0">
            Natural Tiles
          </span>
        </div>

        {/* Legend Pins Row with full padding */}
        <div className="flex items-center gap-2.5 text-[11px] font-semibold text-slate-200">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block ring-2 ring-red-400/40"></span>
            <span>Hotels</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
            <span>Dining</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span>
            <span>Transit</span>
          </div>
        </div>

        {/* Full Google Maps Action Button */}
        <a
          href={activeGoogleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 bg-gradient-to-r from-red-600 via-rose-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md border border-red-400/40 transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Open Full Google Maps</span>
        </a>
      </div>

      {/* Top Right Map Style Selector */}
      <div className="absolute top-4 right-4 z-[1000] bg-slate-950/95 backdrop-blur-md p-1.5 rounded-2xl border border-slate-800 shadow-2xl flex items-center gap-1">
        <button
          onClick={() => setMapStyle('google_natural')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            mapStyle === 'google_natural'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Natural Streets</span>
        </button>

        <button
          onClick={() => setMapStyle('google_terrain')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            mapStyle === 'google_terrain'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Terrain</span>
        </button>

        <button
          onClick={() => setMapStyle('google_satellite')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            mapStyle === 'google_satellite'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Satellite</span>
        </button>
      </div>

      <MapContainer
        center={[defaultCenter.lat, defaultCenter.lng]}
        zoom={8}
        scrollWheelZoom={true}
        zoomControl={false}
        className="w-full h-full"
      >
        {/* Custom Zoom Control moved to bottom-right so it never collides with top overlays */}
        <ZoomControl position="bottomright" />

        {/* Active Tile Layer */}
        <TileLayer
          key={mapStyle}
          attribution={tileProviders[mapStyle].attribution}
          url={tileProviders[mapStyle].url}
          maxZoom={20}
        />

        <MapFlyTo selectedHotel={selectedHotel} />

        {/* Hotel Pins */}
        {hotels.map((hotel) => {
          const isSelected = selectedHotel?.id === hotel.id;
          const gMapsUrl = `https://www.google.com/maps/search/?api=1&query=${hotel.coordinates.lat},${hotel.coordinates.lng}`;
          return (
            <Marker
              key={hotel.id}
              position={[hotel.coordinates.lat, hotel.coordinates.lng]}
              icon={createHotelIcon(isSelected, hotel.name)}
              eventHandlers={{
                click: () => onSelectHotel(hotel)
              }}
            >
              <Popup className="custom-leaflet-popup">
                <div className="p-1 space-y-2 max-w-xs">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-white text-xs">{hotel.name}</h4>
                    <span className="flex items-center gap-0.5 text-[10px] text-amber-400 font-semibold bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-500/30">
                      <Star className="w-3 h-3 fill-amber-400" /> {hotel.rating}
                    </span>
                  </div>

                  <p className="text-[10px] text-slate-300 flex items-center gap-1">
                    <span>📍</span> {hotel.location}
                  </p>

                  <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 flex justify-between items-center text-[11px]">
                    <div>
                      <span className="text-slate-400 block text-[9px]">AC Room</span>
                      <span className="font-bold text-sky-400">{hotel.pricing.ac_rooms.currency}{hotel.pricing.ac_rooms.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block text-[9px]">Non-AC Room</span>
                      <span className="font-bold text-amber-400">{hotel.pricing.non_ac_rooms.currency}{hotel.pricing.non_ac_rooms.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onSelectHotel(hotel)}
                      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[10px] rounded-md transition-colors"
                    >
                      Focus Details
                    </button>
                    <a
                      href={gMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 px-2 bg-red-600 hover:bg-red-500 text-white font-semibold text-[10px] rounded-md transition-colors flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Google Maps</span>
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Nearby Attraction Markers */}
        {activeNearbyAttractions.map((attr) => {
          const attrGmapsUrl = `https://www.google.com/maps/search/?api=1&query=${attr.coordinates.lat},${attr.coordinates.lng}`;
          return (
            <Marker
              key={attr.id}
              position={[attr.coordinates.lat, attr.coordinates.lng]}
              icon={createAttractionIcon(attr.type)}
            >
              <Popup>
                <div className="p-1 space-y-1">
                  <span className="text-[9px] uppercase font-bold text-emerald-400 tracking-wider">
                    Nearby {attr.type}
                  </span>
                  <h5 className="font-semibold text-white text-xs">{attr.name}</h5>
                  <p className="text-[10px] text-slate-400">Distance: {attr.distance} from {attr.hotelName}</p>
                  <a
                    href={attrGmapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:text-emerald-300 font-semibold mt-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>View in Google Maps</span>
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}

      </MapContainer>
    </div>
  );
}
