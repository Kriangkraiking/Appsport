import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreatePartyScreen() {
    const router = useRouter();

    // --- State Management ---
    const [note, setnote] = useState('');
    const [mapVisible, setMapVisible] = useState(false);
    const [locationName, setLocationName] = useState('');
    const [title, setTitle] = useState('');
    const [sport, setSport] = useState('');
    const [location, setLocation] = useState(null); // เก็บพิกัด {latitude, longitude}
    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    const [mode, setMode] = useState('date');
    const [region, setRegion] = useState({
        latitude: 13.7563,
        longitude: 100.5018,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
    });

    // ขออนุญาตเข้าถึง GPS
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                alert('กรุณาเปิดการเข้าถึงตำแหน่งเพื่อใช้งานแผนที่');
            }
        })();
    }, []);

    // จัดการการเลือกวัน/เวลา
    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowPicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const showMode = (currentMode) => {
        setShowPicker(true);
        setMode(currentMode);
    };

    // จัดการ Google Maps
    const handleSelectLocation = (e) => {
        const coord = e.nativeEvent.coordinate;
        setLocation(coord);
    };

    const confirmLocation = async () => {
        if (location) {
            try {
                // แปลงพิกัดเป็นชื่อสถานที่
                let reverseSearch = await Location.reverseGeocodeAsync(location);
                if (reverseSearch.length > 0) {
                    const place = reverseSearch[0];
                    // รวมชื่อสถานที่ เช่น ชื่อตึก + แขวง/ตำบล
                    const name = `${place.name || ''} ${place.district || place.subregion || ''}`;
                    setLocationName(name.trim() || "ปักหมุดสำเร็จ");
                }
            } catch (error) {
                setLocationName("ปักหมุดสำเร็จ");
            }
            setMapVisible(false);
        } else {
            Alert.alert("แจ้งเตือน", "กรุณาจิ้มเลือกตำแหน่งบนแผนที่ก่อนครับ");
        }
    };

    const handleCreate = () => {
        if (!title || !sport || !location) {
            Alert.alert("ข้อมูลไม่ครบ", "กรุณากรอกหัวข้อ เลือกกีฬา และปักหมุดสถานที่ครับ");
            return;
        }
        Alert.alert("สำเร็จ!", `สร้างปาร์ตี้ ${title} เรียบร้อยแล้ว`);
        router.back();
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="close" size={28} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>สร้างปาร์ตี้ใหม่</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.label}>หัวข้อกิจกรรม</Text>
                <TextInput
                    style={styles.input}
                    placeholder=""
                    value={title}
                    onChangeText={setTitle}
                />
                <Text style={styles.label}>หมายเหตุ</Text>
                <TextInput
                    style={styles.input}
                    placeholder="เพิ่มเติม (ถ้ามี)"
                    value={note}           // ใช้ค่าจาก note
                    onChangeText={setnote} // อัปเดตค่าไปที่ setNote
                    multiline              // (แนะนำ) เพื่อให้พิมพ์ได้หลายบรรทัด
                />

                <Text style={styles.label}>เลือกกีฬา</Text>
                <View style={styles.chipContainer}>
                    {['แบดมินตัน', 'ฟุตบอล', 'บาสเกตบอล', 'วิ่ง'].map((item) => (
                        <TouchableOpacity
                            key={item}
                            style={[styles.chip, sport === item && styles.chipActive]}
                            onPress={() => setSport(item)}
                        >
                            <Text style={[styles.chipText, sport === item && styles.chipTextActive]}>{item}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>สถานที่นัดพบ</Text>
                <TouchableOpacity
                    style={styles.inputWithIcon}
                    onPress={() => setMapVisible(true)}
                >
                    <Ionicons name="location-outline" size={22} color="#007AFF" />
                    <Text style={[styles.locationText, !locationName && { color: '#999' }]}>
                        {locationName || "กดเพื่อเลือกสถานที่บน Google Maps"}
                    </Text>
                </TouchableOpacity>

                <Text style={styles.label}>วันและเวลา</Text>
                <View style={styles.dateTimeRow}>
                    <TouchableOpacity style={styles.dateTimeBtn} onPress={() => showMode('date')}>
                        <Ionicons name="calendar-outline" size={20} color="#333" />
                        <Text style={styles.dateTimeText}>{date.toLocaleDateString('th-TH')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.dateTimeBtn} onPress={() => showMode('time')}>
                        <Ionicons name="time-outline" size={20} color="#333" />
                        <Text style={styles.dateTimeText}>
                            {date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.
                        </Text>
                    </TouchableOpacity>
                </View>

                {showPicker && (
                    <DateTimePicker
                        value={date}
                        mode={mode}
                        is24Hour={true}
                        onChange={onChange}
                    />
                )}

                <TouchableOpacity style={styles.createBtn} onPress={handleCreate}>
                    <Text style={styles.createBtnText}>ลงประกาศปาร์ตี้</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Modal สำหรับ Google Maps */}
            <Modal visible={mapVisible} animationType="slide">
                <SafeAreaView style={{ flex: 1 }}>
                    <View style={styles.mapHeader}>
                        <Text style={styles.mapHeaderText}>จิ้มบนแผนที่เพื่อเลือกจุดนัดพบ</Text>
                    </View>
                    <MapView
                        style={styles.map}
                        initialRegion={region}
                        onPress={handleSelectLocation}
                        showsUserLocation={true}
                    >
                        {location && <Marker coordinate={location} title="จุดนัดพบ" />}
                    </MapView>
                    <View style={styles.mapButtonContainer}>
                        <TouchableOpacity style={styles.cancelBtn} onPress={() => setMapVisible(false)}>
                            <Text>ยกเลิก</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.confirmBtn} onPress={confirmLocation}>
                            <Text style={{ color: '#fff', fontWeight: 'bold' }}>ยืนยันตำแหน่งนี้</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    scrollContent: { padding: 20 },
    label: { fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
    input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, fontSize: 16, backgroundColor: '#f9f9f9' },
    inputWithIcon: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 15, backgroundColor: '#f9f9f9' },
    locationText: { marginLeft: 10, fontSize: 16 },
    chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#ddd' },
    chipActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
    chipText: { color: '#333' },
    chipTextActive: { color: '#fff', fontWeight: 'bold' },
    dateTimeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
    dateTimeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, gap: 8, backgroundColor: '#f9f9f9' },
    dateTimeText: { fontSize: 16, color: '#333' },
    createBtn: { backgroundColor: '#007AFF', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 40 },
    createBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

    // Map Styles
    map: { flex: 1 },
    mapHeader: { padding: 15, backgroundColor: '#fff', alignItems: 'center' },
    mapHeaderText: { fontSize: 16, fontWeight: '500' },
    mapButtonContainer: { position: 'absolute', bottom: 30, flexDirection: 'row', alignSelf: 'center', gap: 10 },
    confirmBtn: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, width: 160, alignItems: 'center' },
    cancelBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 10, borderWidth: 1, width: 100, alignItems: 'center' }
});