import React from 'react';
import { Home, Map, Car, Sparkles, User } from 'lucide-react';

export default function MobileBottomNav({
  activeTab,
  setActiveTab,
  onOpenAIModal,
  onOpenTravelHub,
  onOpenAuthModal,
  user
}) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 px-3 py-2 shadow-2xl">
      <div className="flex items-center justify-around">
        
        {/* Home Tab */}
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'home' ? 'text-emerald-400 font-bold scale-105' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* Map Explorer Tab */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'dashboard' ? 'text-emerald-400 font-bold scale-105' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Map className="w-5 h-5" />
          <span className="text-[10px]">Map</span>
        </button>

        {/* Rides & Cabs Hub */}
        <button
          onClick={onOpenTravelHub}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-200 transition-all"
        >
          <Car className="w-5 h-5 text-amber-400" />
          <span className="text-[10px]">Rides</span>
        </button>

        {/* AI Assistant Generator */}
        <button
          onClick={onOpenAIModal}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-200 transition-all"
        >
          <Sparkles className="w-5 h-5 text-sky-400" />
          <span className="text-[10px]">AI Assistant</span>
        </button>

        {/* User Account / Sign In */}
        <button
          onClick={onOpenAuthModal}
          className="flex flex-col items-center gap-1 transition-all text-slate-400 hover:text-slate-200"
        >
          {user?.isLoggedIn ? (
            <img src={user.avatar} alt="User" className="w-5 h-5 rounded-full border border-emerald-400" />
          ) : (
            <User className="w-5 h-5" />
          )}
          <span className="text-[10px]">{user?.isLoggedIn ? 'Account' : 'Sign In'}</span>
        </button>

      </div>
    </div>
  );
}
