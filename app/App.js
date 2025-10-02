
import {Button, StyleSheet, Text, TextInput, View} from 'react-native';
import CATS from "./cats.json"
import {useMemo, useState} from "react";
import Pereche from "./Pereche";

export default function App(factory) {
  const [player, setPlayer] = useState("");
  const cats = useMemo(() => CATS.cats.map(c => c), []);
  const [startGame,setStartGame] = useState(false)
  const [winnerCats,setWinnerCats] = useState([])
  const [pairs, setPairs] = useState([0,1])

  function startTheGame(){
    if (player === "") return;
    setStartGame(true);
    setWinnerCats([...cats])
  }
  function showResult(){
    return true;
  }
  function handlePick(winner){
    const arr = winnerCats.filter(c => c.id !== winner.id)
    setWinnerCats(arr);
    if(winnerCats.length > 1){
      pairs[0] = Math.floor(Math.random() * winnerCats.length);
      pairs[1] = Math.floor(Math.random() * winnerCats.length);
      setPairs(pairs);
    }
  }
  if(!startGame){
      return (
        <View style={styles.container}>
          <Text>Introduceti Numele si Prenumele</Text>
          <TextInput placeholder={"Nume Prenume"} value={player} onChangeText={(e)=>setPlayer(e.target.value)} />
          <Button title={"Incepem"} onPress={() => startTheGame()}/>
        </View>
      );
  }

  return (
      <View style={styles.container}>
        { winnerCats.length === 1 ?
            (<View>
              <Text>Ai finisat!</Text>
              <Text>A castigat: {winnerCats[0].description}</Text>
              <Button title={"Vezi rezultat"} onPress={()=>showResult()}/>
            </View>)
            :
            (<Pereche first={pairs[0]} second={pairs[1]} pickFunction={handlePick}/>)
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
