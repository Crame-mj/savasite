import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Users, 
  Flame, 
  ShieldAlert, 
  MessageSquare, 
  Key, 
  Award, 
  TrendingUp, 
  Sparkles, 
  Lock, 
  Unlock, 
  ArrowRight, 
  Send, 
  ChevronRight, 
  ThumbsUp, 
  Search, 
  Clock, 
  AlertTriangle,
  Info,
  Newspaper,
  BookOpen,
  UserCheck,
  SendIcon,
  Plus,
  Music,
  Volume2,
  VolumeX,
  Play,
  Pause
} from 'lucide-react';

import { CHARACTERS_DATA, GOSSIPS_DATA, WORLD_TABS_DATA, EXTERNAL_ARTICLES_DATA, ExternalArticle } from './data';
import { Character, Gossip } from './types';

// Import audio asset
import bgMusic from './assets/Sagevalley.wav';

// Import image assets processed by Vite's bundler
import heroBanner from './assets/images/hero_banner.png';
import charJulian from './assets/images/char_julian.png';
import charBreanna from './assets/images/char_breanna.png';
import charAlexei from './assets/images/char_alexei.png';
import charLexi from './assets/images/char_lexi.png';
import charAlex from './assets/images/char_alex.png';
import charMelanie from './assets/images/char_melanie.png';
import charNoah from './assets/images/char_noah.png';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'academy' | 'articles' | 'characters' | 'board'>('home');

  // Background Music State and Player Hook
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.2); // Default subtle volume 20%
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Instantiate background audio securely
    const audio = new Audio(bgMusic);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const attemptPlay = () => {
      audio.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.log("Autoplay blocked by browser. Awaiting user interaction.", err);
        });
    };

    // Attempt direct play
    attemptPlay();

    // Trigger audio playback as soon as user interacts with any element
    const handleFirstInteraction = () => {
      if (audio.paused) {
        attemptPlay();
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      audio.pause();
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  // Update volume dynamic updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Playback Toggle handlers
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error("Could not play audio asset:", err));
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };
  
  // Character dossiers states
  const [selectedCharId, setSelectedCharId] = useState<string>('julian');

  const [revealedSensitive, setRevealedSensitive] = useState<{ [key: string]: boolean }>({});
  const [revealedSecret, setRevealedSecret] = useState<{ [key: string]: boolean }>({});

  // Reset revealed spoilers when switching tabs
  useEffect(() => {
    setRevealedSensitive({});
    setRevealedSecret({});
  }, [activeTab]);

  // Gossip feed states
  const [gossips, setGossips] = useState<Gossip[]>(GOSSIPS_DATA);
  const [gossipSearch, setGossipSearch] = useState('');
  const [likedGossips, setLikedGossips] = useState<{ [key: string]: boolean }>({});
  const [showAddGossipModal, setShowAddGossipModal] = useState(false);
  const [newGossipContent, setNewGossipContent] = useState('');

  // Interactive DM Messenger State
  const [showDmModal, setShowDmModal] = useState(false);
  const [activeDmCharId, setActiveDmCharId] = useState<string>('julian');
  const [chatLog, setChatLog] = useState<{ sender: 'player' | 'character' | 'system'; text: string; time: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'warning' | 'info' | null }>({ message: '', type: null });

  // Selected External Article State (Modal for reading details)
  const [selectedArticle, setSelectedArticle] = useState<ExternalArticle | null>(null);

  // Map generated asset modules securely
  const avatarMap: { [key: string]: string } = {
    julian: charJulian,
    breanna: charBreanna,
    alexei: charAlexei,
    lexi: charLexi,
    alex: charAlex,
    melanie: charMelanie,
    noah: charNoah,
  };

  const selectedChar = CHARACTERS_DATA.find(c => c.id === selectedCharId) || CHARACTERS_DATA[0];
  const dmCharObj = CHARACTERS_DATA.find(c => c.id === activeDmCharId) || CHARACTERS_DATA[0];

  // Helper to trigger temporary HUD alerts
  const triggerNotification = (message: string, type: 'success' | 'warning' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: '', type: null });
    }, 4000);
  };

  // Open DM Messenger Modal
  const openDmWith = (charId: string) => {
    setActiveDmCharId(charId);
    setShowDmModal(true);
  };

  // Initialize teaser chat log when active DM character changes
  useEffect(() => {
    const char = CHARACTERS_DATA.find(c => c.id === activeDmCharId) || CHARACTERS_DATA[0];
    setChatLog([
      {
        sender: 'system',
        text: `${char.koreanName}과의 다이렉트 회선이 연결되었습니다.`,
        time: '21:00'
      },
      {
        sender: 'character',
        text: char.firstMessage || "안녕, 무슨 일이야? 나한테 관심이라도 있는거야?",
        time: '21:01'
      }
    ]);
  }, [activeDmCharId]);

  // Handle Dialog Choices in Messenger
  const handleTeaserChoice = (choiceKey: 'greet' | 'gossip' | 'rival' | 'interests') => {
    if (isTyping) return;

    let playerText = '';
    switch (choiceKey) {
      case 'greet':
        playerText = `${dmCharObj.koreanName}에게 일상적인 대화 걸기`;
        break;
      case 'gossip':
        playerText = `요즘 포럼에 나도는 학생 간 의혹에 대해 질문하기`;
        break;
      case 'rival':
        playerText = `괜히 무작정 나쁜 말 해보기`;
        break;
      case 'interests':
        playerText = `관심있는 것에 대해 묻기`;
        break;
    }

    // Add Player Message
    const newLogs = [...chatLog, { sender: 'player' as const, text: playerText, time: '21:02' }];
    setChatLog(newLogs);
    setIsTyping(true);

    // Calculate response
    const answer = dmCharObj.dialogueAnswers[choiceKey];
    let finalResponse = answer.response;

    setTimeout(() => {
      setChatLog(prev => [...prev, {
        sender: 'character' as const,
        text: finalResponse,
        time: '21:03'
      }]);
      setIsTyping(false);
    }, 1200);
  };

  // Handle Gossip Likes
  const handleLikeGossip = (id: string) => {
    if (likedGossips[id]) {
      setGossips(prev => prev.map(g => g.id === id ? { ...g, likes: g.likes - 1 } : g));
      setLikedGossips(prev => ({ ...prev, [id]: false }));
    } else {
      setGossips(prev => prev.map(g => g.id === id ? { ...g, likes: g.likes + 1, views: g.views + 1 } : g));
      setLikedGossips(prev => ({ ...prev, [id]: true }));
      triggerNotification('추천이 완료되었습니다.', 'success');
    }
  };

  // Add Gossip
  const handleAddGossip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGossipContent.trim()) return;

    const newGossip: Gossip = {
      id: `gossip-${Date.now()}`,
      content: newGossipContent,
      timestamp: '방금 전',
      views: 1,
      likes: 0,
      isHot: false,
      author: '익명 제보자'
    };

    setGossips([newGossip, ...gossips]);
    setNewGossipContent('');
    setShowAddGossipModal(false);
    triggerNotification('새로운 소문이 익명 서버에 전송되었습니다.', 'success');
  };

  // Filtered gossips list
  const filteredGossips = gossips.filter(g => 
    g.content.toLowerCase().includes(gossipSearch.toLowerCase()) ||
    g.author.toLowerCase().includes(gossipSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col selection:bg-emerald-100 selection:text-emerald-950">
      
      {/* Floating HUD System Alerts */}
      <AnimatePresence>
        {notification.message && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-md w-full px-4"
          >
            <div className={`p-4 rounded-2xl shadow-2xl border flex items-center gap-3 backdrop-blur-md ${
              notification.type === 'success' 
                ? 'bg-emerald-900/95 border-emerald-500/30 text-emerald-100 glow-emerald' 
                : notification.type === 'warning'
                ? 'bg-amber-900/95 border-amber-500/30 text-amber-100 glow-amber'
                : 'bg-slate-900/95 border-slate-500/30 text-slate-100'
            }`}>
              <Sparkles className="w-5 h-5 flex-shrink-0 animate-pulse text-amber-300" />
              <p className="text-sm font-medium">{notification.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Luxury Gilded Header */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center shadow-lg">
              <span className="font-display font-bold text-white tracking-widest text-lg">SV</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-slate-950 text-xl tracking-wider uppercase">SAGE VALLEY</h1>
              <span className="text-[10px] font-mono font-medium tracking-widest text-emerald-600 block -mt-1 uppercase">Campus Drama Novel</span>
            </div>
          </div>

          {/* Right Section: Navigation and BGM Controls */}
          <div className="flex items-center gap-4">
            {/* Nav Tabs */}
            <nav className="hidden md:flex items-center gap-1">
              <button 
                onClick={() => setActiveTab('home')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                  activeTab === 'home' 
                    ? 'bg-slate-950 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                홈
              </button>
              <button 
                onClick={() => setActiveTab('academy')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                  activeTab === 'academy' 
                    ? 'bg-slate-950 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                학교 소개
              </button>
              <button 
                onClick={() => setActiveTab('articles')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                  activeTab === 'articles' 
                    ? 'bg-slate-950 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                소식지
              </button>
              <button 
                onClick={() => setActiveTab('characters')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                  activeTab === 'characters' 
                    ? 'bg-slate-950 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                인명록
              </button>
              <button 
                onClick={() => setActiveTab('board')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                  activeTab === 'board' 
                    ? 'bg-slate-950 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                포럼
              </button>
            </nav>

            {/* BGM Audio Controller Widget */}
            <div className="flex items-center gap-2 bg-slate-100/80 hover:bg-slate-100 border border-slate-200/50 px-3 py-1.5 rounded-full shadow-sm hover:border-slate-300/80 transition-all">
              {/* Music playing animation visualizer */}
              <div className="flex items-end gap-0.5 h-3.5 px-1">
                <span className={`w-0.5 rounded-full bg-emerald-600 transition-all ${isPlaying ? 'h-3 animate-pulse' : 'h-1.5'}`} style={{ animationDuration: '0.8s' }}></span>
                <span className={`w-0.5 rounded-full bg-emerald-600 transition-all ${isPlaying ? 'h-4 animate-pulse' : 'h-2'}`} style={{ animationDuration: '0.5s' }}></span>
                <span className={`w-0.5 rounded-full bg-emerald-600 transition-all ${isPlaying ? 'h-2.5 animate-pulse' : 'h-1'}`} style={{ animationDuration: '1s' }}></span>
              </div>
              
              {/* Play / Pause Toggle Button */}
              <button 
                onClick={togglePlay}
                className="w-7 h-7 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-800 active:scale-95 transition-all shadow-md cursor-pointer"
                title={isPlaying ? "배경음악 일시정지" : "배경음악 재생"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-white" /> : <Play className="w-3.5 h-3.5 text-white fill-current ml-0.5" />}
              </button>

              {/* Mute Toggle Button */}
              <button
                onClick={toggleMute}
                className="text-slate-500 hover:text-slate-800 transition-colors p-1"
                title={isMuted ? "음소거 해제" : "음소거"}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-slate-700" />}
              </button>

              {/* Volume Range Slider */}
              <div className="hidden sm:flex items-center gap-1.5 w-16 md:w-20">
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const newVol = parseFloat(e.target.value);
                    setVolume(newVol);
                    if (isMuted) setIsMuted(false);
                  }}
                  className="w-full h-1 bg-slate-200 hover:bg-slate-300 rounded-lg appearance-none cursor-pointer accent-slate-950"
                />
              </div>

              {/* Music Info Label */}
              <span className="hidden lg:inline text-[9px] font-mono font-bold text-slate-500 tracking-wider pr-1">
                BGM: SAGE VALLEY
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* Mobile Sticky Navigation Tabs */}
      <div className="md:hidden sticky top-[73px] z-30 bg-white border-b border-slate-200 flex p-1.5 gap-1 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'home' ? 'bg-slate-950 text-white' : 'text-slate-600'}`}
        >
          홈
        </button>
        <button 
          onClick={() => setActiveTab('academy')}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'academy' ? 'bg-slate-950 text-white' : 'text-slate-600'}`}
        >
          학교 소개
        </button>
        <button 
          onClick={() => setActiveTab('articles')}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'articles' ? 'bg-slate-950 text-white' : 'text-slate-600'}`}
        >
          소식지
        </button>
        <button 
          onClick={() => setActiveTab('characters')}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'characters' ? 'bg-slate-950 text-white' : 'text-slate-600'}`}
        >
          인명록
        </button>
        <button 
          onClick={() => setActiveTab('board')}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'board' ? 'bg-slate-950 text-white' : 'text-slate-600'}`}
        >
          포럼
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* TAB 1: HOME SCREEN (홈 화면) */}
        {activeTab === 'home' && (
          <div className="space-y-16 pb-24">
            
            {/* Cinematic Hero Section */}
            <section className="relative h-[550px] w-full bg-slate-950 overflow-hidden flex items-center">
              <div className="absolute inset-0 z-0">
                <img 
                  src={heroBanner} 
                  alt="Sage Valley College Front Yard" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center opacity-70 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>
                <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-50 to-transparent"></div>
              </div>

              <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >

                  <h2 className="font-display text-4xl sm:text-6xl font-black text-white leading-tight uppercase tracking-tight">
                    Sage Valley <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-300">
                      College
                    </span>
                  </h2>

                  <p className="text-slate-200 text-lg sm:text-xl font-light leading-relaxed max-w-lg">
                    화창한 햇살이 내려앉는 북동부 최고의 명문 교육기관. <br />
                    엄선된 이들만 누리는 정원 속에서, <br />
                    <span className="text-amber-300 font-medium">우두머리가 되던지, 그저 살아남아보세요.</span>
                  </p>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => setActiveTab('characters')}
                      className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all flex items-center gap-2 group text-sm"
                    >
                      학생 인명록 열람
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('academy')}
                      className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-bold rounded-xl transition-all text-sm"
                    >
                      칼리지 투어
                    </button>
                  </div>
                </motion.div>

                {/* Game Interface Pitch Panel */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="hidden lg:block bg-slate-900/95 border border-slate-700/50 p-6 rounded-2xl shadow-2xl backdrop-blur-md"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      <span className="font-mono text-xs text-emerald-400">DECISION_STATE: OK</span>
                    </div>
                    <span className="text-xs font-mono text-slate-400">CAMPUS_SYSTEM_RULE</span>
                  </div>

                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">Interactive DM Simulator</h4>
                        <p className="text-xs text-slate-400 mt-1">인명록에서 각 주요 학생 카드를 열어 ‘DM 보내기’를 작동해 보세요.</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                        <Flame className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">SV-FORUM Speculations</h4>
                        <p className="text-xs text-slate-400 mt-1">교내 학생들만 접근 가능한 포럼에서 화제의 가십을 찾아보세요.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

          </div>
        )}

        {/* TAB 2: SCHOOL INTRODUCTION (학교 소개) */}
        {activeTab === 'academy' && (
          <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
            
            <div className="border-b border-slate-200 pb-6 space-y-2">
              <span className="text-xs font-mono font-bold text-emerald-600 uppercase">ABOUT COLLEGE</span>
              <h2 className="text-3xl font-display font-bold text-slate-900">세이지 밸리는</h2>
              <p className="text-slate-500 text-sm">세이지 밸리 칼리지에 대해 소개합니다.</p>
            </div>

            {/* Lore Cards List */}
            <div className="space-y-8">
              {WORLD_TABS_DATA.map((tab, idx) => (
                <div 
                  key={tab.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                >
                  {/* Content text */}
                  <div className="p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">{tab.subtitle}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-950">{tab.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{tab.description}</p>
                    </div>

                    {tab.details && tab.details.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                        {tab.details.map((detail, dIdx) => (
                          <div key={dIdx} className="space-y-1">
                            <span className="text-xs font-bold text-slate-800 block">{detail.label}</span>
                            <span className="text-xs text-slate-500 leading-normal">{detail.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 3: EXTERNAL NEWS ARTICLES (학교 관련 외부 기사) */}
        {activeTab === 'articles' && (
          <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
            
            <div className="border-b border-slate-200 pb-6 space-y-2">
              <span className="text-xs font-mono font-bold text-emerald-600 uppercase">SAGE NEWS</span>
              <h2 className="text-3xl font-display font-bold text-slate-900">학교 소식</h2>
              <p className="text-slate-500 text-sm">세이지 밸리 칼리지에 대한 교내외 소식을 알립니다.</p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EXTERNAL_ARTICLES_DATA.map((article) => (
                <div 
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-bold">
                        {article.source}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {article.date}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-emerald-600 tracking-wider font-bold block uppercase">{article.category}</span>
                      <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-emerald-700 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono">{article.readTime}</span>
                    <span className="font-semibold text-slate-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      보도 열람 <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Article Detail Overlay Modal */}
            <AnimatePresence>
              {selectedArticle && (
                <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 border border-slate-200 shadow-2xl overflow-y-auto max-h-[85vh]"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono bg-slate-150 text-slate-700 px-3 py-1 rounded-md font-bold">
                          {selectedArticle.source}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{selectedArticle.date}</span>
                      </div>
                      <button 
                        onClick={() => setSelectedArticle(null)}
                        className="text-slate-400 hover:text-slate-600 text-sm font-mono font-semibold"
                      >
                        [닫기]
                      </button>
                    </div>

                    <div className="space-y-4">
                      <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                        {selectedArticle.category} REPORT
                      </span>
                      <h3 className="text-2xl font-bold text-slate-950 leading-tight">
                        {selectedArticle.title}
                      </h3>
                      
                      <div className="bg-slate-50 p-4 border-l-4 border-emerald-500 text-xs italic text-slate-600 leading-relaxed rounded-r-xl">
                        "본 자료는 게임 내 세이지 밸리 기획 시나리오의 세계관 몰입을 위해 발췌 가공된 기사형 데이터 원문입니다."
                      </div>

                      <div className="text-sm text-slate-700 leading-relaxed space-y-4 pt-2">
                        {selectedArticle.contentParagraphs && selectedArticle.contentParagraphs.length > 0 ? (
                          selectedArticle.contentParagraphs.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))
                        ) : (
                          <p>{selectedArticle.excerpt}</p>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-5 flex items-center justify-between text-xs text-slate-400">
                      <span>스크랩 기사 고유번호: ART-{selectedArticle.id.toUpperCase()}</span>
                      <button 
                        onClick={() => setSelectedArticle(null)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-all"
                      >
                        열람 완료
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

        {/* TAB 4: ROSTER & DM MESSENGER (인명록) */}
        {activeTab === 'characters' && (
          <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
            
            <div className="border-b border-slate-200 pb-6 space-y-2">
              <span className="text-xs font-mono font-bold text-emerald-600 uppercase">STUDENT PROFILE ARCHIVE</span>
              <h2 className="text-3xl font-display font-bold text-slate-900">학내 주요 학생 인명록</h2>
              <p className="text-slate-500 text-sm">세이지 밸리 칼리지를 주도하는 인물들의 정식 학적부와 개인 기록 파일입니다. 마우스를 올려 <strong>민감성 정보</strong>와 <strong>비밀 정보</strong>를 열람해 보세요.</p>
            </div>

            {/* Split layout: Selector grid and detailed view */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Left Selector Sidebar */}
              <div className="space-y-3">
                {CHARACTERS_DATA.map((char) => {
                  const isSelected = selectedCharId === char.id;
                  return (
                    <button 
                      key={char.id}
                      onClick={() => setSelectedCharId(char.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                        isSelected 
                          ? 'border-slate-950 bg-slate-950 text-white shadow-lg shadow-slate-950/10' 
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                        <img 
                          src={avatarMap[char.id] || char.avatarUrl} 
                          alt={char.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className={`text-[10px] font-mono tracking-widest uppercase block ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`}>
                          {char.role.split('/')[0]}
                        </span>
                        <h4 className="text-sm font-bold truncate">{char.koreanName}</h4>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[9px] text-slate-400 font-mono">
                            {char.mbti} • {char.ageAndGrade.split(' / ')[0]}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Character Details & DM Card */}
              <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm">
                
                {/* Visual Header */}
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-36 h-48 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0 relative">
                    <img 
                      src={avatarMap[selectedChar.id] || selectedChar.avatarUrl} 
                      alt={selectedChar.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-4 flex-grow">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider">정식 학적 기록부</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span className="text-[10px] font-mono text-slate-400">ID: SV-{selectedChar.id.toUpperCase()}</span>
                      </div>
                      <h3 className="text-2xl font-display font-bold text-slate-900">{selectedChar.koreanName} <span className="text-slate-400 text-sm font-sans font-normal ml-1">({selectedChar.name})</span></h3>
                      <p className="text-slate-500 text-xs font-semibold mt-1">{selectedChar.role}</p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 italic text-slate-700 text-xs sm:text-sm leading-relaxed relative">
                      <p className="relative z-10 pl-2">“{selectedChar.quote}”</p>
                    </div>
                  </div>
                </div>

                {/* Info Attributes Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-b border-slate-100 py-6">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">나이 및 학년</span>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{selectedChar.ageAndGrade}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">MBTI</span>
                    <p className="text-sm font-bold text-slate-800 mt-1">{selectedChar.mbti}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">신체정보</span>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{selectedChar.physicalInfo}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">누적 학기 평점</span>
                    <p className="text-sm font-bold text-slate-800 mt-1">{selectedChar.gpa}</p>
                  </div>
                </div>

                {/* Academic/Major block */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase">전공</h4>
                  <p className="text-sm text-slate-800 font-medium bg-slate-50/50 p-3.5 rounded-xl border border-slate-100">{selectedChar.department}</p>
                </div>

                {/* Personality */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase">인물 성향 진단서</h4>
                  <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-100">{selectedChar.personality}</p>
                </div>

                {/* Sensitive & Secret Info Spoilers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Sensitive Info Block */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase">민감성 정보</span>
                      {!revealedSensitive[selectedChar.id] && (
                        <span className="bg-red-500/10 text-red-600 border border-red-500/20 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono">SENSITIVE</span>
                      )}
                    </div>
                    
                    <div 
                      onClick={() => setRevealedSensitive(prev => ({ ...prev, [selectedChar.id]: true }))}
                      className="relative cursor-pointer group rounded-xl overflow-hidden"
                    >
                      <div className={`p-4 rounded-xl border transition-all duration-350 min-h-[100px] flex items-center ${
                        revealedSensitive[selectedChar.id] 
                          ? 'bg-red-50/20 border-red-100 text-slate-800' 
                          : 'bg-slate-100/60 border-slate-200 text-transparent select-none'
                      }`}>
                        <p className={`text-xs sm:text-sm leading-relaxed ${revealedSensitive[selectedChar.id] ? 'text-slate-700' : 'filter blur-md select-none pointer-events-none'}`}>
                          {selectedChar.sensitiveInfo}
                        </p>
                      </div>

                      {!revealedSensitive[selectedChar.id] && (
                        <div className="absolute inset-0 bg-slate-950/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-slate-900 text-white border border-slate-800 p-3 rounded-xl text-xs font-semibold text-center shadow-2xl">
                            <div>⚠️ 스포일러 주의, 정말 열람하시겠습니까?</div>
                            <span className="block text-[10px] text-emerald-400 font-mono mt-1 font-bold">클릭하여 민감 정보 열람</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Secret Info Block */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase">비밀 정보</span>
                      {!revealedSecret[selectedChar.id] && (
                        <span className="bg-amber-500/10 text-amber-700 border border-amber-500/20 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono">SECRET</span>
                      )}
                    </div>
                    
                    <div 
                      onClick={() => setRevealedSecret(prev => ({ ...prev, [selectedChar.id]: true }))}
                      className="relative cursor-pointer group rounded-xl overflow-hidden"
                    >
                      <div className={`p-4 rounded-xl border transition-all duration-350 min-h-[100px] flex items-center ${
                        revealedSecret[selectedChar.id] 
                          ? 'bg-amber-50/25 border-amber-100 text-slate-800' 
                          : 'bg-slate-100/60 border-slate-200 text-transparent select-none'
                      }`}>
                        <p className={`text-xs sm:text-sm leading-relaxed ${revealedSecret[selectedChar.id] ? 'text-slate-700' : 'filter blur-md select-none pointer-events-none'}`}>
                          {selectedChar.secretInfo}
                        </p>
                      </div>

                      {!revealedSecret[selectedChar.id] && (
                        <div className="absolute inset-0 bg-slate-950/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-slate-900 text-white border border-slate-800 p-3 rounded-xl text-xs font-semibold text-center shadow-2xl">
                            <div>⚠️ 스포일러 주의, 정말 열람하시겠습니까?</div>
                            <span className="block text-[10px] text-amber-400 font-mono mt-1 font-bold">클릭하여 비밀 정보 열람</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {/* Direct Action DM button */}
                <div className="flex items-center justify-end pt-4 border-t border-slate-100">
                  <button 
                    onClick={() => openDmWith(selectedChar.id)}
                    className="px-5 py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md shadow-slate-950/10"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {selectedChar.koreanName}에게 DM 보내기
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* TAB 5: ANONYMOUS BOARD (익명 게시판) */}
        {activeTab === 'board' && (
          <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
            
            <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-600 uppercase">SV-FORUM</span>
                <h2 className="text-3xl font-display font-bold text-slate-900">교내 익명 커뮤니티</h2>
                <p className="text-slate-500 text-sm">바르고 고운 말을 사용합시다.</p>
              </div>

            </div>

            {/* Gossip Feed List */}
            <div className="space-y-6">
              
              {/* Search Bar */}
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="게시글 검색..."
                  value={gossipSearch}
                  onChange={(e) => setGossipSearch(e.target.value)}
                  className="w-full bg-white border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div className="space-y-4">
                {filteredGossips.length > 0 ? (
                  filteredGossips.map((gossip) => (
                    <div 
                      key={gossip.id}
                      className={`p-5 sm:p-6 rounded-2xl bg-white border transition-all ${
                        gossip.isHot 
                          ? 'border-amber-200 bg-amber-50/10 glow-amber' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="font-mono text-slate-500 font-bold">{gossip.author}</span>
                          {gossip.isHot && (
                            <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase font-mono">TRENDING RUMOR</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-slate-400 font-mono">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{gossip.timestamp}</span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-800 leading-relaxed font-semibold mb-4">{gossip.content}</p>

                      <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                          <span>조회 {gossip.views}회</span>
                        </div>

                        <button 
                          onClick={() => handleLikeGossip(gossip.id)}
                          className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold font-mono transition-all ${
                            likedGossips[gossip.id] 
                              ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-200' 
                              : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{likedGossips[gossip.id] ? '추천 완료' : '추천'} ({gossip.likes})</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl text-slate-400 text-sm">
                    일치하는 정보가 존재하지 않습니다.
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200/80 py-8 text-center text-xs text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto px-6 space-y-2">
          <p className="font-display font-bold text-slate-700 tracking-wider">SAGE VALLEY COLLEGE</p>
          <p>© Complex Academy Project. All Rights Reserved. Designed with absolute precision and luxury.</p>
        </div>
      </footer>

      {/* DM MESSENGER MODAL OVERLAY */}
      <AnimatePresence>
        {showDmModal && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="bg-slate-950 text-white rounded-3xl max-w-lg w-full h-[650px] flex flex-col overflow-hidden shadow-2xl border border-slate-800 glow-emerald"
            >
              {/* Header */}
              <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-800 border border-emerald-500/30 flex-shrink-0">
                    <img src={avatarMap[dmCharObj.id] || dmCharObj.avatarUrl} alt={dmCharObj.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-slate-100">{dmCharObj.koreanName}</h3>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 block">SV Encrypted Channel</span>
                  </div>
                </div>

                <button 
                  onClick={() => setShowDmModal(false)}
                  className="text-slate-400 hover:text-slate-200 text-sm font-mono font-bold"
                >
                  [DISCONNECT]
                </button>
              </div>

              {/* Chat log window */}
              <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-950/40">
                {chatLog.map((log, idx) => {
                  if (log.sender === 'system') {
                    return (
                      <div key={idx} className="text-center">
                        <span className="inline-block bg-slate-900 px-3 py-1.5 rounded-lg text-[10px] text-slate-400 border border-slate-800 font-mono">
                          {log.text}
                        </span>
                      </div>
                    );
                  }

                  const isPlayer = log.sender === 'player';
                  return (
                    <div key={idx} className={`flex ${isPlayer ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                        isPlayer 
                          ? 'bg-emerald-600 text-white rounded-tr-none' 
                          : 'bg-slate-900 text-slate-100 rounded-tl-none border border-slate-800'
                      }`}>
                        <p>{log.text}</p>
                        <span className="text-[9px] text-slate-400 font-mono block mt-1 text-right">
                          {log.time}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-900 rounded-2xl rounded-tl-none p-3 border border-slate-800 text-xs text-slate-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      <span className="font-mono text-[10px] ml-1">{dmCharObj.koreanName} 입력 중...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Dialog Strategy Selection choices */}
              <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-3">
                <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest px-1">
                  뭐라고 보낼까?
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button 
                    disabled={isTyping}
                    onClick={() => handleTeaserChoice('greet')}
                    className="p-2.5 bg-slate-950 hover:bg-slate-800 rounded-xl border border-slate-800 text-left hover:border-slate-700 text-xs font-semibold text-slate-200 transition-all disabled:opacity-50"
                  >
                    💬 일상 대화 나누기
                  </button>
                  <button 
                    disabled={isTyping}
                    onClick={() => handleTeaserChoice('gossip')}
                    className="p-2.5 bg-slate-950 hover:bg-slate-800 rounded-xl border border-slate-800 text-left hover:border-slate-700 text-xs font-semibold text-slate-200 transition-all disabled:opacity-50"
                  >
                    🔥 SV-Forum 소문 묻기
                  </button>
                  <button 
                    disabled={isTyping}
                    onClick={() => handleTeaserChoice('rival')}
                    className="p-2.5 bg-slate-950 hover:bg-slate-800 rounded-xl border border-slate-800 text-left hover:border-slate-700 text-xs font-semibold text-slate-200 transition-all disabled:opacity-50"
                  >
                    ⚔️ 시비 걸기
                  </button>
                  <button 
                    disabled={isTyping}
                    onClick={() => handleTeaserChoice('interests')}
                    className="p-2.5 bg-slate-950 hover:bg-slate-800 rounded-xl border border-slate-800 text-left hover:border-slate-700 text-xs font-semibold text-slate-200 transition-all disabled:opacity-50"
                  >
                    💡 관심사 및 학업 질문
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GOSSIP CREATION MODAL OVERLAY */}
      <AnimatePresence>
        {showAddGossipModal && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 border border-slate-200 shadow-2xl text-slate-900"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 font-display">SV-Leak 새로운 소문 전송</h3>
                <button 
                  onClick={() => setShowAddGossipModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-bold font-mono"
                >
                  [닫기]
                </button>
              </div>

              <form onSubmit={handleAddGossip} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">암호화 폭로 내용 작성</label>
                  <textarea 
                    rows={4}
                    placeholder="예: '학생회 비밀 금고에 보관된 대외비 비자금 파일의 정황이 포착됨...'"
                    value={newGossipContent}
                    onChange={(e) => setNewGossipContent(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-4 text-sm focus:outline-none focus:border-slate-400"
                    maxLength={180}
                    required
                  ></textarea>
                </div>

                <div className="flex items-center gap-2.5 bg-amber-50 p-3 rounded-lg text-[11px] text-amber-800 leading-relaxed border border-amber-100">
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>정보 전송 시, 데이터의 가쉽성이 실시간 가중되어 칼리지 보드 전역에 팩트 체크를 위한 여론 형성이 시작됩니다.</span>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider"
                >
                  SV-Leak 보안 회선에 암호화 송출
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
