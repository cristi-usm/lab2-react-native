import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { UserProvider } from './src/context/UserContext';
import { LoginScreen } from './src/screens/LoginScreen';
import { TournamentScreen } from './src/screens/TournamentScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { StatsScreen } from './src/screens/StatsScreen';
import { useTournamentLogic } from './src/hooks/useTournamentLogic';

const AppContent = () => {
  const [currentScreen, setCurrentScreen] = useState<'LOGIN' | 'TOURNAMENT' | 'RESULTS' | 'STATS'>('LOGIN');

  const { currentPair, handleVote, isFinished, winner, history, initTournament } = useTournamentLogic();

  const startTournament = () => {
    initTournament();
    setCurrentScreen('TOURNAMENT');
  };

  const showStats = () => {
    setCurrentScreen('STATS');
  };

  const goHome = () => {
    setCurrentScreen('LOGIN');
  };

  React.useEffect(() => {
    if (isFinished && winner) {
      setCurrentScreen('RESULTS');
    }
  }, [isFinished, winner]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {currentScreen === 'LOGIN' && (
        <LoginScreen onLogin={startTournament} onViewStats={showStats} />
      )}
      {currentScreen === 'TOURNAMENT' && (
        <TournamentScreen currentPair={currentPair} onVote={handleVote} />
      )}
      {currentScreen === 'RESULTS' && winner && (
        <ResultsScreen
          winner={winner}
          history={history}
          onRestart={startTournament}
          onHome={goHome}
        />
      )}
      {currentScreen === 'STATS' && (
        <StatsScreen onBack={goHome} />
      )}
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
