import React, {useCallback, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';

import api from '../api/api';

const HomeScreen = ({navigation}) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const getServices = async () => {
    try {
      setLoading(true);

      const response = await api.get('/services');

      // Phòng trường hợp API trả trực tiếp mảng
      // hoặc trả dưới dạng {data: [...]}
      const serviceList = Array.isArray(response.data)
        ? response.data
        : response.data?.data || [];

      setServices(serviceList);
    } catch (error) {
      console.log(
        'Get services error:',
        error.response?.data || error.message,
      );

      Alert.alert('Error', 'Cannot load services');
    } finally {
      setLoading(false);
    }
  };

  // Mỗi khi quay lại Home thì tải lại danh sách
  useFocusEffect(
    useCallback(() => {
      getServices();
    }, []),
  );

  const formatPrice = price => {
    const number = Number(price);

    if (Number.isNaN(number)) {
      return `${price} đ`;
    }

    return `${number.toLocaleString('vi-VN')} đ`;
  };

  const renderService = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.serviceItem}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate('ServiceDetail', {
            id: item._id,
          })
        }>
        <Text style={styles.serviceName} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.servicePrice}>
          {formatPrice(item.price)}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>HUYỀN TRINH</Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>●</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.logo}>🌸 KAMI SPA</Text>

        <View style={styles.titleRow}>
          <Text style={styles.sectionTitle}>Danh sách dịch vụ</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddService')}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ef4b6c" />
          </View>
        ) : (
          <FlatList
            data={services}
            keyExtractor={item => item._id}
            renderItem={renderService}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                Không có dịch vụ
              </Text>
            }
          />
        )}
      </View>

      <View style={styles.bottomNavigation}>
        <View style={styles.bottomItem}>
          <Text style={styles.activeIcon}>⌂</Text>
          <Text style={styles.activeText}>Home</Text>
        </View>

        <View style={styles.bottomItem}>
          <Text style={styles.bottomIcon}>▣</Text>
          <Text style={styles.bottomText}>Transaction</Text>
        </View>

        <View style={styles.bottomItem}>
          <Text style={styles.bottomIcon}>♙</Text>
          <Text style={styles.bottomText}>Customer</Text>
        </View>

        <View style={styles.bottomItem}>
          <Text style={styles.bottomIcon}>⚙</Text>
          <Text style={styles.bottomText}>Setting</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  header: {
    height: 60,
    backgroundColor: '#ef4b6c',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#ef4b6c',
    fontSize: 16,
  },

  content: {
    flex: 1,
    paddingHorizontal: 16,
  },

  logo: {
    color: '#ef4b6c',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 25,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    color: '#222222',
    fontSize: 16,
    fontWeight: 'bold',
  },

  addButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#ef4b6c',
    alignItems: 'center',
    justifyContent: 'center',
  },

  addButtonText: {
    color: '#ffffff',
    fontSize: 25,
    lineHeight: 28,
  },

  list: {
    paddingBottom: 15,
  },

  serviceItem: {
    minHeight: 65,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  serviceName: {
    flex: 1,
    color: '#222222',
    fontSize: 14,
    fontWeight: '500',
    marginRight: 10,
  },

  servicePrice: {
    color: '#555555',
    fontSize: 13,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 40,
  },

  bottomNavigation: {
    height: 70,
    borderTopWidth: 1,
    borderTopColor: '#eeeeee',
    backgroundColor: '#ffffff',
    flexDirection: 'row',
  },

  bottomItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeIcon: {
    color: '#ef4b6c',
    fontSize: 22,
  },

  activeText: {
    color: '#ef4b6c',
    fontSize: 10,
    marginTop: 3,
  },

  bottomIcon: {
    color: '#888888',
    fontSize: 19,
  },

  bottomText: {
    color: '#888888',
    fontSize: 9,
    marginTop: 3,
  },
});