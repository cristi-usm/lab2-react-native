
import {Button, StyleSheet, Text, TextInput, View} from 'react-native';
import CATS from "./cats.json"
import {useMemo, useState} from "react";
import Pereche from "./Pereche";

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

export default function App() {
  const [player, setPlayer] = useState("");
  const cats = useMemo(() => CATS.cats.map(c => ({ ...c, source: IMG[c.img] })),[]);
  const [startGame,setStartGame] = useState(false)
  const [winnerCats,setWinnerCats] = useState([])
  const [forNextRound,setForNextRound] = useState([])
  const [pairs, setPairs] = useState([0,1])
  const [history, setHistory] = useState([])

  function startTheGame(){
    if (player === "") return;
    setStartGame(true);
    setWinnerCats([...cats]);
    setForNextRound([]);
    setPairs([0,1]);
  }
  function showResult(){

    return (
        <View style={styles.container}>
          {/* nu e localStorage dar alt ceva */}
        </View>
    );
  }
  function handlePick(looser,winner){
    setHistory(prev => [...prev,`Ai ales pisica cu id-ul ${winner.id}, a pierdut pisica cu id-ul ${looser.id}`]);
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
  if(!startGame){
      return (
        <View style={styles.container}>
          <Text>Introduceti Numele si Prenumele</Text>
          <TextInput placeholder={"Nume Prenume"} value={player} onChangeText={(text)=>setPlayer(text)} />
          <Button title={"Incepem"} onPress={() => startTheGame()}/>
        </View>
      );
  }

  return (
      <View style={styles.container}>
        { winnerCats.length === 1 ?
            (<View>
              <Text>Ai finisat!</Text>
              <Button title={"Vezi rezultat"} onPress={()=>{
                localStorage.setItem(`${player}`, JSON.stringify(history))
                showResult()}}/>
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
  },
});
