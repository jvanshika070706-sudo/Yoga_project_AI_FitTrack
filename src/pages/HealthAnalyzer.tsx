import React, { useState, useEffect } from 'react';
import { Card, Button, Input, Select } from '../components/ui';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Activity, Calculator, Info, InfoIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface HealthAnalyzerProps {
  profile: UserProfile;
}

export const HealthAnalyzer = ({ profile }: HealthAnalyzerProps) => {
  const [data, setData] = useState({
    weight: profile.weight,
    height: profile.height,
    age: profile.age,
    gender: profile.gender,
    activityLevel: profile.activityLevel,
    goal: profile.goal
  });

  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    // BMR
    const bmr = data.gender === 'male' 
      ? (10 * data.weight) + (6.25 * data.height) - (5 * data.age) + 5
      : (10 * data.weight) + (6.25 * data.height) - (5 * data.age) - 161;
    
    const activityMultipliers: any = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };

    const tdee = Math.round(bmr * activityMultipliers[data.activityLevel]);
    
    // Goal adjustments
    let targetCalories = tdee;
    if (data.goal === 'fat_loss') targetCalories -= 500;
    if (data.goal === 'muscle_gain') targetCalories += 300;

    // Macros (Standard 40/30/30 split or adjusted)
    // Protein: 2g per kg (for active/muscle) or 1.2-1.5 for rest
    const proteinGrams = Math.round(data.weight * (data.goal === 'muscle_gain' ? 2.2 : 1.8));
    const fatsGrams = Math.round((targetCalories * 0.25) / 9);
    const carbsGrams = Math.round((targetCalories - (proteinGrams * 4) - (fatsGrams * 9)) / 4);

    const bmi = Number((data.weight / ((data.height / 100) ** 2)).toFixed(1));
    let bmiCategory = '';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Healthy';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    setResults({
      bmr,
      tdee,
      targetCalories,
      macros: [
        { name: 'Protein', value: proteinGrams * 4, grams: proteinGrams, color: '#10b981' },
        { name: 'Carbs', value: carbsGrams * 4, grams: carbsGrams, color: '#3b82f6' },
        { name: 'Fats', value: fatsGrams * 9, grams: fatsGrams, color: '#f59e0b' },
      ],
      bmi,
      bmiCategory
    });
  };

  useEffect(() => {
    calculate();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Input Section */}
      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-emerald-600" /> Metric Analyzer
          </h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Weight (kg)</label>
              <Input type="number" value={data.weight} onChange={e => setData({...data, weight: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Height (cm)</label>
              <Input type="number" value={data.height} onChange={e => setData({...data, height: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Age</label>
              <Input type="number" value={data.age} onChange={e => setData({...data, age: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Activity</label>
              <Select value={data.activityLevel} onChange={e => setData({...data, activityLevel: e.target.value as any})}>
                <option value="sedentary">Sedentary</option>
                <option value="light">Light</option>
                <option value="moderate">Moderate</option>
                <option value="active">Active</option>
                <option value="very_active">Very Active</option>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Goal</label>
              <Select value={data.goal} onChange={e => setData({...data, goal: e.target.value as any})}>
                <option value="fat_loss">Fat Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="maintain">Maintain</option>
                <option value="fitness">Fitness</option>
              </Select>
            </div>
            <Button className="w-full mt-4" onClick={calculate}>Recalculate</Button>
          </div>
        </Card>

        <Card className="p-6 bg-slate-900 text-white">
          <h4 className="font-bold mb-3 flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-400" /> Why calories matter?
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Your TDEE (Total Daily Energy Expenditure) is the amount of energy your body burns in a day. 
            Understanding this baseline allows you to manipulate your intake for specific goals like tissue growth or fat mobilization.
          </p>
        </Card>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-2 space-y-8">
        {results && (
          <>
            {/* Top Summaries */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-8 text-center border-emerald-100 bg-emerald-50/30">
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Daily Calorie Target</div>
                <div className="text-5xl font-black text-emerald-600 mb-2">{results.targetCalories}</div>
                <div className="text-slate-400 text-sm">kcal / day</div>
              </Card>

              <Card className="p-8 text-center border-blue-100 bg-blue-50/30">
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Body Mass Index (BMI)</div>
                <div className="text-5xl font-black text-blue-600 mb-2">{results.bmi}</div>
                <div className={`text-sm font-bold uppercase tracking-widest ${
                   results.bmiCategory === 'Healthy' ? 'text-emerald-500' : 'text-orange-500'
                }`}>
                  {results.bmiCategory}
                </div>
              </Card>
            </div>

            {/* Macros Breakdown */}
            <Card className="p-8">
              <h3 className="font-bold mb-8 text-xl">Macronutrient Distribution</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={results.macros}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {results.macros.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: any) => [`${value} kcal`, 'Calories']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-6">
                  {results.macros.map((macro: any) => (
                    <div key={macro.name} className="space-y-2">
                       <div className="flex justify-between items-end">
                         <span className="font-bold text-slate-700">{macro.name}</span>
                         <span className="text-slate-400 text-sm font-mono">{macro.grams}g</span>
                       </div>
                       <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(macro.value / results.targetCalories) * 100}%` }}
                            className="h-full" 
                            style={{ backgroundColor: macro.color }} 
                          />
                       </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 italic">
                    * Values calculated based on your profile and {data.goal.replace('_', ' ')} goal.
                  </div>
                </div>
              </div>
            </Card>

            {/* Education Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <InfoBox 
                 title="Protein" 
                 content="Essential for tissue repair and muscle protein synthesis."
                 color="emerald"
               />
               <InfoBox 
                 title="Carbs" 
                 content="Primary energy source for brain and high-intensity workouts."
                 color="blue"
               />
               <InfoBox 
                 title="Fats" 
                 content="Required for hormone production and vitamin absorption."
                 color="amber"
               />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const InfoBox = ({ title, content, color }: any) => {
  const colors: any = {
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-800",
    blue: "border-blue-100 bg-blue-50 text-blue-800",
    amber: "border-amber-100 bg-amber-50 text-amber-800",
  };
  return (
    <div className={cn("p-4 rounded-xl border text-xs leading-relaxed", colors[color])}>
      <div className="font-bold uppercase tracking-widest mb-1">{title}</div>
      {content}
    </div>
  );
};
