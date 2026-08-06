import React, {
  useCallback,
  useLayoutEffect,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from 'react-native-popup-menu';

import api from '../api/api';
import {getToken} from '../utils/storage';

const ServiceDetailScreen = ({navigation, route}) => {
  const {id} = route.params;

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  const getServiceDetail = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/services/${id}`);

      const serviceData = response.data?.data || response.data;

      setService(serviceData);
    } catch (error) {
      console.log(
        'Get service detail error:',
        error.response?.data || error.message,
      );

      Alert.alert('Error', 'Cannot load service detail');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getServiceDetail();
    }, [id]),
  );

  const handleEdit = () => {
    if (!service) {
      return;
    }

    navigation.navigate('EditService', {
      id,
      service,
    });
  };

  const deleteService = async () => {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert('Error', 'Login token was not found');
        navigation.replace('Login');
        return;
      }

      await api.delete(`/services/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      Alert.alert('Success', 'Service deleted successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.log(
        'Delete service error:',
        error.response?.data || error.message,
      );

      Alert.alert(
        'Delete failed',
        error.response?.data?.message || 'Cannot delete service',
      );
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Warning',
      'Are you sure you want to remove this service? This operation cannot be returned.',
      [
        {
          text: 'CANCEL',
          style: 'cancel',
        },
        {
          text: 'DELETE',
          style: 'destructive',
          onPress: deleteService,
        },
      ],
    );
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Menu>
          <MenuTrigger>
            <Text style={styles.menuTrigger}>⋮</Text>
          </MenuTrigger>

          <MenuOptions
            customStyles={{
              optionsContainer: styles.menuContainer,
            }}>
            <MenuOption onSelect={handleEdit}>
              <Text style={styles.menuText}>Edit</Text>
            </MenuOption>

            <MenuOption onSelect={handleDelete}>
              <Text style={styles.deleteText}>Delete</Text>
            </MenuOption>
          </MenuOptions>
        </Menu>
      ),
    });
  }, [navigation, service]);

  const formatPrice = value => {
    const number = Number(value);

    if (Number.isNaN(number)) {
      return `${value || 0} đ`;
    }

    return `${number.toLocaleString('vi-VN')} đ`;
  };

  const formatDate = value => {
    if (!value) {
      return 'Unknown';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return date.toLocaleString('vi-VN');
  };

  const getCreatorName = () => {
    const creator = service?.createdBy;

    if (!creator) {
      return 'Unknown';
    }

    if (typeof creator === 'string') {
      return creator;
    }

    return (
      creator.name ||
      creator.fullName ||
      creator.phone ||
      creator._id ||
      'Unknown'
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ef4b6c" />
      </View>
    );
  }

  if (!service) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Service was not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <Text style={styles.row}>
          <Text style={styles.label}>Service name: </Text>
          {service.name}
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Price: </Text>
          {formatPrice(service.price)}
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Creator: </Text>
          {getCreatorName()}
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Time: </Text>
          {formatDate(service.createdAt)}
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Final update: </Text>
          {formatDate(service.updatedAt)}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default ServiceDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  content: {
    padding: 18,
  },

  row: {
    color: '#222222',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 4,
  },

  label: {
    fontWeight: 'bold',
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuTrigger: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: 'bold',
    paddingHorizontal: 10,
  },

  menuContainer: {
    width: 150,
    paddingVertical: 5,
  },

  menuText: {
    color: '#222222',
    fontSize: 16,
    padding: 12,
  },

  deleteText: {
    color: '#d80000',
    fontSize: 16,
    padding: 12,
  },
});