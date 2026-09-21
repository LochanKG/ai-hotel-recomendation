import React, { useState } from 'react';
import { X, Car, Bus, Train, Plane, ExternalLink, MapPin, Compass, ShieldCheck, Zap } from 'lucide-react';

export default function TravelHubModal({ isOpen, onClose, selectedHotel }) {
  const [activeTab, setActiveTab] = useState('cabs'); // 'cabs' | 'buses' | 'trains' | 'flights'

  if (!isOpen) return null;

  const transit = selectedHotel?.transit_info || {
    nearest_airport: "Kempegowda Int'l Airport (BLR) - 38 km",
    nearest_railway: "KSR Bengaluru Station - 10 km",
    nearest_bus_stand: "Majestic Bus Stand - 11 km",
    est_uber_fare: "₹450 - ₹650",
    est_rapido_fare: "₹180 - ₹240",
    online_cab_links: {
      uber: "https://m.uber.com/",
      namma_yatri: "https://nammayatri.in/",
      ola: "https://book.olacabs.com/",
      redbus: "https://www.redbus.in/",
      irctc: "https://www.irctc.co.in/",
      flight: "https://www.makemytrip.com/flights/"
    }
  };

  const cabApps = [
    {
      name: "Uber Cabs",
      tagline: "Instant Airport & City Rides",
      icon: "🚗",
      badge: "Popular",
      color: "from-slate-900 to-black border-slate-700",
      estFare: transit.est_uber_fare,
      link: transit.online_cab_links.uber
    },
    {
      name: "Rapido Bike & Auto",
      tagline: "Fastest Bike Taxis & Auto Rickshaws",
      icon: "🛵",
      badge: "Fastest",
      color: "from-amber-950/60 to-slate-900 border-amber-500/40",
      estFare: transit.est_rapido_fare,
      link: "https://www.rapido.bike/"
    },
    {
      name: "Namma Yatri Auto",
      tagline: "Karnataka's Direct Open Mobility Auto App",
      icon: "🛺",
      badge: "Karnataka Preferred",
      color: "from-amber-600/30 to-emerald-950/60 border-amber-400/50",
      estFare: "Zero Commission",
      link: "https://nammayatri.in/"
    },
    {
      name: "Ola Cabs",
      tagline: "Outstation & Rental Cabs",
      icon: "🚘",
      badge: "24/7 Available",
      color: "from-lime-950/50 to-slate-900 border-lime-500/40",
      estFare: transit.est_uber_fare,
      link: transit.online_cab_links.ola
    }
  ];

  const busApps = [
    {
      name: "redBus India",
      tagline: "Book Volvo, AC & Sleeper Coaches to Karnataka",
      icon: "🚌",
      badge: "Top Bus App",
      link: transit.online_cab_links.redbus || "https://www.redbus.in/"
    },
    {
      name: "KSRTC Official",
      tagline: "Karnataka State Road Transport Buses (Airavat / Flybus)",
      icon: "🚍",
      badge: "Govt Fleet",
      link: "https://ksrtc.in/"
    },
    {
      name: "AbhiBus",
      tagline: "Express Intercity Bus Tickets",
      icon: "🚌",
      badge: "Discounts",
      link: "https://www.abhibus.com/"
    }
  ];

  const trainApps = [
    {
      name: "IRCTC Next Gen",
      tagline: "Official Indian Railways Ticket Booking",
      icon: "🚆",
      badge: "Official Railway",
      link: "https://www.irctc.co.in/nget/train-search"
    },
    {
      name: "ConfirmTkt",
      tagline: "Same-Day Train Waitlist Predictions",
      icon: "🚅",
      badge: "Instant Seat",
      link: "https://www.confirmtkt.com/"
    }
  ];

  const flightApps = [
    {
      name: "MakeMyTrip Flights",
      tagline: "Direct Flights to BLR, IXE, MYQ & GOX",
      icon: "✈️",
      badge: "Best Fares",
      link: "https://www.makemytrip.com/flights/"
    },
    {
      name: "IndiGo Airlines",
      tagline: "Direct Flight Connections across Karnataka",
      icon: "🛫",
      badge: "On-Time",
      link: "https://www.goindigo.in/"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden glass-panel">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-amber-500 text-white shadow-lg">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Karnataka Transit & Online Taxi Hub</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">Uber • Rapido • redBus • IRCTC</span>
              </h3>
              <p className="text-xs text-slate-400">Direct booking connections for {selectedHotel?.name || 'Selected Hotel'}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cabs')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'cabs'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>Online Cabs & Bike Taxis</span>
          </button>

          <button
            onClick={() => setActiveTab('buses')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'buses'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bus className="w-3.5 h-3.5" />
            <span>redBus & KSRTC</span>
          </button>

          <button
            onClick={() => setActiveTab('trains')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'trains'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Train className="w-3.5 h-3.5" />
            <span>IRCTC Trains</span>
          </button>

          <button
            onClick={() => setActiveTab('flights')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'flights'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>Flights</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Nearest Hub Info Banner */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" /> Hotel Transit Proximity
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Karnataka GPS Pins</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 text-[11px] pt-1">
              <div>✈️ <strong>Airport:</strong> {transit.nearest_airport}</div>
              <div>🚆 <strong>Train Station:</strong> {transit.nearest_railway}</div>
            </div>
          </div>

          {/* Cabs Tab Content */}
          {activeTab === 'cabs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cabApps.map((cab, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl bg-gradient-to-b ${cab.color} border shadow-lg space-y-2 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{cab.icon}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {cab.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-1">{cab.name}</h4>
                    <p className="text-xs text-slate-300">{cab.tagline}</p>
                    <p className="text-xs text-emerald-400 font-semibold mt-1">Est. Fare: {cab.estFare}</p>
                  </div>

                  <a
                    href={cab.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>Launch & Book Ride</span>
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Buses Tab Content */}
          {activeTab === 'buses' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {busApps.map((bus, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{bus.icon}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                        {bus.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-1">{bus.name}</h4>
                    <p className="text-xs text-slate-300">{bus.tagline}</p>
                  </div>

                  <a
                    href={bus.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Search Bus Tickets</span>
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Trains Tab Content */}
          {activeTab === 'trains' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trainApps.map((train, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{train.icon}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {train.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-1">{train.name}</h4>
                    <p className="text-xs text-slate-300">{train.tagline}</p>
                  </div>

                  <a
                    href={train.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Book Train Ticket</span>
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Flights Tab Content */}
          {activeTab === 'flights' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {flightApps.map((flight, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{flight.icon}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                        {flight.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-1">{flight.name}</h4>
                    <p className="text-xs text-slate-300">{flight.tagline}</p>
                  </div>

                  <a
                    href={flight.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Search Flights</span>
                  </a>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
