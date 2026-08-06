import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'LOGIN_TOKEN';

export const saveToken = async token => {
  await AsyncStorage.setItem(TOKEN_KEY, token);
};

export const getToken = async () => {
  return AsyncStorage.getItem(TOKEN_KEY);
};

export const removeToken = async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
};