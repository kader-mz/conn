import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignupScreen from "./screens/SignupScreen";
import LoginScreen from "./screens/LoginScreen";
import MainTabs from "./screens/MainTabs";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Signup"
        screenOptions={{ headerShown: false }}
      >
        {/* Écran d’inscription */}
        <Stack.Screen name="Signup" component={SignupScreen} />

        {/* Écran de connexion */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Écran principal (Tabs) affichant Home, Profile, Favor */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
