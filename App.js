
import React, { useState, useEffect } from 'react';
import { Text } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

// Import halaman utama
import HomeScreen from './screens/HomeScreens';
import ProductScreen from './screens/ProductScreens';
import TransactionScreen from './screens/TransactionScreens';
import ProfileScreen from './screens/ProfileScreens';

// Import halaman Authentication
import LoginScreen from './screens/LoginScreens';
import RegisterScreen from './screens/RegisterScreens';

const Tab = createBottomTabNavigator();

// Key penyimpanan AsyncStorage
const PRODUCT_STORAGE_KEY = '@mobile_warehouse_products';
const TRANSACTION_STORAGE_KEY = '@mobile_warehouse_transactions';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // State dashboard
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Memeriksa status login
  useEffect(() => {
    checkLogin();
  }, []);

  // Mengambil status login dari AsyncStorage
  const checkLogin = async () => {
    try {
      const status = await AsyncStorage.getItem(
        '@student_app_logged_in'
      );

      if (status === 'true') {
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log('Gagal memeriksa status login:', error);
    }
  };

  // Mengambil data barang dan transaksi
  const loadDashboardData = async () => {
    try {
      const storedProducts = await AsyncStorage.getItem(
        PRODUCT_STORAGE_KEY
      );

      const storedTransactions = await AsyncStorage.getItem(
        TRANSACTION_STORAGE_KEY
      );

      const productData = storedProducts
        ? JSON.parse(storedProducts)
        : [];

      const transactionData = storedTransactions
        ? JSON.parse(storedTransactions)
        : [];

      setProducts(
        Array.isArray(productData) ? productData : []
      );

      setTransactions(
        Array.isArray(transactionData) ? transactionData : []
      );

    } catch (error) {
      console.log(
        'Gagal mengambil data dashboard:',
        error
      );
    }
  };

  // Memuat data setelah berhasil login
  useEffect(() => {
    if (isLoggedIn) {
      loadDashboardData();
    }
  }, [isLoggedIn]);

  // Fungsi Logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem(
        '@student_app_logged_in'
      );

      setIsLoggedIn(false);
      setProducts([]);
      setTransactions([]);

    } catch (error) {
      console.log('Gagal logout:', error);
    }
  };

  // Menampilkan halaman Register
  if (showRegister) {
    return (
      <RegisterScreen
        onRegisterSuccess={() => setShowRegister(false)}
        onBackToLogin={() => setShowRegister(false)}
      />
    );
  }

  // Menampilkan halaman Login
  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLogin={() => setIsLoggedIn(true)}
        onRegister={() => setShowRegister(true)}
      />
    );
  }

  // Halaman utama setelah login
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,

          tabBarStyle: {
            height: 70,
            paddingTop: 2,
            paddingBottom: 10,
          },

          tabBarActiveTintColor: '#1769aa',
          tabBarInactiveTintColor: '#8a949e',

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
        }}
      >

        {/* HALAMAN HOME */}
        <Tab.Screen
          name="Home"
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                🏠
              </Text>
            ),
          }}
          listeners={{
            focus: () => {
              loadDashboardData();
            },
          }}
        >
          {() => (
            <HomeScreen
              products={products}
              transactions={transactions}
            />
          )}
        </Tab.Screen>

        {/* HALAMAN BARANG */}
        <Tab.Screen
          name="Barang"
          component={ProductScreen}
          options={{
            tabBarLabel: 'Barang',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                📦
              </Text>
            ),
          }}
        />

        {/* HALAMAN TRANSAKSI */}
        <Tab.Screen
          name="Transaksi"
          component={TransactionScreen}
          options={{
            tabBarLabel: 'Transaksi',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                🛒
              </Text>
            ),
          }}
        />

        {/* HALAMAN PROFIL */}
        <Tab.Screen
          name="Profil"
          options={{
            tabBarLabel: 'Profil',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                👤
              </Text>
            ),
          }}
        >
          {() => (
            <ProfileScreen
              onLogout={handleLogout}
            />
          )}
        </Tab.Screen>

      </Tab.Navigator>
    </NavigationContainer>
  );
}
