import React, { useState, useEffect } from 'react';
import { Card, Button, Input, Select } from '../components/ui';
import { UserProfile } from '../types';
import { 
  Dumbbell, 
  Play, 
  Clock, 
  ChevronRight, 
  Calendar,
  Flame,
  Plus,
  Search,
  Info,
  StopCircle,
  BrainCircuit,
  X,
  Trophy,
  Activity,
  Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const WorkoutPlanner = ({ profile }: { profile: UserProfile }) => {
  const [activeTab, setActiveTab] = useState<'plan' | 'ai' | 'history'>('plan');
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setTimer((timer) => timer + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const [language, setLanguage] = useState<'EN' | 'HI'>('EN');

  const translations: Record<string, string> = {
    "Bench Press": "बेंच प्रेस",
    "Overhead Press": "ओवरहेड प्रेस",
    "Lateral Raises": "लेटरल रेज़",
    "Tricep Pushdowns": "ट्राइसेप पुशडाउन",
    "Listen": "सुनें",
    "For Bench Press, lie flat on the bench. Lower the barbell to your mid-chest, then press it back up while keeping your feet planted and core tight.": "बेंच प्रेस के लिए, बेंच पर सीधे लेट जाएं। बारबेल को अपनी मध्य छाती तक नीचे लाएं, फिर अपने पैरों को जमाकर और कोर को कसकर वापस ऊपर दबाएं।",
    "For Overhead Press, sit or stand with dumbbells at shoulder height. Press them upward until arms are straight, but do not lock your elbows.": "ओवरहेड प्रेस के लिए, कंधों की ऊंचाई पर डंबल लेकर बैठें या खड़े हों। उन्हें तब तक ऊपर दबाएं जब तक हाथ सीधे न हो जाएं, लेकिन अपनी कोहनियों को लॉक न करें।",
    "For Lateral Raises, stand with dumbbells at your sides. Raise them out to the side until they are parallel with the floor, focusing on the side of your shoulders.": "लेटरल रेज़ के लिए, अपने किनारों पर डंबल लेकर खड़े हों। उन्हें किनारे की ओर तब तक उठाएं जब तक वे फर्श के समानांतर न हो जाएं, अपने कंधों के किनारे पर ध्यान केंद्रित करें।",
    "For Tricep Pushdowns, use a cable machine. Keep your elbows tucked at your sides and push the bar down until your arms are fully extended.": "ट्राइसेप पुशडाउन के लिए, केबल मशीन का उपयोग करें। अपनी कोहनियों को अपने किनारों पर टिका कर रखें और बार को तब तक नीचे धकेलें जब तक कि आपके हाथ पूरी तरह से न खुल जाएं।"
  };

  const speakGuidance = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(language === 'HI' ? (translations[text] || text) : text);
      utterance.lang = language === 'HI' ? 'hi-IN' : 'en-US';
      utterance.pitch = 1;
      utterance.rate = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartWorkout = () => {
    setIsActive(true);
    setTimer(0);
  };

  const handleStopWorkout = () => {
    setIsActive(false);
    setShowSummary(true);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Workout Strategy</h1>
          <p className="text-slate-500 mt-1">AI-optimized training routine for Hypertrophy</p>
        </div>
        
        <div className="flex gap-3 items-center">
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
          {isActive ? (
            <div className="flex items-center gap-4 bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-xl">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                 <span className="font-mono text-xl font-bold">{formatTime(timer)}</span>
               </div>
               <Button variant="ghost" className="text-white hover:bg-white/10 p-2" onClick={handleStopWorkout}>
                 <StopCircle className="w-6 h-6" />
               </Button>
            </div>
          ) : (
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 py-6 px-8 rounded-2xl shadow-xl shadow-emerald-200" onClick={handleStartWorkout}>
              <Play className="w-5 h-5" /> Start Training Session
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab('plan')}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-bold transition-all",
            activeTab === 'plan' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          Daily Plan
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-bold transition-all",
            activeTab === 'ai' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          AI Coach
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-bold transition-all",
            activeTab === 'history' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          Training History
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'plan' && (
          <motion.div
            key="plan"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-8 border-slate-100 shadow-sm rounded-3xl">
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-3">
                     <div className="p-3 bg-indigo-50 rounded-2xl">
                       <Dumbbell className="w-6 h-6 text-indigo-600" />
                     </div>
                     <div>
                       <h3 className="font-bold text-lg">Hypertrophy: Push A</h3>
                       <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Chest, Shoulders & Triceps</p>
                     </div>
                   </div>
                   <div className="text-right">
                     <span className="text-sm font-bold text-slate-700">Estimated: 75m</span>
                   </div>
                </div>

                <div className="space-y-4">
                  <ExerciseItem 
                    name="Bench Press (Barbell)" 
                    sets="4" 
                    reps="8-10" 
                    language={language}
                    onHearGuidance={() => speakGuidance("For Bench Press, lie flat on the bench. Lower the barbell to your mid-chest, then press it back up while keeping your feet planted and core tight.")}
                  />
                  <ExerciseItem 
                    name="Overhead Press (Dumbbell)" 
                    sets="3" 
                    reps="10-12" 
                    language={language}
                    onHearGuidance={() => speakGuidance("For Overhead Press, sit or stand with dumbbells at shoulder height. Press them upward until arms are straight, but do not lock your elbows.")}
                  />
                  <ExerciseItem 
                    name="Lateral Raises" 
                    sets="3" 
                    reps="15-20" 
                    language={language}
                    onHearGuidance={() => speakGuidance("For Lateral Raises, stand with dumbbells at your sides. Raise them out to the side until they are parallel with the floor, focusing on the side of your shoulders.")}
                  />
                  <ExerciseItem 
                    name="Tricep Pushdowns" 
                    sets="3" 
                    reps="12-15" 
                    language={language}
                    onHearGuidance={() => speakGuidance("For Tricep Pushdowns, use a cable machine. Keep your elbows tucked at your sides and push the bar down until your arms are fully extended.")}
                  />
                </div>
              </Card>

              <Card className="p-8 border-slate-100 shadow-sm rounded-3xl bg-slate-50 border-dashed">
                <div className="text-center py-6">
                  <Plus className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Add Custom Movement</p>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-8 bg-slate-900 border-none shadow-2xl rounded-3xl overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <BrainCircuit className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6">AI Strategy</h3>
                <div className="space-y-4 relative">
                  <p className="text-slate-300 text-sm leading-relaxed">
                    "Since you hit a PR on Bench last session, target <strong>85kg</strong> for the top set today. Rest 3 mins between compounds."
                  </p>
                  <div className="h-px bg-white/10 my-4" />
                  <div className="flex items-center justify-between text-xs font-bold text-white uppercase tracking-widest">
                    <span>Target Intensity</span>
                    <span className="text-emerald-400">RPE 8.5</span>
                  </div>
                </div>
              </Card>

              <Card className="p-8 border-slate-100 shadow-sm rounded-3xl">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Weekly Outlook</h3>
                <div className="space-y-3">
                  <OutlookItem day="Mon" workout="Push" completed />
                  <OutlookItem day="Tue" workout="Pull" completed />
                  <OutlookItem day="Wed" workout="Rest" completed />
                  <OutlookItem day="Thu" workout="Legs" />
                  <OutlookItem day="Fri" workout="Upper" />
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {activeTab === 'ai' && (
          <motion.div
            key="ai"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <Card className="p-8 rounded-3xl shadow-xl border-emerald-100 bg-white">
               <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center">
                    <BrainCircuit className="text-white w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">AI Training Coach</h2>
                    <p className="text-xs text-emerald-600 font-bold uppercase tracking-widest">Real-time Form & Strategy</p>
                  </div>
               </div>

               <div className="space-y-6 mb-8 h-96 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                      <BrainCircuit className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl rounded-tl-none border border-slate-100">
                      <p className="text-sm text-slate-700">
                        Hello! I'm your AI Training Coach. I've analyzed your recent volume and recovery metrics. Ready to optimize your session? Ask me about form, weight selection, or alternatives.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 flex-row-reverse">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                      <span className="text-[10px] font-bold">ME</span>
                    </div>
                    <div className="p-4 bg-emerald-600 text-white rounded-2xl rounded-tr-none">
                      <p className="text-sm">My lower back feels tight today. Any adjustments for Squats?</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                      <BrainCircuit className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl rounded-tl-none border border-slate-100">
                      <p className="text-sm text-slate-700">
                        I recommend switching <strong>Barbell Back Squats</strong> to <strong>Goblet Squats</strong> or <strong>Safety Bar Squats</strong> to reduce spinal loading. Alternatively, swap for a <strong>Hack Squat</strong> to isolate the quads while supporting your back.
                      </p>
                    </div>
                  </div>
               </div>

               <div className="relative">
                 <Input placeholder="Message your coach..." className="pr-12 h-14 rounded-2xl border-slate-200 shadow-sm" />
                 <Button className="absolute right-2 top-2 bottom-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 p-2">
                    <ChevronRight className="w-5 h-5" />
                 </Button>
               </div>
            </Card>
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <HistoryCard date="Yesterday" workout="Push Session" duration="62m" calories="410" volume="5,400kg" />
               <HistoryCard date="2 days ago" workout="Pull Session" duration="58m" calories="385" volume="4,800kg" />
               <HistoryCard date="4 days ago" workout="Leg Session" duration="74m" calories="520" volume="8,200kg" />
               <HistoryCard date="April 22" workout="Push Session" duration="65m" calories="430" volume="5,200kg" />
               <HistoryCard date="April 20" workout="Pull Session" duration="60m" calories="400" volume="4,700kg" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary Modal */}
      <AnimatePresence>
        {showSummary && (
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
              className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Workout Complete!</h2>
              <p className="text-slate-500 mb-8 font-medium italic">"Every drop of sweat is a step towards greatness."</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Time</div>
                    <div className="text-2xl font-bold text-slate-900">{formatTime(timer)}</div>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cals</div>
                    <div className="text-2xl font-bold text-slate-900">~420</div>
                 </div>
              </div>

              <Button className="w-full bg-slate-900 text-white rounded-2xl py-6" onClick={() => setShowSummary(false)}>
                Great Work! Log & Sync
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const HistoryCard = ({ date, workout, duration, calories, volume }: any) => (
  <Card className="p-6 border-slate-100 shadow-sm rounded-3xl group hover:border-emerald-200 transition-all">
    <div className="flex items-center justify-between mb-4">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{date}</span>
      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
        <Activity className="w-4 h-4 text-emerald-600" />
      </div>
    </div>
    <h4 className="font-bold text-slate-900 mb-4">{workout}</h4>
    <div className="grid grid-cols-2 gap-3">
      <div className="p-3 bg-slate-50 rounded-xl">
        <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Time</div>
        <div className="text-xs font-bold text-slate-700">{duration}</div>
      </div>
      <div className="p-3 bg-slate-50 rounded-xl">
        <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Volume</div>
        <div className="text-xs font-bold text-slate-700">{volume}</div>
      </div>
    </div>
  </Card>
);

const ExerciseItem = ({ name, sets, reps, onHearGuidance, language }: any) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl hover:border-emerald-200 transition-all group gap-4">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
        <Dumbbell className="w-5 h-5 text-slate-400" />
      </div>
      <div>
        <div className="text-sm font-bold text-slate-700 leading-tight">{name}</div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{sets} Sets x {reps} Reps</div>
      </div>
    </div>
    <div className="flex gap-2">
      <Button 
        variant="ghost" 
        size="sm" 
        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 gap-2 font-bold text-[10px] uppercase tracking-widest p-2 h-auto"
        onClick={onHearGuidance}
      >
        <Volume2 className="w-4 h-4 ml-[-2px]" /> {language === 'HI' ? 'सुनें' : 'Listen'}
      </Button>
    </div>
  </div>
);

const OutlookItem = ({ day, workout, completed }: any) => (
  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100">
    <div className="flex items-center gap-3">
      <div className={cn(
        "w-2 h-2 rounded-full",
        completed ? "bg-emerald-500" : "bg-slate-300"
      )} />
      <span className="text-xs font-bold text-slate-500 uppercase">{day}</span>
    </div>
    <span className={cn(
      "text-xs font-bold",
      completed ? "text-slate-400 line-through" : "text-slate-700 font-bold"
    )}>
      {workout}
    </span>
  </div>
);
