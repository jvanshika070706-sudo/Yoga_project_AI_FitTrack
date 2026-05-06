import React, { useState } from 'react';
import { Card, Button } from '../components/ui';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';
import { 
  Activity, 
  Flame, 
  CheckCircle2, 
  Clock, 
  Target, 
  ChevronRight,
  TrendingUp,
  Dumbbell,
  Utensils,
  Plus,
  Calendar,
  Footprints,
  Moon,
  Apple,
  Sparkles,
  Trophy,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  profile: UserProfile;
  onNavigate: (page: string) => void;
}

export const Dashboard = ({ profile, onNavigate }: DashboardProps) => {
  const [tasks, setTasks] = useState<{id: number, title: string, completed: boolean, time: string, category: string}[]>([]);
  const [steps, setSteps] = useState(0);
  const [readiness, setReadiness] = useState(85);

  const [showAllTasks, setShowAllTasks] = useState(false);

  // Generate tasks based on profile if empty
  React.useEffect(() => {
    if (tasks.length === 0) {
      const initialTasks = [
         { id: 1, title: 'Morning Movement', completed: false, time: profile.cycle?.wakeTime || '07:00 AM', category: 'Activity' },
         { id: 2, title: 'Deep Hydration', completed: false, time: '10:00 AM', category: 'Wellness' },
         { id: 3, title: 'Balanced Lunch', completed: false, time: '01:00 PM', category: 'Nutrition' },
      ];
      if (profile.goal === 'muscle_gain') {
        initialTasks.push({ id: 4, title: 'Heavy Lifting Session', completed: false, time: '05:30 PM', category: 'Workout' });
      } else {
        initialTasks.push({ id: 4, title: 'Cardio Core Training', completed: false, time: '05:30 PM', category: 'Workout' });
      }
      initialTasks.push({ id: 5, title: 'Post-Workout Reflection', completed: false, time: coreTime(profile.cycle?.sleepTime || '10:00 PM', -1), category: 'Wellness' });
      setTasks(initialTasks);
    }
    
    // Simulate steps based on activity
    const targetSteps = profile.activityLevel === 'sedentary' ? 4000 : 8000;
    setSteps(Math.floor(targetSteps / 2));
  }, [profile]);

  function coreTime(time: string, offset: number) {
    const [h, m] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(h + offset);
    date.setMinutes(m);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const getEncouragement = () => {
    if (progressPercent === 0) return "Let's kickstart your day!";
    if (progressPercent < 50) return "Good start! Keep that momentum going.";
    if (progressPercent < 100) return "Almost there! You're doing great.";
    return "Amazing! Daily goals achieved.";
  };

  // Simple BMR calculation (Mifflin-St Jeor Equation)
  const bmr = profile.gender === 'male' 
    ? (10 * profile.weight) + (6.25 * profile.height) - (5 * profile.age) + 5
    : (10 * profile.weight) + (6.25 * profile.height) - (5 * profile.age) - 161;
  
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  const tdee = Math.round(bmr * activityMultipliers[profile.activityLevel]);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome, {profile.name}</h1>
          <p className="text-slate-500 mt-1">Your health intelligence summary for today</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={() => onNavigate('workout')}>
            <Calendar className="w-4 h-4" /> Schedule
          </Button>
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700" onClick={() => onNavigate('nutrition')}>
            <Plus className="w-4 h-4" /> Quick Log
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Steps Today" 
          value={`${(steps / 1000).toFixed(1)}k`} 
          subtext={`Goal (10k)`} 
          color="emerald"
          icon={<Footprints className="w-5 h-5" />}
        />
        <StatCard 
          label="Calories" 
          value={`${tdee}`} 
          subtext="Daily Budget" 
          color="blue"
          icon={<Flame className="w-5 h-5" />}
        />
        <StatCard 
          label="Readiness" 
          value={`${readiness}%`} 
          subtext={readiness > 80 ? "Optimal Recovery" : "Need Rest"} 
          color="purple"
          icon={<Activity className="w-5 h-5" />}
        />
        <StatCard 
          label="Weight" 
          value={profile.weight.toString()} 
          subtext="kg (Sync: Today)" 
          color="orange"
          icon={<TrendingUp className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 overflow-hidden border-slate-100 shadow-sm rounded-3xl">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
            <div className="space-y-1">
              <h3 className="font-bold flex items-center gap-2 text-slate-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Today's Action Plan
              </h3>
              <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{getEncouragement()}</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold text-slate-900">{completedCount} / {tasks.length}</span>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Complete</p>
            </div>
          </div>
          
          <div className="divide-y divide-slate-100 bg-white">
            {(showAllTasks ? tasks : tasks.slice(0, 4)).map((task) => (
              <motion.div
                layout
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={cn(
                  "p-5 flex items-center justify-between transition-all cursor-pointer group hover:bg-slate-50",
                  task.completed ? "opacity-60" : ""
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all",
                    task.completed 
                      ? "bg-emerald-500 border-emerald-500 shadow-lg shadow-emerald-200" 
                      : "border-slate-300 group-hover:border-emerald-400 bg-white"
                  )}>
                    {task.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <div>
                    <span className={cn(
                      "text-sm font-semibold transition-all block",
                      task.completed ? "line-through text-slate-400" : "text-slate-700"
                    )}>
                      {task.title}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{task.category}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                  {task.time}
                </span>
              </motion.div>
            ))}
          </div>
          
          <div className="p-4 bg-slate-50 border-t border-slate-100">
             <Button 
               variant="ghost" 
               className="w-full text-slate-500 hover:text-emerald-600 font-bold text-xs uppercase tracking-widest gap-2" 
               size="sm"
               onClick={() => setShowAllTasks(!showAllTasks)}
             >
               {showAllTasks ? 'Show Less' : 'View All Scheduled Tasks'}
             </Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-8 bg-slate-900 border-none shadow-2xl rounded-3xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
               <Sparkles className="w-32 h-32 text-white" />
             </div>
             <div className="relative z-10">
               <h3 className="font-extrabold mb-6 flex items-center gap-2 text-emerald-400 text-[10px] uppercase tracking-[0.2em]">
                AI Health Intelligence
               </h3>
               <p className="text-white/90 text-sm leading-relaxed mb-10 font-medium italic">
                 "Your heart rate variability is 12% higher today, indicating optimal recovery. Today is perfect for pushing your <strong>Resistance Training</strong> volume."
               </p>
               <Button className="w-full bg-emerald-500 text-slate-900 hover:bg-emerald-400 font-bold rounded-2xl py-6 shadow-xl shadow-emerald-500/20 active:scale-[0.98] transition-all" onClick={() => onNavigate('coach')}>
                 Open AI Coach
               </Button>
             </div>
          </Card>

          <Card className="p-8 bg-emerald-600 border-none shadow-xl rounded-3xl relative overflow-hidden group cursor-pointer" onClick={() => onNavigate('guide')}>
             <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform">
                <Trophy className="w-24 h-24 text-white" />
             </div>
             <div className="relative z-10 text-white">
                <h3 className="font-extrabold text-[10px] uppercase tracking-widest mb-2">New Here?</h3>
                <p className="text-xl font-bold leading-tight mb-4">Take the full system briefing.</p>
                <div className="inline-flex items-center gap-2 text-xs font-bold bg-white/20 px-4 py-2 rounded-xl">
                   Start Tour <ChevronRight className="w-4 h-4" />
                </div>
             </div>
          </Card>

          <Card className="p-6 border-slate-100 shadow-sm rounded-3xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
               <QuickActionSquare 
                 icon={<Dumbbell className="w-5 h-5" />} 
                 label="Workout" 
                 onClick={() => onNavigate('workout')}
               />
               <QuickActionSquare 
                 icon={<Utensils className="w-5 h-5" />} 
                 label="Meals" 
                 onClick={() => onNavigate('nutrition')}
               />
               <QuickActionSquare 
                 icon={<Zap className="w-5 h-5" />} 
                 label="Analysis" 
                 onClick={() => onNavigate('analyzer')}
               />
               <QuickActionSquare 
                 icon={<Activity className="w-5 h-5" />} 
                 label="Risk Check" 
                 onClick={() => onNavigate('risk')}
               />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const QuickActionSquare = ({ icon, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all group"
  >
    <div className="p-2 rounded-xl bg-slate-50 group-hover:bg-emerald-100 transition-colors mb-2">
      {React.cloneElement(icon, { className: "w-5 h-5 text-slate-600 group-hover:text-emerald-600" })}
    </div>
    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</span>
  </button>
);

const StatCard = ({ icon, label, value, subtext, color }: any) => {
  const bgColors: any = {
    orange: "bg-orange-50 border-orange-100/50",
    blue: "bg-blue-50 border-blue-100/50",
    emerald: "bg-emerald-50 border-emerald-100/50",
    purple: "bg-purple-50 border-purple-100/50",
  };
  
  const iconColors: any = {
    orange: "bg-orange-500 shadow-orange-200",
    blue: "bg-blue-500 shadow-blue-200",
    emerald: "bg-emerald-500 shadow-emerald-200",
    purple: "bg-purple-500 shadow-purple-200",
  };

  return (
    <Card className={cn(
      "p-6 border-slate-100 shadow-sm rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 group bg-white",
      bgColors[color] && "border"
    )}>
      <div className={cn("inline-flex p-3 rounded-2xl mb-4 text-white shadow-lg", iconColors[color])}>
        {React.cloneElement(icon, { className: "w-5 h-5" })}
      </div>
      <div className="text-slate-500 text-[10px] font-extrabold uppercase tracking-widest mb-1 group-hover:text-slate-600 transition-colors">{label}</div>
      <div className="text-2xl font-bold text-slate-900 mb-1 group-hover:scale-105 transition-transform origin-left">{value}</div>
      <div className="text-slate-400 text-[10px] font-bold uppercase tracking-tight">{subtext}</div>
    </Card>
  );
};
