import React, { useState, useMemo, useRef } from 'react';
import Header from './components/Header';
import HeroLanding from './components/HeroLanding';
import FilterBar from './components/FilterBar';
import HotelCard from './components/HotelCard';
import InteractiveMap from './components/InteractiveMap';
import AIRecommendationModal from './components/AIRecommendationModal';
import TravelHubModal from './components/TravelHubModal';
import AuthModal from './components/AuthModal';
import MobileBottomNav from './components/MobileBottomNav';
import MobileConnectModal from './components/MobileConnectModal';
import BeautifulSpotsDrawer from './components/BeautifulSpotsDrawer';
import AIChatBotWidget from './components/AIChatBotWidget';
import AILayoutPersonalizerModal from './components/AILayoutPersonalizerModal';
import { mockHotels } from './data/hotels';
import { AlertCircle, LayoutGrid, Map, Home, Car, Smartphone, MapPin, CheckCircle, RotateCcw, Bot, Palette } from 'lucide-react';

export default function App() {
  const [hotels, setHotels] = useState(mockHotels);
  const [selectedHotel, setSelectedHotel] = useState(mockHotels[0]);
  const [expandedNearbyHotelId, setExpandedNearbyHotelId] = useState(null);

  // User Auth State
  const [user, setUser] = useState({ isLoggedIn: false, name: '', email: '', avatar: '' });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Mobile Connect Modal State
  const [isMobileConnectOpen, setIsMobileConnectOpen] = useState(false);

  // AI Layout & Theme Personalizer State
  const [isLayoutPersonalizerOpen, setIsLayoutPersonalizerOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('emerald');
  const [layoutPreference, setLayoutPreference] = useState('split');

  // Beautiful Spots Drawer State
  const [isBeautifulSpotsOpen, setIsBeautifulSpotsOpen] = useState(false);
  const [selectedSpotHotel, setSelectedSpotHotel] = useState(mockHotels[0]);

  // Active Selected Destination State
  const [selectedDestinationObj, setSelectedDestinationObj] = useState(null);

  // View Mode: 'home' | 'dashboard'
  const [activeTab, setActiveTab] = useState('home');

  // Travel Hub State
  const [isTravelHubOpen, setIsTravelHubOpen] = useState(false);
  const [selectedTravelHotel, setSelectedTravelHotel] = useState(mockHotels[0]);

  // Dashboard Section Ref
  const dashboardRef = useRef(null);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [maxBudget, setMaxBudget] = useState(30000);
  const [acFilter, setAcFilter] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [selectedAttractionTypes, setSelectedAttractionTypes] = useState([]);

  // AI Modal State
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const toggleAttractionType = (type) => {
    if (selectedAttractionTypes.includes(type)) {
      setSelectedAttractionTypes(selectedAttractionTypes.filter(t => t !== type));
    } else {
      setSelectedAttractionTypes([...selectedAttractionTypes, type]);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setMaxBudget(30000);
    setAcFilter('all');
    setMinRating(0);
    setSelectedAttractionTypes([]);
    setSelectedDestinationObj(null);
  };

  const handleOpenTravelHub = (hotel) => {
    setSelectedTravelHotel(hotel || selectedHotel);
    setIsTravelHubOpen(true);
  };

  const handleOpenBeautifulSpots = (hotel) => {
    setSelectedSpotHotel(hotel || selectedHotel);
    setIsBeautifulSpotsOpen(true);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser({ isLoggedIn: false, name: '', email: '', avatar: '' });
  };

  const handleSelectQuickDestination = (destObj) => {
    const query = typeof destObj === 'string' ? destObj : destObj.query;
    if (typeof destObj === 'object') {
      setSelectedDestinationObj(destObj);
    }
    setSearchQuery(query);
    setActiveTab('dashboard');

    const matched = hotels.find(h => h.location.toLowerCase().includes(query.toLowerCase()) || h.name.toLowerCase().includes(query.toLowerCase()));
    if (matched) {
      setSelectedHotel(matched);
      setExpandedNearbyHotelId(matched.id);
    }
    setTimeout(() => {
      dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleExploreDashboard = () => {
    setActiveTab('dashboard');
    setTimeout(() => {
      dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim() !== '') count++;
    if (maxBudget < 30000) count++;
    if (acFilter !== 'all') count++;
    if (minRating > 0) count++;
    count += selectedAttractionTypes.length;
    return count;
  }, [searchQuery, maxBudget, acFilter, minRating, selectedAttractionTypes]);

  const filteredHotels = useMemo(() => {
    return hotels.filter(hotel => {
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = hotel.name.toLowerCase().includes(query);
        const matchesLocation = hotel.location.toLowerCase().includes(query);
        const matchesFeatures = hotel.room_features.some(f => f.toLowerCase().includes(query));
        if (!matchesName && !matchesLocation && !matchesFeatures) return false;
      }

      if (minRating > 0 && hotel.rating < minRating) return false;

      if (acFilter === 'ac') {
        if (hotel.pricing.ac_rooms.price > maxBudget) return false;
      } else if (acFilter === 'non_ac') {
        if (hotel.pricing.non_ac_rooms.price > maxBudget) return false;
      } else {
        const minRoomPrice = Math.min(hotel.pricing.ac_rooms.price, hotel.pricing.non_ac_rooms.price);
        if (minRoomPrice > maxBudget) return false;
      }

      if (selectedAttractionTypes.length > 0) {
        const hasMatchingAttraction = hotel.nearby_attractions.some(attr =>
          selectedAttractionTypes.includes(attr.type)
        );
        if (!hasMatchingAttraction) return false;
      }

      return true;
    });
  }, [hotels, searchQuery, maxBudget, acFilter, minRating, selectedAttractionTypes]);

  const handleToggleNearby = (hotelId) => {
    if (expandedNearbyHotelId === hotelId) {
      setExpandedNearbyHotelId(null);
    } else {
      setExpandedNearbyHotelId(hotelId);
    }
  };

  const handleApplyAIRecommendation = (recommendedJson, userInputs) => {
    const targetName = recommendedJson.hotel_name;
    const targetLocation = recommendedJson.location || userInputs?.locationPref;

    const found = hotels.find(h => 
      h.name.toLowerCase().includes(targetName.toLowerCase()) || 
      targetName.toLowerCase().includes(h.name.toLowerCase())
    );

    if (found) {
      setSelectedHotel(found);
      setExpandedNearbyHotelId(found.id);
      
      if (targetLocation) {
        setSearchQuery(targetLocation);
      }
      if (userInputs?.budget) {
        const reqBudget = Number(userInputs.budget);
        const roomPrice = userInputs.acPreference === 'ac' ? found.pricing.ac_rooms.price : found.pricing.non_ac_rooms.price;
        setMaxBudget(Math.max(reqBudget, roomPrice));
      }
      if (userInputs?.acPreference) {
        setAcFilter(userInputs.acPreference);
      }

      setActiveTab('dashboard');
      setTimeout(() => {
        dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white pb-16 md:pb-0">
      
      {/* Header */}
      <Header
        onOpenAIModal={() => setIsAIModalOpen(true)}
        totalHotels={filteredHotels.length}
        activeFilterCount={activeFilterCount}
        user={user}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onOpenMobileConnect={() => setIsMobileConnectOpen(true)}
        onOpenLayoutPersonalizer={() => setIsLayoutPersonalizerOpen(true)}
      />

      {/* Navigation Sub-Bar */}
      <nav className="bg-slate-900/90 border-b border-slate-800 px-4 py-2 sticky top-[65px] z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'home'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home Page</span>
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>Interactive Map Dashboard</span>
            </button>

            {/* Quick Travel Hub Launcher */}
            <button
              onClick={() => handleOpenTravelHub(selectedHotel)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white shadow-sm transition-all"
            >
              <Car className="w-3.5 h-3.5" />
              <span>Uber • Rapido • redBus</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLayoutPersonalizerOpen(true)}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 text-xs font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>AI Theme</span>
            </button>

            <button
              onClick={() => setIsMobileConnectOpen(true)}
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 text-xs font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Connect Phone</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Landing Section */}
      {activeTab === 'home' && (
        <HeroLanding
          onExploreDashboard={handleExploreDashboard}
          onOpenAIModal={() => setIsAIModalOpen(true)}
          onSelectQuickDestination={handleSelectQuickDestination}
        />
      )}

      {/* Split Screen Dashboard */}
      <div ref={dashboardRef} className="flex-1 max-w-[1700px] w-full mx-auto p-4 lg:p-6 space-y-4">
        
        {/* Selected Destination Banner Format */}
        {searchQuery && (
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-950 border border-emerald-500/40 flex items-center justify-between gap-3 shadow-xl animate-fadeIn">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  Active AI Recommendation Filter
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                  <span>{selectedDestinationObj ? selectedDestinationObj.name : searchQuery}</span>
                  {selectedDestinationObj && (
                    <span className="text-xs font-normal text-slate-300">({selectedDestinationObj.title})</span>
                  )}
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                </h3>
              </div>
            </div>

            <button
              onClick={resetFilters}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1 transition-colors shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Show All Karnataka</span>
            </button>
          </div>
        )}

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-emerald-400" />
              <span>Karnataka Hotel Directory & Map Explorer</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Live Google Maps synchronization with side-by-side AC & Non-AC room rates
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-slate-300 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              Showing <strong className="text-emerald-400">{filteredHotels.length}</strong> Hotels
            </span>
          </div>
        </div>

        {/* Dynamic AI Layout Mode: Split Screen vs Map Dominant */}
        <main className={`grid grid-cols-1 ${layoutPreference === 'map_first' ? 'lg:grid-cols-12 flex-col-reverse' : 'lg:grid-cols-12'} gap-6 items-start`}>
          
          <section className={`${layoutPreference === 'map_first' ? 'lg:col-span-4' : 'lg:col-span-5'} flex flex-col space-y-4`}>
            
            <FilterBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              maxBudget={maxBudget}
              setMaxBudget={setMaxBudget}
              acFilter={acFilter}
              setAcFilter={setAcFilter}
              minRating={minRating}
              setMinRating={setMinRating}
              selectedAttractionTypes={selectedAttractionTypes}
              toggleAttractionType={toggleAttractionType}
              resetFilters={resetFilters}
            />

            <div className="space-y-5 overflow-y-auto pr-1 max-h-[calc(100vh-230px)] custom-scrollbar">
              {filteredHotels.length === 0 ? (
                <div className="glass-card rounded-2xl p-8 text-center border border-slate-800 space-y-3">
                  <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
                  <h3 className="text-base font-bold text-white">No Hotels Match Current Criteria</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Try adjusting your budget slider, room climate preferences, or destination search query.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filteredHotels.map(hotel => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    isSelected={selectedHotel?.id === hotel.id}
                    onSelectHotel={(h) => setSelectedHotel(h)}
                    isNearbyExpanded={expandedNearbyHotelId === hotel.id}
                    onToggleNearby={handleToggleNearby}
                    onOpenTravelHub={handleOpenTravelHub}
                    onOpenBeautifulSpots={handleOpenBeautifulSpots}
                  />
                ))
              )}
            </div>

          </section>

          <section className={`${layoutPreference === 'map_first' ? 'lg:col-span-8' : 'lg:col-span-7'} h-[600px] lg:h-[calc(100vh-230px)] sticky top-[135px] rounded-2xl overflow-hidden shadow-2xl border border-slate-800`}>
            <InteractiveMap
              hotels={filteredHotels}
              selectedHotel={selectedHotel}
              onSelectHotel={(h) => setSelectedHotel(h)}
              expandedNearbyHotelId={expandedNearbyHotelId}
              selectedAttractionTypes={selectedAttractionTypes}
            />
          </section>

        </main>
      </div>

      {/* AI Layout & Theme Personalizer Modal */}
      <AILayoutPersonalizerModal
        isOpen={isLayoutPersonalizerOpen}
        onClose={() => setIsLayoutPersonalizerOpen(false)}
        currentTheme={currentTheme}
        setCurrentTheme={setCurrentTheme}
        layoutPreference={layoutPreference}
        setLayoutPreference={setLayoutPreference}
      />

      {/* Persistent AI Tourist Guide Chatbot Widget */}
      <AIChatBotWidget
        hotels={hotels}
        onSelectHotel={(h) => {
          setSelectedHotel(h);
          setActiveTab('dashboard');
          setTimeout(() => {
            dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
      />

      {/* Beautiful Spots & Sightseeing Drawer */}
      <BeautifulSpotsDrawer
        isOpen={isBeautifulSpotsOpen}
        onClose={() => setIsBeautifulSpotsOpen(false)}
        selectedHotel={selectedSpotHotel}
      />

      {/* Mobile Bottom Navigation Dock */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAIModal={() => setIsAIModalOpen(true)}
        onOpenTravelHub={() => handleOpenTravelHub(selectedHotel)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        user={user}
      />

      {/* Mobile Connect & QR Code Modal */}
      <MobileConnectModal
        isOpen={isMobileConnectOpen}
        onClose={() => setIsMobileConnectOpen(false)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* AI Recommendation Generator Modal */}
      <AIRecommendationModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onApplyRecommendation={handleApplyAIRecommendation}
      />

      {/* Travel & Transit Online Taxi Hub Modal */}
      <TravelHubModal
        isOpen={isTravelHubOpen}
        onClose={() => setIsTravelHubOpen(false)}
        selectedHotel={selectedTravelHotel}
      />

      {/* User Login & Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
