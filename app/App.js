
import {Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import CATS from "./cats.json"
import {useMemo, useState} from "react";
import Pereche from "./Pereche";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Bracket from "./Bracket";

const IMG = {
  'pisica1.jpg': require('./images/pisica1.jpg'),
  'pisica2.jpg': require('./images/pisica2.jpg'),
  'pisica3.jpg': require('./images/pisica3.jpg'),
  'pisica4.jpg': require('./images/pisica4.jpg'),
  'pisica5.jpg': require('./images/pisica5.jpg'),
  'pisica6.jpg': require('./images/pisica6.jpg'),
  'pisica7.jpg': require('./images/pisica7.jpg'),
  'pisica8.jpg': require('./images/pisica8.jpg'),
};

const STORAGE_KEY = 'catGameResults';

export default function App() {
  const [player, setPlayer] = useState("");
  const cats = useMemo(() => CATS.cats.map(c => ({ ...c, source: IMG[c.img] })),[]);
  const [startGame,setStartGame] = useState(false)
  const [winnerCats,setWinnerCats] = useState([])
  const [forNextRound,setForNextRound] = useState([])
  const [pairs, setPairs] = useState([0,1])
  const [history, setHistory] = useState([])
  const [bracketHistory, setBracketHistory] = useState([...cats])
  const [showResults, setShowResults] = useState(false);
  const [allResults, setAllResults] = useState({});

  function startTheGame(){
    if (player === "") return;
    setStartGame(true);
    setWinnerCats([...cats]);
    setForNextRound([]);
    setPairs([0,1]);
    setShowResults(false);
    setHistory([]);
    setBracketHistory([...cats]);
  }
  const savePlayerResult = async (playerName, winnerObj, historyArr) => {
    try {
      const current = await loadAllResults();
      current[playerName] = {
        winner: {
          id: winnerObj.id,
          img: winnerObj.img,
          description: winnerObj.description,
          key: winnerObj.key,
        },
        history: historyArr,
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    } catch (e) {
      console.warn('Nu pot salva rezultatul:', e);
    }
  };
  const loadAllResults = async () => {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      return json ? JSON.parse(json) : {};
    } catch (e) {
      console.warn('Nu pot citi rezultatele:', e);
      return {};
    }
  };

  const showResult = async () => {
    const data = await loadAllResults();
    setAllResults(data);
    setShowResults(true);
  };

  function handlePick(looser,winner){
    setHistory(prev => [...prev,`Ai ales pisica cu id-ul ${winner.id}, a pierdut pisica cu id-ul ${looser.id}`]);
    setBracketHistory(prev=>[...prev,winner]);
    const nextRoundLocal = [...forNextRound, winner];
    if (pairs[1] + 2 < winnerCats.length) {
      setForNextRound(nextRoundLocal);
      setPairs([pairs[0] + 2, pairs[1] + 2]);
    } else {
      if (nextRoundLocal.length === 1) {
        setWinnerCats(nextRoundLocal);
        setForNextRound([]);
      } else {
        setWinnerCats(nextRoundLocal);
        setForNextRound([]);
        setPairs([0, 1]);
      }
    }
  }
  if(!startGame&& !showResults){
      return (
        <View style={styles.container}>
          <Text style={styles.startText}>ALEGEM CEA MAI DRAGUTA PISICA</Text>
          <Text>Introduceti Numele si Prenumele</Text>
          <TextInput placeholder={"Nume Prenume"} value={player} onChangeText={(text)=>setPlayer(text)} style={styles.input} />
          <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8} onPress={startTheGame}>
            <Text style={styles.btnPrimaryText}>Incepem</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btnSecondary, { width: '70%' }]} activeOpacity={0.8} onPress={showResult}>
            <Text style={styles.btnSecondaryText}>Vezi toate rezultatele salvate</Text>
          </TouchableOpacity>
        </View>
      );
  }

  if(showResults){
    const result = Object.entries(allResults);
    return (
        <View style={[styles.container, styles.containerResult]}>
          <ScrollView style={styles.scrollViewStyle}
          contentContainerStyle={styles.contentContainer}>
            {bracketHistory.length >= 15 && (<>
                <Text>Pentru player {player}:</Text>
                <Bracket bracketHistory={bracketHistory} />
                </>
            )}
            {result.length===0 ? (<Text>Nimic</Text>)
                :(result.map(([name,data])=> (
                  <View key={name} style={styles.card}>
                    <Text style={styles.cardTitle}>{name}</Text>
                    <Text>
                      Castigator: #{data.winner.id} - {data.winner.description}
                    </Text>
                    <Text>Istoric alegeri:</Text>
                    {data.history.map((item, idx) => (
                        <Text key={idx}>Runda {idx + 1}: {item}</Text>
                    ))}
                  </View>
                    ))
                )}
          </ScrollView>
          <TouchableOpacity style={[styles.btnSecondary, { marginTop: 12 }]} activeOpacity={0.8} onPress={() => { setShowResults(false); setStartGame(false)}}>
            <Text style={styles.btnSecondaryText}>Inapoi la START</Text>
          </TouchableOpacity>
        </View>
    )
  }

  return (
      <View style={styles.container}>
        { winnerCats.length === 1 ?
            (<View>
              <Text style={styles.textSize}>Ai finisat!</Text>
              <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8} onPress={async () => {
                    await savePlayerResult(player, winnerCats[0], history);
                    await showResult();}}>
                <Text style={styles.btnPrimaryText}>Vezi rezultatele</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btnSecondary, { marginTop: 8 }]} activeOpacity={0.8} onPress={() => {
                    setShowResults(false);
                    setStartGame(false);}}>
                <Text style={styles.btnSecondaryText}>Reincepe</Text>
              </TouchableOpacity>
            </View>)
            :
            (<Pereche first={winnerCats[pairs[0]]} second={winnerCats[pairs[1]]} pickFunction={handlePick}/>)
        }
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a8b2d1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  input: {
    backgroundColor: '#fff',
    height: 40,
    width: '85%',
    borderRadius: 10,
    borderColor: '#373737',
    borderWidth: 1,
    paddingHorizontal: 12,
    marginVertical: 12,
  },
  scrollViewStyle: {
    width: '90%' },
  contentContainer: {
    gap: 12,
    paddingBottom: 32
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  cardTitle: {
    fontWeight: '700',
    marginBottom: 4
  },
  btnPrimary: {
    width: '70%',
    backgroundColor: '#c8b0df',
    borderColor: '#3b2f4a',
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  btnPrimaryText: {
    color: '#1b1333',
    fontWeight: '700',
    fontSize: 16,
  },
  btnSecondary: {
    backgroundColor: '#ede6f7',
    borderColor: '#3b2f4a',
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  btnSecondaryText: {
    color: '#1b1333',
    fontWeight: '600',
    fontSize: 15,
  },
  textSize:{
    fontWeight:300,
    fontSize: 40,
  },
  containerResult: {
    marginTop: 20,
  },
  startText: {
    alignSelf: 'center',
    fontWeight:350,
    fontSize: 40,
  }
});