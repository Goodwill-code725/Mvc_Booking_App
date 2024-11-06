import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView, Modal, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

const ViewRequest = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');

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
      const userBookings = await fetchUserBookingRequests(); // Only fetching user bookings
      // Filter out any accepted or declined bookings if that's being returned
      const pendingBookings = userBookings.filter(booking => booking.status === 'pending'); 
  
      setBookingRequests(pendingBookings);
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
    setSelectedBookingId(id);
    setShowAcceptModal(true);
  };

  const submitAccept = async () => {
    Alert.alert(
      "Confirmation",
      "This will now be passed to the Client.",
      [
        {
          text: "Keep Editing",
          onPress: () => console.log("User chose to keep editing"),
          style: "cancel"
        },
        {
          text: "Done",
          onPress: async () => {
            try {
              const bookingResponse = await fetch(`http://192.168.100.67:4000/mvcapp/Bookingrq/${selectedBookingId}`);
              if (!bookingResponse.ok) {
                const errorText = await bookingResponse.text(); 
                console.error('Failed to fetch booking data:', errorText);
                throw new Error('Failed to fetch booking data');
              }
              const bookingData = await bookingResponse.json();
  
              const data = {
                firstname: bookingData.firstname,
                lastname: bookingData.lastname,
                checkin: bookingData.checkin,
                checkout: bookingData.checkout,
                amount: bookingData.amount,
                houseName: bookingData.houseName,
                phonenumber: bookingData.phonenumber,
                roomType,
                roomNumber,
                status: 'accepted',
                userId: bookingData.userId,
                booking: {
                  connect: { id: selectedBookingId } // Use this to connect the Requestresponse to Bookingrq
                }
              };
  
              const response = await fetch('http://192.168.100.67:4000/mvcapp/Requestresponse', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
              });
  
              if (!response.ok) throw new Error('Failed to submit the accepted booking');
  
              // Remove the accepted booking from the state
              setBookingRequests((prevRequests) =>
                prevRequests.filter((request) => request.id !== selectedBookingId)
              );
  
              setShowAcceptModal(false);
              setRoomType('');
              setRoomNumber('');
              setSelectedBookingId(null);
  
            } catch (error) {
              console.error('Error submitting accepted booking:', error);
              Alert.alert('Error', 'Failed to submit the booking. Please try again.');
            }
          },
        },
      ],
      { cancelable: true }
    );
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
            setBookingRequests((prevRequests) =>
              prevRequests.filter((request) => request.id !== id)
            );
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
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No booking requests found.</Text>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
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
              <Text style={styles.label}>User ID:</Text>
              <Text style={styles.infoText}>{userData.userId}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Cell Number:</Text>
              <Text style={styles.infoText}>{userData.phonenumber}</Text>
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

            {userData.receiptUrl && (
              <View style={styles.receiptContainer}>
                <Text style={styles.label}>Uploaded Receipt:</Text>
                <Image
                  source={{ uri: userData.receiptUrl }}
                  style={styles.receiptImage}
                />
              </View>
            )}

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

        <Modal visible={showAcceptModal} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Enter Room Details</Text>
              <TextInput
                style={styles.input}
                placeholder="Room Type"
                placeholderTextColor="#b0b0b0"
                value={roomType}
                onChangeText={setRoomType}
              />
              <TextInput
                style={styles.input}
                placeholder="Room Number"
                placeholderTextColor="#b0b0b0"
                value={roomNumber}
                onChangeText={setRoomNumber}
              />
              <View style={styles.buttonsContainer}>
                <TouchableOpacity style={styles.submitButton} onPress={submitAccept}>
                  <Text style={styles.buttonText}>Done</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={() => setShowAcceptModal(false)}>
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f9f9f9',
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  backButton: {
    marginBottom: 20,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007BFF',
  },
  bookingContainer: {
    marginBottom: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
  },
  infoText: {
    marginLeft: 10,
  },
  receiptContainer: {
    marginTop: 10,
  },
  receiptImage: {
    width: '100%',
    height: 200,
    borderRadius: 5,
    marginTop: 5,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  acceptButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
  },
  declineButton: {
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 5,
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    width: '80%',
    padding: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  submitButton: {
    backgroundColor: '#4CAF50', // Green background
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F44336', // Red background
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginLeft: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center', // Center vertically
    alignItems: 'center', // Center horizontally
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center', // Center text
    marginBottom: 20,
  },
});

export default ViewRequest;
