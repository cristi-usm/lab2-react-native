import React, { useState, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { RankingProvider, RankingContext } from './context/RankingContext';
import StartScreen from './components/StartScreen';
import VotingScreen from './components/VotingScreen';
import RankingScreen from './components/RankingScreen';
import StatsScreen from './components/StatsScreen';

const AppContent = () => {
  const [screen, setScreen] = useState('start');
  const { startNewTournament } = useContext(RankingContext);

  const handleStart = () => {
    startNewTournament(); // resetează complet turneul
    setScreen('voting');
  };

  const handleFinish = () => setScreen('ranking');
  const handleRestart = () => setScreen('start');
  const handleStats = () => setScreen('stats');

  const renderScreen = () => {
    switch (screen) {
      case 'start':
        return <StartScreen onStart={handleStart} />;
      case 'voting':
        return <VotingScreen onFinish={handleFinish} />;
      case 'ranking':
        return <RankingScreen onRestart={handleRestart} onStats={handleStats} />;
      case 'stats':
        return <StatsScreen onBack={() => setScreen('ranking')} />;
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return <View style={styles.container}>{renderScreen()}</View>;
};

export default function App() {
  return (
    <RankingProvider>
      <AppContent />
    </RankingProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});
