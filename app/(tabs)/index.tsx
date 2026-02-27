import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import { api } from '../services/api'; 

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders()
      .then(data => {
        setOrders(data.orders || []);
      })
      .catch(err => console.error("Помилка завантаження:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text>Завантаження замовлень...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.bold}>Замовлення #{item.id}</Text>
              <Text style={styles.date}>{new Date(item.timestamp).toLocaleDateString()}</Text>
            </View>

            <Text style={styles.row}>Сума (Subtotal): <Text style={styles.value}>${Number(item.subtotal).toFixed(2)}</Text></Text>
            
            <Text style={styles.row}>
              Податок ({((item.composite_tax_rate || 0) * 100).toFixed(3)}%): 
              <Text style={styles.value}> ${Number(item.tax_amount).toFixed(2)}</Text>
            </Text>

            <Text style={styles.total}>Разом до сплати: ${Number(item.total_amount).toFixed(2)}</Text>
            
            <View style={styles.breakdownContainer}>
              <Text style={styles.breakdownTitle}>Розбивка податку:</Text>
              <View style={styles.breakdownRow}>
                <View style={styles.column}>
                  <Text style={styles.small}>Штат: {(item.breakdown?.state_rate * 100).toFixed(2)}%</Text>
                  <Text style={styles.small}>Округ: {(item.breakdown?.county_rate * 100).toFixed(2)}%</Text>
                </View>
                <View style={styles.column}>
                  <Text style={styles.small}>Місто: {(item.breakdown?.city_rate * 100).toFixed(2)}%</Text>
                  <Text style={styles.small}>Спец: {(item.breakdown?.special_rates * 100).toFixed(2)}%</Text>
                </View>
              </View>
            </View>

            {item.jurisdictions && (
              <View style={styles.jurisdictionBox}>
                <Text style={styles.jurisdictionText}>{item.jurisdictions}</Text>
              </View>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { 
    padding: 16, 
    backgroundColor: '#fff', 
    marginHorizontal: 12, 
    marginTop: 12, 
    borderRadius: 12, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 10 
  },
  bold: { 
    fontWeight: 'bold', 
    fontSize: 18, 
    color: '#1a1a1a' 
  },
  date: { 
    color: '#888', 
    fontSize: 12 
  },
  row: { 
    fontSize: 15, 
    marginBottom: 4, 
    color: '#444' 
  },
  value: { 
    fontWeight: '600', 
    color: '#000' 
  },
  total: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#2e7d32', 
    marginTop: 8, 
    borderTopWidth: 1, 
    borderTopColor: '#eee', 
    paddingTop: 8 
  },
  breakdownContainer: { 
    marginTop: 12, 
    padding: 10, 
    backgroundColor: '#f9f9f9', 
    borderRadius: 8 
  },
  breakdownTitle: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    color: '#666', 
    marginBottom: 5, 
    textTransform: 'uppercase' 
  },
  breakdownRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  column: { 
    flex: 1 
  },
  small: { 
    fontSize: 13, 
    color: '#555', 
    marginBottom: 2 
  },
  jurisdictionBox: { 
    marginTop: 10, 
    borderLeftWidth: 3, 
    borderLeftColor: '#2e7d32', 
    paddingLeft: 8 
  },
  jurisdictionText: { 
    fontSize: 12, 
    color: '#666', 
    fontStyle: 'italic' 
  }
});