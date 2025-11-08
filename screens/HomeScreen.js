import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { auth } from "../firebaseConfig";

export default function HomeScreen() {
  const user = auth.currentUser;
  const name = user?.displayName || user?.email || "Utilisateur";
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`Bienvenue ${name}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#e3f2fd" },
  text: { fontSize: 22, fontWeight: "bold", color: "#007bff" },
});
