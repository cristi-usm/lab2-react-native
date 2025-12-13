import { View, StyleSheet } from "react-native";

export default function ProgressBar({ progress }) {
  return (
    <View style={styles.bg}>
      <View style={[styles.fill, { width: `${progress * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    width: "100%",
    height: 14,
    borderRadius: 10,
    backgroundColor: "#ffe4c2",
    overflow: "hidden",
    marginBottom: 14,
  },
  fill: {
    height: "100%",
    backgroundColor: "#ff8a00",
  },
});
