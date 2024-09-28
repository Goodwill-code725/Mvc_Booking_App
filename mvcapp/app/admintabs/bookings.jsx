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

  const handleCreateBooking = () => {
    // Navigate to the create booking screen
    router.push('/uievents/createbooking');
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
      <View style={styles.tableContainer}>
        {renderTableHeader()}
        <FlatList
          data={bookingRequests}
          renderItem={({ item }) => <TableRow item={item} />}
          keyExtractor={(item, index) => index.toString()} // Use index as a key
          style={styles.tableBody}
        />
      </View>

      {/* Create Booking Button - Now placed below the table */}
      <TouchableOpacity onPress={handleCreateBooking} style={styles.createButton}>
        <Text style={styles.createButtonText}>Create Booking</Text>
      </TouchableOpacity>

      {/* Placeholder for other contents */}
      <View style={styles.otherContent}>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  tableContainer: {
    marginTop: 10, // Add some margin to separate from the top
    flexDirection: 'column', // Flexbox column direction
    width: '100%', // Full width of the container
    maxWidth: 600, // Set a max width for better layout
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden', // Keep content inside the border
    alignSelf: 'center', // Center the table horizontally
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f8f8f8', // Light background color for header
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
  createButton: {
    backgroundColor: '#28a745', // Green button for "Create Booking"
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'center', // Aligning the button to the center
    marginTop: 16, // Margin between the table and button
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  otherContent: {
    flex: 1, // Take up the remaining space below the table
    marginTop: 20, // Add some space between the table and other content
    justifyContent: 'flex-start', // Align content to the top of this section
    alignItems: 'center',
  },
});

export default Bookings;
