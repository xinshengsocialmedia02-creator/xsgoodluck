/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, X, Info, Shield, Compass, Zap, Coins, Loader2, Volume2, VolumeX } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { fortunes, Fortune } from './data/fortunes';

// --- Gemini Setup ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// --- Components ---

const LuckDetail = ({ label, score, text, icon: Icon, color }: { label: string; score: number; text: string; icon: any; color: string }) => (
  <section className="bg-white/40 p-2.5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
    <div className="flex items-center justify-between mb-1">
      <div className="flex items-center gap-1">
        <Icon size={12} className={color} />
        <h4 className="text-[10px] font-serif font-black uppercase tracking-widest text-[#8b0000]/80 whitespace-nowrap">【{label}運】</h4>
      </div>
      <div className="flex gap-0.5">
        {[...Array(3)].map((_, i) => (
          <span key={i} className={`text-[9px] ${i < score ? color : 'text-[#8b0000]/10'}`}>
            ★
          </span>
        ))}
      </div>
    </div>
    <p className="text-[9px] font-serif leading-tight text-black/70 line-clamp-3">
      {text}
    </p>
  </section>
);

const FortuneSlip = ({ fortune, onClose, isGenerating }: { fortune: Fortune; onClose: () => void; isGenerating: boolean }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-sm bg-[#fdfcf0] border-[8px] border-[#8b0000] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
        style={{ maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Fixed at top right */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-4 right-4 z-50 p-2 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-all active:scale-90 shadow-sm border border-gray-100"
          aria-label="關閉"
        >
          <X size={20} className="text-[#8b0000]" />
        </button>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 relative">
          {/* Elegant Background pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#8b0000 1px, transparent 0)', backgroundSize: '20px 20px' }} />
          
          <div className="flex flex-col items-center text-black relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-6 bg-[#8b0000]/30" />
              <span className="text-xs font-serif font-bold tracking-[0.3em] text-[#8b0000]">歲月靈籤</span>
              <div className="h-px w-6 bg-[#8b0000]/30" />
            </div>

            <div className="flex flex-col items-center mb-4">
              <div className="bg-[#8b0000] text-white px-6 py-1.5 rounded-xl shadow-md mb-1">
                <span className="text-3xl font-serif font-black tracking-widest">{fortune.luck}</span>
              </div>
              <h3 className="text-lg font-serif font-black text-[#8b0000]">{fortune.title}</h3>
            </div>

            <div className="w-full space-y-4">
              <section className="text-center italic">
                <p className="text-sm font-serif leading-relaxed text-black bg-white/60 p-4 rounded-xl border border-[#8b0000]/10 shadow-inner">
                  「{fortune.poetry}」
                </p>
              </section>

              <div className="grid grid-cols-2 gap-2.5">
                <LuckDetail label="整體" score={fortune.scores.overall.stars} text={fortune.scores.overall.text} icon={Shield} color="text-red-600" />
                <LuckDetail label="愛情" score={fortune.scores.love.stars} text={fortune.scores.love.text} icon={Compass} color="text-pink-600" />
                <LuckDetail label="事業" score={fortune.scores.career.stars} text={fortune.scores.career.text} icon={Zap} color="text-blue-600" />
                <LuckDetail label="財富" score={fortune.scores.wealth.stars} text={fortune.scores.wealth.text} icon={Coins} color="text-yellow-600" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-gray-50 p-2 rounded-lg border border-gray-100 flex flex-col items-center justify-center">
                  <span className="text-[8px] font-serif font-bold text-[#8b0000]/40 mb-0.5">貴人星座</span>
                  <span className="text-[10px] font-serif font-black text-[#8b0000]">{fortune.nobleZodiac}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg border border-gray-100 flex flex-col items-center justify-center">
                  <span className="text-[8px] font-serif font-bold text-[#8b0000]/40 mb-0.5">幸運數字</span>
                  <span className="text-xs font-serif font-black text-[#8b0000]">{fortune.luckyNumber}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg border border-gray-100 flex flex-col items-center justify-center">
                  <span className="text-[8px] font-serif font-bold text-[#8b0000]/40 mb-0.5">幸運顏色</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full border border-white shadow-sm" style={{ backgroundColor: fortune.luckyColor.hex }} />
                    <span className="text-[9px] font-serif font-black text-black">{fortune.luckyColor.name}</span>
                  </div>
                </div>
              </div>

              {isGenerating ? (
                <section className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/50 animate-pulse flex flex-col gap-2">
                  <div className="h-2 w-20 bg-emerald-200 rounded" />
                  <div className="h-3 w-full bg-emerald-100 rounded" />
                  <div className="h-3 w-2/3 bg-emerald-100 rounded" />
                </section>
              ) : fortune.dailyAction && (
                <section className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-100">
                  <h4 className="text-[10px] font-serif font-black uppercase tracking-widest text-emerald-600 mb-1 flex items-center gap-1">
                    <Sparkles size={10} />
                    今日微行動
                  </h4>
                  <p className="text-[11px] font-serif leading-tight text-emerald-800 font-medium">
                    {fortune.dailyAction}
                  </p>
                </section>
              )}

              {isGenerating ? (
                <section className="bg-gray-50/50 p-4 rounded-xl border border-gray-100/50 animate-pulse flex flex-col gap-2">
                  <div className="h-2 w-16 bg-gray-200 rounded" />
                  <div className="h-3 w-full bg-gray-100 rounded" />
                </section>
              ) : (
                <section className="bg-[#8b0000]/5 p-3.5 rounded-xl border border-[#8b0000]/10">
                  <h4 className="text-[10px] font-serif font-black uppercase tracking-widest text-[#8b0000] mb-1">今日指引</h4>
                  <p className="text-[11px] font-serif leading-tight text-black/80 italic">
                    {fortune.advice}
                  </p>
                </section>
              )}

              <button 
                disabled={isGenerating}
                onClick={async () => {
                  const text = `我在靈籤占卜抽到了【${fortune.luck} - ${fortune.title}】！今日指引：${fortune.advice}`;
                  if (navigator.share) {
                    try {
                      await navigator.share({ title: '靈籤占卜', text, url: window.location.href });
                    } catch (error: any) {
                      if (error.name !== 'AbortError') {
                        navigator.clipboard.writeText(text);
                        alert('已複製占卜結果，快去分享吧！');
                      }
                    }
                  } else {
                    navigator.clipboard.writeText(text);
                    alert('已複製占卜結果，快去分享吧！');
                  }
                }}
                className={`w-full py-3 ${isGenerating ? 'bg-gray-300' : 'bg-[#8b0000]'} text-white rounded-xl font-serif font-bold text-sm shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2`}
              >
                {isGenerating ? <Loader2 size={16} className="animate-spin" /> : null}
                {isGenerating ? '正在解析天機...' : '分享今日好運'}
              </button>
            </div>

            {/* Removed decorative text */}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [isShaking, setIsShaking] = useState(false);
  const [currentFortune, setCurrentFortune] = useState<Fortune | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);
  const [hasDrawnToday, setHasDrawnToday] = useState(false);
  const [todayLuck, setTodayLuck] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const shakeSfxRef = useRef<HTMLAudioElement | null>(null);
  const paperSfxRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio
  useEffect(() => {
    const bgm = new Audio('https://assets.mixkit.co/music/preview/mixkit-zen-meditation-146.mp3');
    bgm.loop = true;
    bgm.volume = 0.2;
    bgmRef.current = bgm;

    const shake = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-wooden-sticks-clatter-2538.mp3');
    shake.loop = true;
    shake.volume = 0.4;
    shakeSfxRef.current = shake;

    const paper = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-paper-unfolding-rattle-2483.mp3');
    paper.volume = 0.5;
    paperSfxRef.current = paper;

    // Preload audio files
    bgm.load();
    shake.load();
    paper.load();

    return () => {
      bgm.pause();
      shake.pause();
      paper.pause();
    };
  }, []);

  const playBGM = useCallback(() => {
    if (bgmRef.current && bgmRef.current.paused && !isMuted) {
      bgmRef.current.play().catch((e) => {
        console.warn("BGM play blocked or failed:", e);
      });
    }
  }, [isMuted]);

  // Handle Mute
  useEffect(() => {
    if (bgmRef.current) bgmRef.current.muted = isMuted;
    if (shakeSfxRef.current) shakeSfxRef.current.muted = isMuted;
    if (paperSfxRef.current) paperSfxRef.current.muted = isMuted;
  }, [isMuted]);

  // Handle Shaking Sound
  useEffect(() => {
    if (isShaking && !isMuted) {
      shakeSfxRef.current?.play().catch(() => {});
    } else {
      shakeSfxRef.current?.pause();
      if (shakeSfxRef.current) shakeSfxRef.current.currentTime = 0;
    }
  }, [isShaking, isMuted]);

  // Handle Paper Sound
  useEffect(() => {
    if (currentFortune && !isMuted) {
      paperSfxRef.current?.play().catch(() => {});
    }
  }, [currentFortune, isMuted]);

  const lastShakeTime = useRef(0);
  const shakeThreshold = 15; 

  // Load streak from localStorage
  useEffect(() => {
    const savedStreak = localStorage.getItem('fortune_streak');
    const lastDrawDate = localStorage.getItem('last_draw_date');
    const today = new Date().toLocaleDateString();

    if (savedStreak) {
      if (lastDrawDate === today) {
        setStreak(parseInt(savedStreak));
        setHasDrawnToday(true);
        const savedLuck = localStorage.getItem('today_luck');
        if (savedLuck) setTodayLuck(savedLuck);
      } else {
        // Check if it was yesterday
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastDrawDate === yesterday.toLocaleDateString()) {
          setStreak(parseInt(savedStreak));
        } else {
          setStreak(0);
        }
      }
    }
  }, []);

  const updateStreak = (luck: string) => {
    const today = new Date().toLocaleDateString();
    const lastDrawDate = localStorage.getItem('last_draw_date');
    
    if (lastDrawDate !== today) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setHasDrawnToday(true);
      setTodayLuck(luck);
      localStorage.setItem('fortune_streak', newStreak.toString());
      localStorage.setItem('last_draw_date', today);
      localStorage.setItem('today_luck', luck);
    }
  };

  const generateDailyInsight = async (fortune: Fortune) => {
    if (!GEMINI_API_KEY) return fortune;

    setIsGenerating(true);
    
    // Ensure BGM is playing
    playBGM();

    try {
      const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `極簡占卜師。籤：【${fortune.luck} - ${fortune.title}】。
        JSON格式：
        {
          "overall": { "stars": 1-3, "text": "10字內建議" },
          "love": { "stars": 1-3, "text": "10字內建議" },
          "career": { "stars": 1-3, "text": "10字內建議" },
          "wealth": { "stars": 1-3, "text": "10字內建議" },
          "dailyAction": "8字內行動"
        }`,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = JSON.parse(response.text);
      return {
        ...fortune,
        scores: {
          overall: result.overall,
          love: result.love,
          career: result.career,
          wealth: result.wealth
        },
        dailyAction: result.dailyAction
      };
    } catch (error) {
      console.error('Gemini generation failed:', error);
      return fortune; // Fallback to static data
    } finally {
      setIsGenerating(false);
    }
  };

  const drawFortune = useCallback(async () => {
    // Temporarily disabled daily limit for testing
    // if (currentFortune) return;
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const selectedFortune = fortunes[randomIndex];
    setCurrentFortune(selectedFortune);
    setIsShaking(false);

    // Start generating daily insight
    const updatedFortune = await generateDailyInsight(selectedFortune);
    setCurrentFortune(updatedFortune);
    updateStreak(selectedFortune.luck);
  }, [streak]); // Removed currentFortune from dependency to allow re-drawing

  useEffect(() => {
    const handleMotion = (event: DeviceMotionEvent) => {
      if (currentFortune) return;
      
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;

      const totalAcc = Math.sqrt((acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2);
      const now = Date.now();

      if (totalAcc > shakeThreshold && now - lastShakeTime.current > 800) {
        setIsShaking(true);
        lastShakeTime.current = now;

        setTimeout(() => {
          drawFortune();
        }, 1200);
      }
    };

    if (permissionGranted) {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [permissionGranted, drawFortune, currentFortune]);

  const requestPermission = async () => {
    playBGM(); // Trigger audio on interaction
    if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      try {
        const response = await (DeviceMotionEvent as any).requestPermission();
        setPermissionGranted(response === 'granted');
      } catch (error) {
        console.error('Permission request failed', error);
        setPermissionGranted(false);
      }
    } else {
      setPermissionGranted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f2] text-black font-sans overflow-hidden flex flex-col items-center justify-start pt-56 p-6">
      {/* Mute Toggle */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 right-6 z-50 p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/10 text-[#8b0000] hover:bg-white/40 transition-all active:scale-90 shadow-sm"
        aria-label={isMuted ? "取消靜音" : "靜音"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#8b0000 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <header className="fixed top-0 left-0 right-0 text-center z-30 bg-[#f8f5f2]/90 backdrop-blur-md pt-12 pb-6 shadow-sm">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-1"
        >
          <h1 className="text-4xl font-serif font-black tracking-[0.5em] text-[#8b0000] uppercase">
            靈籤占卜
          </h1>
        </motion.div>
        <div className="flex flex-col items-center gap-2">
          {/* Removed instructional text */}
          <div className="flex items-center gap-2">
            {streak > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#8b0000]/10 px-3 py-1 rounded-full border border-[#8b0000]/20 flex items-center gap-1.5"
              >
                <Sparkles size={12} className="text-[#8b0000]" />
                <span className="text-[10px] font-serif font-black text-[#8b0000]">連續占卜 {streak} 天</span>
              </motion.div>
            )}
            {hasDrawnToday && todayLuck && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 flex items-center gap-1.5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-serif font-black text-emerald-600">今日運勢：{todayLuck}</span>
              </motion.div>
            )}
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <div className="relative flex flex-col items-center justify-center w-full max-w-md mt-20">
        <div className="relative w-64 h-80">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: currentFortune ? 0.3 : 1, 
              scale: currentFortune ? 0.9 : 1,
              y: isShaking ? [0, -8, 8, -8, 8, 0] : 0,
              rotate: isShaking ? [0, -0.5, 0.5, -0.5, 0.5, 0] : 0
            }}
            transition={{ 
              y: { duration: 0.5, repeat: isShaking ? Infinity : 0, ease: "easeInOut" },
              rotate: { duration: 0.5, repeat: isShaking ? Infinity : 0, ease: "easeInOut" },
              opacity: { duration: 0.3 }
            }}
            className="absolute inset-0"
          >
            {/* The Fortune Stick Container (籤筒) */}
            <div className="absolute inset-0 bg-[#8b0000] rounded-[2rem] rounded-b-[3.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.25)] border-x-[4px] border-b-[8px] border-[#a00000] flex items-center justify-center overflow-visible">
              {/* Yellow Stripes */}
              <div className="absolute top-8 left-0 right-0 h-1 bg-[#f7e191]/40" />
              <div className="absolute top-12 left-0 right-0 h-1.5 bg-[#f7e191]/60" />
              
              <div className="absolute bottom-16 left-0 right-0 h-1.5 bg-[#f7e191]/60" />
              <div className="absolute bottom-12 left-0 right-0 h-1 bg-[#f7e191]/40" />

              {/* Central "籤" Circle */}
              <div className="w-28 h-28 rounded-full border-4 border-[#f7e191] flex items-center justify-center bg-white/5 shadow-inner">
                <div className="w-24 h-24 rounded-full border-2 border-[#f7e191] flex items-center justify-center">
                  <span className="text-5xl font-serif font-black text-[#f7e191] leading-none mt-1">籤</span>
                </div>
              </div>
              
              {/* Sticks inside - Bunched together, yellow body, red tips */}
              <div className="absolute bottom-[272px] left-10 right-10 flex justify-center items-end h-1 overflow-visible z-0">
                {[...Array(35)].map((_, i) => {
                  // Create unique variations for each stick
                  const randomDelay = (i % 7) * 0.05;
                  const randomDuration = 0.6 + (i % 5) * 0.15;
                  const baseRotation = (i - 17) * 0.8; // Spread from -14 to +14 degrees
                  
                  return (
                    <motion.div
                      key={i}
                      animate={{ 
                        y: isShaking ? [0, -30, 0] : 0,
                        rotate: isShaking ? [baseRotation, baseRotation + 3, baseRotation - 3, baseRotation] : baseRotation
                      }}
                      transition={{ 
                        y: { repeat: isShaking ? Infinity : 0, duration: randomDuration, delay: randomDelay, ease: "easeInOut" },
                        rotate: { repeat: isShaking ? Infinity : 0, duration: randomDuration * 2, delay: randomDelay }
                      }}
                      className="absolute w-2.5 h-36 bg-[#f7e191] border-x border-black/5 rounded-sm origin-bottom shadow-sm overflow-hidden"
                      style={{ 
                        left: `${(i / 34) * 100}%`,
                        bottom: '0px', 
                        transform: `rotate(${baseRotation}deg)`,
                        zIndex: Math.floor(Math.random() * 10)
                      }}
                    >
                      {/* Red Tip with Dot */}
                      <div className="absolute top-0 left-0 right-0 h-6 bg-[#8b0000] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#f7e191]" />
                      </div>
                      {/* Stick Markings */}
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-black/5" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
            
            {/* Shadow */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-10 bg-black/10 blur-2xl rounded-full" />
          </motion.div>
        </div>

        {/* Shake Progress or Button */}
        {!currentFortune && (
          <div className="mt-12 flex flex-col items-center gap-6">
            {/* Temporarily disabled daily limit for testing */}
            {false ? (
              <div className="flex flex-col items-center gap-4">
                {/* Removed instructional text */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const randomIndex = Math.floor(Math.random() * fortunes.length);
                    setCurrentFortune(fortunes[randomIndex]);
                  }}
                  className="flex items-center gap-3 px-10 py-4 bg-white border-2 border-[#8b0000]/20 text-[#8b0000] rounded-2xl font-serif font-black shadow-lg hover:bg-gray-50 transition-all text-lg tracking-widest"
                >
                  <Compass size={22} />
                  查看今日解析
                </motion.button>
              </div>
            ) : (
              permissionGranted === null ? (
                <button
                  onClick={() => {
                    playBGM();
                    requestPermission();
                  }}
                  className="flex items-center gap-2 px-10 py-4 bg-[#8b0000] text-white rounded-2xl font-serif font-black shadow-xl hover:bg-[#a00000] transition-all active:scale-95 text-lg tracking-widest"
                >
                  <Compass size={20} />
                  啟動感應
                </button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playBGM();
                    setIsShaking(true);
                    setTimeout(() => {
                      drawFortune();
                    }, 1200);
                  }}
                  className="flex items-center gap-3 px-10 py-4 bg-white border-2 border-[#8b0000]/20 text-[#8b0000] rounded-2xl font-serif font-black shadow-lg hover:bg-gray-50 transition-all text-lg tracking-widest"
                >
                  <RefreshCw size={22} className={isShaking ? 'animate-spin' : ''} />
                  手動啟動
                </motion.button>
              )
            )}
          </div>
        )}
      </div>

      {/* Fortune Result */}
      <AnimatePresence>
        {currentFortune && (
          <FortuneSlip 
            fortune={currentFortune} 
            isGenerating={isGenerating}
            onClose={() => setCurrentFortune(null)} 
          />
        )}
      </AnimatePresence>

      {/* Removed footer */}

      {/* CSS for vertical text */}
      <style>{`
        .writing-vertical {
          writing-mode: vertical-rl;
          text-orientation: upright;
          letter-spacing: 0.5em;
        }
      `}</style>
    </div>
  );
}
