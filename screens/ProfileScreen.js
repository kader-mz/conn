import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { auth, db } from "../firebaseConfig";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [userData, setUserData] = useState({
    displayName: "",
    email: "",
    bio: "",
    phone: "",
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        navigation.replace("Login");
        return;
      }

      // Charger les données de base
      setUserData(prev => ({
        ...prev,
        displayName: user.displayName || "",
        email: user.email || "",
      }));

      // Charger les données supplémentaires de Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(prev => ({
          ...prev,
          bio: data.bio || "",
          phone: data.phone || "",
        }));
      }
    } catch (error) {
      Alert.alert("Erreur", "Impossible de charger les données du profil");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      setUpdating(true);
      const user = auth.currentUser;
      if (!user) return;

      // Mettre à jour le nom d'affichage dans Auth
      if (userData.displayName !== user.displayName) {
        await updateProfile(user, { displayName: userData.displayName });
      }

      // Mettre à jour les données supplémentaires dans Firestore
      await setDoc(doc(db, "users", user.uid), {
        bio: userData.bio,
        phone: userData.phone,
        email: userData.email,
        updatedAt: new Date().toISOString(),
      }, { merge: true });

      Alert.alert("Succès", "Profil mis à jour avec succès");
    } catch (error) {
      Alert.alert("Erreur", "Impossible de mettre à jour le profil");
    } finally {
      setUpdating(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      Alert.alert("Erreur", "Impossible de se déconnecter");
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#ff9800" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon Profil</Text>
      
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nom complet"
          value={userData.displayName}
          onChangeText={(text) => setUserData(prev => ({ ...prev, displayName: text }))}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={userData.email}
          editable={false}
          selectTextOnFocus={false}
        />

        <TextInput
          style={styles.input}
          placeholder="Téléphone"
          value={userData.phone}
          onChangeText={(text) => setUserData(prev => ({ ...prev, phone: text }))}
        />

        <TextInput
          style={[styles.input, styles.bioInput]}
          placeholder="Bio"
          value={userData.bio}
          onChangeText={(text) => setUserData(prev => ({ ...prev, bio: text }))}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.updateButton, updating && styles.disabledButton]}
          onPress={handleUpdate}
          disabled={updating}
        >
          <Text style={styles.buttonText}>
            {updating ? "Mise à jour..." : "Mettre à jour"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e0e5ffdb",
    padding: 20,
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000ff",
    textAlign: "center",
    marginVertical: 20,
  },
  form: {
    width: "100%",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  bioInput: {
    height: 100,
    textAlignVertical: "top",
  },
  updateButton: {
    backgroundColor: "#e6ac55ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  logoutButton: {
    backgroundColor: "#ef2f2fff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
