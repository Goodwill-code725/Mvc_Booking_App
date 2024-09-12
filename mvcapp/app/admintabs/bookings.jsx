import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';

// Mock data for booking requests
const bookingRequests = [
  { id: '1', name: 'John Doe', roomType: 'Alumni' },
  { id: '2', name: 'Jane Smith', roomType: 'Guesthouse' },
  { id: '3', name: 'Alice Johnson', roomType: 'Pioneer' },
];

const Bookings = () => {
  const handleAccept = (id) => {
    console.log(`Accepted booking ID: ${id}`);
    // Implement the logic to accept the booking request
  };

  const handleDecline = (id) => {
    console.log(`Declined booking ID: ${id}`);
    // Implement the logic to decline the booking request
  };

  const handleView = (id) => {
    console.log(`View details for booking ID: ${id}`);
    // Implement the logic to view booking details
  };

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={styles.tableHeaderText}>Name</Text>
      <Text style={styles.tableHeaderText}>Room Type</Text>
      <Text style={styles.tableHeaderText}>Actions</Text>
    </View>
  );

  const renderTableRow = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.name}</Text>
      <Text style={styles.tableCell}>{item.roomType}</Text>
      <View style={styles.actionsCell}>
        <TouchableOpacity style={styles.button} onPress={() => handleAccept(item.id)}>
          <Text style={styles.buttonText}>Accept</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handleDecline(item.id)}>
          <Text style={styles.buttonText}>Decline</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handleView(item.id)}>
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking Requests</Text>
      {renderTableHeader()}
      <FlatList
        data={bookingRequests}
        renderItem={renderTableRow}
        keyExtractor={(item) => item.id}
        style={styles.tableBody}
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
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
    alignItems: 'center',
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
    alignItems: 'center',
  },
  tableCell: {
    flex: 1,
    textAlign: 'center',
    justifyContent: 'center',
  },
  actionsCell: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    flex: 1.5,
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
  },
});

export default Bookings;
