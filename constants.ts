import { Exercise, UserProfile } from './types';

export const INITIAL_EXERCISES: Exercise[] = [
  { id: '1', name: 'Ходьба', lvl: 1, isActive: false },
  { id: '2', name: 'Бег', lvl: 1, isActive: false },
  { id: '3', name: 'Велотренажёр', lvl: 1, isActive: false },
  { id: '4', name: 'Пресс', lvl: 1, isActive: false },
  { id: '5', name: 'Скакалка', lvl: 1, isActive: false },
];

export const INITIAL_PROFILE: UserProfile = {
  height: 0,
  weight: 0,
  targetWeight: 0,
  age: 0,
  dailyCaloriesTarget: 2000,
  remindersEnabled: false,
};

export const NOTE_CATEGORIES = ['Идеи', 'Тренировки', 'Цели', 'Напоминания'] as const;
