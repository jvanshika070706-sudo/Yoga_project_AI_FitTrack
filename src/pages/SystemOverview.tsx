import React from 'react';
import { motion } from 'motion/react';
import { 
  Terminal, 
  ChevronRight, 
  Zap, 
  Shield, 
  Target,
  Brain,
  Flame,
  Wind,
  LineChart,
  Gamepad2,
  Sparkles,
  Trophy
} from 'lucide-react';
import { cn } from '../lib/utils';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface ScriptAct {
  act: string;
  location: string;
  persona: string;
  title: string;
  directions: string;
  dialogue: string;
  icon: React.ReactNode;
  color: string;
}

const acts: ScriptAct[] = [
  {
    act: "ACT I",
    location: "THE BRIDGE / COMMAND CENTER",
    persona: "MISSION LEAD",
    title: "The Dashboard Blueprint",
    directions: "[HOLOGRAPHIC DISPLAYS FLICKER TO LIFE. RED ALERT LIGHTS CYCLE TO EMERALD GREEN.]",
    dialogue: "Eyes on the glass, recruit! This isn't just a screen; it's your tactical heartbeat. Every step you take outside these walls is synced here in real-time. We track your calories, your fatigue, and your readiness. If that Readiness Score drops below 50, we abort the heavy lifting and switch to recovery. You don't move unless the data says MOVE!",
    icon: <Target className="w-6 h-6" />,
    color: "emerald"
  },
  {
    act: "ACT II",
    location: "THE BIO-LAB",
    persona: "THE SCIENTIST",
    title: "Health Analysis Protocol",
    directions: "[A HUM OF COOLING FANS. MICROSCOPIC SCANS OVERLAY THE VIEWPORT.]",
    dialogue: "Fascinating... your metabolic signature is unique. Here in the Bio-Lab, we strip away the vanity and look at the chemistry. BMI, TDEE, BMR—these aren't just acronyms; they are the laws of your physical existence. We calculate your specific calorie ceiling and protein requirements based on your unique tissue density. Precision is our only religion here.",
    icon: <LineChart className="w-6 h-6" />,
    color: "blue"
  },
  {
    act: "ACT III",
    location: "THE FORGE (HEAVY SECTOR)",
    persona: "DRILL SERGEANT",
    title: "Iron Core Workouts",
    directions: "[THE CLANKING OF CHROME PLATES. STEAM HISSES FROM HYDRAULIC PISTONS.]",
    dialogue: "DROP AND GIVE ME DATA! The Forge is where we break you to build you! We've got routines for Muscle Gain, Fat Loss, and pure unadulterated Power! You hit 'Start,' and the AI counts the seconds. No rest for the weary! Use the voice-guided countdown—if you stop before the beep, you stay in the Forge until the job is DONE!",
    icon: <Flame className="w-6 h-6" />,
    color: "orange"
  },
  {
    act: "ACT IV",
    location: "THE SUPPLY DEPOT",
    persona: "THE NUTRITIONIST",
    title: "Fuel Scoping & Ingestion",
    directions: "[THE SCENT OF FRESH GREENS. A DIGITAL SCANNER CHIRPS AS IT IDENTIFIES MACROS.]",
    dialogue: "You can't fire a cannon from a canoe. To win, you must fuel properly. Point your camera at your plate—the Vision AI will dissect that meal into its base components. Protein, Carbs, Fats. We check for your specific allergies automatically. If I see a peanut in a restricted profile, I'm cutting the power! Log it, track it, or starve the progress!",
    icon: <Zap className="w-6 h-6" />,
    color: "rose"
  },
  {
    act: "ACT V",
    location: "THE INNER SANCTUARY",
    persona: "ZEN MASTER",
    title: "Yoga & Neural Reset",
    directions: "[SOFT AMBIENT HUM. CHERRY BLOSSOM PETALS DRIFT ACROSS THE INTERFACE.]",
    dialogue: "True strength... is quiet. In the Sanctuary, we repair the damage done in the Forge. Whether it's a Vinyasa flow in English or a guided breathwork session in Hindi, we realign the spirit. Balance your adrenaline with cortisol management. Inhale the future, exhale the limitations. Peace is your ultimate weapon.",
    icon: <Wind className="w-6 h-6" />,
    color: "indigo"
  },
  {
    act: "ACT VI",
    location: "THE WAR ROOM",
    persona: "THE ANALYST",
    title: "Trajectory Projection",
    directions: "[PINS DROPPING ON A DIGITAL MAP. TREND LINES CLIMBING AGGRESSIVELY.]",
    dialogue: "Check the scoreboard. We're not looking at yesterday; we're looking at thirty days from now. My predictive models take your current consistency and plot your future self. If that line dips, we change the strategy. If it climbs, we double down. We don't hope for progress—we schedule it.",
    icon: <LineChart className="w-6 h-6" />,
    color: "purple"
  },
  {
    act: "ACT VII",
    location: "THE PERIMETER WALL",
    persona: "THE GUARDIAN",
    title: "Risk & Mitigation",
    directions: "[SCANNING FOR ANOMALIES. SHIELD GAUGES PULSING AMBER.]",
    dialogue: "I am the wall between you and injury. I scan your history for stress fractures, metabolic burnout, and cardiovascular strain. One red flag and we pivot. We aren't just building a body for a season; we're building a fortress for a lifetime. Stay within parameters, and you remain invincible.",
    icon: <Shield className="w-6 h-6" />,
    color: "amber"
  },
  {
    act: "ACT VIII",
    location: "THE RECREATION DECK",
    persona: "PRO GAMER",
    title: "The Health Arcade",
    directions: "[NEON LIGHTS FLASH. 8-BIT MUSIC CHIRPS LOUDLY.]",
    dialogue: "LEVEL UP! Welcome to the Arcade! Who said fitness was a chore? We got Calorie Crusher, Macro Trivia, and Memory Sync! Burn those mental calories to unlock trophies. Compete with your previous best. High scores mean higher gains! Don't just work out—PLAY for your life!",
    icon: <Gamepad2 className="w-6 h-6" />,
    color: "cyan"
  },
  {
    act: "ACT IX",
    location: "THE CORE VOID",
    persona: "THE MASTERMIND",
    title: "AI Oracle Briefing",
    directions: "[TOTAL SILENCE. A VIOLET NEURAL NETWORK GLOWS IN THE DARKNESS.]",
    dialogue: "I am the sum of all your data. I see the patterns you ignore. Ask me anything, and I will filter the noise of the internet to give you the signal of truth. I am your coach, your mentor, and your silent partner. Together, we are the architect of your evolution. The briefing is over. Get to work.",
    icon: <Brain className="w-6 h-6" />,
    color: "violet"
  }
];

