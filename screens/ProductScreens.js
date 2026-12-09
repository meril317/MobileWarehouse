
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ProductScreen() {
  const products = [
    { id: '1', name: 'Laptop', stock: 10, price: 'Rp7.500.000' },
    { id: '2', name: 'Mouse', stock: 25, price: 'Rp150.000' },
    { id: '3', name: 'Keyboard', stock: 15, price: 'Rp250.000' },
    { id: '4', name: 'Monitor', stock: 12, price: 'Rp1.500.000' },
    { id: '5', name: 'Printer', stock: 8, price: 'Rp2.000.000' },
    { id: '6', name: 'Flashdisk', stock: 30, price: 'Rp75.000' },
    { id: '7', name: 'Harddisk', stock: 10, price: 'Rp850.000' },
    { id: '8', name: 'Headset', stock: 20, price: 'Rp200.000' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Daftar Produk</Text>
      <Text style={styles.subtitle}>
        Total Produk: {products.length} Barang
      </Text>

      {products.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.info}>Stok: {item.stock} unit</Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B5E3C',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#A47148',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B5E3C',
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#A47148',
    marginTop: 5,
  },
});
