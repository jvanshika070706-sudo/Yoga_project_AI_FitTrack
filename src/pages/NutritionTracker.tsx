import React, { useState } from 'react';
import { Card, Button, Input, Select } from '../components/ui';
import { 
  Utensils, 
  Camera, 
  Search, 
  Plus, 
  Flame, 
  Apple, 
  Beef, 
  Droplets,
  ChevronRight,
  TrendingUp,
  History,
  CheckCircle2,
  X,
  Scan,
  Sparkles,
  Info,
  Upload,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FoodLog, UserProfile } from '../types';
import { cn } from '../lib/utils';

export const NutritionTracker = ({ profile }: { profile: UserProfile }) => {
  const [logs, setLogs] = useState<FoodLog[]>([]);

  const [isScanning, setIsScanning] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [showSummaryPrompt, setShowSummaryPrompt] = useState(false);
  const [isAnalyzingFood, setIsAnalyzingFood] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const [manualEntry, setManualEntry] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
  });

  const totals = logs.reduce((acc, log) => ({
    calories: acc.calories + log.calories,
    protein: acc.protein + log.protein,
    carbs: acc.carbs + log.carbs,
    fats: acc.fats + log.fats,
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualEntry.name) return;

    const newLog: FoodLog = {
      id: Math.random().toString(),
      name: manualEntry.name,
      calories: Number(manualEntry.calories) || 0,
      protein: Number(manualEntry.protein) || 0,
      carbs: Number(manualEntry.carbs) || 0,
      fats: Number(manualEntry.fats) || 0,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category: 'growth'
    };

    setLogs(prev => [newLog, ...prev]);
    setManualEntry({ name: '', calories: '', protein: '', carbs: '', fats: '' });
    setIsManualModalOpen(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setIsAnalyzingFood(true);
        setAiAnalysis(null);
        
        // Mock AI Delay
        setTimeout(() => {
          setIsAnalyzingFood(false);
          
          const meals = [
            { name: "Homemade Pepperoni Pizza", calories: 540, protein: 24, carbs: 62, fats: 22, contains: ["Dairy", "Gluten", "Meat"] },
            { name: "Grilled Salmon with Asparagus", calories: 420, protein: 38, carbs: 8, fats: 28, contains: ["Fish"] },
            { name: "Fresh Fruit Bowl", calories: 180, protein: 2, carbs: 42, fats: 1, contains: [] },
            { name: "Peanut Butter Sandwich", calories: 310, protein: 12, carbs: 28, fats: 18, contains: ["Nuts", "Gluten"] }
          ];

          const meal = meals[Math.floor(Math.random() * meals.length)];
          const allergyFound = profile.allergies ? meal.contains.some(c => profile.allergies.toLowerCase().includes(c.toLowerCase())) : false;
          const preferenceConflict = profile.foodPreferences?.toLowerCase().includes("vegan") && meal.contains.some(c => ["Meat", "Dairy", "Fish", "Eggs"].includes(c));
          
          let advice = "Excellent selection!";
          let shouldConsume = true;
          let reason = `Rich in macros. Fits your ${profile.goal.replace('_', ' ')} goal perfectly.`;

          if (allergyFound) {
            advice = "DANGER: Allergy Alert!";
            shouldConsume = false;
            reason = `This contains ingredients linked to your allergies (${profile.allergies}). High risk of adverse reaction.`;
          } else if (preferenceConflict) {
            advice = "Preference Mismatch";
            shouldConsume = false;
            reason = `This contains non-vegan ingredients which conflict with your ${profile.foodPreferences} preferences.`;
          } else if (meal.calories > 400 && profile.goal === 'fat_loss') {
            advice = "Calorie Dense";
            shouldConsume = false;
            reason = "A bit high in calories for your weight loss target. Maybe a smaller portion?";
          } else if (meal.protein < 15 && profile.goal === 'muscle_gain') {
            advice = "Low Protein";
            shouldConsume = true;
            reason = "This meal is low in protein. Consider adding a protein shake or chicken breast to meet your muscle building needs.";
          }

          setAiAnalysis({
            ...meal,
            advice,
            reason,
            shouldConsume
          });
        }, 2500);
      };
      reader.readAsDataURL(file);
    }
  };

  const addAnalyzedMeal = () => {
    if (aiAnalysis) {
      const newLog: FoodLog = {
        id: Math.random().toString(),
        name: `${aiAnalysis.name} (AI Analyzed)`,
        calories: aiAnalysis.calories,
        protein: aiAnalysis.protein,
        carbs: aiAnalysis.carbs,
        fats: aiAnalysis.fats,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        category: 'growth'
      };
      setLogs(prev => [newLog, ...prev]);
      setIsScanning(false);
      setUploadedImage(null);
      setAiAnalysis(null);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Nutrition Intelligence</h1>
          <p className="text-slate-500 mt-1">Smart tracking and macro-nutrient optimization</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 bg-white" onClick={() => setIsScanning(true)}>
            <Upload className="w-5 h-5 text-emerald-600" /> AI Photo Analysis
          </Button>
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-200" onClick={() => setShowSummaryPrompt(true)}>
            Daily Summary
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MacroCard label="Energy" value={totals.calories} goal={2200} unit="kcal" color="blue" icon={<Flame className="w-5 h-5" />} />
        <MacroCard label="Protein" value={totals.protein} goal={160} unit="g" color="emerald" icon={<Beef className="w-5 h-5" />} />
        <MacroCard label="Carbs" value={totals.carbs} goal={250} unit="g" color="amber" icon={<Apple className="w-5 h-5" />} />
        <MacroCard label="Fats" value={totals.fats} goal={70} unit="g" color="indigo" icon={<Droplets className="w-5 h-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 overflow-hidden border-slate-100 shadow-sm rounded-3xl">
           <div className="p-8 border-b border-slate-50 bg-white flex items-center justify-between">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <History className="w-5 h-5 text-slate-400" /> Food Journal
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search database..." 
                  className="pl-10 pr-4 py-2 bg-slate-100 rounded-xl text-xs font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition-all w-64"
                />
              </div>
           </div>
           
           <div className="divide-y divide-slate-50 bg-white">
             {logs.map((log) => (
               <div key={log.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                     <Utensils className="w-6 h-6 text-slate-400" />
                   </div>
                   <div>
                     <span className="text-sm font-bold text-slate-800 block">{log.name}</span>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{log.timestamp}</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-8">
                    <div className="text-right">
                       <span className="text-sm font-bold text-slate-900">{log.calories} kcal</span>
                       <div className="flex gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                          <span>P: {log.protein}g</span>
                          <span>C: {log.carbs}g</span>
                          <span>F: {log.fats}g</span>
                       </div>
                    </div>
                    <Button variant="ghost" size="sm" className="p-1 h-auto text-slate-300 hover:text-red-500" onClick={() => setLogs(logs.filter(l => l.id !== log.id))}>
                       <X className="w-4 h-4" />
                    </Button>
                 </div>
               </div>
             ))}
           </div>

           <div className="p-6 bg-slate-50 border-t border-slate-100">
              <Button 
                variant="ghost" 
                onClick={() => setIsManualModalOpen(true)}
                className="w-full text-slate-500 font-bold text-xs uppercase tracking-widest gap-2 hover:bg-white hover:text-emerald-600 transition-all rounded-xl"
              >
                <Plus className="w-4 h-4" /> Add Manual Entry
              </Button>
           </div>
        </Card>

        <div className="space-y-6">
           <Card className="p-8 bg-slate-900 border-none shadow-2xl rounded-3xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
               <Apple className="w-20 h-20 text-white" />
             </div>
             <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6 underline decoration-emerald-500/30 underline-offset-8 font-bold">Micronutrient AI</h3>
             <div className="space-y-6 relative">
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "You are currently <strong>low on Potassium</strong> today. Consider adding a medium banana or spinach to your next meal."
                </p>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase mb-2">
                    <span>Sodium</span>
                    <span className="text-amber-400 underline">High</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full w-[85%]"></div>
                  </div>
                </div>
             </div>
           </Card>

           <Card className="p-8 border-slate-100 shadow-sm rounded-3xl">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 font-bold">Pro Tips</h3>
              <div className="space-y-4">
                 <TipItem icon={<Droplets className="w-4 h-4" />} text="Drink 500ml water now" />
                 <TipItem icon={<Plus className="w-4 h-4" />} text="Add fiber to lunch" />
                 <TipItem icon={<TrendingUp className="w-4 h-4" />} text="Maintain protein spike" />
              </div>
           </Card>

           <Card className="p-8 border-slate-100 shadow-sm rounded-3xl bg-emerald-50 border-emerald-100">
              <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-6 flex items-center gap-2 text-emerald-700">
                <Utensils className="w-4 h-4 text-emerald-600" /> Tailored Diet Plan
              </h3>
              <div className="space-y-4">
                 <div className="p-4 bg-white rounded-2xl border border-emerald-100 shadow-sm">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Current Goal</p>
                    <p className="text-sm font-bold text-slate-800 capitalize leading-none">{profile.goal.replace('_', ' ')}</p>
                 </div>
                 {profile.allergies && (
                   <div className="p-4 bg-red-50 rounded-2xl border border-red-100 shadow-sm">
                      <p className="text-[10px] font-bold text-red-600 uppercase mb-1">Restrictions (Allergies)</p>
                      <p className="text-sm font-bold text-red-800 leading-none">{profile.allergies}</p>
                   </div>
                 )}
                 <div className="p-4 bg-white rounded-2xl border border-emerald-100 shadow-sm">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Recommended Macros</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                       <div className="text-center p-2 bg-slate-50 rounded-lg">
                          <p className="text-[8px] text-slate-400 uppercase">Protein</p>
                          <p className="text-xs font-bold">{profile.goal === 'muscle_gain' ? '2.0g/kg' : '1.6g/kg'}</p>
                       </div>
                       <div className="text-center p-2 bg-slate-50 rounded-lg">
                          <p className="text-[8px] text-slate-400 uppercase">Fats</p>
                          <p className="text-xs font-bold">0.8g/kg</p>
                       </div>
                    </div>
                 </div>
              </div>
           </Card>
        </div>
      </div>

      {/* AI Smart Scan Modal */}
      <AnimatePresence>
        {isScanning && (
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
              className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
               <div className="p-8 border-b flex justify-between items-center bg-slate-50">
                  <h3 className="font-bold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-600" /> Visual Nutritionist
                  </h3>
                  <button onClick={() => { setIsScanning(false); setUploadedImage(null); setAiAnalysis(null); }} className="p-2 hover:bg-white rounded-full">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
               </div>
               <div className="p-8 text-center space-y-8">
                  <div className="aspect-square bg-slate-50 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden group border-4 border-slate-100 shadow-inner">
                     {uploadedImage ? (
                       <img src={uploadedImage} alt="Uploaded" className="w-full h-full object-cover" />
                     ) : (
                       <label className="cursor-pointer flex flex-col items-center">
                         <Upload className="w-12 h-12 text-slate-300 mb-4 group-hover:text-emerald-500 transition-colors" />
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Click to upload meal photo</p>
                         <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                       </label>
                     )}

                     {isAnalyzingFood && (
                       <div className="absolute inset-0 bg-emerald-950/60 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
                          <Sparkles className="w-10 h-10 text-emerald-400 animate-pulse mb-3" />
                          <p className="text-white font-bold text-sm tracking-widest uppercase">Visualizing Nutrients...</p>
                          <div className="w-32 h-1 bg-white/20 rounded-full mt-4 overflow-hidden">
                             <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: "100%" }}
                               transition={{ duration: 2 }}
                               className="h-full bg-emerald-400"
                             />
                          </div>
                          <p className="text-[10px] text-emerald-200 uppercase font-bold tracking-widest mt-2 animate-bounce">Scanning Plate Geometry</p>
                       </div>
                     )}
                  </div>
                  
                  {aiAnalysis && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                       <div className={cn(
                         "p-4 rounded-2xl border flex gap-4 items-start",
                         aiAnalysis.shouldConsume ? "bg-emerald-50 border-emerald-100" : "bg-amber-50 border-amber-100"
                       )}>
                          <div className={cn(
                            "p-2 rounded-xl shrink-0",
                            aiAnalysis.shouldConsume ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                          )}>
                             {aiAnalysis.shouldConsume ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                          </div>
                          <div className="text-left">
                            <h4 className={cn("font-bold text-sm mb-1", aiAnalysis.shouldConsume ? "text-emerald-900" : "text-amber-900")}>
                               {aiAnalysis.advice}
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed font-medium">
                               {aiAnalysis.reason}
                            </p>
                          </div>
                       </div>

                       <div className="grid grid-cols-4 gap-2">
                          <AiMacro label="Cals" val={aiAnalysis.calories} />
                          <AiMacro label="Pro" val={aiAnalysis.protein} />
                          <AiMacro label="Carb" val={aiAnalysis.carbs} />
                          <AiMacro label="Fat" val={aiAnalysis.fats} />
                       </div>

                       <Button className="w-full py-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 font-bold" onClick={addAnalyzedMeal}>
                          Add to Daily Log
                       </Button>
                    </motion.div>
                  )}

                  {!aiAnalysis && !isAnalyzingFood && (
                    <div className="space-y-2 text-center">
                       <h4 className="font-bold">Computer Vision Analysis</h4>
                       <p className="text-xs text-slate-500">Upload a picture of your plate to get accurate calorie estimates and nutritional guidance.</p>
                    </div>
                  )}
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Manual Entry Modal */}
      <AnimatePresence>
        {isManualModalOpen && (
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
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl"
            >
               <div className="p-8 border-b flex justify-between items-center bg-slate-50">
                  <h3 className="font-bold flex items-center gap-2">
                    <Plus className="w-5 h-5 text-emerald-600" /> Manual Entry
                  </h3>
                  <button onClick={() => setIsManualModalOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
               </div>
               
               <form onSubmit={handleManualSubmit} className="p-8 space-y-4">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Meal Name</label>
                     <Input 
                       required
                       value={manualEntry.name}
                       onChange={e => setManualEntry(prev => ({ ...prev, name: e.target.value }))}
                       placeholder="e.g. Scrambled Eggs" 
                       className="rounded-2xl"
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Calories (kcal)</label>
                       <Input 
                         type="number"
                         value={manualEntry.calories}
                         onChange={e => setManualEntry(prev => ({ ...prev, calories: e.target.value }))}
                         placeholder="0" 
                         className="rounded-2xl"
                       />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Protein (g)</label>
                       <Input 
                         type="number"
                         value={manualEntry.protein}
                         onChange={e => setManualEntry(prev => ({ ...prev, protein: e.target.value }))}
                         placeholder="0" 
                         className="rounded-2xl"
                       />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Carbs (g)</label>
                       <Input 
                         type="number"
                         value={manualEntry.carbs}
                         onChange={e => setManualEntry(prev => ({ ...prev, carbs: e.target.value }))}
                         placeholder="0" 
                         className="rounded-2xl"
                       />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Fats (g)</label>
                       <Input 
                         type="number"
                         value={manualEntry.fats}
                         onChange={e => setManualEntry(prev => ({ ...prev, fats: e.target.value }))}
                         placeholder="0" 
                         className="rounded-2xl"
                       />
                    </div>
                  </div>

                  <Button type="submit" className="w-full py-6 bg-slate-900 text-white rounded-2xl font-bold mt-4 shadow-xl shadow-slate-200">
                    Log Meal
                  </Button>
               </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* End of Day Summary Prompt */}
      <AnimatePresence>
        {showSummaryPrompt && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl relative"
            >
               <button onClick={() => setShowSummaryPrompt(false)} className="absolute top-4 right-4 p-2 hover:bg-slate-50 rounded-full">
                 <X className="w-5 h-5 text-slate-300" />
               </button>
               <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                 <Sparkles className="w-10 h-10" />
               </div>
               <h2 className="text-2xl font-bold mb-4">Day Summary Required</h2>
               <p className="text-slate-500 mb-8 font-medium">Please enter everything you've consumed today to finalize your nutrition intelligence report.</p>
               
               <div className="space-y-4 mb-8">
                  <textarea 
                    className="w-full h-32 p-4 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 transition-all text-sm outline-none resize-none bg-slate-50"
                    placeholder="e.g. 2 slices of pizza, 1 apple, 500ml green tea..."
                  />
               </div>

               <Button className="w-full py-6 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-200" onClick={() => setShowSummaryPrompt(false)}>
                  Finalize Day Report
               </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AiMacro = ({ label, val }: { label: string; val: number }) => (
  <div className="bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
    <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">{label}</div>
    <div className="text-sm font-bold text-slate-900">{val}</div>
  </div>
);

const MacroCard = ({ label, value, goal, unit, color, icon }: any) => {
  const percent = Math.min(Math.round((value / goal) * 100), 100);
  const colors: any = {
    blue: "bg-blue-500 text-blue-500",
    emerald: "bg-emerald-500 text-emerald-500",
    amber: "bg-amber-500 text-amber-500",
    indigo: "bg-indigo-500 text-indigo-500",
  };

  return (
    <Card className="p-8 border-slate-100 shadow-sm rounded-3xl">
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("p-2 rounded-xl bg-slate-50", colors[color].split(' ')[1])}>
          {icon}
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-3xl font-bold text-slate-900">{value}</span>
        <span className="text-xs font-bold text-slate-400">/ {goal}{unit}</span>
      </div>
      <div className="space-y-2">
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={cn("h-full transition-all duration-1000", colors[color].split(' ')[0])} 
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-tighter">
          <span className="text-slate-400 text-slate-400">Progress</span>
          <span className={cn(colors[color].split(' ')[1])}>{percent}%</span>
        </div>
      </div>
    </Card>
  );
};

const TipItem = ({ icon, text }: any) => (
  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl group hover:bg-emerald-50 transition-colors">
    <div className="text-slate-400 group-hover:text-emerald-500 transition-colors">
      {icon}
    </div>
    <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-700 transition-colors uppercase tracking-tight">{text}</span>
  </div>
);
