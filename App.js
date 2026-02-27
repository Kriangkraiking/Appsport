import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import หน้าที่คุณสร้างไว้ (สมมติว่าแยกไฟล์ไว้นะครับ)
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* หน้า Login */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'เข้าสู่ระบบ' }} 
        />
        {/* หน้าสมัครสมาชิก */}
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ title: 'สมัครสมาชิก' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}