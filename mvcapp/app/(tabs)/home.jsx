import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import globalStyles from '../../styles/globalStyles';

const Home = () => {
  const { apiUrl } = Constants.expoConfig.extra;
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [expoPushToken, setExpoPushToken] = useState(null);

  const sendPushNotification = async (expoPushToken, message) => {
    const messagePayload = {
      to: expoPushToken,
      sound: 'default',
      title: 'Booking Status Update',
      body: message,
      data: { customData: 'Booking Status' },
    };
    try {
      const response = await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messagePayload),
      });
      const data = await response.json();
      if (response.status === 200) {
        console.log('Notification sent successfully:', data);
      } else {
        console.error('Failed to send notification:', data);
      }
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  const requestPushNotificationPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      alert('Permission to receive notifications was denied!');
    } else {
      const token = await Notifications.getExpoPushTokenAsync();
      setExpoPushToken(token.data);
      await AsyncStorage.setItem('expoPushToken', token.data);
    }
  };

  useEffect(() => {
    requestPushNotificationPermissions();

    const getUserIdAndFetchRequests = async () => {
      try {
        const storedUserId = await AsyncStorage.getItem('userId');
        if (storedUserId) {
          setUserId(storedUserId);
          const response = await fetch(`${apiUrl}/mvcapp/Requestsresponse/${storedUserId}`);
          const data = await response.json();
          setRequests(data);

          data.forEach((request) => {
            if (
              (request.status === 'Accepted' || request.status === 'Declined') &&
              request.expoPushToken
            ) {
              const message = `Your booking has been ${request.status}`;
              sendPushNotification(request.expoPushToken, message);
            }
          });
        } else {
          setError('User ID not found. Please log in again.');
        }
      } catch (err) {
        console.error('Fetch error:', err.message);
        setError('Failed to load request data');
      } finally {
        setLoading(false);
      }
    };

    if (expoPushToken) {
      sendPushNotification(expoPushToken, 'Page has been opened. You have new updates!');
    }

    getUserIdAndFetchRequests();
  }, [apiUrl, expoPushToken]);

  return (
    <ScrollView contentContainerStyle={globalStyles.scrollViewContainer}>
      <View style={[globalStyles.container, styles.homeContainer]}>
        <Text style={globalStyles.screenTitle}>Check out our rooms</Text>

        <TouchableOpacity style={styles.categoryButton} onPress={() => router.push('/Viewrooms/alumni')}>
          <ImageBackground source={require('../pictures/room.webp')} style={styles.imageBackground} imageStyle={styles.imageStyle}>
            <Text style={styles.buttonText}>Alumni</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity style={styles.categoryButton} onPress={() => router.push('/Viewrooms/guesthouse')}>
          <ImageBackground source={require('../pictures/guesthouse.jpg')} style={styles.imageBackground} imageStyle={styles.imageStyle}>
            <Text style={styles.buttonText}>Guest House</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity style={styles.categoryButton} onPress={() => router.push('/Viewrooms/pioneer')}>
          <ImageBackground source={require('../pictures/pioneer.jpg')} style={styles.imageBackground} imageStyle={styles.imageStyle}>
            <Text style={styles.buttonText}>Pioneer</Text>
          </ImageBackground>
        </TouchableOpacity>

        <View style={globalStyles.tableSection}>
          <Text style={globalStyles.sectionTitle}>Notifications</Text>

          {loading ? (
            <View style={globalStyles.loaderContainer}>
              <ActivityIndicator size="large" color="#007bff" />
            </View>
          ) : error ? (
            <Text style={globalStyles.errorText}>{error}</Text>
          ) : requests.length > 0 ? (
            <ScrollView style={styles.scrollView}>
              {requests.map((request) => (
                <View key={request.id} style={globalStyles.tableRow}>
                  <Text style={globalStyles.tableCell}>{request.houseName}</Text>
                  <Text
                    style={[
                      globalStyles.tableCell,
                      request.status === 'Accepted'
                        ? globalStyles.statusAccepted
                        : request.status === 'Declined'
                        ? globalStyles.statusDeclined
                        : globalStyles.statusPending,
                    ]}
                  >
                    {request.status}
                  </Text>
                </View>
              ))}
            </ScrollView>
          ) : (
            <Text style={globalStyles.tableCell}>No requests available</Text>
          )}
        </View>

        <TouchableOpacity style={globalStyles.primaryButton} onPress={() => router.push('/uievents/rqresponse')}>
          <Text style={globalStyles.primaryButtonText}>Check Request</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  homeContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingTop: 40,
  },
  categoryButton: {
    width: '100%',
    height: 150,
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageStyle: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  scrollView: {
    maxHeight: 200,
  },
});

export default Home;