import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FavorScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Vos favoris</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fce4ec" },
  text: { fontSize: 22, fontWeight: "bold", color: "#e91e63" },
});
