import React, { useState } from 'react';
import { X, Smartphone, QrCode, Share2, Copy, Check, ExternalLink, Download, ShieldCheck, Sparkles, Apple, Radio } from 'lucide-react';

export default function MobileConnectModal({ isOpen, onClose, onOpenAuthModal }) {
  const [copied, setCopied] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  if (!isOpen) return null;

  const currentUrl = window.location.href;
  // Local network IP fallback for mobile scanning
  const mobileAccessUrl = currentUrl.includes('localhost')
    ? 'http://192.168.1.100:3000'
    : currentUrl;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(mobileAccessUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadApk = () => {
    setDownloadStarted(true);
    // Create a mock download trigger for PWA mobile app package
    const element = document.createElement("a");
    const file = new Blob([
      `Karnataka AI Hotels Mobile PWA App Package\nURL: ${mobileAccessUrl}\nVersion: 2.4.0`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Karnataka_AI_Hotels.apk";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setTimeout(() => setDownloadStarted(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      
      <div className={`relative w-full ${showSimulator ? 'max-w-4xl' : 'max-w-xl'} bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden glass-panel transition-all duration-300`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-sky-400 text-white shadow-lg">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>Connect & Download Mobile App</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">PWA Mobile App</span>
              </h3>
              <p className="text-xs text-slate-400">Scan QR Code or Launch Live Mobile Network Simulator</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Left Box: Reliable QR Code */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-4 flex flex-col items-center justify-center shadow-inner">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <QrCode className="w-4 h-4" /> Camera Scan QR Code
              </span>

              {/* QR Code SVG Image */}
              <div className="p-3 bg-white rounded-2xl shadow-2xl border-4 border-emerald-500/40">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(mobileAccessUrl)}`}
                  alt="Mobile Connection QR Code"
                  className="w-44 h-44 object-contain"
                />
              </div>

              <p className="text-[11px] text-slate-400 font-medium">
                Point your iPhone or Android camera at the QR code to open the app live on your phone.
              </p>
            </div>

            {/* Right Box: Direct Sign-In via Mobile Network Simulator & App Downloads */}
            <div className="space-y-4">
              
              {/* Direct Sign-In Button into Mobile Network Simulator */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenAuthModal) onOpenAuthModal();
                }}
                className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all border border-emerald-400/30"
              >
                <Radio className="w-4 h-4 text-emerald-200 animate-pulse" />
                <span>Direct Sign In via Mobile Network Simulator</span>
              </button>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5 text-emerald-400" /> Direct Mobile Access URL
                </label>

                <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <input
                    type="text"
                    readOnly
                    value={mobileAccessUrl}
                    className="w-full bg-transparent text-xs text-emerald-300 font-mono focus:outline-none px-2 font-bold"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Direct App Download Buttons */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  Direct Mobile App Downloads
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleDownloadApk}
                    className="p-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md border border-emerald-400/30 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>{downloadStarted ? 'Downloading...' : 'Android .APK'}</span>
                  </button>

                  <button
                    onClick={handleCopyLink}
                    className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Apple className="w-4 h-4 text-sky-400" />
                    <span>iOS Web App</span>
                  </button>
                </div>
              </div>

              {/* Mobile Frame Simulator Toggle */}
              <button
                onClick={() => setShowSimulator(!showSimulator)}
                className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-300 font-bold text-xs rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{showSimulator ? 'Hide Mobile Preview Frame' : 'Launch Interactive Mobile Simulator'}</span>
              </button>

            </div>

          </div>

          {/* Interactive Mobile Device Simulator Frame */}
          {showSimulator && (
            <div className="pt-4 border-t border-slate-800 space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-400" /> Live Smartphone Viewport Frame
                </span>
                <span className="text-[10px] text-slate-400">Simulating iPhone 15 Pro Viewport</span>
              </div>

              <div className="mx-auto w-[360px] h-[640px] border-8 border-slate-800 rounded-[40px] overflow-hidden shadow-2xl relative bg-slate-950 ring-4 ring-emerald-500/20">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full z-50 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-950"></div>
                </div>
                
                <iframe
                  src={mobileAccessUrl}
                  title="Mobile App Simulator"
                  className="w-full h-full border-none pt-4"
                />
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
