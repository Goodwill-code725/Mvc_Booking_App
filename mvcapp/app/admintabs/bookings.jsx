import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants'; 


const Bookings = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Added error state
  const { apiUrl } = Constants.expoConfig.extra;


  const fetchUserBookings = async () => {
    setLoading(true);
    setError(null); // Reset error state before fetching
    try {
      const response = await fetch(`${apiUrl}/mvcapp/userbooking`);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const userBookings = await response.json();

      // Filter duplicates based on a unique identifier, e.g., `id`
      const uniqueBookings = Array.from(new Set(userBookings.map(a => a.id)))
                                  .map(id => userBookings.find(a => a.id === id));

      setBookingRequests(uniqueBookings);
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      setError(error.message); // Set error message
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchUserBookings();
  }, []);

  const handleView = () => {
    router.push('/uievents/viewrequest');
  };

  const handleCreateBooking = () => {
    router.push('/uievents/createbooking');
  };

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={styles.tableHeaderText}>Name</Text>
      <Text style={styles.tableHeaderText}>Room Type</Text>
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
          {item.houseName}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tableContainer}>
        {renderTableHeader()}
        {loading ? (
          <ActivityIndicator size="large" color="#007bff" />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : bookingRequests.length === 0 ? (
          <Text style={styles.noRequestsText}>No bookings found.</Text>
        ) : (
          <FlatList
            data={bookingRequests}
            renderItem={({ item }) => <TableRow item={item} />}
            keyExtractor={(item) => item.id.toString()} // Use unique ID for key extraction
            style={styles.tableBody}
          />
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleView} style={styles.viewButton}>
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleCreateBooking} style={styles.createButton}>
          <Text style={styles.createButtonText}>Create Booking</Text>
        </TouchableOpacity>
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
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly', // Distribute space evenly between buttons
    marginTop: 16,
  },
  viewButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 4,
    justifyContent: 'center', // Center the text vertically
    alignItems: 'center',      // Center the text horizontally
    flex: 1,                  // Allow the button to grow
    marginRight: 8,          // Add space between the buttons
  },
  createButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 4,
    flex: 1,                  // Allow the button to grow
    justifyContent: 'center', // Center the text vertically
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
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
});

export default Bookings;
