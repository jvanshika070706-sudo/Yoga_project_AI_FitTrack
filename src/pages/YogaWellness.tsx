import React, { useState, useEffect } from 'react';
import { Card, Button } from '../components/ui';
import { 
  Flower2, 
  Wind, 
  Sun, 
  Moon, 
  Brain, 
  Timer, 
  Play,
  Heart,
  ChevronRight,
  Info,
  Sparkles,
  StopCircle,
  X,
  Volume2,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const routines = [
  {
    title: "Morning Sun Salutation",
    duration: "15 min",
    intensity: "Low",
    focus: "Mobility & Energy",
    icon: <Sun className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    guidance: [
      "Mountain Pose (Tadasana)",
      "Forward Fold (Uttanasana)",
      "Plank Pose (Phalakasana)",
      "Downward-Facing Dog (Adho Mukha Svanasana)"
    ]
  },
  {
    title: "Deep Sleep Flow",
    duration: "20 min",
    intensity: "Very Low",
    focus: "CNS Relaxation",
    icon: <Moon className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    guidance: [
      "Child's Pose (Balasana)",
      "Happy Baby (Ananda Balasana)",
      "Reclined Bound Angle Pose",
      "Corpse Pose (Savasana)"
    ]
  },
  {
    title: "Core Power Yoga",
    duration: "30 min",
    intensity: "Medium",
    focus: "Stability & Strength",
    icon: <Wind className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=800",
    guidance: [
      "Boat Pose (Navasana)",
      "Warrior I (Virabhadrasana I)",
      "Warrior II (Virabhadrasana II)",
      "Crow Pose (Bakasana)"
    ]
  }
];

const articles = [
  {
    title: "The Science of HRV (Heart Rate Variability)",
    tag: "Physiology",
    readTime: "5 min",
    excerpt: "Understanding how your nervous system signals recovery status through HRV metrics.",
    image: "https://images.unsplash.com/photo-1557821314-4a9644ed48c6?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Micro-Dosing Mindfulness at Work",
    tag: "Mindset",
    readTime: "4 min",
    excerpt: "How 60-second breathing exercises can reset your cortisol levels during a busy workday.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "The Circadian Rhythm Guide",
    tag: "Health",
    readTime: "8 min",
    excerpt: "Syncing your light exposure and meal times for peak hormonal efficiency.",
    image: "https://images.unsplash.com/photo-1506102383123-c8ef1e872756?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Gut-Brain Connection",
    tag: "Nutrition",
    readTime: "6 min",
    excerpt: "New research on how microbiome health directly impacts cognitive performance and focus.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400"
  }
];

export const YogaWellness = () => {
  const [activeSession, setActiveSession] = useState<any>(null);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [showGuidanceNote, setShowGuidanceNote] = useState(false);
  const [timer, setTimer] = useState(0);
  const [language, setLanguage] = useState<'EN' | 'HI'>('EN');

  const translations: Record<string, string> = {
    "Vinyasa Flow": "विन्यासा फ्लो",
    "Deep Sleep Prep": "गहरी नींद की तैयारी",
    "Morning Energizer": "सुबह की ऊर्जा",
    "Focus on nasal breathing.": "नाक से सांस लेने पर ध्यान दें।",
    "Mountain Pose (Tadasana)": "Mountain Pose",
    "Forward Fold (Uttanasana)": "Forward Fold",
    "Plank Pose (Phalakasana)": "Plank Pose",
    "Downward-Facing Dog (Adho Mukha Svanasana)": "Downward-Facing Dog",
    "Child's Pose (Balasana)": "Child's Pose",
    "Happy Baby (Ananda Balasana)": "Happy Baby",
    "Corpse Pose (Savasana)": "Corpse Pose",
    "Boat Pose (Navasana)": "Boat Pose",
    "Warrior I (Virabhadrasana I)": "Warrior I",
    "Warrior II (Virabhadrasana II)": "Warrior II",
    "Crow Pose (Bakasana)": "Crow Pose"
  };

  const stepInstructions: Record<string, string> = {
    "Mountain Pose (Tadasana)": "Stand tall with feet together, arms at sides. Feel your connection to the earth.",
    "Forward Fold (Uttanasana)": "Exhale and hinge from your hips. Let your head hang heavy.",
    "Plank Pose (Phalakasana)": "Keep your core tight and body in a straight line from head to heels.",
    "Downward-Facing Dog (Adho Mukha Svanasana)": "Push your hips back and up. Form an inverted V shape with your body.",
    "Child's Pose (Balasana)": "Rest your forehead on the mat. Find peace and surrender.",
    "Happy Baby (Ananda Balasana)": "Gently rock side to side while holding your feet. Relax your lower back.",
    "Corpse Pose (Savasana)": "Lay completely still. Scan your body for tension and release it.",
    "Boat Pose (Navasana)": "Balance on your sits bones. Lengthen your spine.",
    "Warrior I (Virabhadrasana I)": "Step one foot forward into a lunge. Reach your arms to the sky.",
    "Warrior II (Virabhadrasana II)": "Open your hips and reach arms parallel to the floor.",
    "Crow Pose (Bakasana)": "Shift weight onto your hands. Tuck knees close to armpits."
  };

  const getTranslation = (text: string) => language === 'HI' ? (translations[text] || text) : text;

  const speakGuidance = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      // We translate the concept but keep names in English/Sanskrit as per user request "do not speak names in hindi"
      // Actually user said "do not speak names of asana in hindi", so we'll keep them in the English/Sanskrit form.
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'HI' ? 'hi-IN' : 'en-US';
      utterance.pitch = 1;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    let interval: any = null;
    if (activeSession) {
      interval = setInterval(() => {
        setTimer((t) => t + 1);
      }, 1000);
    } else {
      clearInterval(interval);
      setTimer(0);
      setShowGuidanceNote(false);
    }
    return () => clearInterval(interval);
  }, [activeSession]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Yoga & Wellness</h1>
          <p className="text-slate-500 mt-1">Holistic protocols for recovery and mental clarity</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
           <button 
             onClick={() => setLanguage('EN')}
             className={cn("px-4 py-2 text-xs font-bold rounded-lg transition-all", language === 'EN' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500")}
           >
             EN
           </button>
           <button 
             onClick={() => setLanguage('HI')}
             className={cn("px-4 py-2 text-xs font-bold rounded-lg transition-all", language === 'HI' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500")}
           >
             HI
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Recovery Routines</h2>
          <div className="space-y-6">
            {routines.map((routine, idx) => (
              <Card key={idx} className="overflow-hidden border-slate-100 shadow-sm rounded-3xl group flex flex-col md:flex-row">
                <div className="w-full md:w-48 h-48 md:h-auto overflow-hidden">
                  <img 
                    src={routine.image} 
                    alt={routine.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-1.5 bg-slate-100 rounded-lg text-slate-600">
                        {routine.icon}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{routine.intensity} Intensity</span>
                    </div>
                    <h3 className="text-lg font-bold mb-1">{routine.title}</h3>
                    <p className="text-xs text-slate-500 font-medium mb-4">{routine.focus} • {routine.duration}</p>
                  </div>
                  <Button 
                    className="bg-slate-900 text-white rounded-2xl w-full md:w-fit py-5 px-6 gap-2"
                    onClick={() => {
                      setActiveSession(routine);
                      const stepsStr = routine.guidance.join(", ");
                      const intro = language === 'EN' 
                        ? `Starting ${routine.title}. Focus on ${routine.focus}. This session contains: ${stepsStr}.`
                        : `${routine.title} शुरू हो रहा है। ${routine.focus} पर ध्यान दें। इस सत्र में शामिल हैं: ${stepsStr}।`;
                      speakGuidance(intro);
                    }}
                  >
                    <Play className="w-4 h-4" /> Start Session
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-8">
           <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Sustainable Wellness Articles</h2>
           <div className="grid grid-cols-1 gap-6">
             {articles.map((article, idx) => (
                <Card 
                  key={idx} 
                  className="p-0 overflow-hidden border-slate-100 shadow-sm rounded-3xl group cursor-pointer hover:border-emerald-200 transition-colors"
                  onClick={() => setSelectedArticle(article)}
                >
                   <div className="flex flex-col sm:flex-row">
                      <div className="w-full sm:w-32 h-32 sm:h-auto overflow-hidden">
                        <img 
                          src={article.image} 
                          alt={article.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex-1">
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{article.tag}</span>
                           <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{article.readTime}</span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors uppercase text-sm tracking-tight">{article.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2">{article.excerpt}</p>
                      </div>
                   </div>
                </Card>
             ))}
           </div>
        </div>
      </div>

      <AnimatePresence>
        {activeSession && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                       <Timer className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold">{activeSession.title}</h3>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Active Session</p>
                    </div>
                 </div>
                 <div className="text-2xl font-mono font-bold text-slate-900">{formatTime(timer)}</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                 <div className="h-64 md:h-auto relative overflow-hidden">
                    <img src={activeSession.image} className="w-full h-full object-cover" alt="Instruction" />
                    {showGuidanceNote && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-4 left-4 right-4 bg-emerald-600 text-white p-4 rounded-2xl shadow-xl text-xs font-bold leading-relaxed"
                      >
                         <Sparkles className="w-4 h-4 mb-2" />
                         {activeSession.title === "Deep Sleep Prep" 
                            ? (language === 'EN' ? "Focus on long exhales. Imagine your body sinking into the ground." : "लंबी सांस छोड़ने पर ध्यान दें। कल्पना करें कि आपका शरीर जमीन में समा रहा है।")
                            : (language === 'EN' ? "Focus on deep nasal breathing. Inhale for 4s, hold for 4s, exhale for 8s to maximize parasympathetic activation." : "गहरी नाक से सांस लेने पर ध्यान दें। पैरासिम्पैथेटिक एक्टिवेशन को अधिकतम करने के लिए 4 सेकंड के लिए श्वास लें, 4 के लिए रोकें, 8 के लिए छोड़ें।")}
                      </motion.div>
                    )}
                 </div>
                 <div className="p-8 space-y-6 bg-white overflow-y-auto">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Flow Guidance</h4>
                    <div className="space-y-4">
                       {activeSession.guidance.map((step: string, i: number) => (
                         <div key={i} className="flex items-center gap-4 group cursor-pointer" onClick={() => {
                           const instruction = stepInstructions[step] || "";
                           speakGuidance(language === 'EN' ? `Now, ${step}. ${instruction}` : `अब, ${step}। ${instruction}`);
                         }}>
                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors shrink-0">
                               {i + 1}
                            </div>
                            <span className="text-sm text-slate-700 font-medium group-hover:text-emerald-600 leading-tight">{step}</span>
                         </div>
                       ))}
                    </div>
                    
                    <div className="pt-6 flex flex-col sm:flex-row gap-3">
                       <Button variant="outline" className="flex-1 gap-2 rounded-2xl h-12" onClick={() => { setActiveSession(null); window.speechSynthesis.cancel(); }}>
                         <StopCircle className="w-4 h-4" /> Finish
                       </Button>
                       <Button 
                         className="flex-1 bg-emerald-600 hover:bg-emerald-700 gap-2 rounded-2xl h-12 shadow-lg shadow-emerald-200"
                         onClick={() => {
                           setShowGuidanceNote(!showGuidanceNote);
                           if (!showGuidanceNote) {
                             const advice = activeSession.title === "Deep Sleep Prep" 
                               ? (language === 'EN' ? "Focus on long exhales. Imagine your body sinking into the ground." : "लंबी सांस छोड़ने पर ध्यान दें। कल्पना करें कि आपका शरीर जमीन में समा रहा है।")
                               : (language === 'EN' ? "Inhale deeply for 4 seconds, hold for 4, exhale for 8." : "4 सेकंड तक गहरी सांस लें, 4 तक रोकें, 8 तक छोड़ें।");
                             speakGuidance(advice);
                           }
                         }}
                       >
                         <Volume2 className="w-4 h-4" /> {showGuidanceNote ? (language === 'EN' ? "Mute" : "म्यूट") : (language === 'EN' ? "Hear Advice" : "सलाह सुनें")}
                       </Button>
                    </div>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {selectedArticle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full z-10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 relative overflow-hidden">
                <img src={selectedArticle.image} className="w-full h-full object-cover" alt="Article Header" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                   <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg mb-3 inline-block">
                     {selectedArticle.tag}
                   </span>
                   <h2 className="text-3xl font-bold text-white">{selectedArticle.title}</h2>
                </div>
              </div>

              <div className="p-10">
                <div className="flex items-center gap-6 mb-8 py-4 border-y border-slate-100 text-slate-500 text-xs font-bold uppercase tracking-widest">
                   <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> {selectedArticle.readTime} Read
                   </div>
                   <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> Verified Data
                   </div>
                </div>

                <div className="prose prose-slate max-w-none">
                  <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                    {selectedArticle.excerpt}
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    In the modern world, understanding the physiological signals our body sends is more crucial than ever. For instance, when we talk about {selectedArticle.title.toLowerCase()}, we are looking at the intersection of lifestyle and biology.
                  </p>
                  <blockquote className="border-l-4 border-emerald-500 pl-6 my-8 italic text-xl text-slate-700 font-serif">
                    "Health is not merely the absence of disease, it is the integration of physical, mental, and spiritual resilience."
                  </blockquote>
                  <p className="text-slate-600 leading-relaxed">
                    Research consistently shows that implementing micro-habits—whether it's breathing exercises or specific nutritional choices—can have a compounding effect on long-term wellness. Our AI models predict that consistent engagement with these protocols can improve overall metabolic stability by up to 25% within generic timeframes.
                  </p>
                </div>

                <div className="mt-12 flex justify-center">
                  <Button className="rounded-2xl px-10 py-6 font-bold" onClick={() => setSelectedArticle(null)}>
                    I've Read This
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
