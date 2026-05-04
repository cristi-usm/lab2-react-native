import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { RankingProvider, useRanking } from './src/context/RankingContext';
import HomeScreen from './src/screens/HomeScreen';
import VotingScreen from './src/screens/VotingScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import StatsScreen from './src/screens/StatsScreen';

/**
 * App — root component.
 * Wraps the whole tree in <RankingProvider> so any screen can read/write
 * shared state via useRanking().
 *
 * Simple state-driven router (no react-navigation needed for this lab —
 * keeps dependencies minimal and the lab requirements clean).
 */
function ScreenRouter() {
  const { screen } = useRanking();

  switch (screen) {
    case 'voting':
      return <VotingScreen />;
    case 'results':
      return <ResultsScreen />;
    case 'stats':
      return <StatsScreen />;
    case 'home':
    default:
      return <HomeScreen />;
  }
}

export default function App() {
  return (
    <RankingProvider>
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <ScreenRouter />
        </View>
        <StatusBar style="dark" />
      </SafeAreaView>
    </RankingProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    flex: 1,
  },
});
