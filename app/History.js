import {Text, View} from "react-native";

export default function History ({player, history}) {
    return (
        <View style={styles.container}>
            <Text>Jucatorul: {player}</Text>
            {history.map((item, index) => (
                <View style={styles.item}>
                <Text>Runda {index+1}</Text>
                <Text>{item}</Text>
                </View>
            ))}
        </View>

    )
}