export enum ScreenName {
  WORKOUTS = 'WORKOUTS',
  CALORIES = 'CALORIES',
  GUIDE = 'GUIDE',
  STATS = 'STATS',
  SETTINGS = 'SETTINGS',
  CALENDAR = 'CALENDAR',
  NOTES = 'NOTES',
}

export interface Exercise {
  id: string;
  name: string;
  lvl: number;
  isActive: boolean;
}

export interface WorkoutSession {
  id: string;
  date: string; // ISO string
  durationSeconds: number;
  caloriesBurned: number;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  date: string; // ISO string
}

export interface Note {
  id: string;
  title: string;
  body: string;
  date: string;
  category: NoteCategory;
}

export type NoteCategory = 'Идеи' | 'Тренировки' | 'Цели' | 'Напоминания';

export interface UserProfile {
  height: number;
  weight: number;
  targetWeight: number;
  age: number;
  dailyCaloriesTarget: number;
  remindersEnabled: boolean;
}

export interface AppState {
  profile: UserProfile;
  exercises: Exercise[];
  workoutHistory: WorkoutSession[];
  meals: Meal[];
  notes: Note[];
  manualCalendarMarks: string[]; // array of date strings YYYY-MM-DD
}

export interface AppContextType extends AppState {
  setProfile: (profile: UserProfile) => void;
  toggleExercise: (id: string) => void;
  addWorkoutSession: (session: WorkoutSession) => void;
  addMeal: (meal: Meal) => void;
  deleteMeal: (id: string) => void;
  addNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  toggleCalendarMark: (dateStr: string) => void;
  currentScreen: ScreenName;
  navigate: (screen: ScreenName) => void;
}
