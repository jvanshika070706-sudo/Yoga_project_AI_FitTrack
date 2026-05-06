import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, Input, Select, Card } from '../components/ui';
import { UserProfile } from '../types';
import { Activity, ArrowLeft, ArrowRight, Moon, Coffee, Briefcase } from 'lucide-react';

interface AuthPageProps {
  onBack: () => void;
  onComplete: (profile: UserProfile) => void;
}

export const AuthPage = ({ onBack, onComplete }: AuthPageProps) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 25,
    weight: 70,
    height: 175,
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'fitness',
    allergies: '',
    foodPreferences: '',
    cycle: {
      sleepTime: '22:00',
      wakeTime: '06:00',
      workHours: '09:00 - 17:00',
      mealTimes: ['08:00', '13:00', '20:00']
    }
  });

  const nextStep = () => {
    if (profile.name) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(profile);
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-6 pt-20">
      <div className="w-full max-w-xl">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={step === 1 ? onBack : () => setStep(1)} 
          className="mb-6 gap-2 text-emerald-700"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>

        <Card className="p-8 md:p-12 shadow-xl border-emerald-100">
          <div className="flex items-center gap-2 mb-8 justify-center">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">FitTrack AI Pro</span>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-2">Create Your Profile</h2>
                  <p className="text-slate-500 mb-8">Basic metrics for your health baseline</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                    <Input 
                      placeholder="John Doe" 
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Gender</label>
                    <Select
                      value={profile.gender}
                      onChange={(e) => setProfile({ ...profile, gender: e.target.value as any })}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Age</label>
                    <Input 
                      type="number" 
                      value={profile.age}
                      onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Weight (kg)</label>
                    <Input 
                      type="number" 
                      value={profile.weight}
                      onChange={(e) => setProfile({ ...profile, weight: Number(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Height (cm)</label>
                    <Input 
                      type="number" 
                      value={profile.height}
                      onChange={(e) => setProfile({ ...profile, height: Number(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Goal</label>
                    <Select
                      value={profile.goal}
                      onChange={(e) => setProfile({ ...profile, goal: e.target.value as any })}
                    >
                      <option value="fat_loss">Fat Loss</option>
                      <option value="muscle_gain">Muscle Gain</option>
                      <option value="maintain">Maintain Weight</option>
                      <option value="fitness">General Fitness</option>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Activity Level</label>
                  <Select
                    value={profile.activityLevel}
                    onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value as any })}
                  >
                    <option value="sedentary">Sedentary (Little to no exercise)</option>
                    <option value="light">Lightly Active (1-3 days/week)</option>
                    <option value="moderate">Moderately Active (3-5 days/week)</option>
                    <option value="active">Active (6-7 days/week)</option>
                    <option value="very_active">Very Active (Heavy training)</option>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Allergies</label>
                    <Input 
                      placeholder="e.g. Nuts, Dairy" 
                      value={profile.allergies}
                      onChange={(e) => setProfile({ ...profile, allergies: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Food Preferences</label>
                    <Input 
                      placeholder="e.g. Vegan, Keto" 
                      value={profile.foodPreferences}
                      onChange={(e) => setProfile({ ...profile, foodPreferences: e.target.value })}
                    />
                  </div>
                </div>

                <Button onClick={nextStep} className="w-full gap-2" size="lg">
                  Next: Lifestyle Cycle <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-2">Life Cycle</h2>
                  <p className="text-slate-500 mb-8">When do you sleep, work, and eat?</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                       <Moon className="w-5 h-5 text-indigo-500" />
                       <span className="font-semibold text-slate-700">Sleep Schedule</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Sleep Time</label>
                        <Input 
                          type="time" 
                          value={profile.cycle?.sleepTime}
                          onChange={(e) => setProfile({ ...profile, cycle: { ...profile.cycle!, sleepTime: e.target.value } })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Wake Time</label>
                        <Input 
                          type="time" 
                          value={profile.cycle?.wakeTime}
                          onChange={(e) => setProfile({ ...profile, cycle: { ...profile.cycle!, wakeTime: e.target.value } })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                       <Briefcase className="w-5 h-5 text-slate-600" />
                       <span className="font-semibold text-slate-700">Work Routine</span>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Main Work Hours</label>
                      <Input 
                        placeholder="e.g. 09:00 - 17:00" 
                        value={profile.cycle?.workHours}
                        onChange={(e) => setProfile({ ...profile, cycle: { ...profile.cycle!, workHours: e.target.value } })}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                       <Coffee className="w-5 h-5 text-amber-500" />
                       <span className="font-semibold text-slate-700">Typical Meal Times</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                       {profile.cycle?.mealTimes.map((time, idx) => (
                         <Input 
                            key={idx}
                            type="time" 
                            value={time}
                            onChange={(e) => {
                              const newMeals = [...profile.cycle!.mealTimes];
                              newMeals[idx] = e.target.value;
                              setProfile({ ...profile, cycle: { ...profile.cycle!, mealTimes: newMeals } });
                            }}
                          />
                       ))}
                    </div>
                  </div>
                </div>

                <Button onClick={handleSubmit} className="w-full shadow-xl shadow-emerald-200" size="lg">
                  Complete Setup
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </div>
  );
};
