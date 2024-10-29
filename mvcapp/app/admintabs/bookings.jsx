import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router'; // Import useRouter hook

const Bookings = () => {
  const router = useRouter(); // Initialize router
  const [bookingRequests, setBookingRequests] = useState([]); // State to hold booking requests
  const [loading, setLoading] = useState(true); // Loading state

  // Fetch booking requests from the API
  const fetchBookingRequests = async () => {
    try {
      const response = await fetch('http://192.168.100.67:4000/mvcapp/userbooking'); // Update with your actual API endpoint
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json(); // Parse the JSON data
      setBookingRequests(data); // Set the fetched data
    } catch (error) {
      console.error('Error fetching booking requests:', error);
    } finally {
      setLoading(false); // Set loading to false after data is fetched
    }
  };

  useEffect(() => {
    fetchBookingRequests(); // Fetch data on component mount
  }, []);

  const handleView = () => {
    // Navigate to the view request screen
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
        <Text style={styles.tableCell}>
          {item.firstname} {item.lastname}
        </Text> 
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.tableCell}>
          {item.houseName} {/* Using houseName as the room type */}
        </Text>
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
        {loading ? (
          <ActivityIndicator size="large" color="#007bff" /> // Loading indicator
        ) : bookingRequests.length === 0 ? ( // Check if bookingRequests is empty
          <Text style={styles.noRequestsText}>No request for today</Text> // Message when no requests
        ) : (
          <FlatList
            data={bookingRequests}
            renderItem={({ item }) => <TableRow item={item} />}
            keyExtractor={(item, index) => index.toString()} // Use index as a key
            style={styles.tableBody}
          />
        )}
      </View>

      <TouchableOpacity onPress={handleCreateBooking} style={styles.createButton}>
        <Text style={styles.createButtonText}>Create Booking</Text>
      </TouchableOpacity>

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
    marginTop: 10,
    flexDirection: 'column',
    width: '100%',
    maxWidth: 600,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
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
    paddingHorizontal: 1,
  },
  tableCell: {
    textAlign: 'center',
  },
  actionsCell: {
    width: 100,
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
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 16,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  noRequestsText: {
    textAlign: 'center',
    paddingVertical: 20,
    fontSize: 16,
    color: '#555',
  },
  otherContent: {
    flex: 1,
    marginTop: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});

export default Bookings;