export const SystemOverview = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 pb-24 selection:bg-emerald-500/30">
      <div className="max-w-4xl mx-auto pt-20 px-6">
        <header className="mb-20 text-center relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-emerald-500/10 blur-[100px] rounded-full" />
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Live Operational Script
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-4">
            FitTrack <span className="text-emerald-500">Protocol</span>
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
            Document ID: FT-AI-S01 // Level 5 Clearance Required
          </p>
        </header>

        <div className="space-y-16">
          {acts.map((act, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l border-white/5 pb-8"
            >
              <div className={cn(
                "absolute -left-3 top-0 w-6 h-6 rounded-lg flex items-center justify-center shadow-lg transform rotate-45 transition-all group-hover:rotate-0",
                act.color === "emerald" && "bg-emerald-500 shadow-emerald-500/20",
                act.color === "blue" && "bg-blue-500 shadow-blue-500/20",
                act.color === "orange" && "bg-orange-500 shadow-orange-500/20",
                act.color === "rose" && "bg-rose-500 shadow-rose-500/20",
                act.color === "indigo" && "bg-indigo-500 shadow-indigo-500/20",
                act.color === "purple" && "bg-purple-500 shadow-purple-500/20",
                act.color === "amber" && "bg-amber-500 shadow-amber-500/20",
                act.color === "cyan" && "bg-cyan-500 shadow-cyan-500/20",
                act.color === "violet" && "bg-violet-500 shadow-violet-500/20"
              )}>
                <div className="-rotate-45 text-white scale-75">
                   {act.icon}
                </div>
              </div>

              <div className="group cursor-default">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-black text-slate-600 tracking-[0.4em]">{act.act}</span>
                  <div className="h-[1px] flex-1 bg-white/5" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{act.location}</span>
                </div>

                <div className="space-y-4">
                  <h2 className="text-2xl font-black text-white uppercase group-hover:text-emerald-400 transition-colors">
                    {act.title}
                  </h2>
                  
                  <div className="font-mono text-[10px] text-slate-500 italic bg-white/5 p-3 rounded-lg border border-white/5">
                    {act.directions}
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest",
                      act.color === "emerald" && "text-emerald-400",
                      act.color === "blue" && "text-blue-400",
                      act.color === "orange" && "text-orange-400",
                      act.color === "rose" && "text-rose-400",
                      act.color === "indigo" && "text-indigo-400",
                      act.color === "purple" && "text-purple-400",
                      act.color === "amber" && "text-amber-400",
                      act.color === "cyan" && "text-cyan-400",
                      act.color === "violet" && "text-violet-400"
                    )}>
                      {act.persona}:
                    </span>
                    <p className="text-lg font-medium leading-relaxed text-slate-200">
                      "{act.dialogue}"
                    </p>
                  </div>
                </div>
              </div>

              {index < acts.length - 1 && (
                <div className="mt-12 flex justify-center">
                  <ChevronRight className="w-5 h-5 text-slate-800 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <footer className="mt-32 pt-12 border-t border-white/5 text-center">
          <div className="inline-flex items-center gap-6 text-slate-600 font-black text-[10px] uppercase tracking-[0.5em]">
            <span>End of Transmission</span>
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>FitTrack AI Core</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
