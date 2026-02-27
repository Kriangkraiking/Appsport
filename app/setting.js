import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const router = useRouter();
  const [image, setImage] = useState(null);
  const [sport, setSport] = useState('');
  const [level, setLevel] = useState('มือใหม่'); 
  const [address, setAddress] = useState('');

  // 1. ฟังก์ชันเลือกรูปภาพ
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    Alert.alert("สำเร็จ", "บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว");
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ตั้งค่าโปรไฟล์</Text>
        <View style={{ width: 24 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 1. ใส่รูปโปรไฟล์ */}
        <TouchableOpacity style={styles.imageSection} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.profileImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="camera" size={40} color="#ccc" />
              <Text style={{ color: '#ccc' }}>เพิ่มรูปภาพ</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* 2. ประเภทกีฬา */}
        <Text style={styles.label}>ประเภทกีฬา</Text>
        <TextInput
          style={styles.input}
          placeholder="เช่น แบดมินตัน, วอลเลย์บอล"
          value={sport}
          onChangeText={setSport}
        />

        {/* 3. ระดับฝีมือ */}
        <Text style={styles.label}>ระดับฝีมือ</Text>
        <View style={styles.levelContainer}>
          {['มือใหม่', 'มือกลาง', 'นักกีฬา'].map((item) => (
            <TouchableOpacity 
              key={item}
              style={[styles.levelBtn, level === item && styles.levelBtnActive]}
              onPress={() => setLevel(item)}
            >
              <Text style={[styles.levelText, level === item && styles.levelTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 4. ใส่ที่อยู่ */}
        <Text style={styles.label}>ที่อยู่ / พื้นที่ใกล้เคียง</Text>
        <TextInput
          style={[styles.input, styles.addressInput]}
          placeholder="ระบุที่อยู่สำหรับการจัดหาปาร์ตี้ใกล้บ้าน"
          value={address}
          onChangeText={setAddress}
          multiline
        />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>บันทึกข้อมูล</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scrollContent: { padding: 20 },
  imageSection: { alignItems: 'center', marginBottom: 20 },
  imagePlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#f9f9f9', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderStyle: 'dashed' },
  profileImage: { width: 100, height: 100, borderRadius: 50 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 15, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, backgroundColor: '#f9f9f9' },
  levelContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  levelBtn: { flex: 1, padding: 10, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, alignItems: 'center', marginHorizontal: 4 },
  levelBtnActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  levelTextActive: { color: '#fff', fontWeight: 'bold' },
  addressInput: { height: 80, textAlignVertical: 'top' },
  saveBtn: { backgroundColor: '#28a745', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 30 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});