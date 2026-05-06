import React, { useState } from 'react';
import { Card, Button } from '../components/ui';
import { 
  TrendingUp, 
  Target, 
  Calendar, 
  ChevronRight,
  Scale,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Info,
  Maximize2,
  X,
  Zap,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const projectionData = [
  { date: 'May 1', weight: 74.1, type: 'predicted' },
  { date: 'May 15', weight: 73.5, type: 'predicted' },
  { date: 'Jun 1', weight: 72.8, type: 'predicted' },
  { date: 'Jun 15', weight: 72.2, type: 'predicted' },
  { date: 'Jul 1', weight: 71.5, type: 'predicted' },
];

export const ProgressTracker = () => {
  const [showFullProjection, setShowFullProjection] = useState(false);
  const [progress, setProgress] = useState<{date: string, weight: number, fat: number, calories: number}[]>([]);

  React.useEffect(() => {
    // Start with a small set if empty, but could be truly empty if user hasn't logged anything
    // For now, let's keep it minimal
    if (progress.length === 0) {
      setProgress([
        { date: 'Initial', weight: 75.0, fat: 22.0, calories: 2000 },
      ]);
    }
  }, []);

  const exportData = () => {
    const headers = ['Date', 'Weight (kg)', 'Body Fat (%)', 'Calories'];
    const rows = progress.map(p => [p.date, p.weight, p.fat, p.calories]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "fit-track-progress.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Progress Analysis</h1>
          <p className="text-slate-500 mt-1">Deep dive into your physiological trends</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 bg-white" onClick={exportData}>
            <Download className="w-4 h-4" /> Export CSV
          </Button>
          <Button className="gap-2 bg-slate-900 text-white shadow-xl shadow-slate-200" onClick={() => setShowFullProjection(true)}>
            <Maximize2 className="w-4 h-4" /> Full Projection
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InsightCard 
          label="Weight Trend" 
          value="74.4" 
          unit="kg" 
          change="-0.8kg this month" 
          isPositive={true}
          icon={<Scale className="w-5 h-5" />}
        />
        <InsightCard 
          label="Body Fat Est." 
          value="20.9" 
          unit="%" 
          change="-1.2% this month" 
          isPositive={true}
          icon={<Activity className="w-5 h-5" />}
        />
        <InsightCard 
          label="Avg Intensity" 
          value="78" 
          unit="%" 
          change="+4% v/s last week" 
          isPositive={true}
          icon={<TrendingUp className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-8 rounded-3xl border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg">Weight History</h3>
            <div className="flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Actual</span>
               <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-200"></span> Goal</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progress}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} dy={10} />
                <YAxis hide domain={[70, 80]} />
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-8 rounded-3xl border-slate-100 shadow-sm bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
             <TrendingUp className="w-24 h-24 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-8 text-emerald-400">AI Projection</h3>
          <div className="space-y-8 relative">
             <div className="flex items-center justify-between">
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated Target Date</p>
                   <p className="text-2xl font-bold">Aug 12, 2026</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Confidence</p>
                   <p className="text-2xl font-bold text-emerald-500">92%</p>
                </div>
             </div>
             
             <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-sm italic text-slate-300 leading-relaxed">
                  "Based on your consistency over the last 24 days, you are on track to reach your fat loss goal 2 weeks earlier than originally planned."
                </p>
             </div>

             <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-bold">Next Milestones</h4>
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-emerald-500/20 text-emerald-500 rounded-lg">
                      <Zap className="w-4 h-4" />
                   </div>
                   <span className="text-sm font-medium">Reach 73.5kg (Predicted May 15)</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-500/20 text-blue-500 rounded-lg">
                      <Sparkles className="w-4 h-4" />
                   </div>
                   <span className="text-sm font-medium">Maintain 18% body fat for 14 days</span>
                </div>
             </div>

             <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold py-6 rounded-2xl" onClick={() => setShowFullProjection(true)}>
                View Complete Projection Data
             </Button>
          </div>
        </Card>
      </div>

      {/* Full Projection Modal */}
      <AnimatePresence>
        {showFullProjection && (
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
              className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setShowFullProjection(false)}
                className="absolute top-6 right-6 z-10 p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-slate-500" />
              </button>
              
              <div className="p-8 md:p-12">
                 <div className="mb-10">
                   <h2 className="text-3xl font-bold text-slate-900 mb-2">90-Day Projection</h2>
                   <p className="text-slate-500">Stochastic analysis based on your unique metabolic rate and adherence trajectory.</p>
                 </div>

                 <div className="h-96 w-full mb-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[...progress, ...projectionData]}>
                        <defs>
                          <linearGradient id="colorProj" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} dy={10} />
                        <YAxis hide domain={[70, 78]} />
                        <Tooltip />
                        <Area type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorProj)" strokeDasharray="5 5" />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <Card className="p-6 bg-slate-50 border-none rounded-2xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Upper Bound (Est)</div>
                      <div className="text-xl font-bold text-slate-900">72.4 kg</div>
                   </Card>
                   <Card className="p-6 bg-slate-50 border-none rounded-2xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Lower Bound (Est)</div>
                      <div className="text-xl font-bold text-slate-900">69.8 kg</div>
                   </Card>
                   <Card className="p-6 bg-emerald-50 border-emerald-100 rounded-2xl">
                      <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Target Result</div>
                      <div className="text-xl font-bold text-emerald-700">71.0 kg</div>
                   </Card>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const InsightCard = ({ label, value, unit, change, isPositive, icon }: any) => (
  <Card className="p-8 border-slate-100 shadow-sm rounded-3xl">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-3 bg-slate-50 rounded-2xl text-slate-600">
        {icon}
      </div>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
    <div className="flex items-baseline gap-2 mb-2">
      <span className="text-3xl font-bold text-slate-900">{value}</span>
      <span className="text-sm font-bold text-slate-400">{unit}</span>
    </div>
    <div className={cn(
      "text-xs font-bold flex items-center gap-1",
      isPositive ? "text-emerald-500" : "text-amber-500"
    )}>
      {isPositive ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
      {change}
    </div>
  </Card>
);
