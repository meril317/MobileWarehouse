import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

export default function App() {

  const handlePress = () => {
    Alert.alert(
      'Mey Warehouse',
      'Project berhasil dijalankan!',
      [
        {
          text: 'OK',
          onPress: () => console.log('Tombol OK ditekan'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.icon}>📦</Text>

      <Text style={styles.title}>
        Mey Warehouse
      </Text>

      <Text style={styles.subtitle}>
        Management System
      </Text>

      <View style={styles.card}>

        <Text style={styles.heading}>
          Informasi Mahasiswa
        </Text>

        <Text style={styles.info}>
          Nama : Meril Alhikma
        </Text>

        <Text style={styles.info}>
          NIM : 202413001
        </Text>

        <View style={styles.divider} />

        <Text style={styles.heading}>
          Informasi Perusahaan
        </Text>

        <Text style={styles.info}>
          Perusahaan : Mey Warehouse
        </Text>

        <Text style={styles.info}>
          Barang Aktif : 744
        </Text>

      </View>

      <Text style={styles.description}>
        Aplikasi mobile untuk membantu
        pengelolaan data dan aktivitas gudang.
      </Text>

      <Pressable
        style={styles.button}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          Mulai Aplikasi
        </Text>
      </Pressable>

      <Text style={styles.footer}>
        Tugas 2 - Kustomisasi Tampilan
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F1F3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 65,
    marginBottom: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#800020',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#A52A4A',
    marginTop: 5,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 16,
    marginTop: 28,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E5C5CF',
  },

  heading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#800020',
    marginBottom: 14,
  },

  info: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#D8A7B5',
    marginVertical: 12,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#66545A',
    textAlign: 'center',
    marginTop: 22,
    marginBottom: 25,
  },

  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#800020',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  footer: {
    marginTop: 24,
    fontSize: 12,
    color: '#8A6570',
  },

});