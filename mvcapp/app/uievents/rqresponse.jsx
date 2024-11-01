import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router'; // Ensure you import the useRouter hook

// Sample data to represent requests with status
const requests = [
  { id: 1, name: 'John Doe', room: 'Alumni', date: '2024-11-01', status: 'Accepted' },
  { id: 2, name: 'Jane Smith', room: 'Guest House', date: '2024-11-02', status: 'Pending' },
  { id: 3, name: 'Michael Brown', room: 'Pioneer', date: '2024-11-03', status: 'Declined' },
  // Add more requests as needed
];

const RequestResponse = () => {
  const router = useRouter(); // Initialize the useRouter hook

  const renderRequest = ({ item }) => (
    <View style={styles.requestContainer}>
      <Text style={styles.requestText}>Name: {item.name}</Text>
      <Text style={styles.requestText}>Room: {item.room}</Text>
      <Text style={styles.requestText}>Date: {item.date}</Text>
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
      <FlatList
        data={requests}
        renderItem={renderRequest}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
      />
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
});

export default RequestResponse;
