import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router'; // Import useRouter hook

// Mock data for booking requests
const bookingRequests = [
  { name: 'John Doe', roomType: 'Alumni' },
  { name: 'Jane Smith', roomType: 'Guesthouse' },
  { name: 'Alice Johnson', roomType: 'Pioneer' },
];

const Bookings = () => {
  const router = useRouter(); // Initialize router

  const handleView = () => {
    // Navigate to the viewrequest screen
    router.push('/uievents/viewrequest');
  };

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={styles.tableHeaderText}>Name</Text>
      <Text style={styles.tableHeaderText}>Room Type</Text>
      <Text style={styles.tableHeaderText}>Actions</Text>
    </View>
  );

  const TableRow = ({ item }) => (
    <View style={styles.tableRow}>
      <View style={styles.cellContainer}>
        <Text style={styles.tableCell}>{item.name}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.tableCell}>{item.roomType}</Text>
      </View>
      <View style={styles.actionsCell}>
        <TouchableOpacity style={styles.button} onPress={handleView}>
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {renderTableHeader()}
      <FlatList
        data={bookingRequests}
        renderItem={({ item }) => <TableRow item={item} />}
        keyExtractor={(item, index) => index.toString()} // Use index as a key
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
  cellContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 1, // Adjust horizontal padding here
  },
  tableCell: {
    textAlign: 'center',
  },
  actionsCell: {
    width: 100, // Fixed width for the actions column
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default Bookings;
