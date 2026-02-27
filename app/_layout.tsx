import { Stack, useRouter, useSegments } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { auth } from '../firebaseConfig'; // ตรวจสอบว่า Path ถูกต้อง

export default function RootLayout() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();
  const segments = useSegments(); // ใช้เช็กว่าตอนนี้แอปอยู่ที่หน้าไหน

  // 1. ตรวจสอบสถานะการล็อกอินเมื่อแอปเปิดขึ้น
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (initializing) setInitializing(false);
    });

    return unsubscribe; // หยุดติดตามเมื่อ Component ถูกถอดออก
  }, []);

  // 2. ควบคุมการเปลี่ยนหน้า (Navigation Control)
  useEffect(() => {
    if (initializing) return;

    // เช็กว่าผู้ใช้อยู่ในกลุ่มหน้า Login/Register หรือไม่
    const inAuthGroup = segments[0] === undefined || segments[0] === 'register';

    if (!user && !inAuthGroup) {
      // ถ้าไม่มี User และไม่ได้อยู่หน้า Login -> ให้เด้งไปหน้า Login (index)
      router.replace('/');
    } else if (user && inAuthGroup) {
      // ถ้ามี User แล้ว และยังค้างอยู่หน้า Login -> ให้เด้งไปหน้า Home ทันที
      router.replace('/home');
    }
  }, [user, initializing, segments]);

  // แสดงหน้าโหลดหมุนๆ ระหว่างรอเช็กสถานะ
  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Login' }} />
      <Stack.Screen name="register" options={{ title: 'Sign Up' }} />
      <Stack.Screen name="home" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="create-party" />
    </Stack>
  );
}