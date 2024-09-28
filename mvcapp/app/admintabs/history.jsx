import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter

const History = () => {
  const router = useRouter(); // Initialize router

  // Mock data for accepted/declined requests
  const [requests, setRequests] = useState([
    { id: '1', name: 'John Doe', status: 'Accepted' },
    { id: '2', name: 'Jane Smith', status: 'Declined' },
    { id: '3', name: 'Alice Johnson', status: 'Accepted' },
    // Add more mock data as needed
  ]);

  const renderRequest = ({ item }) => (
    <View style={styles.row}>
      {/* Name and Status with Flexbox */}
      <View style={styles.nameStatusContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text
          style={[
            styles.status,
            item.status === 'Accepted' ? styles.accepted : styles.declined,
          ]}
        >
          {item.status}
        </Text>
      </View>
      
      {/* View Button */}
      <Button
        title="View"
        onPress={() => {
          // Navigate to /uievents/historyview with the item ID
          router.push(`/uievents/historyview?id=${item.id}`);
        }}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Accepted/Declined Requests</Text>
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={[styles.headerText, styles.flexName]}>Name</Text>
          <Text style={[styles.headerText, styles.flexButton]}>Action</Text>
        </View>
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          renderItem={renderRequest}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  table: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    padding: 10,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  flexName: {
    flex: 2, // Adjust to give Name more space
  },
  flexButton: {
    flex: 1, // Adjust to give Button less space
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  nameStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2, // Aligns with flexName in the header
  },
  name: {
    fontSize: 16,
    marginRight: 10, // Add space between name and status
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  accepted: {
    color: 'green', // Green color for accepted status
  },
  declined: {
    color: 'red', // Red color for declined status
  },
});

export default History;
