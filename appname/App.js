import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import fruits from "./data/fruitsImages";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {
  const [start, setStart] = useState(false);
  const [lista, setLista] = useState(fruits);
  const [round, setRound] = useState(1);
  const [index, setIndex] = useState(0);
  const [newList, setNewList] = useState([]);
  const [history, setHistory] = useState([lista]);
  const [finished, setFinished] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [winner, setWinner] = useState([]);

  function validateName(name) {
    const nume = name.trim();

    if (nume === "") {
      return "Please enter your name!";
    } else if (!/^[a-zA-Z]+$/.test(nume)) {
      return "Name must contain only letters!";
    } else if (nume.length > 40) {
      return "Name must be at most 40 letters!";
    } else {
      return "";
    }
  }

  function chooseFruit(fruit) {
    const nouaLista = [...newList, fruit];

    if (index + 2 >= lista.length) {
      const updatedHistory = [...history, nouaLista];
      setHistory(updatedHistory);

      if (nouaLista.length === 1) {
        setLista(nouaLista);
        const newWinner = [name, nouaLista[0].name];
        const exista = winner.find((item) => item[0] === name);

        if (exista) {
          const actualizat = winner.map((item) =>
            item[0] === name ? newWinner : item
          );
          setWinner(actualizat);
        } else {
          setWinner([...winner, newWinner]);
        }
        setFinished(true);
      } else {
        setLista(nouaLista);
        setNewList([]);
        setIndex(0);
        setRound(round + 1);
      }
    } else {
      setNewList(nouaLista);
      setIndex(index + 2);
    }
  }

  function restart() {
    setStart(false);
    setLista(fruits);
    setRound(1);
    setIndex(0);
    setNewList([]);
    setHistory([fruits]);
    setFinished(false);
  }

  if (!start) {
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
          <Image
            source={{
              uri: "https://yandex-images.clstorage.net/HF5U41k20/76abf7z_hV/z_rfuLFfPxSsoULdd5T2WshXvSNDT9SfqOxm05BpT_JisqSIDEoeX9WBqMkNohDoIwinLBOmKtQPu4hdM4KyVoD9yPT2FCZB_eJdiX-X81jVCv4yXxXQwrKuOo7WYhGrNrmY5Sk5PzP8tta_dNhd6ihco2AJt2e8NfnafVSohW3DzcaoiVtyDpunL-5_qthH9hC8MHE1ys-N-SKH4RExwX_PkM4xOi0l2qLUnUT6TuIDVIJaRa1mrw-dxnNzuYBM0NDqlahreTe5ox7-fb7nR9EauBB9N97xu-oXj-s2O9BK36HrHxUVGd6P659q5HDsDU-RbEuzQ4QYrOBCV469UtjX35-yWEYqubc861Cqx0bDPKMcUi3H5aDYE7rgMTbDRcye2S80DBrXkPS0d-VczxFQp1phk3y0JbPlbE-wm3zO7tONjX1BIbG-D_16m9xzyiG4MlQz_MmEyTe35Cwm3HTZrcIlKggm1r7en3DuTccKfLd9VoBUiDy_-VxIqIdM79TbjrFFXwmqignrepbGS-QugxFBBvvokOQakekfKdhz5aP3DQ0fL9aI2KlW0mjiMkySXWqqW5MZg8lSSLiaV9fMybSEWWs8gZYN3H--_XT6OKccTzXcy7XHLqnyPwrEYsa11gofGjnxgs2CVcNv0SF7tEtPhEeMIJXWf2u5m3LT8fi8j1ZAHKCQHc95g9lZ5z-7PFIr1_CEzCul0xER7HLFqtARHT8U-Y36s3vUbcYXT4poTolwqyW84nVolodhyfDHjYVGXi2gpD_XZoLgev4AihFTEf_Lo_ELucsXMtVA-ZDCOCEpGd2r8JRN9UXuAEmUQkyOdIQmg_pMcZS9fOHP24qEVVISi6Y8wHKN2X3DKIkBbSn1ybbHHYvLPjD4SdywywoUCAnYkuWJSMNH_i9IrFxetnu1O47caWqtgUb8yO64u0ZpPay8POF_nflR5AiKF0QR1cWO0SuA1SA",
            }}
            style={styles.image}
          />
          <Text style={styles.firstText}>What is your favourite fruit?</Text>
          <Text style={styles.secondTx}>Tell your name </Text>
          <TextInput
            style={styles.input}
            placeholder=" Name..."
            placeholderTextColor="#adadad"
            onChangeText={(text) => setName(text)}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable
            style={styles.pressable}
            onPress={() => {
              const errorMessage = validateName(name);
              if (errorMessage) {
                setError(errorMessage);
              } else {
                setError("");
                setStart(true);
              }
            }}
          >
            <Text style={styles.pressableText}>START</Text>
          </Pressable>
          <StatusBar style="auto" />
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (finished) {
    return (
      <ScrollView contentContainerStyle={styles.container2}>
        <Text style={styles.secondText}>Tournament finished!</Text>

        <View style={styles.grid}>
          {[...Array(7)].map((_, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {[...Array(7)].map((_, colIndex) => {
                const globalIndex = rowIndex * 7 + colIndex;
                let imageSource = null;

                switch (globalIndex) {
                  case 0:
                    imageSource = history[0][0].imaginea;
                    break;
                  case 14:
                    imageSource = history[0][1].imaginea;
                    break;
                  case 28:
                    imageSource = history[0][2].imaginea;
                    break;
                  case 42:
                    imageSource = history[0][3].imaginea;
                    break;
                  case 6:
                    imageSource = history[0][4].imaginea;
                    break;
                  case 20:
                    imageSource = history[0][5].imaginea;
                    break;
                  case 34:
                    imageSource = history[0][6].imaginea;
                    break;
                  case 48:
                    imageSource = history[0][7].imaginea;
                    break;
                  case 8:
                    imageSource = history[1][0].imaginea;
                    break;
                  case 36:
                    imageSource = history[1][1].imaginea;
                    break;
                  case 12:
                    imageSource = history[1][2].imaginea;
                    break;
                  case 40:
                    imageSource = history[1][3].imaginea;
                    break;
                  case 23:
                    imageSource = history[2][0].imaginea;
                    break;
                  case 25:
                    imageSource = history[2][1].imaginea;
                    break;
                  case 24:
                    imageSource = history[3][0].imaginea;
                    break;

                  default:
                    imageSource = null;
                }

                return (
                  <View
                    key={colIndex}
                    style={globalIndex === 24 ? styles.item2 : styles.item}
                  >
                    {imageSource ? (
                      <Image
                        source={imageSource}
                        style={
                          globalIndex === 24 ? styles.largeImage : styles.im
                        }
                      />
                    ) : null}
                  </View>
                );
              })}
            </View>
          ))}
          <Text style={styles.thirdText}>{history[3][0].name}</Text>
          <Text style={styles.fourthText}>{history[3][0].description}</Text>
          <Pressable style={styles.pressable2} onPress={() => restart()}>
            <Text style={styles.pressableText}> RESTART</Text>
          </Pressable>
          <Text style={[styles.fourthText, styles.b]}>Other Results:</Text>
          <View style={styles.coloana}>
            {winner.map((item, index) =>
              index % 2 === 0 ? (
                <View key={index} style={styles.coloana1}>
                  <Text style={styles.winCol1}>{item.join(" -- ")} </Text>
                </View>
              ) : (
                <View key={index} style={styles.coloana2}>
                  <Text style={styles.winCol2}>{item.join(" -- ")} </Text>
                </View>
              )
            )}
          </View>
        </View>
      </ScrollView>
    );
  }

  const fruit1 = lista[index];
  const fruit2 = lista[index + 1];

  return (
    <View style={styles.container}>
      <Text style={styles.firstText}>Round {round}</Text>
      <View style={styles.fruitContainer}>
        {[fruit1, fruit2].map((fruit) => (
          <Pressable
            key={fruit.id}
            onPress={() => chooseFruit(fruit)}
            style={styles.fruitButton}
          >
            <Image source={fruit.imaginea} style={styles.fruitImage} />
            <Text style={styles.fruitLabel}>{fruit.name}</Text>
          </Pressable>
        ))}
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ecd3fa",
    alignItems: "center",
    justifyContent: "center",
  },
  firstText: {
    color: "#6b0000ff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    margin: 10,
  },
  secondTx: {
    fontSize: 20,
  },
  secondText: {
    color: "#6b0000ff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 60,
  },
  thirdText: {
    color: "#000000",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  fourthText: {
    color: "#840000",
    fontSize: 20,
    textAlign: "center",
    margin: 20,
  },
  input: {
    backgroundColor: "#ffffff",
    height: 40,
    marginTop: 20,
    marginBottom: 10,
    width: 230,
    borderRadius: 5,
    borderWidth: 1,
    padding: 10,
  },
  error: {
    color: "red",
    marginBottom: 5,
  },
  image: {
    width: 290,
    height: 180,
    borderRadius: 10,
  },
  pressable: {
    backgroundColor: "#8e44ad",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 25,
    shadowColor: "black",
    shadowOpacity: 0.2,
  },
  pressable2: {
    backgroundColor: "#1a5aff",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 10,
    shadowColor: "black",
    shadowOpacity: 0.2,
    width: "50%",
    alignSelf: "center",
  },
  pressableText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
    textAlign: "center",
  },
  container2: {
    flexGrow: 1,
    backgroundColor: "#ecd3fa",
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 3,
  },

  item: {
    width: 48,
    height: 48,
    margin: 2,
    borderRadius: 8,
  },
  im: {
    width: "100%",
    height: "100%",
  },
  largeImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  item2: {
    marginTop: -8,
    width: 70,
    height: 70,
    margin: 2,
    borderRadius: 8,
  },
  coloana: {
    backgroundColor: "#5b008d",
    marginLeft: 40,
    marginRight: 40,
    marginBottom: 40,
  },

  coloana1: {
    backgroundColor: "#5b008d",
  },
  winCol1: {
    flexDirection: "col",
    color: "#ffffff",
    fontSize: 18,
    padding: 10,
  },
  coloana2: {
    backgroundColor: "#ffffff",
  },
  winCol2: {
    flexDirection: "col",
    color: "#5b008d",
    fontSize: 18,
    padding: 10,
  },
  b: {
    fontWeight: "bold",
  },
  fruitContainer: {
    flexDirection: "column",
    marginTop: 20,
    alignItems: "center",
  },
  fruitButton: {
    margin: 10,
  },
  fruitImage: {
    width: 300,
    height: 300,
    borderRadius: 10,
  },
  fruitLabel: {
    textAlign: "center",
    marginTop: 5,
    fontSize: 18,
    fontWeight: "500",
  },
});
