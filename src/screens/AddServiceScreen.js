import React, {useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import api from '../api/api';
import {getToken} from '../utils/storage';

const AddServiceScreen = ({navigation}) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddService = async () => {
    const serviceName = name.trim();
    const servicePrice = Number(price);

    if (!serviceName) {
      Alert.alert('Error', 'Please enter service name');
      return;
    }

    if (!price.trim() || Number.isNaN(servicePrice) || servicePrice <= 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }

    try {
      setLoading(true);

      const token = await getToken();

      if (!token) {
        Alert.alert('Error', 'Login token was not found');
        navigation.replace('Login');
        return;
      }

      await api.post(
        '/services',
        {
          name: serviceName,
          price: servicePrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      Alert.alert('Success', 'Service added successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.log(
        'Add service error:',
        error.response?.data || error.message,
      );

      Alert.alert(
        'Add failed',
        error.response?.data?.message || 'Cannot add service',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.content}>
          <Text style={styles.label}>
            Service name <Text style={styles.required}>*</Text>
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Input a service name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>
            Price <Text style={styles.required}>*</Text>
          </Text>

          <TextInput
            style={styles.input}
            placeholder="0"
            keyboardType="numeric"
            value={price}
            onChangeText={text => setPrice(text.replace(/[^0-9]/g, ''))}
          />

          <TouchableOpacity
            style={[
              styles.button,
              loading && styles.disabledButton,
            ]}
            onPress={handleAddService}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Add</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddServiceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  content: {
    padding: 18,
  },

  label: {
    color: '#222222',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  required: {
    color: '#ef4b6c',
  },

  input: {
    height: 55,
    backgroundColor: '#f6f6f8',
    borderRadius: 4,
    paddingHorizontal: 14,
    color: '#222222',
    marginBottom: 22,
  },

  button: {
    height: 52,
    backgroundColor: '#ef4b6c',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});