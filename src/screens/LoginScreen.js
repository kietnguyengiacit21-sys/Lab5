import React, {useState} from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import api from '../api/api';
import {saveToken} from '../utils/storage';

const LoginScreen = ({navigation}) => {
  const [phone, setPhone] = useState('0373007856');
  const [password, setPassword] = useState('123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter phone and password');
      return;
    }

    try {
      setLoading(true);

      const response = await api.post('/auth', {
        phone: phone.trim(),
        password: password.trim(),
      });

      const token =
        response.data?.token ||
        response.data?.accessToken ||
        response.data;

      if (!token || typeof token !== 'string') {
        console.log('Login response:', response.data);
        Alert.alert('Error', 'Token was not found');
        return;
      }

      await saveToken(token);

      navigation.replace('Home');
    } catch (error) {
      console.log('Login error:', error.response?.data || error.message);

      Alert.alert(
        'Login failed',
        error.response?.data?.message || 'Invalid phone or password',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Phone"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}>
          <Text style={styles.buttonText}>
            {loading ? 'Loading...' : 'Login'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    justifyContent: 'center',
  },

  form: {
    paddingHorizontal: 35,
  },

  title: {
    color: '#ef4b6c',
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 45,
  },

  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 7,
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    marginBottom: 18,
  },

  button: {
    height: 52,
    borderRadius: 7,
    backgroundColor: '#ef4b6c',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});