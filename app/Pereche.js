import {TouchableOpacity, View} from "react-native";
import {Image} from "react-native/Libraries/Animated/AnimatedExports";

export default function Pereche({first,second,pickFunction}){
    return(
        <View style={styles.container}>
            <TouchableOpacity onPress={()=>pickFunction(first)}>
                <Image source={`./images/${first.img}`} styles={styles.image}/>
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>pickFunction(second)}>
                <Image source={`./images/${second.img}`} styles={styles.image}/>
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
    img: {
        width: '100%',
        height: 150
    },
    container: {
        width: '100%',
        alignItems: 'center',
        gap: 8
    },
})