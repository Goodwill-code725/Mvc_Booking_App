import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';

const RequestResponse = () => {
  const { apiUrl } = Constants.expoConfig.extra;  
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const getUserIdAndFetchRequests = async () => {
     
      try {
        // Retrieve userId from AsyncStorage
        const storedUserId = await AsyncStorage.getItem('userId');
        if (storedUserId) {
          setUserId(storedUserId); // Set userId in state

          // Fetch data from the API using the userId
          console.log('Fetching requests for userId:', storedUserId);
          const response = await fetch(`${apiUrl}/mvcapp/Requestsresponse/${storedUserId}`);
          console.log('Response Headers:', response.headers);
          console.log('Response Status:', response.status);

          if (!response.ok) {
            throw new Error('Failed to fetch requests');
          }

          const data = await response.json();
          setRequests(data);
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

  const renderRequest = ({ item }) => (
    <View style={styles.requestContainer}>
      <Text style={styles.requestText}>Name: {item.firstname} {item.lastname}</Text>
      <Text style={styles.requestText}>Room: {item.roomNumber}</Text>
      <Text style={styles.requestText}>Date: {new Date(item.checkin).toLocaleDateString()} - {new Date(item.checkout).toLocaleDateString()}</Text>
      <Text style={styles.requestText}>Amount: {item.amount}</Text>
      <Text style={styles.requestText}>House Name: {item.houseName}</Text>
      <Text style={[styles.requestText, styles.statusText, getStatusStyle(item.status)]}>
        Status: {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
      </Text>
    </View>
  );

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case 'accepted':
        return styles.acceptedStatus;
      case 'pending':
        return styles.pendingStatus;
      case 'declined':
        return styles.declinedStatus;
      default:
        return {};
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <FontAwesome name="arrow-left" size={20} color="#000" />
      </TouchableOpacity>
      <Text style={styles.title}>Request Responses</Text>

      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      )}

      <FlatList
        data={requests}
        renderItem={renderRequest}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null
        }
      />

      {requests.length === 0 && !loading && !error && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No requests available.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  backButton: {
    marginBottom: 10,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  requestContainer: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  requestText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  statusText: {
    fontWeight: 'bold',
  },
  acceptedStatus: {
    color: 'green',
  },
  pendingStatus: {
    color: 'orange',
  },
  declinedStatus: {
    color: 'red',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    padding: 16,
    borderWidth: 1,
    borderColor: 'red',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: '#333',
    fontSize: 16,
  },
});

export default RequestResponse;
