import React, { useState } from 'react';
import { Card, Button, Input, Select } from '../components/ui';
import { 
  ShieldAlert, 
  Brain, 
  Heart, 
  AlertCircle,
  Activity,
  CheckCircle2,
  ChevronRight,
  Download,
  Info,
  FileText,
  AlertTriangle,
  Zap,
  Printer,
  ChevronDown,
  X
} from 'lucide-react';
import { analyzeRisk } from '../services/gemini';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export const RiskChecker = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [step, setStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<string>('');
  const [responses, setResponses] = useState({
    familyHistory: '',
    bloodPressure: 'normal',
    sugarLevel: 'normal',
    lifestyleIssues: '',
    chestPain: 'no',
    shortBreath: 'no'
  });

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeRisk(responses);
      setReport(result);
      setStep(2);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([report], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "health_risk_report.txt";
    document.body.appendChild(element);
    element.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Health Risk Assessment</h1>
          <p className="text-slate-500 mt-1">Predictive analysis based on current biomarkers and history</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-2xl mx-auto py-12"
          >
            <Card className="p-12 text-center rounded-3xl shadow-xl border-slate-100">
               <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-8">
                 <ShieldAlert className="w-10 h-10" />
               </div>
               <h2 className="text-3xl font-bold text-slate-900 mb-4">Start Your Risk Check</h2>
               <p className="text-slate-500 mb-10 leading-relaxed">
                 Our AI engine analyzes clinical patterns to identify potential cardiovascular, metabolic, and lifestyle risks before they become issues.
               </p>
               <Button className="w-full py-8 text-lg font-bold bg-slate-900 hover:bg-slate-800 rounded-2xl gap-3" onClick={() => setStep(1)}>
                  Begin Comprehensive Review <ChevronRight className="w-5 h-5" />
               </Button>
               <div className="mt-8 flex items-center justify-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Clinical Logic</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Multi-factor</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> AI Driven</span>
               </div>
            </Card>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="questions"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <Card className="p-8 rounded-3xl border-slate-100 shadow-sm space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Blood Pressure</label>
                  <Select value={responses.bloodPressure} onChange={(e) => setResponses({...responses, bloodPressure: e.target.value})}>
                    <option value="normal">Normal</option>
                    <option value="high">High (Hypertension)</option>
                    <option value="low">Low (Hypotension)</option>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Blood Sugar</label>
                  <Select value={responses.sugarLevel} onChange={(e) => setResponses({...responses, sugarLevel: e.target.value})}>
                    <option value="normal">Normal</option>
                    <option value="prediabetic">Prediabetic</option>
                    <option value="diabetic">Diabetic</option>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Clinical History & Family Traits</label>
                 <textarea 
                   className="w-full h-32 p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-emerald-500 transition-all text-sm outline-none resize-none"
                   placeholder="Any history of diabetes, heart conditions, or other relevant health info in your family?"
                   value={responses.familyHistory}
                   onChange={(e) => setResponses({...responses, familyHistory: e.target.value})}
                 />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Frequent Chest Pain?</label>
                  <Select value={responses.chestPain} onChange={(e) => setResponses({...responses, chestPain: e.target.value})}>
                    <option value="no">Never / Rarely</option>
                    <option value="occasionally">Occasionally during exertion</option>
                    <option value="frequently">Frequently</option>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Shortness of Breath?</label>
                  <Select value={responses.shortBreath} onChange={(e) => setResponses({...responses, shortBreath: e.target.value})}>
                    <option value="no">No</option>
                    <option value="light">During exercise</option>
                    <option value="heavy">At rest / minimal effort</option>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Other Lifestyle Concerns</label>
                 <textarea 
                   className="w-full h-24 p-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-emerald-500 transition-all text-sm outline-none resize-none"
                   placeholder="Smoking, high stress, lack of sleep, etc."
                   value={responses.lifestyleIssues}
                   onChange={(e) => setResponses({...responses, lifestyleIssues: e.target.value})}
                 />
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="outline" className="flex-1 py-6 rounded-2xl font-bold" onClick={() => setStep(0)}>Cancel</Button>
                <Button 
                  className="flex-1 py-6 rounded-2xl font-bold bg-emerald-600 hover:bg-emerald-700 gap-2"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <> <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing...</>
                  ) : (
                    <>Run Analysis <Zap className="w-4 h-4" /></>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="flex items-center justify-between">
               <h2 className="text-xl font-bold flex items-center gap-3">
                 <FileText className="w-6 h-6 text-emerald-600" />
                 Generated Health Report
               </h2>
               <div className="flex gap-3">
                 <Button variant="outline" size="sm" className="gap-2" onClick={handlePrint}>
                    <Printer className="w-4 h-4" /> Print
                 </Button>
                 <Button size="sm" className="gap-2 bg-slate-900 text-white" onClick={handleDownload}>
                    <Download className="w-4 h-4" /> Download Report
                 </Button>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <Card className="lg:col-span-2 p-10 rounded-3xl shadow-sm border-slate-50 bg-white print:shadow-none print:border-none">
                  <div className="prose prose-slate max-w-none markdown-body">
                    <ReactMarkdown>{report}</ReactMarkdown>
                  </div>
               </Card>

               <div className="space-y-6">
                  <Card className="p-8 bg-amber-50 border-amber-100 rounded-3xl">
                     <h3 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                       <AlertTriangle className="w-4 h-4" /> Urgent Warnings
                     </h3>
                     <p className="text-xs text-amber-900 leading-relaxed">
                        The analysis highlights potential metabolic irregularities. Consult with a professional if you experience persistent symptoms.
                     </p>
                  </Card>

                  <Card className="p-8 bg-slate-900 text-white rounded-3xl">
                     <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-6 font-bold">Recommended Actions</h3>
                     <div className="space-y-4">
                        <ActionButton icon={<Activity className="w-4 h-4" />} label="Track Vitals Daily" onClick={() => onNavigate('progress')} />
                        <ActionButton icon={<Brain className="w-4 h-4" />} label="Stress Protocol" onClick={() => onNavigate('wellness')} />
                        <ActionButton icon={<Heart className="w-4 h-4" />} label="Cardio Baseline" onClick={() => onNavigate('workout')} />
                     </div>
                  </Card>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ActionButton = ({ icon, label, onClick }: any) => (
  <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all text-left group">
    <div className="flex items-center gap-3">
      <div className="text-emerald-400">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
  </button>
);
