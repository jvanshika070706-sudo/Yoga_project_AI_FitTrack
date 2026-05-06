import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, Card } from '../components/ui';
import { Shield, Zap, Target, Activity, ArrowRight, CheckCircle2, X, Play } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  React.useEffect(() => {
    // Proactively request camera permissions for a smooth experience in-app
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          stream.getTracks().forEach(track => track.stop());
        })
        .catch(() => console.log("Permission prompt declined or backgrounded"));
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 text-slate-900">FitTrack AI Pro</span>
        </div>
        <Button variant="outline" size="sm" onClick={onGetStarted}>Sign In</Button>
      </nav>

      {/* Hero Section */}
      <header className="px-6 pt-16 pb-24 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold tracking-wide uppercase mb-6 inline-block">
            Health Intelligence System
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 max-w-4xl mx-auto leading-tight">
            Understand Your Body, <span className="text-emerald-600 italic">Not Just Your Weight</span>
          </h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Personalized health tracking, AI-powered coaching, and holistic wellness plans designed for your unique lifestyle and goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto gap-2 shadow-xl shadow-emerald-200" onClick={onGetStarted}>
              Get Started for Free <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </header>

      {/* Stats Section */}
      <section className="px-6 py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-slate-900 mb-2">10+</div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-semibold">Health Modules</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-slate-900 mb-2">24/7</div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-semibold">AI Wellness Coach</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-slate-900 mb-2">100%</div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-semibold">Personalized Data</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Target className="w-6 h-6 text-emerald-600" />}
            title="Smart Analyzer"
            description="Enter your metrics and get instant calorie and macronutrient breakdowns tuned to your goals."
          />
          <FeatureCard 
            icon={<Zap className="w-6 h-6 text-emerald-600" />}
            title="AI Workout Planner"
            description="Dynamic training plans that adapt to your progress, muscle groups, and fitness level."
          />
          <FeatureCard 
            icon={<Shield className="w-6 h-6 text-emerald-600" />}
            title="Lifestyle Risk Checker"
            description="Scientifically-backed awareness tools for early detection of potential metabolic risks."
          />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="px-6 py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight italic">
              Health vs Fitness: <br/>The Balanced Approach
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Fitness is how well you perform. Health is how well your body functions. FitTrack AI Pro bridges the gap by focusing on both performance and longevity.
            </p>
            <ul className="space-y-4">
              {[
                "Data-driven nutrition tracking",
                "Progressive resistance training",
                "Mental wellness & Yoga",
                "Metabolic health awareness"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
             <div className="aspect-square bg-emerald-500/10 rounded-full blur-3xl absolute -inset-20 animate-pulse" />
             <img 
               src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800" 
               alt="Health and fitness" 
               className="rounded-3xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
               referrerPolicy="no-referrer"
             />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>© 2026 FitTrack AI Pro. Built for a healthier future.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <Card className="p-8 hover:border-emerald-200 transition-colors group">
    <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </Card>
);
