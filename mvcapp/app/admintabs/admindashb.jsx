import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';

// Mock data for demonstration
const mockPendingRequests = [
  { id: '1', name: 'John Doe', roomType: 'Alumni' },
  { id: '2', name: 'Jane Smith', roomType: 'Guesthouse' },
  { id: '3', name: 'Alice Johnson', roomType: 'Pioneer' },
];

const AdminDashboard = () => {
  const [pendingRequests, setPendingRequests] = useState([]);

  useEffect(() => {
    // Fetch pending requests from the bookings data source
    // For now, using mock data
    setPendingRequests(mockPendingRequests);
  }, []);

  const handleViewReport = () => {
    // Implement report view logic here
    console.log('View Report');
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
        markedDates={{ '2024-09-01': { selected: true, marked: true } }}
        style={styles.calendar}
      />
      <Button title="View Report" onPress={handleViewReport} color="#007bff" />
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
  tableContainer: {
    marginTop: 20,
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
