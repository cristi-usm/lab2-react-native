import {TouchableOpacity, View, StyleSheet} from "react-native";
import {Image} from "react-native";

export default function Pereche({first,second,pickFunction}){
    return(
        <View style={styles.container}>
            <TouchableOpacity onPress={()=>pickFunction(second,first)}>
                <Image source={require('./images/pisica1.jpg')} style={styles.img}/>
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>pickFunction(first,second)}>
                <Image source={require('./images/pisica1.jpg')} style={styles.img}/>
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
    img: {
        width: 150,
        height: 150
    },
    container: {
        width: '100%',
        alignItems: 'center',
        gap: 8
    },
})