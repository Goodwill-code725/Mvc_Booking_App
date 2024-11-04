import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router'; // Ensure you import the useRouter hook

const RequestResponse = ({ userId }) => { // Pass userId as a prop
  const router = useRouter(); // Initialize the useRouter hook
  const [requests, setRequests] = useState([]); // State for requests
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(`http://192.168.100.67:4000/Requestsresponse/${userId}`); // Include userId in the endpoint
        if (!response.ok) {
          throw new Error('Failed to fetch requests');
        }
        const data = await response.json();
        setRequests(data); // Assuming the response data is an array of requests
      } catch (err) {
        setError(err.message); // Handle error
      } finally { 
        setLoading(false); // Stop loading
      }
    };

    fetchRequests();
  }, [userId]); // Fetch data when userId changes

  const renderRequest = ({ item }) => (
    <View style={styles.requestContainer}>
      <Text style={styles.requestText}>Name: {item.firstname} {item.lastname}</Text>
      <Text style={styles.requestText}>Room: {item.roomNumber}</Text>
      <Text style={styles.requestText}>Date: {item.checkin} - {item.checkout}</Text>
      <Text style={styles.requestText}>Amount: {item.amount}</Text>
      <Text style={styles.requestText}>House Name: {item.houseName}</Text>
      <Text style={[styles.requestText, styles.statusText, getStatusStyle(item.status)]}>
        Status: {item.status}
      </Text>
    </View>
  );
  

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Accepted':
        return styles.acceptedStatus;
      case 'Pending':
        return styles.pendingStatus;
      case 'Declined':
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
