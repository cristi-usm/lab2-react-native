import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './context/AppContext';
import { useRanking } from './hooks/useRanking';
import WelcomeScreen from './screens/WelcomeScreen';
import VotingScreen from './screens/VotingScreen';
import ResultsScreen from './screens/ResultsScreen';

function Main() {
  const { setUsername, saveResult } = useApp();
  const [screen, setScreen] = useState('welcome');
  const [currentUser, setCurrentUser] = useState('');
  const { startTournament, pickWinner, getCurrentMatch, winner, getRanking, totalMatches, matchesDone } = useRanking();

  function handleStart(name) {
    setCurrentUser(name);
    setUsername(name);
    startTournament();
    setScreen('voting');
  }

  useEffect(() => {
    if (winner) {
      saveResult(currentUser, winner);
      setScreen('results');
    }
  }, [winner]);

  function handleRestart() {
    setScreen('welcome');
  }

  if (screen === 'welcome') {
    return <WelcomeScreen onStart={handleStart} />;
  }

  if (screen === 'voting') {
    return (
      <VotingScreen
        match={getCurrentMatch()}
        onPick={pickWinner}
        matchesDone={matchesDone}
        totalMatches={totalMatches}
      />
    );
  }

  if (screen === 'results') {
    return <ResultsScreen winner={winner} ranking={getRanking()} onRestart={handleRestart} />;
  }

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Main />
    </AppProvider>
  );
}
