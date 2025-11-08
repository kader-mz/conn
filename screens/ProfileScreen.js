import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const navigation = useNavigation();

  const handleLogout = () => {
    navigation.replace("Login"); // Retour à la page de connexion
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>👤 Profil</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff3e0" },
  text: { fontSize: 22, fontWeight: "bold", color: "#ff9800", marginBottom: 40 },
  button: {
    backgroundColor: "#ff5252",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
