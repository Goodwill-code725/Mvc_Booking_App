import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

const ViewRequest = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUserBookingRequests = async () => {
    try {
      const response = await fetch('http://192.168.100.67:4000/mvcapp/userbooking');
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Error fetching user booking requests:', error);
      return [];
    }
  };

  const fetchAdminBookingRequests = async () => {
    try {
      const response = await fetch('http://192.168.100.67:4000/mvcapp/AdminBooking');
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Error fetching admin booking requests:', error);
      return [];
    }
  };

  const fetchCombinedBookings = async () => {
    setLoading(true);
    try {
      const [userBookings, adminBookings] = await Promise.all([
        fetchUserBookingRequests(),
        fetchAdminBookingRequests(),
      ]);
      setBookingRequests([...userBookings, ...adminBookings]);
    } catch (error) {
      console.error('Error fetching combined bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCombinedBookings();
  }, []);

  const handleBack = () => {
    router.push('/admintabs/bookings');
  };

  const handleAccept = (id) => {
    console.log(`Accepted booking with ID: ${id}`);
    // Implement the logic for accepting the request
  };

  const handleDecline = (id) => {
    Alert.alert(
      'Decline Booking',
      'Are you sure you want to decline this request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            console.log(`Declined booking with ID: ${id}`);
            // Implement the logic for declining the request
          },
        },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (bookingRequests.length === 0) {
    return <Text>No booking requests found.</Text>;
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        {bookingRequests.map((userData) => (
          <View key={userData.id} style={styles.bookingContainer}>
            <Text style={styles.header}>User Profile Information</Text>

            <View style={styles.row}>
              <Text style={styles.label}>Name:</Text>
              <Text style={styles.infoText}>{userData.firstname} {userData.lastname}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Cell Number:</Text>
              <Text style={styles.infoText}>{userData.phonenumber_int}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Location:</Text>
              <Text style={styles.infoText}>{userData.houseName}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Room Type:</Text>
              <Text style={styles.infoText}>{userData.roomType}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Room Number:</Text>
              <Text style={styles.infoText}>{userData.roomNumber}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Check-In Date:</Text>
              <Text style={styles.infoText}>{userData.checkin}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Check-Out Date:</Text>
              <Text style={styles.infoText}>{userData.checkout}</Text>
            </View>

            <View style={styles.receiptContainer}>
              <Text style={styles.label}>Uploaded Receipt:</Text>
              <Image
                source={{ uri: userData.receiptUrl }}
                style={styles.receiptImage}
              />
            </View>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.acceptButton} onPress={() => handleAccept(userData.id)}>
                <Text style={styles.buttonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.declineButton} onPress={() => handleDecline(userData.id)}>
                <Text style={styles.buttonText}>Decline</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 16,
    flexGrow: 1,
  },
  backButton: {
    padding: 10,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
    color: '#007bff',
  },
  bookingContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 20,
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#666',
    width: '40%',
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    width: '60%',
  },
  receiptContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  receiptImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    borderRadius: 4,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
  },
  acceptButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginRight: 5,
  },
  declineButton: {
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default ViewRequest;
