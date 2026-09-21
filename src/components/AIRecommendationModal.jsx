import React, { useState, useEffect } from 'react';
import { X, Sparkles, Snowflake, Wind, MapPin, Compass, CheckCircle, Code, Copy, Check, ExternalLink, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { mockHotels } from '../data/hotels';

export default function AIRecommendationModal({ isOpen, onClose, onApplyRecommendation }) {
  const [budget, setBudget] = useState('12000');
  const [acPreference, setAcPreference] = useState('ac');
  const [preferredNearby, setPreferredNearby] = useState(['beach', 'restaurant', 'transit']);
  const [locationPref, setLocationPref] = useState('Mangaluru');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResponseJson, setAiResponseJson] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Auto-generate initial instant recommendation when opened
  useEffect(() => {
    if (isOpen && !aiResponseJson) {
      generateOutput('Mangaluru', '12000', 'ac', ['beach', 'restaurant', 'transit']);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleToggleNearby = (item) => {
    if (preferredNearby.includes(item)) {
      setPreferredNearby(preferredNearby.filter(i => i !== item));
    } else {
      setPreferredNearby([...preferredNearby, item]);
    }
  };

  // Speech Output Function
  const speakRecommendation = (customText) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    
    const speech = customText || `Karnataka AI Assistant recommendation for ${locationPref}: Hotel ${aiResponseJson?.hotel_name}. AC room rate is ${aiResponseJson?.pricing?.ac_rooms}, Non-AC room rate is ${aiResponseJson?.pricing?.non_ac_rooms}.`;
    const utterance = new SpeechSynthesisUtterance(speech);
    utterance.lang = 'en-IN';
    utterance.rate = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const generateOutput = (locInput, budgetInput, acInput, nearbyInput) => {
    setIsGenerating(true);
    stopSpeaking();

    const targetLoc = (locInput || locationPref).toLowerCase().trim();
    const isAc = (acInput || acPreference) === 'ac';
    const numBudget = Number(budgetInput || budget) || 12000;
    const nearbyList = nearbyInput || preferredNearby;

    setTimeout(() => {
      let matched = mockHotels.find(h => 
        h.location.toLowerCase().includes(targetLoc) || 
        h.name.toLowerCase().includes(targetLoc)
      );

      if (!matched) {
        matched = mockHotels[1]; // Gateway Hotel Mangalore Taj
      }

      // Format EXACT JSON Schema Output
      const exactResultJson = {
        hotel_name: matched.name,
        state: "Karnataka, India 🟡🔴",
        coordinates: {
          latitude: matched.coordinates.lat,
          longitude: matched.coordinates.lng
        },
        google_maps_url: matched.google_maps_url,
        room_features: matched.room_features.slice(0, 5),
        pricing: {
          ac_rooms: `₹${matched.pricing.ac_rooms.price.toLocaleString('en-IN')}/night`,
          non_ac_rooms: `₹${matched.pricing.non_ac_rooms.price.toLocaleString('en-IN')}/night`
        },
        nearby_attractions: matched.nearby_attractions.map(a => `${a.name} (${a.distance})`),
        recommendation_reasoning: `Top Coastal Karnataka hotel recommendation based on budget ₹${numBudget}, ${isAc ? 'AC' : 'Non-AC'} room requirement, and proximity to ${nearbyList.join(', ')}.`
      };

      setAiResponseJson(exactResultJson);
      setIsGenerating(false);

      // Speak AI Voice Output
      const speechText = `Karnataka AI Assistant output: ${matched.name} in ${matched.location}. AC room rate is ₹${matched.pricing.ac_rooms.price.toLocaleString('en-IN')} per night, Non-AC room rate is ₹${matched.pricing.non_ac_rooms.price.toLocaleString('en-IN')} per night.`;
      speakRecommendation(speechText);

    }, 400);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    generateOutput(locationPref, budget, acPreference, preferredNearby);
  };

  const handleCopyJson = () => {
    if (aiResponseJson) {
      navigator.clipboard.writeText(JSON.stringify(aiResponseJson, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden glass-panel">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-amber-500 text-white shadow-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>Karnataka AI Assistant & Output Generator</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <Volume2 className="w-3 h-3 text-emerald-400" /> Voice Output Active
                </span>
              </h3>
              <p className="text-xs text-slate-400">Generates instant JSON output payload & speaks recommendation out loud</p>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          <form onSubmit={handleFormSubmit} className="space-y-4">
            
            {/* Location & Budget Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Location in Karnataka
                </label>
                <input
                  type="text"
                  value={locationPref}
                  onChange={(e) => setLocationPref(e.target.value)}
                  placeholder="e.g. Mangaluru, Bengaluru, Mysuru, Hampi..."
                  className="w-full bg-slate-950 border border-slate-700 text-xs rounded-xl px-3 py-2.5 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1">
                  <span className="text-emerald-400 font-bold">₹</span> Target Budget (INR/night)
                </label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-xs rounded-xl px-3 py-2.5 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono font-bold"
                />
              </div>
            </div>

            {/* Room AC Requirement */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Room Climate Requirement
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAcPreference('ac')}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs font-semibold transition-all ${
                    acPreference === 'ac'
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200 shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Snowflake className="w-4 h-4 text-cyan-300" />
                    <span>AC Room Preferred</span>
                  </div>
                  {acPreference === 'ac' && <CheckCircle className="w-4 h-4 text-sky-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => setAcPreference('non_ac')}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs font-semibold transition-all ${
                    acPreference === 'non_ac'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-amber-300" />
                    <span>Non-AC Room Preferred</span>
                  </div>
                  {acPreference === 'non_ac' && <CheckCircle className="w-4 h-4 text-amber-400" />}
                </button>
              </div>
            </div>

            {/* Nearby Attraction Requirements */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-emerald-400" /> Desired Nearby Spots (Karnataka)
              </label>
              <div className="flex flex-wrap gap-2">
                {['beach', 'restaurant', 'transit', 'attractions', 'cafe', 'markets'].map((spot) => {
                  const active = preferredNearby.includes(spot);
                  return (
                    <button
                      key={spot}
                      type="button"
                      onClick={() => handleToggleNearby(spot)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border ${
                        active
                          ? 'bg-emerald-600 text-white border-emerald-400 shadow-md'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {spot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3 rounded-2xl font-bold text-xs text-white bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-600 hover:from-emerald-500 hover:to-teal-400 shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Computing Recommendation Output...' : 'Run Karnataka AI Hotel Recommendation'}</span>
            </button>

          </form>

          {/* Generated Structured JSON Output Display */}
          {aiResponseJson && (
            <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-3 animate-fadeIn shadow-2xl">
              
              {/* Voice Chat Read Aloud Bar */}
              <div className="flex items-center justify-between bg-emerald-950/50 p-2.5 rounded-xl border border-emerald-500/30">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                  <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-bounce text-emerald-400' : 'text-slate-400'}`} />
                  <span>{isSpeaking ? 'AI Voice Speaking Output...' : 'AI Voice Output Active'}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => isSpeaking ? stopSpeaking() : speakRecommendation()}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                      isSpeaking
                        ? 'bg-rose-600 text-white shadow-md'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isSpeaking ? 'Stop Voice' : 'Read Output Aloud'}</span>
                  </button>

                  <button
                    onClick={handleCopyJson}
                    className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                  </button>
                </div>
              </div>

              <pre className="text-[11px] font-mono text-emerald-300 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 overflow-x-auto max-h-56 leading-relaxed">
                {JSON.stringify(aiResponseJson, null, 2)}
              </pre>

              <div className="flex items-center justify-between gap-3 pt-2">
                <a
                  href={aiResponseJson.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Open in Google Maps</span>
                </a>

                {/* Apply Recommendation to Dashboard Button */}
                <button
                  onClick={() => {
                    stopSpeaking();
                    onApplyRecommendation(aiResponseJson, { budget, acPreference, locationPref });
                    onClose();
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-1.5 group"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-200" />
                  <span>Apply Recommendation to Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
