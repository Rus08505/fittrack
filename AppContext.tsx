import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  AppContextType, 
  AppState, 
  ScreenName, 
  UserProfile, 
  Exercise, 
  WorkoutSession, 
  Meal, 
  Note 
} from './types';
import { INITIAL_EXERCISES, INITIAL_PROFILE } from './constants';

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'fitTrackPro_data_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenName>(ScreenName.WORKOUTS);

  // Data State
  const [profile, setProfileState] = useState<UserProfile>(INITIAL_PROFILE);
  const [exercises, setExercises] = useState<Exercise[]>(INITIAL_EXERCISES);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>([]);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [manualCalendarMarks, setManualCalendarMarks] = useState<string[]>([]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: AppState = JSON.parse(stored);
        setProfileState(parsed.profile || INITIAL_PROFILE);
        setExercises(parsed.exercises?.length ? parsed.exercises : INITIAL_EXERCISES);
        setWorkoutHistory(parsed.workoutHistory || []);
        setMeals(parsed.meals || []);
        setNotes(parsed.notes || []);
        setManualCalendarMarks(parsed.manualCalendarMarks || []);
      } catch (e) {
        console.error("Failed to load data", e);
      }
    }
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    const data: AppState = {
      profile,
      exercises,
      workoutHistory,
      meals,
      notes,
      manualCalendarMarks
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [profile, exercises, workoutHistory, meals, notes, manualCalendarMarks]);

  // Actions
  const setProfile = (newProfile: UserProfile) => setProfileState(newProfile);

  const toggleExercise = (id: string) => {
    setExercises(prev => prev.map(ex => 
      ex.id === id ? { ...ex, isActive: !ex.isActive } : ex
    ));
  };

  const addWorkoutSession = (session: WorkoutSession) => {
    setWorkoutHistory(prev => [...prev, session]);
  };

  const addMeal = (meal: Meal) => {
    setMeals(prev => [...prev, meal]);
  };

  const deleteMeal = (id: string) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const addNote = (note: Note) => {
    setNotes(prev => [note, ...prev]);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const toggleCalendarMark = (dateStr: string) => {
    setManualCalendarMarks(prev => {
      if (prev.includes(dateStr)) {
        return prev.filter(d => d !== dateStr);
      } else {
        return [...prev, dateStr];
      }
    });
  };

  const navigate = (screen: ScreenName) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  return (
    <AppContext.Provider value={{
      currentScreen,
      navigate,
      profile,
      setProfile,
      exercises,
      toggleExercise,
      workoutHistory,
      addWorkoutSession,
      meals,
      addMeal,
      deleteMeal,
      notes,
      addNote,
      deleteNote,
      manualCalendarMarks,
      toggleCalendarMark
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
