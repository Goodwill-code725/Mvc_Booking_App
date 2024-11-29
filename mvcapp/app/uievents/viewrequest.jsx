import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView, Modal, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants'; 

const ViewRequest = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const { apiUrl } = Constants.expoConfig.extra;

  const formatDateOnly = (dateString) => {
    if (!dateString) return ''; // Handle null/undefined gracefully
    return dateString.split('T')[0]; // Extract the 'YYYY-MM-DD' part from ISO format
  };
  

  const fetchUserBookingRequests = async () => {
    try {
      const response = await fetch(`${apiUrl}/mvcapp/userbooking`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Error fetching user booking requests:', error);
      return [];
    }
  };

  const fetchCombinedBookings = async () => {
    setLoading(true);
    try {
      const userBookings = await fetchUserBookingRequests();
      setBookingRequests(userBookings);
    } catch (error) {
      console.error('Error fetching user bookings:', error);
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
    if (!selectedBookingId || !roomType || !roomNumber) {
      console.error('Missing required fields');
      return;
    }
  
    try {
      // Fetch the booking request from the API using the bookingId
      const response = await fetch(`${apiUrl}/mvcapp/userbooking/${selectedBookingId}`);
  
      if (!response.ok) {
        const errorBody = await response.text(); // Get the response body if an error occurs
        console.error('Error response:', errorBody);
        throw new Error('Booking request not found');
      }
  
      const bookingRequest = await response.json();
      console.log('Fetched booking request:', bookingRequest); // Log the fetched booking request
  
      // Update the corresponding entry in the Requestresponse table (changing status to 'Accepted')
      const acceptedRequestResponse = await fetch(`${apiUrl}/mvcapp/requestresponse/${bookingRequest.id}`, {
        method: 'PUT', // Use PUT to update the existing request
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'Accepted', // Update the status
          roomType: roomType,
          roomNumber: roomNumber,
        }),
      });
  
      if (!acceptedRequestResponse.ok) {
        const errorBody = await acceptedRequestResponse.text(); // Log if error in response
        console.error('Error updating accepted request:', errorBody);
        throw new Error('Error updating accepted request');
      }
  
      // After successfully updating the request status, delete it from the Bookingrq table
      const deleteResponse = await fetch(`${apiUrl}/mvcapp/delete-booking/${selectedBookingId}`, {
        method: 'DELETE',
      });
  
      if (!deleteResponse.ok) {
        const errorBody = await deleteResponse.text(); // Log if error in response
        console.error('Error deleting booking request:', errorBody);
        throw new Error('Error deleting booking request');
      }
  
      console.log('Booking request accepted and transferred successfully');
      setShowAcceptModal(false); // Close the modal
    } catch (error) {
      console.error('Error accepting booking:', error);
      throw new Error('Error accepting booking');
    }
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
      <View style={styles.centeredContainer}>
        <Text>No booking requests found.</Text>
        <TouchableOpacity onPress={handleBack} style={styles.returnButton}>
          <Text style={styles.returnButtonText}>Return Home</Text>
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
                <Text style={styles.infoText}>{formatDateOnly(userData.checkin)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Check-Out Date:</Text>
                <Text style={styles.infoText}>{formatDateOnly(userData.checkout)}</Text>
              </View>

              <View style={styles.receiptContainer}>
                <Text style={styles.label}>Uploaded Receipt:</Text>
                <Image source={{ uri: userData.receiptUrl }} style={styles.receiptImage} />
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
                keyboardType="numeric"
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity onPress={submitAccept} style={styles.modalAcceptButton}>
                  <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setShowAcceptModal(false)} style={styles.modalCancelButton}>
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
    elevation: 2,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    flex: 1,
  },
  infoText: {
    flex: 2,
  },
  receiptContainer: {
    marginBottom: 16,
  },
  receiptImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',  // Align the buttons in the center
    gap: 10,  // Optional for spacing
  },
  acceptButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
  },
  declineButton: {
    backgroundColor: '#dc3545',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    width: 300,
    borderRadius: 8,
    elevation: 2,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalAcceptButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
  },
  modalCancelButton: {
    backgroundColor: '#ccc',
    padding: 12,
    borderRadius: 8,
  },
});

export default ViewRequest;

