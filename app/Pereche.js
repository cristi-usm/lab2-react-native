import {TouchableOpacity, View, StyleSheet, Text} from "react-native";
import {Image} from "react-native";

export default function Pereche({first,second,pickFunction}){
    return(
        <View style={styles.container}>
            <TouchableOpacity onPress={()=>pickFunction(second,first)}>
                <Image source={first.source} style={styles.img}/>
            </TouchableOpacity>
                <Text>Alege cel mai dragut</Text>
            <TouchableOpacity onPress={()=>pickFunction(first,second)}>
                <Image source={second.source} style={styles.img}/>
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
    img: {
        width: 400,
        height: 400
    },
    container: {
        width: '100%',
        alignItems: 'center',
        gap: 8
    },
})