import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';

// ข้อมูล Config จาก Firebase Console ของคุณ
const firebaseConfig = {
  apiKey: "AIzaSyB0umOpB4ljs4ve8xHmtChiS_N01zWqvCM",
  authDomain: "sportapp-21afb.firebaseapp.com",
  projectId: "sportapp-21afb",
  storageBucket: "sportapp-21afb.firebasestorage.app",
  messagingSenderId: "582998456103",
  appId: "1:582998456103:web:072739cb632429e49c5b02",
  measurementId: "G-C7FLZM5XTW"
};

// เริ่มต้น Firebase App
const app = initializeApp(firebaseConfig);

// เริ่มต้น Firebase Auth พร้อมระบบจดจำสถานะ (Persistence)
// สิ่งนี้จะทำให้ผู้ใช้ไม่ต้อง Login ใหม่ทุกครั้งที่เปิดแอป
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});