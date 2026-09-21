import React from 'react';
import { Hotel, Sparkles, MapPin, SlidersHorizontal, Compass, User, LogOut, Smartphone, Palette } from 'lucide-react';

export default function Header({
  onOpenAIModal,
  totalHotels,
  activeFilterCount,
  user,
  onOpenAuthModal,
  onLogout,
  onOpenMobileConnect,
  onOpenLayoutPersonalizer
}) {
  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3.5 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-emerald-600 to-sky-400 text-white shadow-lg shadow-emerald-500/30">
            <Hotel className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-300"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white bg-gradient-to-r from-amber-200 via-emerald-200 to-sky-200 bg-clip-text text-transparent">
                Karnataka AI Hotels
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full flex items-center gap-1">
                <span>🟡🔴</span> Karnataka Only
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <Compass className="w-3 h-3 text-emerald-400" />
              <span>AC/Non-AC Pricing & Google Maps Explorer</span>
            </p>
          </div>
        </div>

        {/* Stats, Mobile Connect, AI Theme, User Profile & AI Assistant */}
        <div className="flex items-center gap-2.5">
          
          <div className="hidden xl:flex items-center gap-3 text-xs bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-white">{totalHotels}</span> Destinations
            </div>
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-1 text-emerald-400 border-l border-slate-800 pl-3">
                <SlidersHorizontal className="w-3 h-3" />
                <span>{activeFilterCount} Active Filters</span>
              </div>
            )}
          </div>

          {/* AI Theme & Layout Personalizer Trigger */}
          <button
            onClick={onOpenLayoutPersonalizer}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all shadow-md"
            title="AI Theme & Layout Personalizer"
          >
            <Palette className="w-4 h-4 text-amber-400" />
            <span className="hidden lg:inline">AI Theme</span>
          </button>

          {/* Connect to Mobile Phone Trigger */}
          <button
            onClick={onOpenMobileConnect}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all shadow-md"
            title="Connect to Mobile Phone / QR Code"
          >
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <span className="hidden md:inline">Mobile App</span>
          </button>

          {/* User Auth Profile Badge / Clean "Sign In" Button */}
          {user?.isLoggedIn ? (
            <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover border border-emerald-400"
              />
              <span className="text-xs font-bold text-white hidden md:inline">{user.name}</span>
              <button
                onClick={onLogout}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition-all shadow-md"
            >
              <User className="w-4 h-4 text-emerald-400" />
              <span>Sign In</span>
            </button>
          )}

          {/* Launch AI Recommendation Engine Button */}
          <button
            onClick={onOpenAIModal}
            className="group relative inline-flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-white transition-all duration-300 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 rounded-xl shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] border border-emerald-300/30"
          >
            <Sparkles className="w-4 h-4 text-emerald-200 transition-transform duration-300 group-hover:rotate-12" />
            <span className="hidden sm:inline">Karnataka AI Assistant</span>
            <span className="sm:hidden">AI Assistant</span>
          </button>
        </div>

      </div>
    </header>
  );
}
