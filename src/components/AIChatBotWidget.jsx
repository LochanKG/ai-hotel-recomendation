import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles, MapPin, Compass, Snowflake, ExternalLink, RefreshCw, Mic, MicOff, Volume2, VolumeX, Car, Camera } from 'lucide-react';

export default function AIChatBotWidget({ hotels, onSelectHotel }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);

  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'bot',
      text: "Namaskara! 🟡🔴 I am your Karnataka AI Tourist Guide. Tap the microphone icon to speak, or ask me about any of the 7 destinations: Bengaluru, Mangaluru, Mysuru, Kabini, Hampi, Chikmagalur, or Gokarna!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Speech Recognition Reference
  const recognitionRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initialize Speech Recognition API
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputMsg(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  // Text-to-Speech Output
  const speakText = (text) => {
    if (!isVoiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel(); // Stop prior speech
    const cleanText = text.replace(/[\*\#•📍🏨🌊🏙️🏰🏛️⛰️🏖️💡✨🚖]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-IN';
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    const newMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputMsg('');
    setIsTyping(true);

    // Comprehensive AI Response Engine searching live hotels database
    setTimeout(() => {
      const q = userText.toLowerCase();
      let botResponse = "";
      let matchedHotel = null;

      // Check if user is asking about a specific hotel or location
      const matched = hotels.find(h => 
        h.name.toLowerCase().includes(q) || 
        h.location.toLowerCase().includes(q) ||
        h.state.toLowerCase().includes(q)
      );

      if (matched) {
        matchedHotel = matched;
        const acPrice = `₹${matched.pricing.ac_rooms.price.toLocaleString('en-IN')}/night`;
        const nonAcPrice = `₹${matched.pricing.non_ac_rooms.price.toLocaleString('en-IN')}/night`;
        const topSpots = matched.nearby_attractions.map(a => `• ${a.name} (${a.distance})`).join('\n');

        botResponse = `📍 **${matched.name} (${matched.location})**\n⭐ Rating: ${matched.rating} / 5 (${matched.reviewsCount} reviews)\n\n💰 **Room Rates:**\n• **AC Room:** ${acPrice}\n• **Non-AC Room:** ${nonAcPrice}\n\n📸 **Nearest Beautiful Spots:**\n${topSpots}\n\n🚖 **Transit Info:**\n• Nearest Airport: ${matched.transit_info.nearest_airport}\n• Uber Fare: ${matched.transit_info.est_uber_fare} • Rapido: ${matched.transit_info.est_rapido_fare}`;
      } else if (q.includes('all') || q.includes('hotels') || q.includes('list')) {
        botResponse = "🏨 **7 Premier Hotels & Stays in Karnataka:**\n" + hotels.map((h, i) => `${i+1}. **${h.name}** (${h.location}) - AC: ₹${h.pricing.ac_rooms.price.toLocaleString('en-IN')}`).join('\n');
      } else if (q.includes('ac') || q.includes('climate') || q.includes('cool')) {
        botResponse = "❄️ **Karnataka AC Room Rates:**\n" + hotels.map(h => `• **${h.name}:** ₹${h.pricing.ac_rooms.price.toLocaleString('en-IN')}/night`).join('\n');
      } else if (q.includes('non') || q.includes('cheap') || q.includes('budget')) {
        botResponse = "🍃 **Karnataka Eco Non-AC Room Rates:**\n" + hotels.map(h => `• **${h.name}:** ₹${h.pricing.non_ac_rooms.price.toLocaleString('en-IN')}/night`).join('\n');
      } else if (q.includes('beach') || q.includes('sea') || q.includes('coast')) {
        const mng = hotels.find(h => h.name.includes('Mangalore'));
        const gok = hotels.find(h => h.name.includes('Gokarna'));
        matchedHotel = mng;
        botResponse = "🌊 **Coastal Karnataka Beach Destinations:**\n\n1. **Mangaluru:** Panambur Beach (9.5 km), Tannirbhavi Beach (4.2 km). Stay at *The Gateway Hotel Mangalore (Taj)* at ₹8,200 (AC) / ₹5,400 (Non-AC).\n\n2. **Gokarna:** Kudle Beach & Om Beach (0.2 km). Stay at *Gokarna Beach Resort* at ₹8,500 (AC) / ₹4,800 (Non-AC).";
      } else if (q.includes('uber') || q.includes('rapido') || q.includes('taxi') || q.includes('bus') || q.includes('train')) {
        botResponse = "🚖 **Online Taxi & Transit Integration:**\nOur app integrates directly with **Uber, Rapido, Namma Yatri, Ola, redBus, IRCTC Trains, and Flights**!\n\nAverage cab fares within Karnataka range from ₹60 (Rapido Bike) to ₹350 (Uber Auto/Cab).";
      } else {
        botResponse = "✨ **Karnataka AI Tourist Assistant:**\nI have complete real-time information for 7 Karnataka destinations:\n• **Bengaluru** (HAL Airport Road)\n• **Mangaluru** (Old Port Road)\n• **Mysuru** (Sayyaji Rao Road)\n• **Kabini** (Mysuru District)\n• **Hampi** (Vijayanagara UNESCO)\n• **Chikmagalur** (Coffee Hills)\n• **Gokarna** (Kudle Beach)\n\nAsk me about room prices, beautiful spots, or cabs!";
      }

      setMessages(prev => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: botResponse,
          matchedHotel,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);

      // Speak AI response out loud
      speakText(botResponse);
    }, 500);
  };

  return (
    <>
      {/* Floating Voice Chatbot Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 md:bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500 hover:from-emerald-500 hover:to-amber-400 text-white shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white/30 group flex items-center justify-center"
        title="Open Voice Chat & AI Karnataka Tourist Guide"
      >
        <div className="relative flex items-center justify-center">
          <Bot className="w-7 h-7 text-white" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-300"></span>
          </span>
        </div>
      </button>

      {/* AI Voice Chatbot Modal */}
      {isOpen && (
        <div className="fixed bottom-24 md:bottom-20 right-4 md:right-6 z-50 w-full max-w-sm sm:max-w-md bg-slate-900 border border-slate-700/90 rounded-3xl shadow-2xl overflow-hidden glass-panel flex flex-col h-[540px] animate-fadeIn">
          
          {/* Chatbot Header */}
          <div className="p-4 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/60 to-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-white shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>Karnataka AI Voice Bot</span>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <Mic className="w-2.5 h-2.5 text-emerald-400" /> Voice Active
                  </span>
                </h3>
                <p className="text-[10px] text-slate-400">Connected to 7 Karnataka Destinations</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Voice Output Audio Toggle Button */}
              <button
                onClick={() => {
                  const nextState = !isVoiceEnabled;
                  setIsVoiceEnabled(nextState);
                  if (!nextState) window.speechSynthesis?.cancel();
                }}
                className={`p-1.5 rounded-xl border transition-colors ${
                  isVoiceEnabled
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}
                title={isVoiceEnabled ? 'Voice Output Enabled' : 'Voice Output Muted'}
              >
                {isVoiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  window.speechSynthesis?.cancel();
                }}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-slate-950/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl space-y-2 shadow-md leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-none font-medium'
                      : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Focus Hotel Action Button */}
                  {msg.matchedHotel && (
                    <div className="flex flex-col gap-1.5 pt-1">
                      <button
                        onClick={() => {
                          onSelectHotel(msg.matchedHotel);
                          setIsOpen(false);
                        }}
                        className="w-full py-1.5 px-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Focus {msg.matchedHotel.name} on Map</span>
                      </button>

                      <a
                        href={msg.matchedHotel.google_maps_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-semibold flex items-center justify-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3 text-red-400" />
                        <span>Open Google Maps Directions</span>
                      </a>
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs p-2 bg-slate-900/60 rounded-xl border border-slate-800 w-fit animate-pulse">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                <span>AI Voice Bot is fetching accurate Karnataka data...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Voice Listening Active Banner */}
          {isListening && (
            <div className="px-3 py-2 bg-emerald-950/80 border-t border-emerald-500/40 flex items-center justify-between text-xs text-emerald-300 animate-pulse">
              <span className="font-bold flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-emerald-400 animate-bounce" /> Listening to your voice... Speak now!
              </span>
              <button
                onClick={toggleListening}
                className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold"
              >
                Stop
              </button>
            </div>
          )}

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-1.5 bg-slate-950 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[10px]">
            {['Mangaluru', 'Bengaluru', 'Mysuru', 'Hampi', 'Chikmagalur', 'Gokarna', 'AC Rates'].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputMsg(chip);
                }}
                className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-slate-800 whitespace-nowrap shrink-0 transition-colors font-bold"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Chat Input & Microphone Bar */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
            
            {/* Microphone Button */}
            <button
              type="button"
              onClick={toggleListening}
              className={`p-2 rounded-xl border transition-all ${
                isListening
                  ? 'bg-rose-600 text-white border-rose-400 animate-pulse ring-2 ring-rose-400/40'
                  : 'bg-slate-950 text-emerald-400 border-slate-700 hover:bg-slate-800'
              }`}
              title={isListening ? 'Click to stop listening' : 'Click microphone to speak'}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder={isListening ? 'Listening to your voice...' : 'Speak or type query...'}
              className="flex-1 bg-slate-950 border border-slate-700/80 text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-slate-500"
            />

            <button
              type="submit"
              className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors shadow-md shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
