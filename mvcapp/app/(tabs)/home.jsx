import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';

const Home = () => {
  // Access apiUrl from Constants.expoConfig.extra
  const { apiUrl } = Constants.expoConfig.extra;  
  const router = useRouter();
  const [requests, setRequests] = useState([]); // State for booking requests
  const [loading, setLoading] = useState(true); // State for loading indicator
  const [error, setError] = useState(null); // State for error handling
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const getUserIdAndFetchRequests = async () => {
      try {
        // Retrieve userId from AsyncStorage
        const storedUserId = await AsyncStorage.getItem('userId');
        console.log("Stored User ID:", storedUserId); // Log the userId
        if (storedUserId) {
          setUserId(storedUserId); // Set userId in state

          // Fetch data from the API using the userId
          const response = await fetch(`${apiUrl}/mvcapp/Requestsresponse/${storedUserId}`);
          console.log('Response Status:', response.status); // Log the status

          if (!response.ok) {
            throw new Error('Failed to fetch requests');
          }

          const data = await response.json();
          console.log('Fetched Data:', data); // Log the fetched data

          setRequests(data); // Set requests in state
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

    getUserIdAndFetchRequests();
  }, [apiUrl]);

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Check out our rooms</Text>

        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/alumni')}
        >
          <ImageBackground
            source={require('../pictures/room.webp')}
            style={styles.imageBackground}
            imageStyle={styles.imageStyle}
          >
            <Text style={styles.buttonText}>Alumni</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/guesthouse')}
        >
          <ImageBackground
            source={require('../pictures/guesthouse.jpg')}
            style={styles.imageBackground}
            imageStyle={styles.imageStyle}
          >
            <Text style={styles.buttonText}>Guest House</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/pioneer')}
        >
          <ImageBackground
            source={require('../pictures/pioneer.jpg')}
            style={styles.imageBackground}
            imageStyle={styles.imageStyle}
          >
            <Text style={styles.buttonText}>Pioneer</Text>
          </ImageBackground>
        </TouchableOpacity>

        <View style={styles.tableSection}>
          <Text style={styles.notificationsTitle}>Notifications</Text>

          {loading ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#007bff" />
            </View>
          ) : error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : requests.length > 0 ? (
            <ScrollView style={styles.scrollView}>
              {requests.map((request) => (
                <View key={request.id} style={styles.tableRow}>
                  <Text style={styles.tableCell}>{request.houseName}</Text> {/* Display houseName */}
                  <Text
                    style={[
                      styles.tableCell,
                      request.status === 'Accepted'
                        ? styles.acceptedStatus
                        : request.status === 'Declined'
                        ? styles.declinedStatus
                        : styles.pendingStatus,
                    ]}
                  >
                    {request.status} {/* Display status */}
                  </Text>
                </View>
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.tableCell}>No requests available</Text>
          )}
        </View>

        <TouchableOpacity style={styles.checkRequestButton} onPress={() => router.push('/uievents/rqresponse')}>
          <Text style={styles.checkRequestButtonText}>Check Request</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 40,
    width: '100%',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'left',
    alignSelf: 'flex-start',
    fontFamily: 'Roboto',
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
  tableSection: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F8F8F8',
    marginTop: 20,
  },
  notificationsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'left',
  },
  scrollView: {
    maxHeight: 200,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  acceptedStatus: {
    color: 'green',
    fontWeight: 'bold',
  },
  declinedStatus: {
    color: 'red',
    fontWeight: 'bold',
  },
  pendingStatus: {
    color: 'orange',
    fontWeight: 'bold',
  },
  checkRequestButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 4,
    marginTop: 20,
    alignSelf: 'center',
  },
  checkRequestButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Home;
