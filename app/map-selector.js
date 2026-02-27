import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function MapSelector({ onLocationSelect, onClose }) {
  const [selectedLocation, setSelectedLocation] = useState(null);

  // HTML สำหรับรัน Leaflet Map
  const mapHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        #map { height: 100vh; width: 100vw; margin: 0; padding: 0; }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        var map = L.map('map').setView([13.7563, 100.5018], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap'
        }).addTo(map);

        var marker;
        map.on('click', function(e) {
          if (marker) { map.removeLayer(marker); }
          marker = L.marker(e.latlng).addTo(map);
          window.ReactNativeWebView.postMessage(JSON.stringify(e.latlng));
        });
      </script>
    </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView 
        originWhitelist={['*']}
        source={{ html: mapHtml }}
        onMessage={(event) => {
          const coords = JSON.parse(event.nativeEvent.data);
          setSelectedLocation(coords);
        }}
      />
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
          <Text>ยกเลิก</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.confirmBtn, !selectedLocation && {backgroundColor: '#ccc'}]} 
          onPress={() => selectedLocation && onLocationSelect(selectedLocation)}
          disabled={!selectedLocation}
        >
          <Text style={{color: '#fff', fontWeight: 'bold'}}>ยืนยันตำแหน่งนี้</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 10
  },
  confirmBtn: { backgroundColor: '#28a745', padding: 15, borderRadius: 10, width: 150, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 10, width: 100, alignItems: 'center', borderWidth: 1 }
});