import React from 'react';
import { Sparkles, MapPin, Compass, Snowflake, Wind, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

export default function HeroLanding({ onExploreDashboard, onOpenAIModal, onSelectQuickDestination }) {
  const destinations = [
    {
      id: "blr",
      name: "Bengaluru",
      title: "Tech Capital & Royal Palaces",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
      query: "Bengaluru",
      badge: "Capital Hub"
    },
    {
      id: "mng",
      name: "Mangaluru",
      title: "Coastal Port & Pristine Beaches",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      query: "Mangaluru",
      badge: "Coastal Hub"
    },
    {
      id: "badami",
      name: "Badami (Cave Temples)",
      title: "Chalukya Rock-Cut Cave Architecture",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
      query: "Badami",
      badge: "6th Century Heritage"
    },
    {
      id: "shivamogga",
      name: "Shivamogga (Jog Falls)",
      title: "India's Highest Plunge Waterfall",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      query: "Shivamogga",
      badge: "Highest Waterfall"
    },
    {
      id: "vijayapura",
      name: "Vijayapura (Gol Gumbaz)",
      title: "Adil Shahi Whispering Gallery Dome",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
      query: "Vijayapura",
      badge: "Whispering Dome"
    },
    {
      id: "belagavi",
      name: "Belagavi (Belgaum)",
      title: "Gokak Waterfalls & Historic Fort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
      query: "Belagavi",
      badge: "Waterfalls & Fort"
    },
    {
      id: "chitradurga",
      name: "Chitradurga Fort",
      title: "Impenetrable Seven-Ringed Rock Fort",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
      query: "Chitradurga",
      badge: "Seven-Ring Fort"
    },
    {
      id: "madikeri",
      name: "Madikeri (Coorg)",
      title: "Rainforest Hills & Coffee Estates",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80",
      query: "Madikeri",
      badge: "Hill Sanctuary"
    },
    {
      id: "uttara",
      name: "Uttara Kannada (Dandeli)",
      title: "Jungle Safari & River Rafting",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      query: "Uttara Kannada",
      badge: "Adventure Jungle"
    },
    {
      id: "udupi",
      name: "Udupi",
      title: "Malpe Beach & St. Mary's Island",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
      query: "Udupi",
      badge: "Coastal Island"
    },
    {
      id: "mys",
      name: "Mysuru",
      title: "Royal Heritage & Palaces",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
      query: "Mysuru",
      badge: "Cultural Capital"
    },
    {
      id: "kab",
      name: "Kabini",
      title: "Wild River & Safari Retreats",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      query: "Kabini",
      badge: "Wildlife Lodge"
    },
    {
      id: "ham",
      name: "Hampi",
      title: "UNESCO Vijayanagara Fortress",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
      query: "Hampi",
      badge: "World Heritage"
    },
    {
      id: "chik",
      name: "Chikmagalur",
      title: "Coffee Country & Mullayanagiri",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80",
      query: "Chikmagalur",
      badge: "Hill Retreat"
    },
    {
      id: "gok",
      name: "Gokarna",
      title: "Secluded Coastal Beaches",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
      query: "Gokarna",
      badge: "Beach Paradise"
    }
  ];

  return (
    <section className="relative w-full overflow-hidden py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Background Glow Overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-600/15 via-teal-500/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Hero Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs sm:text-sm font-semibold shadow-md">
                <span className="text-base">🟡🔴</span>
                <span>All Tourist Places in Karnataka (15 Regions)</span>
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Smart AI Hotel <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-transparent">
                  Recommendations
                </span> Across Karnataka
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-300/90 max-w-2xl leading-relaxed">
                Explore all tourist places across Karnataka: Badami Caves, Jog Falls, Gol Gumbaz, Gokak Falls, Chitradurga Fort, Bengaluru, Mangaluru, Madikeri (Coorg), Uttara Kannada, Udupi, Mysuru, Kabini, Hampi, Chikmagalur, and Gokarna!
              </p>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-sky-300 text-xs font-bold">
                    <Snowflake className="w-4 h-4 text-cyan-300" /> AC / Non-AC
                  </div>
                  <p className="text-[11px] text-slate-400">Dual Room Price Compare</p>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-bold">
                    <MapPin className="w-4 h-4 text-emerald-400" /> Google Maps
                  </div>
                  <p className="text-[11px] text-slate-400">Live GPS Coordinates</p>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold">
                    <ShieldCheck className="w-4 h-4 text-amber-400" /> AI Generator
                  </div>
                  <p className="text-[11px] text-slate-400">Structured JSON Output</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onExploreDashboard}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm sm:text-base shadow-xl shadow-emerald-600/30 hover:shadow-emerald-500/50 hover:scale-[1.02] transition-all flex items-center gap-2 group"
                >
                  <span>Explore Interactive Map Dashboard</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={onOpenAIModal}
                  className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-sm sm:text-base border border-slate-700/80 hover:border-slate-600 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Launch AI Assistant</span>
                </button>
              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
                  alt="Badami Cave Temples Heritage"
                  className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel border border-slate-700/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">6th Century Cave Temples</span>
                    <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">₹8,500/night</span>
                  </div>
                  <h4 className="text-base font-bold text-white">Badami Heritage Cave Resort</h4>
                  <p className="text-xs text-slate-300">Badami, Bagalkot, Karnataka</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Featured 15 All Tourist Places in Karnataka Showcase Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <span>All Tourist Places in Karnataka</span>
                <span className="text-sm font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">15 Famous Regions</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Click any destination card to open that place, view beautiful spots, and pan the Google Map</p>
            </div>

            <button
              onClick={onExploreDashboard}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              <span>View All on Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => onSelectQuickDestination(dest)}
                className="group glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-500/80 transition-all cursor-pointer hover:shadow-2xl hover:shadow-emerald-600/20 hover:-translate-y-1 relative"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-slate-900/85 backdrop-blur-md text-[10px] font-bold text-emerald-300 border border-emerald-500/40 shadow-md">
                    {dest.badge}
                  </span>

                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <h3 className="text-base font-extrabold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{dest.name}</span>
                    </h3>
                    <p className="text-[11px] text-slate-300 font-medium truncate">{dest.title}</p>
                  </div>
                </div>
                
                <div className="p-2 bg-slate-950 text-center border-t border-slate-800/80">
                  <span className="text-[10px] font-bold text-emerald-400 group-hover:underline flex items-center justify-center gap-1">
                    <span>Explore Place</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
