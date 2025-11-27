import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Sahte Login İsteği
export const loginRequest = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Şifre kontrolü (admin / admin123)
      if (email === 'admin@gmail.com' && password === 'admin123') {
        resolve('mock-jwt-token-xyz-123');
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000); // 1 saniye beklet
  });
};

// 2. Token Kaydetme
export const storeToken = async (token) => {
  try {
    await AsyncStorage.setItem('userToken', token);
  } catch (e) {
    console.error('Token kaydedilemedi', e);
  }
};