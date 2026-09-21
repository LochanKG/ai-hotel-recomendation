import React, { useState, useEffect } from 'react';
import { 
  X, Smartphone, Mail, ArrowRight, ShieldCheck, CheckCircle2, Lock, 
  Sparkles, RefreshCw, KeyRound, UserPlus, LogIn, User, Wifi, Signal, 
  Bell, MessageSquare, Copy, Check, Radio
} from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [authMethod, setAuthMethod] = useState('phone'); // 'phone' | 'email'
  const [step, setStep] = useState('input'); // 'input' | 'otp' | 'success'

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');
  
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mobile Network Simulator state
  const [networkMessages, setNetworkMessages] = useState([
    {
      id: 'init-1',
      type: 'system',
      sender: 'Cellular Carrier Network',
      recipient: 'SIM 1 / Email Service',
      message: 'Mobile Network Simulator Online (Jio 5G / Airtel 5G)',
      time: 'Just now'
    }
  ]);
  const [latestNotification, setLatestNotification] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Current time for mobile simulator
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // OTP Countdown Timer
  useEffect(() => {
    let interval = null;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0) {
      setIsResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (mode === 'signup' && !fullName.trim()) {
      setErrorMsg('Please enter your Full Name');
      return;
    }

    if (authMethod === 'phone') {
      if (!phoneNumber || phoneNumber.length < 10) {
        setErrorMsg('Please enter a valid 10-digit mobile number');
        return;
      }
    } else if (authMethod === 'email') {
      if (!emailAddress || !emailAddress.includes('@')) {
        setErrorMsg('Please enter a valid Gmail / Email address');
        return;
      }
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Generate random unique 4 digit code
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(code);
      setStep('otp');
      setTimer(30);
      setIsResendDisabled(true);
      setOtpDigits(['', '', '', '']);

      // Push OTP directly into Mobile Network Simulator
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const targetRecipient = authMethod === 'phone' ? `+91 ${phoneNumber}` : emailAddress;
      
      const newMsg = {
        id: Date.now().toString(),
        type: authMethod === 'phone' ? 'sms' : 'email',
        sender: authMethod === 'phone' ? 'SMS Network Gateway (Jio/Airtel)' : 'Google Mail Sync Server',
        recipient: targetRecipient,
        code: code,
        time: nowStr,
        message: authMethod === 'phone' 
          ? `[SIM SMS] Verification OTP code for ${targetRecipient} is: ${code}. Do not share.`
          : `[GMAIL PUSH] Your Karnataka AI Hotels OTP verification code is: ${code}. Valid for 5 mins.`
      };

      setNetworkMessages(prev => [newMsg, ...prev]);
      setLatestNotification(newMsg);

      // Dismiss popup after 12s
      setTimeout(() => {
        setLatestNotification(null);
      }, 12000);
    }, 600);
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otpDigits];
    newOtp[index] = value.slice(-1);
    setOtpDigits(newOtp);

    if (value && index < 3) {
      const nextInput = document.getElementById(`auth-otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const enteredCode = otpDigits.join('');

    if (enteredCode.length < 4) {
      setErrorMsg('Please enter the complete 4-digit OTP code');
      return;
    }

    if (enteredCode !== generatedOtp) {
      setErrorMsg('Incorrect OTP code! Check incoming message on the Mobile Network Simulator.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
      
      const displayName = fullName.trim() || (authMethod === 'phone' ? `User ${phoneNumber.slice(-4)}` : emailAddress.split('@')[0]);

      const userData = {
        name: displayName,
        phone: authMethod === 'phone' ? `+91 ${phoneNumber}` : null,
        email: authMethod === 'email' ? emailAddress : `${phoneNumber}@gmail.com`,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${phoneNumber || emailAddress || displayName}`,
        isLoggedIn: true
      };

      setTimeout(() => {
        onLoginSuccess(userData);
        onClose();
        resetForm();
      }, 1000);

    }, 700);
  };

  const handleGoogleSSO = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const userData = {
        name: "Rohan Sharma",
        email: "rohan.sharma.gmail@gmail.com",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        isLoggedIn: true
      };
      setStep('success');
      setTimeout(() => {
        onLoginSuccess(userData);
        onClose();
        resetForm();
      }, 900);
    }, 800);
  };

  const handleResendOtp = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setTimer(30);
    setIsResendDisabled(true);
    setOtpDigits(['', '', '', '']);

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const targetRecipient = authMethod === 'phone' ? `+91 ${phoneNumber}` : emailAddress;

    const newMsg = {
      id: Date.now().toString(),
      type: authMethod === 'phone' ? 'sms' : 'email',
      sender: authMethod === 'phone' ? 'SMS Gateway (Resend)' : 'Google Mail (Resend)',
      recipient: targetRecipient,
      code: code,
      time: nowStr,
      message: `[RESEND OTP] New verification code sent to ${targetRecipient}: ${code}.`
    };

    setNetworkMessages(prev => [newMsg, ...prev]);
    setLatestNotification(newMsg);
    setErrorMsg('');
  };

  const resetForm = () => {
    setStep('input');
    setFullName('');
    setPhoneNumber('');
    setEmailAddress('');
    setOtpDigits(['', '', '', '']);
    setErrorMsg('');
    setLatestNotification(null);
  };

  const copySimCodeToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden glass-panel my-auto">
        
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-36 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-amber-500/20 blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-slate-800 relative z-10 bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-amber-500 text-white shadow-md">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>Sign In & Mobile Network Simulator</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <Radio className="w-3 h-3 text-emerald-400 animate-pulse" /> Live Mobile Net
                </span>
              </h3>
              <p className="text-xs text-slate-400">Directly connected to Cellular SMS & Gmail Network Simulator</p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              resetForm();
            }}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Main Grid Layout: Form on Left, Mobile Network Simulator on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative z-10">
          
          {/* LEFT PANEL: AUTH FORM (Columns 1 to 6) */}
          <div className="lg:col-span-6 p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-slate-800 space-y-5">
            
            {/* Top Switcher: Sign In vs Create Account */}
            <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setErrorMsg('');
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  mode === 'signin'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setErrorMsg('');
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  mode === 'signup'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Create Account (Sign Up)</span>
              </button>
            </div>

            {/* STEP 1: INPUT CREDENTIALS */}
            {step === 'input' && (
              <div className="space-y-4">
                
                {/* Method Tabs: Mobile vs Gmail */}
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setAuthMethod('phone')}
                    className={`flex-1 py-2 border rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                      authMethod === 'phone'
                        ? 'bg-slate-800 border-emerald-500/50 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile Phone</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthMethod('email')}
                    className={`flex-1 py-2 border rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                      authMethod === 'email'
                        ? 'bg-slate-800 border-emerald-500/50 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Gmail / Email</span>
                  </button>
                </div>

                {/* Google / Gmail SSO Option */}
                <button
                  type="button"
                  onClick={handleGoogleSSO}
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-700 rounded-2xl text-xs font-bold text-slate-200 flex items-center justify-center gap-2.5 transition-all shadow-sm group"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Continue with Gmail / Google SSO</span>
                </button>

                <div className="flex items-center gap-2 my-2">
                  <div className="flex-1 h-px bg-slate-800" />
                  <span className="text-[10px] text-slate-500 font-semibold uppercase">Or Mobile Network OTP</span>
                  <div className="flex-1 h-px bg-slate-800" />
                </div>

                {/* Input Form */}
                <form onSubmit={handleSendOtp} className="space-y-3">
                  
                  {/* Full Name field if Sign Up mode */}
                  {mode === 'signup' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Your Full Name
                      </label>
                      <div className="flex items-center bg-slate-950 border border-slate-700 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500 px-3 py-2.5">
                        <User className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rohan Sharma"
                          className="w-full bg-transparent text-xs text-white focus:outline-none placeholder:text-slate-600 font-medium"
                        />
                      </div>
                    </div>
                  )}

                  {authMethod === 'phone' ? (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Enter Mobile Number (India +91)
                      </label>
                      <div className="flex items-center bg-slate-950 border border-slate-700 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500">
                        <span className="px-3 py-2.5 bg-slate-800 text-xs font-bold text-emerald-300 border-r border-slate-700">
                          🇮🇳 +91
                        </span>
                        <input
                          type="tel"
                          maxLength="10"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                          placeholder="98765 43210"
                          className="w-full bg-transparent text-xs text-white px-3 py-2.5 font-mono focus:outline-none placeholder:text-slate-600"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Enter Gmail or Email Address
                      </label>
                      <div className="flex items-center bg-slate-950 border border-slate-700 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500 px-3 py-2.5">
                        <Mail className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                        <input
                          type="email"
                          value={emailAddress}
                          onChange={(e) => setEmailAddress(e.target.value)}
                          placeholder="name@gmail.com"
                          className="w-full bg-transparent text-xs text-white focus:outline-none placeholder:text-slate-600"
                        />
                      </div>
                    </div>
                  )}

                  {errorMsg && (
                    <p className="text-xs text-rose-400 font-semibold bg-rose-950/40 p-2.5 rounded-xl border border-rose-500/30">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-2xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    ) : (
                      <>
                        <Radio className="w-4 h-4 text-emerald-200 animate-pulse" />
                        <span>Send OTP to Mobile Network Simulator</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Mobile Simulator Integration</span>
                  </div>
                  <p>When you click "Send OTP", the OTP will arrive as a live SMS or Gmail push notification in the Mobile Network Simulator screen.</p>
                </div>

              </div>
            )}

            {/* STEP 2: OTP VERIFICATION INPUT */}
            {step === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4 animate-fadeIn">
                
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-300 mx-auto flex items-center justify-center border border-emerald-500/30">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-white">Enter Correct OTP Code</h4>
                  <p className="text-xs text-slate-400">
                    Sent to Mobile Simulator for {authMethod === 'phone' ? `+91 ${phoneNumber}` : emailAddress}
                  </p>

                  <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/30 text-emerald-300 text-xs font-medium mt-2 flex items-center gap-2">
                    <Radio className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
                    <span>Check the Mobile Network Simulator on the right for your code.</span>
                  </div>
                </div>

                {/* 4 Digit OTP Input */}
                <div className="flex justify-center gap-3 pt-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`auth-otp-input-${idx}`}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      className="w-12 h-14 bg-slate-950 border border-slate-700 rounded-xl text-center text-xl font-bold text-emerald-300 font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none shadow-inner"
                    />
                  ))}
                </div>

                {errorMsg && (
                  <p className="text-xs text-rose-400 font-semibold text-center bg-rose-950/40 p-2.5 rounded-xl border border-rose-500/30">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-2xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify Entered OTP Code</span>
                    </>
                  )}
                </button>

                {/* Resend Timer & Change Info */}
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('input');
                      setErrorMsg('');
                    }}
                    className="hover:text-slate-200 underline"
                  >
                    Change {authMethod === 'phone' ? 'Number' : 'Email'}
                  </button>

                  <button
                    type="button"
                    disabled={isResendDisabled}
                    onClick={handleResendOtp}
                    className={`font-semibold ${
                      isResendDisabled ? 'text-slate-600 cursor-not-allowed' : 'text-emerald-400 hover:underline'
                    }`}
                  >
                    {isResendDisabled ? `Resend OTP in ${timer}s` : 'Resend OTP to Simulator'}
                  </button>
                </div>

              </form>
            )}

            {/* STEP 3: SUCCESS ANIMATION */}
            {step === 'success' && (
              <div className="text-center py-8 space-y-3 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border-2 border-emerald-400/50 shadow-xl">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-extrabold text-white">
                  {mode === 'signin' ? 'Signed In Successfully!' : 'Account Created Successfully!'}
                </h4>
                <p className="text-xs text-slate-300">Verified via Mobile Network Simulator</p>
              </div>
            )}

          </div>

          {/* RIGHT PANEL: MOBILE NETWORK SIMULATOR SCREEN (Columns 7 to 12) */}
          <div className="lg:col-span-6 bg-slate-950 p-5 md:p-6 flex flex-col items-center justify-center relative min-h-[460px]">
            
            {/* Simulator Header Badge */}
            <div className="w-full flex items-center justify-between mb-3 text-xs border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="font-extrabold text-white tracking-wide">Mobile Network Simulator</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                <Signal className="w-3 h-3" />
                <span>Jio 5G / Airtel 5G</span>
              </div>
            </div>

            {/* Smartphone Device Frame */}
            <div className="w-[300px] sm:w-[320px] h-[480px] bg-slate-900 border-4 border-slate-700 rounded-[36px] overflow-hidden shadow-2xl relative flex flex-col ring-2 ring-emerald-500/20">
              
              {/* Phone Notch & Status Bar */}
              <div className="bg-slate-950 text-white px-4 py-2 flex items-center justify-between text-[10px] font-medium border-b border-slate-800 z-20">
                <span className="font-mono text-slate-200">{currentTime || '20:16'}</span>
                {/* Dynamic Notch */}
                <div className="w-16 h-3 bg-black rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
                </div>
                <div className="flex items-center gap-1 text-slate-400">
                  <Signal className="w-3 h-3 text-emerald-400" />
                  <Wifi className="w-3 h-3 text-emerald-400" />
                  <span>98%</span>
                </div>
              </div>

              {/* Simulated Mobile Wallpaper & Screen Content */}
              <div className="flex-1 bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950/40 p-3 overflow-y-auto space-y-3 relative">
                
                {/* Simulated Screen Lock Clock / Status */}
                <div className="text-center pt-2 pb-1 space-y-0.5">
                  <div className="text-2xl font-light text-white font-mono tracking-wider">{currentTime || '20:16'}</div>
                  <div className="text-[10px] text-emerald-400 font-medium uppercase tracking-widest flex items-center justify-center gap-1">
                    <Radio className="w-3 h-3 text-emerald-400 animate-pulse" /> Mobile Network Simulator Connected
                  </div>
                </div>

                {/* LIVE PUSH NOTIFICATION BANNER (When OTP is generated) */}
                {latestNotification ? (
                  <div className="bg-slate-900/95 border-2 border-emerald-500/80 rounded-2xl p-3 shadow-2xl space-y-2 animate-bounce transition-all backdrop-blur-md">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                        {latestNotification.type === 'sms' ? (
                          <>
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Cellular SMS Received</span>
                          </>
                        ) : (
                          <>
                            <Mail className="w-3.5 h-3.5 text-amber-400" />
                            <span>Gmail Push Notification</span>
                          </>
                        )}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{latestNotification.time}</span>
                    </div>

                    <div className="text-[11px] text-slate-200 font-mono bg-slate-950 p-2 rounded-xl border border-slate-800 break-all leading-tight">
                      {latestNotification.message}
                    </div>

                    {/* Prominent OTP Code Highlight Box on Phone Screen */}
                    <div className="flex items-center justify-between bg-emerald-950/80 border border-emerald-500/50 p-2 rounded-xl">
                      <div className="text-[10px] text-emerald-300">
                        <span>OTP Code: </span>
                        <span className="text-base font-extrabold text-white font-mono tracking-widest ml-1">{latestNotification.code}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copySimCodeToClipboard(latestNotification.code)}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 shadow"
                      >
                        {copiedCode ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-1.5 my-2">
                    <Bell className="w-5 h-5 text-slate-500 mx-auto animate-pulse" />
                    <p className="text-[11px] font-bold text-slate-300">Awaiting Incoming OTP Signal...</p>
                    <p className="text-[10px] text-slate-500">
                      Enter your phone number or Gmail on the left and click "Send OTP" to receive a live simulated message here.
                    </p>
                  </div>
                )}

                {/* Simulated Message Inbox Drawer */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1 px-1">
                    <MessageSquare className="w-3 h-3 text-emerald-400" /> Carrier Messages History ({networkMessages.length})
                  </span>

                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                    {networkMessages.map((msg) => (
                      <div key={msg.id} className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 text-[10px] space-y-1">
                        <div className="flex items-center justify-between text-slate-400">
                          <span className="font-semibold text-emerald-400">{msg.sender}</span>
                          <span>{msg.time}</span>
                        </div>
                        <p className="text-slate-300 font-mono text-[9.5px] leading-tight">{msg.message}</p>
                        {msg.code && (
                          <div className="text-emerald-300 font-mono font-bold text-[10px]">
                            Code: {msg.code}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Virtual Home Bar */}
              <div className="bg-slate-950 py-1.5 flex justify-center border-t border-slate-800">
                <div className="w-24 h-1 bg-slate-600 rounded-full"></div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
