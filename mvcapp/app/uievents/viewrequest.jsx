import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView, Modal, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';

const ViewRequest = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const { apiUrl } = Constants.expoConfig.extra;

  const formatDateOnly = (dateString) => {
    if (!dateString) return ''; // Handle null/undefined gracefully
    return dateString.split('T')[0]; // Extract the 'YYYY-MM-DD' part from ISO format
  };

  const fetchCombinedBookings = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/mvcapp/userbooking`);
      if (!response.ok) throw new Error('Network response was not ok');
      const userBookings = await response.json();
      setBookingRequests(userBookings);
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      setBookingRequests([]); // Ensure we don't leave data in case of error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCombinedBookings(); // Initial fetch when component loads
  }, []);

  const handleBack = () => {
    router.push('/admintabs/bookings');
  };

  const handleAccept = (id) => {
    setShowAcceptModal(true);
  };

  const submitAccept = async () => {
    if (!roomType || !roomNumber) {
      console.error('Missing required fields');
      return;
    }
  
    try {
      const response = await fetch(`${apiUrl}/mvcapp/requestresponse/${selectedBookingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'Accepted',
          roomType: roomType,
          roomNumber: roomNumber,
        }),
      });
  
      if (!response.ok) {
        throw new Error('Failed to update Requestresponse entry');
      }
  
      // Delete the booking request from Bookingrq
      const deleteResponse = await fetch(`${apiUrl}/mvcapp/userbooking/${selectedBookingId}`, {
        method: 'DELETE',
      });
  
      if (!deleteResponse.ok) {
        throw new Error('Failed to delete Bookingrq entry');
      }
  
      console.log('Booking request accepted and deleted successfully');
  
      // Reload the booking data after the operation
      fetchCombinedBookings();
  
      setShowAcceptModal(false); // Close the modal
    } catch (error) {
      console.error('Error accepting booking:', error);
    }
  };
  
  const handleDecline = (id) => {
    Alert.alert(
      'Decline Booking',
      'Are you sure you want to decline this request?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => {
          setBookingRequests((prevRequests) =>
            prevRequests.filter((request) => request.id !== id)
          );
        }},
      ],
      { cancelable: true }
    );
  };

  const handleRefresh = () => {
    fetchCombinedBookings(); // Manually trigger the data fetch when the user clicks the refresh button
  };

  if (loading) return <Text>Loading...</Text>;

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
    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={fetchCombinedBookings} style={styles.refreshButton}>
        <Text style={styles.refreshButtonText}>Refresh</Text>
        </TouchableOpacity>
        
      <ScrollView contentContainerStyle={styles.scrollContainer}>
       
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

      {/* Refresh Button in Top Right */}
    
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  scrollContainer: { paddingBottom: 50 },
  backButton: { marginBottom: 20 },
  backButtonText: { color: 'blue', fontSize: 18 },
  bookingContainer: { marginBottom: 20, padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#ddd' },
  header: { fontSize: 18, fontWeight: 'bold' },
  row: { flexDirection: 'row', marginBottom: 5 },
  label: { fontWeight: 'bold', marginRight: 10 },
  infoText: { fontSize: 16 },
  receiptContainer: { marginTop: 10 },
  receiptImage: { width: 200, height: 100, marginTop: 10 },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center', // Center buttons horizontally
    alignItems: 'center', // Center buttons vertically
    marginTop: 10,
  },
  
  acceptButton: { backgroundColor: '#4CAF50', padding: 10, marginRight: 10, borderRadius: 5 },
  declineButton: { backgroundColor: '#f44336', padding: 10, borderRadius: 5 },
  buttonText: { color: '#fff' },
  refreshButton: {
    position: 'absolute',
    top: 18,
    right: 20,
    backgroundColor: '#2196F3',
    padding: 9,
    borderRadius: 5,
  },
  refreshButtonText: { color: '#fff', textAlign: 'center' },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  modalContent: { width: 300, padding: 20, backgroundColor: '#fff', borderRadius: 10 },
  modalTitle: { fontSize: 18, marginBottom: 10 },
  input: { height: 40, borderColor: '#ddd', borderWidth: 1, marginBottom: 10, paddingHorizontal: 10 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  modalAcceptButton: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 5, flex: 1, marginRight: 10 },
  modalCancelButton: { backgroundColor: '#f44336', padding: 10, borderRadius: 5, flex: 1 },
});

export default ViewRequest;
