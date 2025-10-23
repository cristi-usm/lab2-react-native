import React from "react";
import { View, Text, Image, Pressable, StyleSheet, ImageSourcePropType } from "react-native";
import type { Item } from "../types";


type CardProps = {
  item: Item;
  imageSource: ImageSourcePropType; 
  onPress?: () => void;            
  disabled?: boolean;
};

export default function Card({ item, imageSource, onPress, disabled }: CardProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Image source={imageSource} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{item.name}</Text>
        <Text numberOfLines={6} style={styles.description}>
          {item.description}
        </Text>
      </View>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fafafa",
  },
  image: { width: "100%", height: 160 },
  body: { padding: 10, gap: 4 },
  title: { fontSize: 16, fontWeight: "700", color: "#111" },
  description: { fontSize: 13, color: "#555" },
  pressed: { opacity: 0.9 },
  disabled: { opacity: 0.6 },
});
