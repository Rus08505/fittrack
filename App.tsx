import React from 'react';
import { AppProvider, useApp } from './AppContext';
import { ScreenName } from './types';
import Layout from './components/Layout';

// Screens
import WorkoutsScreen from './screens/WorkoutsScreen';
import CaloriesScreen from './screens/CaloriesScreen';
import GuideScreen from './screens/GuideScreen';
import StatsScreen from './screens/StatsScreen';
import SettingsScreen from './screens/SettingsScreen';
import CalendarScreen from './screens/CalendarScreen';
import NotesScreen from './screens/NotesScreen';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case ScreenName.WORKOUTS:
      return <WorkoutsScreen />;
    case ScreenName.CALORIES:
      return <CaloriesScreen />;
    case ScreenName.GUIDE:
      return <GuideScreen />;
    case ScreenName.STATS:
      return <StatsScreen />;
    case ScreenName.SETTINGS:
      return <SettingsScreen />;
    case ScreenName.CALENDAR:
      return <CalendarScreen />;
    case ScreenName.NOTES:
      return <NotesScreen />;
    default:
      return <WorkoutsScreen />;
  }
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Layout>
        <ScreenRouter />
      </Layout>
    </AppProvider>
  );
};

export default App;
