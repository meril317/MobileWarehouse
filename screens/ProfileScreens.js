
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ onLogout }) {

  // Fungsi Logout
  const handleLogout = async () => {
    Alert.alert(
      'Konfirmasi Logout',
      'Apakah kamu yakin ingin keluar dari akun?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem(
                '@student_app_logged_in'
              );

              onLogout();

            } catch (error) {
              console.log('Gagal logout:', error);

              Alert.alert(
                'Error',
                'Terjadi kesalahan saat logout.'
              );
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header Profil */}
      <View style={styles.profileHeader}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            M
          </Text>
        </View>

        <Text style={styles.name}>
          Mahasiswa
        </Text>

        <Text style={styles.nim}>
          202601001
        </Text>

        <Text style={styles.prodi}>
          Sistem Informasi
        </Text>

      </View>

      {/* Informasi Akun */}
      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Informasi Akun
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>Mahasiswa</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>202601001</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>Sistem Informasi</Text>
        </View>

      </View>

      {/* Tentang Aplikasi */}
      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Tentang Aplikasi
        </Text>

        <Text style={styles.description}>
          Mobile Warehouse Management System
          merupakan aplikasi pembelajaran
          React Native yang dikembangkan
          secara bertahap.
        </Text>

      </View>

      {/* Tombol Logout */}
      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  profileHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1769aa',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#17324d',
  },

  nim: {
    fontSize: 13,
    color: '#2878b5',
    marginTop: 4,
  },

  prodi: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 3,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#17324d',
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#edf0f3',
  },

  label: {
    fontSize: 12,
    color: '#6b7280',
  },

  value: {
    fontSize: 12,
    fontWeight: '700',
    color: '#17324d',
  },

  description: {
    fontSize: 13,
    lineHeight: 21,
    color: '#6b7280',
  },

  logoutButton: {
    height: 50,
    backgroundColor: '#dc2626',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    marginTop: 5,
  },

  logoutText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },

});
