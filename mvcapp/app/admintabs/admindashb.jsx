import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router'; // Import useRouter for navigation

// Mock data for demonstration
const mockPendingRequests = [
  { id: '1', name: 'John Doe', roomType: 'Alumni' },
  { id: '2', name: 'Jane Smith', roomType: 'Guesthouse' },
  { id: '3', name: 'Alice Johnson', roomType: 'Pioneer' },
  { id: '4', name: 'Michael Brown', roomType: 'Alumni' },
  { id: '5', name: 'Emily Davis', roomType: 'Guesthouse' },
  { id: '6', name: 'David Wilson', roomType: 'Pioneer' },
  { id: '7', name: 'Sophia Martinez', roomType: 'Alumni' },
  { id: '8', name: 'James Anderson', roomType: 'Guesthouse' },
  { id: '9', name: 'Olivia Taylor', roomType: 'Pioneer' },
  { id: '10', name: 'Liam Thomas', roomType: 'Alumni' },
  { id: '11', name: 'Charlotte Moore', roomType: 'Guesthouse' },
  { id: '12', name: 'Benjamin Lee', roomType: 'Pioneer' },
  { id: '13', name: 'Ava White', roomType: 'Alumni' },
];


const AdminDashboard = () => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const router = useRouter(); // Initialize router

  useEffect(() => {
    // Fetch pending requests from the bookings data source
    // For now, using mock data
    setPendingRequests(mockPendingRequests);
  }, []);

  const handleViewReport = () => {
    // Navigate to the 'uievents/monthlyreport' screen
    router.push('/uievents/monthlyreport');
  };

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={styles.tableHeaderText}>Name</Text>
      <Text style={styles.tableHeaderText}>Room Type</Text>
    </View>
  );

  const renderTableRow = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.name}</Text>
      <Text style={styles.tableCell}>{item.roomType}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Calendar
        style={styles.calendar}
      />
      <TouchableOpacity onPress={handleViewReport} style={styles.button}>
        <Text style={styles.buttonText}>View Report</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Pending Requests</Text>
      <View style={styles.tableFlexContainer}>
        <View style={styles.tableContainer}>
          {renderTableHeader()}
          <FlatList
            data={pendingRequests}
            renderItem={renderTableRow}
            keyExtractor={(item) => item.id}
            style={styles.tableBody}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  calendar: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007bff', // Button color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10, // Rounded corners for the button
    alignSelf: 'center', // Aligning the button to the center
    marginBottom: 20, // Space below the button
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tableFlexContainer: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#cbcbcb', // Setting flexbox background color
    borderRadius: 20, // Rounded corners for the flexbox
    padding: 10, // Optional padding for spacing
  },
  tableContainer: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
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
  },
});

export default AdminDashboard;
