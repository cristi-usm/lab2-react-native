
import {Button, StyleSheet, Text, TextInput, View} from 'react-native';
import CATS from "./cats.json"
import {useMemo, useState} from "react";
import Pereche from "./Pereche";

export default function App() {
  const [player, setPlayer] = useState("");
  const cats = useMemo(() => CATS.cats.map(cat => cat), []);
  const [startGame,setStartGame] = useState(false)
  const [winnerCats,setWinnerCats] = useState([])
  const [pairs, setPairs] = useState([0,1])
  const [history, setHistory] = useState([])

  function startTheGame(){
    if (player === "") return;
    setStartGame(true);
    setWinnerCats([...cats])
  }
  function showResult(){

    return (
        <View style={styles.container}>
          localStorage.
        </View>
    );
  }
  function handlePick(looser,winner){
    const arr = winnerCats.filter(cat => cat.id !== looser.id)
    setHistory(prev => [...prev,`Ai ales pisica cu id-ul ${winner.id}, a pierdut pisica cu id-ul ${looser.id}`]);
    setWinnerCats(arr);
    let i1,i2;
    if(arr.length > 1){
      do {
        i1 = Math.floor(Math.random() * arr.length);
        i2 = Math.floor(Math.random() * arr.length);
      }while(i1!==i2)
      setPairs([i1,i2]);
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
