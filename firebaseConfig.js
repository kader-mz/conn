// firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDitTrDLx3BGlhqWSkwSpADLYuOBKbCOkI",
  authDomain: "eventapp-cbf9d.firebaseapp.com",
  projectId: "eventapp-cbf9d",
  storageBucket: "eventapp-cbf9d.firebasestorage.app",
  messagingSenderId: "957286777175",
  appId: "1:957286777175:web:8a4622f506a77fab363e12",
  measurementId: "G-5ZFS63DRCY"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
export const db = getFirestore(app);
