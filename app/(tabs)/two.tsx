import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator, 
  Alert, 
  TextInput, 
  ScrollView 
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { api } from '../services/api';

export default function two() {
  const [csvLoading, setCsvLoading] = useState(false);
  const [manualLoading, setManualLoading] = useState(false);

  const [manualData, setManualData] = useState({
    lat: '',
    lon: '',
    subtotal: ''
  });

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/comma-separated-values', 'text/csv'],
        copyToCacheDirectory: true
      });

      if (!result.canceled) {
        setCsvLoading(true);
        const asset = result.assets[0];
        const response = await api.importOrders(asset);
        if (response) Alert.alert("Успіх", `Оброблено замовлень!`);
      }
    } catch (error: any) {
      Alert.alert("Помилка", error.message || "Не вдалося імпортувати CSV.");
    } finally {
      setCsvLoading(false);
    }
  };

  const handleManualSubmit = async () => {
    const { lat, lon, subtotal } = manualData;
    if (!lat || !lon || !subtotal) {
      Alert.alert("Помилка", "Заповніть усі поля");
      return;
    }

    setManualLoading(true);
    try {
      const response = await api.createManualOrder({
        lat: parseFloat(lat.replace(',', '.')),
        lon: parseFloat(lon.replace(',', '.')),
        subtotal: parseFloat(subtotal.replace(',', '.'))
      });

      if (response) {
        Alert.alert("Успіх", `Замовлення створено!`);
        setManualData({ lat: '', lon: '', subtotal: '' });
      }
    } catch (error: any) {
      Alert.alert("Помилка", "Не вдалося зберегти замовлення.");
    } finally {
      setManualLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Адмін-панель</Text>
      
      {/* Секція CSV */}
      <View style={styles.section}>
        <Text style={styles.subtitle}>Імпорт файлу</Text>
        <TouchableOpacity 
          style={[styles.button, csvLoading && styles.buttonDisabled]} 
          onPress={pickDocument}
          disabled={csvLoading}
        >
          {csvLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Завантажити CSV</Text>}
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.subtitle}>Створити вручну</Text>
        <TextInput
          style={styles.input}
          placeholder="Широта (Lat)"
          keyboardType="numeric"
          value={manualData.lat}
          onChangeText={(val) => setManualData({...manualData, lat: val})}
        />
        <TextInput
          style={styles.input}
          placeholder="Довгота (Lon)"
          keyboardType="numeric"
          value={manualData.lon}
          onChangeText={(val) => setManualData({...manualData, lon: val})}
        />
        <TextInput
          style={styles.input}
          placeholder="Сума (Subtotal)"
          keyboardType="numeric"
          value={manualData.subtotal}
          onChangeText={(val) => setManualData({...manualData, subtotal: val})}
        />

        <TouchableOpacity 
          style={[styles.buttonManual, manualLoading && styles.buttonDisabled]} 
          onPress={handleManualSubmit}
          disabled={manualLoading}
        >
          {manualLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Зберегти замовлення</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 20, 
    backgroundColor: '#fff', 
    flexGrow: 1 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center' 
  },
  section: { 
    width: '100%', 
    marginBottom: 10 
  },
  subtitle: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 10, 
    color: '#333' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 10, 
    backgroundColor: '#f9f9f9' 
  },
  button: { 
    backgroundColor: '#007AFF', 
    padding: 15, 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  buttonManual: { 
    backgroundColor: '#28a745', 
    padding: 15, 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  buttonDisabled: { 
    backgroundColor: '#ccc' 
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
  },
  divider: { 
    height: 1, 
    backgroundColor: '#eee', 
    marginVertical: 30 
  }
});