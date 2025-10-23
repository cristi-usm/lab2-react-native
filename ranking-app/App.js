import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  Pressable, 
  Image, 
  ScrollView, 
  TextInput,
  Alert,
  FlatList
} from 'react-native';

export default function App() {
  const MAX_PAIRS = 8; 
  const [objects, setObjects] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [userName, setUserName] = useState('');
  const [currentRound, setCurrentRound] = useState([]);
  const [votingHistory, setVotingHistory] = useState([]);
  const [allPairs, setAllPairs] = useState([]);
  const [currentPairIndex, setCurrentPairIndex] = useState(0);
  const [scores, setScores] = useState({});
  const [finalRanking, setFinalRanking] = useState([]);
  const [showRanking, setShowRanking] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [users, setUsers] = useState([]);
  

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Încarcă obiectele
      const objectsData = require('./data/objects.json');
      const limited = objectsData.slice(0, 6);
      setObjects(limited);
      
      // Încarcă utilizatorii
      const usersData = require('./data/users.json');
      setUsers(usersData);
      
      // Inițializează primul round
      initializeRound(limited);
    } catch (error) {
      console.error('Eroare la încărcarea datelor:', error);
    }
  };

  const initializeRound = (objectsList) => {
    // Generează toate perechile posibile pentru a garanta că fiecare obiect apare
    const pairs = [];
    for (let i = 0; i < objectsList.length; i++) {
      for (let j = i + 1; j < objectsList.length; j++) {
        pairs.push([objectsList[i], objectsList[j]]);
      }
    }
    
    // Amestecă perechile pentru varietate
    const shuffledPairs = pairs.sort(() => Math.random() - 0.5);
    const limitedPairs = shuffledPairs.slice(0, Math.min(MAX_PAIRS, shuffledPairs.length));
    setAllPairs(limitedPairs);
    setCurrentRound(limitedPairs[0]);
    setCurrentPairIndex(0);
    
    const initScores = {};
    for (const obj of objectsList) initScores[obj.id] = 0;
    setScores(initScores);
    setVotingHistory([]);
  };

  const handleVote = (selectedObjectId) => {
    setVotingHistory(prev => [...prev, selectedObjectId]);
    setScores(prev => ({ ...prev, [selectedObjectId]: (prev[selectedObjectId] || 0) + 1 }));

    // Trece la următoarea pereche
    if (currentPairIndex + 1 >= allPairs.length) {
      generateFinalRankingFromScores();
      return;
    }
    
    setCurrentPairIndex(currentPairIndex + 1);
    setCurrentRound(allPairs[currentPairIndex + 1]);
  };

  const generateFinalRankingFromScores = () => {
    const sorted = [...objects]
      .map(obj => ({ object: obj, wins: scores[obj.id] || 0 }))
      .sort((a, b) => b.wins - a.wins);
    const ranking = sorted.map((item, index) => ({ position: index + 1, object: item.object }));
    setFinalRanking(ranking);
    setShowRanking(true);
    const historyOrder = sorted.map(item => item.object.id);
    saveUserResults(historyOrder);
  };

  const saveUserResults = async (history) => {
    if (!currentUser) return;
    
    const userResult = {
      userId: currentUser.id,
      userName: currentUser.name,
      ranking: history,
      timestamp: new Date().toISOString()
    };
    
    const updatedUsers = [...users];
    const userIndex = updatedUsers.findIndex(u => u.id === currentUser.id);
    
    if (userIndex >= 0) {
      updatedUsers[userIndex].results = updatedUsers[userIndex].results || [];
      updatedUsers[userIndex].results.push(userResult);
    }
    
    setUsers(updatedUsers);
  };

  const handleUserRegistration = () => {
    if (!userName.trim()) {
      Alert.alert('Eroare', 'Te rog introdu numele tău!');
      return;
    }
    
    const newUser = {
      id: Date.now(),
      name: userName.trim(),
      results: []
    };
    
    setCurrentUser(newUser);
    setUsers([...users, newUser]);
    setUserName('');
  };

  const resetVoting = () => {
    setVotingHistory([]);
    setFinalRanking([]);
    setShowRanking(false);
    setShowStats(false);
    initializeRound(objects);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserName('');
    setVotingHistory([]);
    setFinalRanking([]);
    setShowRanking(false);
    setShowStats(false);
    initializeRound(objects);
  };

  const renderObjectCard = (object) => (
    <Pressable 
      style={styles.objectCard}
      onPress={() => handleVote(object.id)}
    >
      <Image source={{ uri: object.image }} style={styles.objectImage} />
      <Text style={styles.objectName}>{object.name}</Text>
    </Pressable>
  );

  const renderRankingItem = ({ item, index }) => (
    <View style={styles.rankingItem}>
      <Text style={styles.rankingPosition}>#{item.position}</Text>
      <Image source={{ uri: item.object.image }} style={styles.rankingImage} />
      <View style={styles.rankingInfo}>
        <Text style={styles.rankingName}>{item.object.name}</Text>
        <Text style={styles.rankingDescription}>{item.object.description}</Text>
      </View>
    </View>
  );

  const renderStatsItem = ({ item }) => (
    <View style={styles.statsItem}>
      <Text style={styles.statsUserName}>{item.userName}</Text>
      <Text style={styles.statsDate}>
        {new Date(item.timestamp).toLocaleDateString('ro-RO')}
      </Text>
      <Text style={styles.statsRanking}>
        Câștigător: {objects.find(obj => obj.id === item.ranking[0])?.name}
      </Text>
    </View>
  );

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Aplicația de Clasament</Text>
        <Text style={styles.subtitle}>Care este mâncarea ta preferată?</Text>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Introdu numele tău"
            value={userName}
            onChangeText={setUserName}
          />
          <Pressable style={styles.button} onPress={handleUserRegistration}>
            <Text style={styles.buttonText}>Începe Votarea</Text>
          </Pressable>
        </View>
        
        <StatusBar style="auto" />
      </View>
    );
  }

  if (showStats) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Statistici</Text>
        
        <FlatList
          data={users.flatMap(user => user.results || [])}
          renderItem={renderStatsItem}
          keyExtractor={(item, index) => `${item.userId}-${index}`}
          style={styles.statsList}
        />
        
        <View style={styles.navigationContainer}>
          <Pressable style={styles.secondaryButton} onPress={() => setShowStats(false)}>
            <Text style={styles.secondaryButtonText}>Înapoi</Text>
          </Pressable>
          <Pressable style={styles.secondaryButton} onPress={handleLogout}>
            <Text style={styles.secondaryButtonText}>Pagina Principală</Text>
          </Pressable>
        </View>
        
        <StatusBar style="auto" />
      </View>
    );
  }

  if (showRanking) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Clasamentul Final</Text>
        <Text style={styles.subtitle}>Felicitări, {currentUser.name}!</Text>
        
        <FlatList
          data={finalRanking}
          renderItem={renderRankingItem}
          keyExtractor={(item) => item.object.id.toString()}
          style={styles.rankingList}
        />
        
        <View style={styles.buttonContainer}>
          <Pressable style={styles.button} onPress={resetVoting}>
            <Text style={styles.buttonText}>Votează Din Nou</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setShowStats(true)}>
            <Text style={styles.buttonText}>Vezi Statistici</Text>
          </Pressable>
        </View>
        
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alege mâncarea ta preferată</Text>
      <Text style={styles.subtitle}>Round {currentPairIndex + 1} / 8</Text>
      
        <View style={styles.votingContainer}>
          {currentRound.map((object) => (
            <View key={object.id} style={styles.votingCard}>
              {renderObjectCard(object)}
            </View>
          ))}
        </View>
      
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  inputContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    width: '80%',
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  secondaryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  votingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 30,
  },
  votingCard: {
    flex: 1,
    marginHorizontal: 10,
  },
  objectCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  objectImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  objectName: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  progressText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666',
    marginTop: 20,
  },
  rankingList: {
    flex: 1,
    marginVertical: 20,
  },
  rankingItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  rankingPosition: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginRight: 15,
    minWidth: 40,
  },
  rankingImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  rankingInfo: {
    flex: 1,
  },
  rankingName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  rankingDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  statsList: {
    flex: 1,
    marginVertical: 20,
  },
  statsItem: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statsUserName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  statsDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  statsRanking: {
    fontSize: 14,
    color: '#007AFF',
  },
});
