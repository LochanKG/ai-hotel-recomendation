import React from 'react';
import { Search, Filter, Snowflake, Star, Utensils, Bus, Coffee, Waves, ShoppingBag, RotateCcw, Compass, MapPin } from 'lucide-react';

export default function FilterBar({
  searchQuery,
  setSearchQuery,
  maxBudget,
  setMaxBudget,
  acFilter,
  setAcFilter,
  minRating,
  setMinRating,
  selectedAttractionTypes,
  toggleAttractionType,
  resetFilters
}) {
  const attractionOptions = [
    { type: 'tourist', label: 'Attractions', icon: Compass },
    { type: 'restaurant', label: 'Dining', icon: Utensils },
    { type: 'cafe', label: 'Cafes', icon: Coffee },
    { type: 'transit', label: 'Transit', icon: Bus },
    { type: 'beach', label: 'Beaches', icon: Waves },
    { type: 'shopping', label: 'Markets', icon: ShoppingBag },
  ];

  const destinationList = [
    { label: "All Tourist Places in Karnataka (15 Regions)", value: "" },
    { label: "Bengaluru (Tech Capital & Palaces)", value: "Bengaluru" },
    { label: "Mangaluru (Coastal Port & Seafood)", value: "Mangaluru" },
    { label: "Madikeri / Coorg (Rainforest Hills & Coffee)", value: "Madikeri" },
    { label: "Uttara Kannada / Dandeli (Jungle Safari & Rafting)", value: "Uttara Kannada" },
    { label: "Udupi (Malpe Beach & St. Mary's Island)", value: "Udupi" },
    { label: "Badami (Chalukya Rock-Cut Cave Temples)", value: "Badami" },
    { label: "Shivamogga (Jog Falls Waterfalls)", value: "Shivamogga" },
    { label: "Vijayapura / Bijapur (Gol Gumbaz Whispering Dome)", value: "Vijayapura" },
    { label: "Belagavi (Gokak Falls & Fort)", value: "Belagavi" },
    { label: "Chitradurga (Seven-Ringed Stone Fort)", value: "Chitradurga" },
    { label: "Mysuru (Heritage Palaces & Chamundi)", value: "Mysuru" },
    { label: "Kabini (Wild River Safari Lodge)", value: "Kabini" },
    { label: "Hampi (UNESCO Vijayanagara Fortress)", value: "Hampi" },
    { label: "Chikmagalur (Coffee Country & Mullayanagiri)", value: "Chikmagalur" },
    { label: "Gokarna (Kudle & Om Beach Sanctuary)", value: "Gokarna" },
  ];

  return (
    <div className="glass-card rounded-2xl p-4 border border-slate-800 space-y-3.5 shadow-lg">
      
      {/* Manual Destination Picker Dropdown & Search Input Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        
        {/* Manual Destination Selector Dropdown */}
        <div className="flex items-center gap-2 bg-slate-950/90 border border-slate-700/80 px-3 py-2.5 rounded-xl w-full">
          <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs text-slate-400 font-bold shrink-0">Destination:</span>
          <select
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-emerald-300 font-extrabold focus:outline-none w-full cursor-pointer pr-1 truncate"
          >
            {destinationList.map((dest, idx) => (
              <option key={idx} value={dest.value} className="bg-slate-900 text-slate-200">
                {dest.label}
              </option>
            ))}
          </select>
        </div>

        {/* Keyword Search Input */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Badami, Jog Falls, Gol Gumbaz..."
            className="w-full bg-slate-950/90 border border-slate-700/80 text-slate-200 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder:text-slate-500"
          />
        </div>

      </div>

      {/* Primary Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        
        {/* AC Room Filter Toggle */}
        <div className="flex items-center gap-1 bg-slate-950/90 border border-slate-700/80 p-1 rounded-xl w-full">
          <button
            onClick={() => setAcFilter('all')}
            className={`flex-1 py-1.5 px-2 text-[11px] font-bold rounded-lg transition-all whitespace-nowrap text-center ${
              acFilter === 'all'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Rooms
          </button>
          <button
            onClick={() => setAcFilter('ac')}
            className={`flex-1 py-1.5 px-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all whitespace-nowrap ${
              acFilter === 'ac'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Snowflake className="w-3 h-3 text-cyan-200 shrink-0" />
            <span>AC Only</span>
          </button>
          <button
            onClick={() => setAcFilter('non_ac')}
            className={`flex-1 py-1.5 px-2 text-[11px] font-bold rounded-lg transition-all whitespace-nowrap text-center ${
              acFilter === 'non_ac'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Non-AC
          </button>
        </div>

        {/* Min Rating Selector */}
        <div className="flex items-center gap-2 bg-slate-950/90 border border-slate-700/80 px-3 py-2 rounded-xl w-full">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
          <span className="text-xs text-slate-400 font-semibold shrink-0">Rating:</span>
          <select
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="bg-transparent text-xs text-slate-200 font-bold focus:outline-none w-full cursor-pointer pr-1"
          >
            <option value={0} className="bg-slate-900 text-slate-200">Any Rating</option>
            <option value={4.5} className="bg-slate-900 text-slate-200">4.5+ Stars</option>
            <option value={4.8} className="bg-slate-900 text-slate-200">4.8+ Stars</option>
            <option value={4.9} className="bg-slate-900 text-slate-200">4.9 Luxury</option>
          </select>
        </div>

      </div>

      {/* Budget Range Slider */}
      <div className="bg-slate-950/90 border border-slate-700/80 px-3.5 py-2.5 rounded-xl space-y-1.5">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400 font-semibold flex items-center gap-1">
            <span className="text-emerald-400 font-bold">₹</span> Max Budget:
          </span>
          <span className="font-extrabold text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
            ₹{maxBudget.toLocaleString('en-IN')}/night
          </span>
        </div>
        <input
          type="range"
          min="4000"
          max="30000"
          step="1000"
          value={maxBudget}
          onChange={(e) => setMaxBudget(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
      </div>

      {/* Nearby Attraction Type Badges & Reset Button */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          <span className="text-slate-400 text-[11px] font-semibold mr-1 flex items-center gap-1 shrink-0">
            <Filter className="w-3 h-3 text-emerald-400" /> Karnataka Nearby:
          </span>
          {attractionOptions.map(({ type, label, icon: Icon }) => {
            const isSelected = selectedAttractionTypes.includes(type);
            return (
              <button
                key={type}
                onClick={() => toggleAttractionType(type)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <Icon className={`w-3 h-3 ${isSelected ? 'text-emerald-300' : 'text-slate-500'} shrink-0`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={resetFilters}
          className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-rose-400 transition-colors px-2 py-1 shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Filters</span>
        </button>
      </div>

    </div>
  );
}
