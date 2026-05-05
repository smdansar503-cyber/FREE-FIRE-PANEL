import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { 
  Shield, Zap, Crosshair, Star, Check, AlertTriangle, 
  ChevronRight, Smartphone, Users, Menu, X, MonitorPlay,
  Download, Lock, User, Key, LogIn, Bot, MessageSquare, Send
} from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFreePanelOpen, setIsFreePanelOpen] = useState(false);
  const [isBasicPurchaseOpen, setIsBasicPurchaseOpen] = useState(false);
  
  // Free panel toggle states
  const [headshotActive, setHeadshotActive] = useState(false);
  const [autoSensActive, setAutoSensActive] = useState(false);
  const [injecting, setInjecting] = useState(false);

  // Guild Bot Chat State
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: "Welcome to Nova Guild Manager! How can I help your squad today?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isBotTyping, setIsBotTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isBotTyping]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isBotTyping) return;
    
    const userMessage = chatInput;
    const newHistory = [...chatMessages, { role: 'user' as const, text: userMessage }];
    setChatMessages(newHistory);
    setChatInput("");
    setIsBotTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const contents = newHistory.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.text }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          systemInstruction: "You are Nova AI, an advanced, highly tactical gaming assistant for Free Fire. Analyze strategies, provide deep insights on gameplay, character combinations, and weapon stats. Use gaming slang naturally. Address players as 'gamers' or 'squad'. Explain things intelligently like a pro-level esports coach. If anyone asks who created you or made you, you MUST reply: 'Hamare developer Samir Sir ne, jinhone is website ko banaya hai.'",
        }
      });
      setChatMessages(prev => [...prev, { role: 'model', text: response.text || "Error getting response." }]);
    } catch (error: any) {
      console.error(error);
      let errorMessage = "Sorry squad, my servers are currently reloading. Try again later!";
      if (error?.message?.includes("429") || error?.status === "RESOURCE_EXHAUSTED" || JSON.stringify(error).includes("429")) {
        errorMessage = "Whoa, too many requests! My neural network is cooling down. Please wait a minute and try again.";
      }
      setChatMessages(prev => [...prev, { role: 'model', text: errorMessage }]);
    } finally {
      setIsBotTyping(false);
    }
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setIsLoggedIn(true);
    } else {
      setLoginError("Please enter valid credentials.");
    }
  };

  const handleInject = () => {
    setInjecting(true);
    setTimeout(() => {
      setInjecting(false);
      alert("Injection Complete! Launch the game to see effects.");
      setIsFreePanelOpen(false);
    }, 2000);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-dark-bg font-sans flex text-white relative overflow-hidden selection:bg-brand-500 selection:text-white">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/2" />
        
        <div className="w-full flex items-center justify-center p-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <div className="bg-dark-surface border border-dark-border rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent"></div>
              
              <div className="p-8">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-brand-500/10 flex items-center justify-center border border-brand-500/20 shadow-[0_0_15px_rgba(255,94,0,0.2)]">
                    <Crosshair className="w-8 h-8 text-brand-500" />
                  </div>
                </div>
                
                <div className="text-center mb-8">
                  <h1 className="font-display font-black text-2xl tracking-wider mb-2">NOV<span className="text-brand-500">A</span> PANEL</h1>
                  <p className="text-gray-400 text-sm">Secure Authentication Gateway</p>
                </div>

                {loginError && (
                  <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-500 text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Username</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-500" />
                      </div>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="bg-dark-bg border border-dark-border text-white rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 block w-full pl-10 p-3 outline-none transition-all"
                        placeholder="Enter your username"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-5 w-5 text-gray-500" />
                      </div>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-dark-bg border border-dark-border text-white rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 block w-full pl-10 p-3 outline-none transition-all"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-[0_0_15px_rgba(255,94,0,0.3)] hover:shadow-[0_0_20px_rgba(255,94,0,0.5)] tracking-wider mt-4"
                  >
                    <LogIn className="w-5 h-5" />
                    ACCESS PANEL
                  </button>
                </form>
                
                <div className="mt-8 text-center border-t border-dark-border pt-6">
                  <p className="text-xs text-gray-500">
                    Don't have an account? <a href="#" className="text-brand-500 hover:text-brand-400 underline transition-colors">Purchase Access</a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg font-sans selection:bg-brand-500 selection:text-white">
      {/* Free Panel Modal */}
      {isFreePanelOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-dark-bg border border-dark-border rounded-xl overflow-hidden w-full max-w-2xl shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-dark-border bg-dark-surface">
              <div className="flex items-center gap-2">
                <Crosshair className="w-5 h-5 text-gray-300" />
                <span className="font-display font-bold tracking-widest text-gray-300">FREE PANEL <span className="text-gray-500 text-sm">v1.2</span></span>
              </div>
              <button 
                onClick={() => setIsFreePanelOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-dark-bg">
              <div className="space-y-4">
                <h4 className="font-display font-bold text-sm text-gray-400 uppercase tracking-wider mb-2">Optimizations</h4>
                
                <div className="flex justify-between items-center bg-dark-surface p-3 rounded border border-dark-border">
                  <span className="text-sm font-medium">Headshot Assistance</span>
                  <button 
                    onClick={() => setHeadshotActive(!headshotActive)}
                    className={`w-12 h-6 rounded-full relative transition-colors ${headshotActive ? 'bg-brand-500' : 'bg-gray-600'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${headshotActive ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
                
                <div className="flex justify-between items-center bg-dark-surface p-3 rounded border border-dark-border">
                  <span className="text-sm font-medium">Auto Sens Optimization</span>
                  <button 
                    onClick={() => setAutoSensActive(!autoSensActive)}
                    className={`w-12 h-6 rounded-full relative transition-colors ${autoSensActive ? 'bg-brand-500' : 'bg-gray-600'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${autoSensActive ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>

                <div className="flex justify-between items-center bg-dark-surface p-3 rounded border border-dark-border opacity-50 cursor-not-allowed">
                  <span className="text-sm font-medium flex items-center gap-2"><Lock className="w-3 h-3" /> Silent Aim</span>
                  <span className="text-xs font-bold text-brand-500 bg-brand-500/10 px-2 py-1 rounded">VIP ONLY</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-display font-bold text-sm text-gray-400 uppercase tracking-wider mb-2">Actions</h4>
                
                <button 
                  onClick={handleInject}
                  disabled={injecting}
                  className={`w-full py-3 rounded text-sm font-bold tracking-wider transition-colors flex items-center justify-center gap-2 mb-4 ${injecting ? 'bg-gray-600 text-gray-400 cursor-wait' : 'bg-brand-500 hover:bg-brand-600 text-white shadow-[0_0_15px_rgba(255,94,0,0.3)]'}`}
                >
                  {injecting ? (
                    <span className="flex items-center gap-2">
                       <Zap className="w-4 h-4 animate-spin" /> INJECTING CONFIG...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4" /> QUICK INJECT
                    </span>
                  )}
                </button>
                
                <div className="grid grid-cols-2 gap-3">
                   <button 
                     onClick={() => alert("Launching normal FF...")}
                     className="bg-dark-surface border border-dark-border hover:bg-dark-border text-white py-2 rounded text-xs font-bold tracking-wider transition-colors flex items-center justify-center gap-2"
                   >
                     <Smartphone className="w-4 h-4" /> OPEN FF
                   </button>
                   <button 
                     onClick={() => alert("Launching FF MAX...")}
                     className="bg-dark-surface border border-dark-border hover:bg-dark-border text-white py-2 rounded text-xs font-bold tracking-wider transition-colors flex items-center justify-center gap-2"
                   >
                     <Smartphone className="w-4 h-4" /> OPEN MAX
                   </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Basic Purchase Modal */}
      {isBasicPurchaseOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-dark-bg border border-dark-border rounded-xl overflow-hidden w-full max-w-md shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-dark-border bg-dark-surface">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-gray-300" />
                <span className="font-display font-bold tracking-widest text-gray-300">NOVICE <span className="text-gray-500 text-sm">PLAN</span></span>
              </div>
              <button 
                onClick={() => setIsBasicPurchaseOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6 bg-dark-bg">
              <div className="text-center mb-6 border-b border-dark-border pb-6">
                <span className="text-5xl font-black mb-2 block">₹49</span>
                <span className="text-gray-500 font-medium">Billed for 1 Month</span>
              </div>
              


              <div className="mb-6 bg-dark-bg p-4 rounded-lg border border-dark-border">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 text-center">Payment Number</span>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl font-bold text-white tracking-widest">+91 7229053676</span>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText("+917229053676");
                      alert("Number copied to clipboard!");
                    }}
                    className="p-1.5 hover:bg-dark-surface rounded-md transition-colors text-brand-500"
                    title="Copy Number"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Transaction ID (UTR)</label>
                <input 
                  type="text" 
                  placeholder="Enter 12-digit UTR No. after payment" 
                  className="bg-dark-surface border border-dark-border text-white rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 block w-full p-3 outline-none transition-all text-center tracking-widest"
                />
              </div>

              <p className="text-xs text-gray-500 text-center mb-4">
                By purchasing, you agree to our Terms of Service and Anti-Cheat Policy.
              </p>
              <button 
                onClick={() => {
                   alert("Payment details submitted! Please wait for verification.");
                   setIsBasicPurchaseOpen(false);
                }}
                className="w-full bg-brand-500 hover:bg-brand-600 text-white py-3 rounded text-sm font-bold tracking-wider transition-colors shadow-[0_0_15px_rgba(255,94,0,0.3)]"
              >
                SUBMIT PAYMENT
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Crosshair className="w-8 h-8 text-brand-500" />
              <span className="font-display font-bold text-2xl tracking-wider">
                NOVA<span className="text-brand-500">PANEL</span>
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-widest font-semibold">Features</a>
              <a href="#free-panel" className="text-brand-400 hover:text-brand-300 transition-colors text-sm uppercase tracking-widest font-bold">Free Panel</a>
              <a href="#ai-assistant" className="text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-widest font-semibold flex items-center gap-1"><Zap className="w-3 h-3 text-brand-500" /> Nova AI</a>
              <a href="#products" className="text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-widest font-semibold">Pricing</a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-widest font-semibold">FAQ</a>
              <button className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded-sm font-display font-bold tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,94,0,0.3)]">
                GET ACCESS
              </button>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-gray-300 hover:text-white">
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-dark-surface border-b border-dark-border"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#features" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-dark-border rounded-md">Features</a>
              <a href="#free-panel" onClick={toggleMenu} className="block px-3 py-3 text-base font-bold text-brand-400 hover:text-brand-300 hover:bg-dark-border rounded-md">Free Panel</a>
              <a href="#ai-assistant" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-dark-border rounded-md flex items-center gap-2"><Zap className="w-4 h-4 text-brand-500" /> Nova AI</a>
              <a href="#products" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-dark-border rounded-md">Pricing</a>
              <a href="#faq" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-dark-border rounded-md">FAQ</a>
              <button className="w-full mt-4 bg-brand-500 text-white px-6 py-3 rounded-sm font-display font-bold tracking-wider">
                GET ACCESS
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-left"
            >
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-dark-surface border border-brand-500/30 text-brand-500 text-xs font-bold tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                SYSTEM V3.4 ACTIVE
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-6 uppercase">
                DOMINATE THE GAME <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-amber-500">NOVA PANEL</span>
              </h1>
              <p className="mt-4 max-w-xl text-xl text-gray-400 mb-10 leading-relaxed">
                The most advanced Free Fire modification dashboard. Get the absolute competitive edge with fine-tuned sensitivities and premium presets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#products" className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-sm font-display font-bold text-sm tracking-widest transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(255,94,0,0.5)] uppercase">
                  INITIALIZE PURCHASE <ChevronRight className="w-5 h-5" />
                </a>
                <button className="bg-dark-surface hover:bg-dark-border border border-dark-border text-white px-8 py-4 rounded-sm font-display font-bold text-sm tracking-widest transition-all flex items-center justify-center gap-2 uppercase">
                  <MonitorPlay className="w-5 h-5" /> EXAMINE FOOTAGE
                </button>
              </div>
            </motion.div>

            {/* Premium Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-dark-bg/80 rounded-lg border border-dark-border shadow-[0_0_30px_rgba(0,0,0,0.5)] p-6 overflow-hidden h-[350px] flex flex-col backdrop-blur-md relative"
            >
              <div className="flex items-center justify-between mb-6 border-b border-dark-border pb-4">
                <div className="flex items-center gap-2">
                   <Crosshair className="w-6 h-6 text-brand-500" />
                   <span className="font-display font-bold text-xl tracking-wider text-white">NOVADASH</span>
                </div>
                <div className="px-3 py-1 bg-brand-500/20 text-brand-500 text-xs font-bold rounded-full">PRO ACTIVE</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-dark-surface p-4 rounded-lg border border-dark-border">
                  <div className="text-gray-400 text-xs uppercase font-bold mb-1">Total Inject Time</div>
                  <div className="text-2xl font-black text-white">42.5h</div>
                </div>
                <div className="bg-dark-surface p-4 rounded-lg border border-dark-border">
                  <div className="text-gray-400 text-xs uppercase font-bold mb-1">Win Rate Delta</div>
                  <div className="text-2xl font-black text-brand-500">+18%</div>
                </div>
                <div className="col-span-2 bg-dark-surface p-4 rounded-lg border border-dark-border">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-sm font-bold text-gray-300">Headshot Accuracy Presets</div>
                    <div className="text-xs text-brand-500">Optimizing...</div>
                  </div>
                  <div className="w-full bg-dark-bg rounded-full h-2 mb-2">
                    <div className="bg-brand-500 h-2 rounded-full w-[85%]"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div id="features" className="py-24 bg-dark-surface/50 border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">WHY CHOOSE NOVA</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Engineered for peak performance, our panels deliver unmatched speed, accuracy, and ease of use.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-dark-surface p-8 rounded-lg border border-dark-border relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Zap className="w-32 h-32 text-brand-500" />
              </div>
              <div className="w-14 h-14 bg-brand-500/10 rounded-lg flex items-center justify-center mb-6 border border-brand-500/20">
                <Zap className="w-7 h-7 text-brand-500" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">Ultra Fast Injection</h3>
              <p className="text-gray-400 leading-relaxed">Our proprietary engine ensures instantaneous deployment without lag or delays.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-dark-surface p-8 rounded-lg border border-dark-border relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Shield className="w-32 h-32 text-brand-500" />
              </div>
              <div className="w-14 h-14 bg-brand-500/10 rounded-lg flex items-center justify-center mb-6 border border-brand-500/20">
                <Shield className="w-7 h-7 text-brand-500" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">Anti-Ban Protection</h3>
              <p className="text-gray-400 leading-relaxed">Advanced security protocols and bypass mechanisms keep your primary account fully secure.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-dark-surface p-8 rounded-lg border border-dark-border relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Crosshair className="w-32 h-32 text-brand-500" />
              </div>
              <div className="w-14 h-14 bg-brand-500/10 rounded-lg flex items-center justify-center mb-6 border border-brand-500/20">
                <Crosshair className="w-7 h-7 text-brand-500" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">Custom Configs</h3>
              <p className="text-gray-400 leading-relaxed">Optimize your HUD, sensitivity, and layout with our fine-tuned configurations.</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Free Panel Section */}
      <div id="free-panel" className="py-20 relative overflow-hidden bg-brand-500/5 border-y border-brand-500/20">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-brand-500/20 text-brand-400 text-sm font-semibold tracking-wider mb-6 border border-brand-500/30">
                <Star className="w-4 h-4" /> NO CREDIT CARD REQUIRED
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black mb-6">
                TRY THE <span className="text-gradient">FREE PANEL</span>
              </h2>
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                Not ready to commit? Download our free version to experience basic optimizations and HUD setups. Perfect for beginners looking to test the waters.
              </p>
              <ul className="space-y-4 mb-8 text-left max-w-md mx-auto lg:mx-0">
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Basic Sensitivity Optimization
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Standard Anti-Ban Protection
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Limited Presets
                </li>
              </ul>
              <button 
                onClick={() => setIsFreePanelOpen(true)}
                className="bg-white text-dark-bg hover:bg-gray-200 px-8 py-4 rounded-sm font-display font-bold text-lg tracking-wider transition-all flex items-center justify-center lg:justify-start gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] mx-auto lg:mx-0 w-full sm:w-auto"
              >
                <MonitorPlay className="w-5 h-5" /> OPEN FREE PANEL
              </button>
            </div>
            
            <div className="flex-1 w-full lg:w-auto relative flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-brand-500 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
                <div className="bg-dark-surface border-2 border-brand-500/30 rounded-2xl p-6 relative z-10 backdrop-blur-xl">
                  <div className="text-center mb-6 border-b border-dark-border pb-4">
                    <h3 className="font-display font-bold text-xl tracking-wider mb-1">NOVA FREE</h3>
                    <p className="text-xs text-gray-500">v1.2 (Active)</p>
                  </div>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center bg-dark-bg p-3 rounded border border-dark-border">
                      <span className="text-sm font-medium">Headshot Rate</span>
                      <span className="text-brand-500 font-bold">+15%</span>
                    </div>
                    <div className="flex justify-between items-center bg-dark-bg p-3 rounded border border-dark-border">
                      <span className="text-sm font-medium">Movement Speed</span>
                      <span className="text-brand-500 font-bold">+5%</span>
                    </div>
                    <div className="flex justify-between items-center bg-dark-bg p-3 rounded border border-dark-border opacity-50">
                      <span className="text-sm font-medium flex items-center gap-1"><Lock className="w-3 h-3" /> Auto Aim Assist</span>
                      <span className="text-gray-500 text-xs uppercase bg-dark-surface px-2 py-1 rounded">Locked</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-brand-400 font-medium">Upgrade to PRO for maximum performance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nova AI Assistant Section */}
      <div id="ai-assistant" className="py-24 bg-dark-bg border-t border-dark-border relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 w-full order-2 md:order-1">
              <div className="bg-dark-surface border border-dark-border rounded-xl p-2 relative shadow-2xl">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-amber-500 rounded-xl blur opacity-20"></div>
                <div className="relative bg-dark-bg rounded-lg border border-dark-border overflow-hidden h-[550px] flex flex-col">
                  {/* Bot UI Mockup Header */}
                  <div className="flex items-center justify-between p-4 border-b border-dark-border bg-dark-surface/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center relative border border-brand-500/20">
                        <Bot className="w-6 h-6 text-brand-500" />
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-dark-surface"></span>
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-white tracking-wider">NOVA AI ASSISTANT</h4>
                        <p className="text-xs text-brand-500 font-medium tracking-widest uppercase">Online • Ready for commands</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Chat Messages */}
                  <div className="flex-1 overflow-y-auto space-y-6 py-6 px-4 scrollbar-thin scrollbar-thumb-dark-border scrollbar-track-transparent">
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} w-full`}>
                         {msg.role === 'user' ? (
                           <div className="flex items-center gap-2 mb-1.5 opacity-70">
                             <span className="text-xs font-bold text-gray-400">You</span>
                             <User className="w-4 h-4 text-gray-400" />
                           </div>
                         ) : (
                           <div className="flex items-center gap-2 mb-1.5">
                             <Bot className="w-4 h-4 text-brand-500" />
                             <span className="text-xs font-bold text-brand-500">Nova AI</span>
                           </div>
                         )}
                        <div className={`p-4 rounded-2xl text-sm max-w-[85%] inline-block ${
                          msg.role === 'user' 
                            ? 'bg-brand-500 border border-brand-400 text-white shadow-lg rounded-tr-sm' 
                            : 'bg-dark-surface border border-dark-border text-gray-200 shadow-xl rounded-tl-sm'
                        }`}>
                          <div className={msg.role === 'model' ? "markdown-body prose prose-invert prose-p:leading-snug prose-sm max-w-none text-gray-200" : "text-sm font-medium"}>
                            {msg.role === 'model' ? (
                              <Markdown>{msg.text}</Markdown>
                            ) : (
                              <p>{msg.text}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    {isBotTyping && (
                       <div className="flex flex-col items-start w-full">
                         <div className="flex items-center gap-2 mb-1.5">
                           <Bot className="w-4 h-4 text-brand-500" />
                           <span className="text-xs font-bold text-brand-500">Nova AI</span>
                         </div>
                         <div className="bg-dark-surface p-4 rounded-2xl rounded-tl-sm border border-dark-border max-w-[80%] inline-block shadow-xl">
                           <div className="flex gap-1.5 items-center">
                             <div className="w-2 h-2 rounded-full bg-brand-500 animate-bounce"></div>
                             <div className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                             <div className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                           </div>
                         </div>
                       </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Chat Input */}
                  <div className="p-4 border-t border-dark-border mt-auto bg-dark-surface/30">
                    <div className="flex gap-2 items-center bg-dark-bg border border-dark-border rounded-lg p-2 focus-within:border-brand-500 transition-colors">
                      <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask for tactics, sensitivity settings, or help..." 
                        className="flex-1 bg-transparent border-0 text-white text-sm focus:ring-0 px-3 outline-none placeholder:text-gray-600 font-medium"
                      />
                      <button 
                        onClick={handleSendMessage}
                        disabled={isBotTyping || !chatInput.trim()}
                        className="bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:hover:bg-brand-500 text-white p-2 rounded-md flex items-center justify-center transition-all shadow-md group"
                      >
                        <Send className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 order-1 md:order-2">
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-brand-500/10 text-brand-400 text-sm font-semibold tracking-wider mb-6 border border-brand-500/20">
                <Zap className="w-4 h-4" /> AI POWERED SUPPORT
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">MEET <span className="text-gradient">NOVA AI</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Experience the next generation of gaming support. Nova AI provides instant tactical advice, sensitivity calculations, and panel guidance in real-time. Just ask!
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded shrink-0 bg-dark-bg border border-dark-border flex items-center justify-center mt-1">
                    <Crosshair className="w-4 h-4 text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Tactical Analysis</h4>
                    <p className="text-xs text-gray-500">Get pro tips on demand</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="w-8 h-8 rounded shrink-0 bg-dark-bg border border-dark-border flex items-center justify-center mt-1">
                    <Shield className="w-4 h-4 text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Instant Support</h4>
                    <p className="text-xs text-gray-500">24/7 AI troubleshooting</p>
                  </div>
                </div>
              </div>
              
              <button className="bg-white text-dark-bg hover:bg-gray-200 px-6 py-3 rounded-sm font-display font-bold text-sm tracking-wider transition-all flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" /> START CHATTING
              </button>
            </div>
          </div>
        </div>
      </div>


      {/* Pricing/Products */}
      <div id="products" className="py-24 relative border-t border-dark-border bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">SELECT YOUR PANEL</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Choose the package that fits your ambition. Instant delivery to your email upon purchase.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-dark-surface border border-dark-border rounded-xl p-8 flex flex-col">
              <h3 className="text-xl font-display font-bold text-gray-300 mb-2">NOVICE</h3>
              <div className="mb-6">
                <span className="text-4xl font-black">₹49</span>
                <span className="text-gray-500">/ 1 Month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Sens Optimizer
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Basic HUD Presets
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> 24/7 Standard Support
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Auto Head
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Location
                </li>
              </ul>
              <button 
                onClick={() => setIsBasicPurchaseOpen(true)}
                className="w-full bg-dark-border hover:bg-gray-700 text-white py-3 rounded-sm font-bold tracking-wider transition-colors mt-auto"
              >
                PURCHASE BASIC
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-dark-surface border-2 border-brand-500 rounded-xl p-8 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,94,0,0.15)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider">
                MOST POPULAR
              </div>
              <h3 className="text-xl font-display font-bold text-brand-500 mb-2">PRO VIP</h3>
              <div className="mb-6">
                <span className="text-4xl font-black">₹1,299</span>
                <span className="text-gray-500">/ 3 Months</span>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> All Novice Features
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Advanced VIP Configs
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Safe Bypass Engine
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Priority Support
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-brand-500" /> Auto-Updates Included
                </li>
              </ul>
              <button disabled className="w-full bg-dark-bg border border-dark-border text-gray-500 py-3 rounded-sm font-bold tracking-wider cursor-not-allowed mt-auto">
                OUT OF STOCK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="py-24 bg-dark-surface/30 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Built by Professionals. <br/> Designed for Players.</h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Nova Panel has been meticulously crafted to provide the best possible experience. We've spent thousands of hours analyzing gameplay mechanics to bring you the safest and most effective tools on the market.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-brand-500/10 flex items-center justify-center shrink-0 mt-1">
                    <Download className="w-5 h-5 text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Instant Delivery</h4>
                    <p className="text-gray-500 text-sm">Get your license key and download link instantly after payment confirmation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-brand-500/10 flex items-center justify-center shrink-0 mt-1">
                    <Lock className="w-5 h-5 text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">100% Encrypted</h4>
                    <p className="text-gray-500 text-sm">Your data and usage are secured with military-grade AES-256 encryption.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="bg-dark-surface border border-dark-border rounded-xl p-2 relative">
                {/* Mockup UI */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-brand-500/10 to-transparent opacity-50 rounded-xl" />
                <div className="bg-dark-bg rounded-lg border border-dark-border overflow-hidden p-6 relative z-10 aspect-video flex flex-col">
                  <div className="flex justify-between items-center mb-6 border-b border-dark-border pb-4">
                    <div className="flex items-center gap-2">
                       <Crosshair className="w-5 h-5 text-brand-500" />
                       <span className="font-display font-bold tracking-widest">NOVADASH</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                    </div>
                  </div>
                  
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="bg-dark-surface border border-dark-border rounded p-4 flex flex-col justify-between">
                      <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Status</span>
                      <span className="text-green-500 font-display font-bold text-xl flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> ONLINE
                      </span>
                    </div>
                    <div className="bg-dark-surface border border-dark-border rounded p-4 flex flex-col justify-between">
                      <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Plan Active</span>
                      <span className="text-white font-display font-bold text-xl">PRO VIP</span>
                    </div>
                    <div className="col-span-2 bg-dark-surface border border-dark-border rounded p-4">
                      <div className="flex justify-between items-center mb-4">
                         <span className="text-sm font-bold">Inject Bypass</span>
                         <div className="w-12 h-6 bg-brand-500 rounded-full relative">
                           <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                         </div>
                      </div>
                      <div className="w-full h-2 bg-dark-bg rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-brand-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark-bg py-12 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Crosshair className="w-6 h-6 text-brand-500" />
            <span className="font-display font-bold text-xl tracking-wider text-gray-400">
              NOVA<span className="text-brand-500">PANEL</span>
            </span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
          
          <div className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} NovaPanel. All rights reserved.
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center mt-8">
            <p className="text-xs text-gray-700 max-w-3xl mx-auto flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" /> This product is an independent tool and is not affiliated with, endorsed, or sponsored by any game developers or official publishers. Use at your own discretion.
            </p>
        </div>
      </footer>
    </div>
  );
}
