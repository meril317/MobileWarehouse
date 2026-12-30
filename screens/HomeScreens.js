
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

export default function HomeScreens({
  products = [],
  transactions = [],
}) {
  const handleNotification = () => {
    Alert.alert(
      'Notifikasi',
      'Belum ada notifikasi baru.'
    );
  };

  // Menghitung ringkasan data gudang
  const totalBarang = products.length;

  const totalStok = products.reduce(
    (total, item) =>
      total + Number(item.stock || 0),
    0
  );

  const totalMasuk = transactions.filter(
    item => item.type === 'Masuk'
  ).length;

  const totalKeluar = transactions.filter(
    item => item.type === 'Keluar'
  ).length;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>
            PT APRIL
          </Text>
          <Text style={styles.title}>
            Dashboard
          </Text>
        </View>

        <Pressable
          style={styles.notification}
          onPress={handleNotification}
        >
          <Text style={styles.notificationIcon}>
            🔔
          </Text>
        </Pressable>
      </View>

      {/* WELCOME CARD */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcome}>
          Halo, Meril!
        </Text>

        <Text style={styles.welcomeDescription}>
          Selamat datang di PT APRIL
          Warehouse Management System.
        </Text>

        <Text style={styles.profileText}>
          NIM: 202423001
        </Text>

        <Text style={styles.profileText}>
          Program Studi: Sistem Informasi
        </Text>
      </View>

      {/* RINGKASAN GUDANG */}
      <Text style={styles.sectionTitle}>
        Ringkasan Gudang
      </Text>

      <View style={styles.statsContainer}>

        {/* TOTAL BARANG */}
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>
            📦
          </Text>

          <Text style={styles.statNumber}>
            {totalBarang}
          </Text>

          <Text style={styles.statLabel}>
            Total Barang
          </Text>
        </View>

        {/* TOTAL STOK */}
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>
            📊
          </Text>

          <Text style={styles.statNumber}>
            {totalStok}
          </Text>

          <Text style={styles.statLabel}>
            Total Stok
          </Text>
        </View>

        {/* BARANG MASUK */}
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>
            📥
          </Text>

          <Text style={styles.statNumber}>
            {totalMasuk}
          </Text>

          <Text style={styles.statLabel}>
            Barang Masuk
          </Text>
        </View>

        {/* BARANG KELUAR */}
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>
            📤
          </Text>

          <Text style={styles.statNumber}>
            {totalKeluar}
          </Text>

          <Text style={styles.statLabel}>
            Barang Keluar
          </Text>
        </View>

      </View>

      {/* MENU UTAMA */}
      <Text style={styles.sectionTitle}>
        Menu Utama
      </Text>

      <View style={styles.menuContainer}>
        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>
            📦
          </Text>

          <View>
            <Text style={styles.menuTitle}>
              Data Barang
            </Text>

            <Text style={styles.menuDescription}>
              Kelola data barang gudang
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>
            🔄
          </Text>

          <View>
            <Text style={styles.menuTitle}>
              Transaksi
            </Text>

            <Text style={styles.menuDescription}>
              Kelola barang masuk dan keluar
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>
            📋
          </Text>

          <View>
            <Text style={styles.menuTitle}>
              Riwayat
            </Text>

            <Text style={styles.menuDescription}>
              Lihat riwayat transaksi
            </Text>
          </View>
        </Pressable>
      </View>

      {/* INFORMASI */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Informasi
        </Text>

        <Text style={styles.infoText}>
          Gunakan aplikasi ini untuk mengelola
          data barang dan aktivitas gudang
          PT APRIL secara lebih terstruktur.
        </Text>
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        PT APRIL Warehouse Management System
      </Text>

      <Text style={styles.version}>
        Modul 2 • React Native + Expo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF6FF',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 20,
  },

  smallText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#38BDF8',
    letterSpacing: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#075985',
    marginTop: 3,
  },

  notification: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationIcon: {
    fontSize: 20,
  },

  welcomeCard: {
    backgroundColor: '#38BDF8',
    borderRadius: 18,
    padding: 22,
    marginBottom: 25,
  },

  welcome: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },

  welcomeDescription: {
    color: '#F0F9FF',
    fontSize: 13,
    lineHeight: 20,
  },

  profileText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 7,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#075985',
    marginBottom: 14,
  },

  // KARTU DASHBOARD 2 x 2
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 12,
  },

  statIcon: {
    fontSize: 26,
    marginBottom: 8,
  },

  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0284C7',
  },

  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 5,
    textAlign: 'center',
    fontWeight: '600',
  },

  menuContainer: {
    marginBottom: 20,
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  menuIcon: {
    fontSize: 27,
    marginRight: 15,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#075985',
  },

  menuDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 3,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 25,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#075985',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
  },

  footer: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
  },

  version: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 5,
    marginBottom: 30,
  },
});
