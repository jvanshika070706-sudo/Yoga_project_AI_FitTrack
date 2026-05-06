export interface UserProfile {
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: 'male' | 'female' | 'other';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'fat_loss' | 'muscle_gain' | 'maintain' | 'fitness';
  allergies: string;
  foodPreferences: string;
  cycle?: {
    sleepTime: string;
    wakeTime: string;
    workHours: string;
    mealTimes: string[];
  };
}

export interface WorkoutSession {
  id: string;
  startTime: number;
  endTime?: number;
  duration?: number;
  exercises: string[];
}

export interface ProgressLog {
  date: string;
  weight: number;
  caloriesConsumed?: number;
  caloriesBurned?: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface FoodLog {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  category: 'growth' | 'risk' | 'neutral';
  timestamp: string;
}
