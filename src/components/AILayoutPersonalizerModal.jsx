import React from 'react';
import { X, Sparkles, LayoutGrid, Map, Smartphone, Palette, CheckCircle, ShieldCheck } from 'lucide-react';

export default function AILayoutPersonalizerModal({
  isOpen,
  onClose,
  currentTheme,
  setCurrentTheme,
  layoutPreference,
  setLayoutPreference
}) {
  if (!isOpen) return null;

  const themeOptions = [
    {
      id: 'emerald',
      name: 'Emerald Forest (Default)',
      color: 'bg-emerald-600',
      border: 'border-emerald-500',
      description: 'Classic Dark Glass with Emerald Green Badges'
    },
    {
      id: 'gold',
      name: 'Royal Mysore Gold',
      color: 'bg-amber-500',
      border: 'border-amber-400',
      description: 'Luxury Heritage Palette with Gold & Crimson Accents'
    },
    {
      id: 'ocean',
      name: 'Coastal Ocean Teal',
      color: 'bg-cyan-500',
      border: 'border-cyan-400',
      description: 'Tropical Beach Vibe with Cyan & Sky Blue Badges'
    },
    {
      id: 'midnight',
      name: 'Midnight Dark Glass',
      color: 'bg-slate-800',
      border: 'border-slate-600',
      description: 'Minimalist High-Contrast OLED Dark Theme'
    }
  ];

  const layoutOptions = [
    {
      id: 'split',
      name: 'Split Screen Dashboard',
      icon: LayoutGrid,
      description: 'Sticky Map on Right + Scrollable Hotel Cards Feed on Left'
    },
    {
      id: 'map_first',
      name: 'Map Dominant Explorer',
      icon: Map,
      description: 'Enlarged Google Map View with Compact Card Drawer'
    },
    {
      id: 'mobile_compact',
      name: 'Mobile Touch Native Layout',
      icon: Smartphone,
      description: 'Single Column Cards with Floating Touch Controls'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden glass-panel">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-amber-500 text-white shadow-lg">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>AI Layout & Theme Personalizer</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">AI Preferences</span>
              </h3>
              <p className="text-xs text-slate-400">Customize UI Layout, Map Ratio & Color Palettes</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* 1. App Layout Mode Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" /> Select AI App Layout Mode
            </label>

            <div className="grid grid-cols-1 gap-2.5">
              {layoutOptions.map(({ id, name, icon: Icon, description }) => {
                const isSelected = layoutPreference === id;
                return (
                  <button
                    key={id}
                    onClick={() => setLayoutPreference(id)}
                    className={`p-3.5 rounded-2xl border text-left flex items-start justify-between gap-3 transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-emerald-500/80 text-white shadow-lg ring-2 ring-emerald-500/30'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-xl border ${isSelected ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{name}</h4>
                        <p className="text-[11px] text-slate-400">{description}</p>
                      </div>
                    </div>

                    {isSelected && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Color Theme Palette Selection */}
          <div className="space-y-3 pt-3 border-t border-slate-800">
            <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-amber-400" /> Select Theme Color Palette
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {themeOptions.map((theme) => {
                const isSelected = currentTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => setCurrentTheme(theme.id)}
                    className={`p-3 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-emerald-500/80 text-white shadow-md ring-2 ring-emerald-500/30'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-4 h-4 rounded-full ${theme.color} ring-2 ring-white/40 shrink-0`} />
                      <div>
                        <h5 className="text-xs font-bold text-white">{theme.name}</h5>
                        <p className="text-[10px] text-slate-400">{theme.description}</p>
                      </div>
                    </div>

                    {isSelected && <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-2 text-xs">
            <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> AI Settings Saved Instantly
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              Done
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
