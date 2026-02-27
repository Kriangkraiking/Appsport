import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Dimensions, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebaseConfig';
const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const router = useRouter();
    const user = auth.currentUser;

    const handleLogout = async () => {
        try {
            await auth.signOut();
            router.replace('/'); // กลับไปหน้า Login
        } catch (error) {
            console.log("Error logging out: ", error);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.header}>
                    <View style={styles.profileContainer}>
                        <View style={styles.profileCircle}>
                            <Ionicons name="person" size={40} color="#555" />
                        </View>
                        <View style={styles.welcomeContainer}>
                            <Text style={styles.welcomeText}>สวัสดี</Text>
                            <Text style={styles.userName}>คุณ {user?.email?.split('@')[0] || 'Member'}</Text>
                        </View>
                    </View>

                    {/* ฝั่งขวา: ปุ่มตั้งค่าที่แก้ไขแล้ว */}
                    <TouchableOpacity
                        style={styles.settingsButton}
                        onPress={() => router.push('/setting')}
                    >
                        <Ionicons name="settings-outline" size={28} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* --- ส่วนแบนเนอร์รูปภาพ (Image Banner) --- */}
                <View style={styles.bannerContainer}>
                    <View style={styles.bannerFrame}>
                        <Text style={styles.bannerText}>รูปภาพ</Text>
                    </View>
                </View>

                {/* --- เมนูแบบปุ่ม (Menu Grid) --- */}
                <View style={styles.menuContainer}>
                    <TouchableOpacity
                        style={styles.menuBox}
                        onPress={() => router.push('/create-party')}
                    >
                        <Text style={styles.menuText}>สร้างปาร์ตี้</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuBox}>
                        <Text style={styles.menuText}>ค้นหาปาร์ตี้</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuBox}>
                        <Text style={styles.menuText}>ปาร์ตี้ที่เข้าร่วม</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuBox}>
                        <Text style={styles.menuText}>ประวัติการเข้าชม</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>

            {/* --- แถบเมนูด้านล่าง (Bottom Navigation Bar) --- */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Ionicons name="home" size={24} color="#007AFF" />
                    <Text style={[styles.navText, { color: '#007AFF' }]}>หน้าหลัก</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Ionicons name="apps" size={24} color="#666" />
                    <Text style={styles.navText}>กิจกรรม</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Ionicons name="notifications" size={24} color="#666" />
                    <Text style={styles.navText}>แจ้งเตือน</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.settingsButton} onPress={() => router.push('/setting')}>
                    <Ionicons name="settings-outline" size={28} color="#333" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={24} color="#FF3B30" />
                    <Text style={[styles.navText, { color: '#FF3B30' }]}>log-out</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    scrollContent: { padding: 20, paddingBottom: 100 },

    // Header Style ปรับใหม่ให้กระจายซ้าย-ขวา
    header: {
        marginTop: 10,
        marginBottom: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between' // ดัน profileContainer ไปซ้าย และ settingsButton ไปขวา
    },
    profileContainer: { flexDirection: 'row', alignItems: 'center' },
    profileCircle: { width: 70, height: 70, borderRadius: 35, borderWidth: 1.5, borderColor: '#333', justifyContent: 'center', alignItems: 'center' },
    welcomeContainer: { marginLeft: 15 },
    welcomeText: { fontSize: 18, color: '#333' },
    userName: { fontSize: 22, fontWeight: 'bold', color: '#000' },

    // Settings Button Style
    settingsButton: {
        padding: 5,
    },

    // Banner Style
    bannerContainer: { marginBottom: 30 },
    bannerFrame: { width: '100%', height: 180, borderWidth: 1.5, borderColor: '#333', borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f9f9f9' },
    bannerText: { fontSize: 24, fontWeight: 'bold' },

    // Menu Grid Style
    menuContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    menuBox: { width: '48%', height: 100, borderWidth: 1.5, borderColor: '#333', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 15, backgroundColor: '#fff' },
    menuText: { fontSize: 16, fontWeight: '600' },

    // Bottom Nav Style
    bottomNav: { flexDirection: 'row', position: 'absolute', bottom: 0, width: '100%', height: 80, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee', justifyContent: 'space-around', alignItems: 'center', paddingBottom: 20 },
    navItem: { alignItems: 'center' },
    navText: { fontSize: 10, marginTop: 4, fontWeight: '500' }
});