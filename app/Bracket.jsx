import {View,StyleSheet,Image} from "react-native";

export default function Bracket({bracketHistory}){

    return (<View style={styles.container}>
        <View style={styles.cont1}>
            <Image source={bracketHistory[0].source} style={styles.littleImg}/>
            <Image source={bracketHistory[1].source} style={styles.littleImg}/>
            <Image source={bracketHistory[2].source} style={styles.littleImg}/>
            <Image source={bracketHistory[3].source} style={styles.littleImg}/>
        </View>
        <View style={styles.cont2}>
            <Image source={bracketHistory[8].source} style={styles.littleImg}/>
            <Image source={bracketHistory[9].source} style={styles.littleImg}/>
        </View>
        <View style={styles.cont3}>
            <Image source={bracketHistory[12].source} style={styles.littleImg}/>
        </View>
        <View style={styles.cont4}>
            <Image source={bracketHistory[14].source} style={styles.littleImg}/>
        </View>
        <View style={styles.cont3}>
            <Image source={bracketHistory[13].source} style={styles.littleImg}/>
        </View>
        <View style={styles.cont2}>
            <Image source={bracketHistory[10].source} style={styles.littleImg}/>
            <Image source={bracketHistory[11].source} style={styles.littleImg}/>
        </View>
        <View style={styles.cont1}>
            <Image source={bracketHistory[4].source} style={styles.littleImg}/>
            <Image source={bracketHistory[5].source} style={styles.littleImg}/>
            <Image source={bracketHistory[6].source} style={styles.littleImg}/>
            <Image source={bracketHistory[7].source} style={styles.littleImg}/>
        </View>
    </View>)



}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    cont1: {
        width: 50,
        height: 360,
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
    },
    cont2: {
        width: 50,
        height: 260,
        flexDirection: "column",
        justifyContent: "space-around",
        alignItems: "center",
    },
    cont3: {
        width: 50,
        height: 220,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
    },

    cont4: {
        width: 50,
        height: 220,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 16,
        paddingVertical: 8,
    },

    littleImg: {
        width: 50,
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.15)",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 4,
    },
});