import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView, Modal, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import Icon from 'react-native-vector-icons/FontAwesome';


const ViewRequest = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const { apiUrl } = Constants.expoConfig.extra;
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBookings = bookingRequests.filter((request) => {
    const fullName = `${request.firstname} ${request.lastname}`;
    return fullName.toLowerCase().includes(searchQuery.toLowerCase());
  });
  

  const handleImagePress = (imageUrl) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setSelectedImage(null);  // Clear the selected image once the modal closes
  };

  const formatDateOnly = (dateString) => {
    if (!dateString) return '';
    return dateString.split('T')[0];
  };

  const fetchUserBookingRequests = async () => {
    try {
      const response = await fetch(`${apiUrl}/mvcapp/userbooking`);
      if (!response.ok) throw new Error('Failed to fetch booking requests');
      const data = await response.json();
      return data;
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
    if (!roomType || !roomNumber) {
      Alert.alert('Error', 'Room Type and Room Number are required.');
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/mvcapp/requestresponse/${selectedBookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'Accepted',
          roomType,
          roomNumber,
        }),
      });

      if (!response.ok) throw new Error('Failed to update Requestresponse');

      const deleteResponse = await fetch(`${apiUrl}/mvcapp/userbooking/${selectedBookingId}`, {
        method: 'DELETE',
      });

      if (!deleteResponse.ok) throw new Error('Failed to delete Bookingrq entry');

      console.log('Booking accepted and deleted successfully');
      setShowAcceptModal(false);
      fetchCombinedBookings();
    } catch (error) {
      console.error('Error accepting booking:', error);
    }
  };

  const handleDecline = async (id) => {
  Alert.alert('Decline Booking', 'Are you sure you want to decline this request?', [
    { text: 'Cancel', style: 'cancel' },
    {
      text: 'Yes',
      onPress: async () => {
        console.log(`Declined booking with ID: ${id}`);

        try {
          // Update the booking status to "Declined"
          const response = await fetch(`${apiUrl}/mvcapp/requestresponse/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: 'Declined',
            }),
          });

          if (!response.ok) throw new Error('Failed to update Requestresponse');

          // Delete the booking from the Bookingrq table
          const deleteResponse = await fetch(`${apiUrl}/mvcapp/userbooking/${id}`, {
            method: 'DELETE',
          });

          if (!deleteResponse.ok) throw new Error('Failed to delete Bookingrq entry');

          console.log('Booking declined and deleted successfully');
          fetchCombinedBookings(); // Refresh the list of bookings after declining

        } catch (error) {
          console.error('Error declining booking:', error);
        }
      },
    },
  ]);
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
      <View style={styles.headerContainer}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push('/admintabs/admindashb')}
      >
        <Icon name="arrow-left" size={20} color="#00004d" />
      </TouchableOpacity>
      
      <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Request"
          placeholderTextColor="#aaa"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                    {filteredBookings.map((userData) => (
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
                          {userData.pictureUrls && userData.pictureUrls[0] ? (
                            <TouchableOpacity
                              onPress={() =>
                                handleImagePress(
                                  `${apiUrl}/uploads/${userData.pictureUrls[0].replace(/^imageUpload\\/, '')}`
                                )
                              }
                            >
                              <Image
                                source={{
                                  uri: `${apiUrl}/uploads/${userData.pictureUrls[0].replace(/^imageUpload\\/, '')}`,
                                }}
                                style={styles.receiptImage} 
                              />
                            </TouchableOpacity>
                          ) : (
                            <Text>No receipt image available</Text>
                          )}
                        </View>

                        <View style={styles.buttonsContainer}>
                          <TouchableOpacity
                            style={styles.acceptButton}
                            onPress={() => handleAccept(userData.id)}
                          >
                            <Text style={styles.buttonText}>Accept</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.declineButton}
                            onPress={() => handleDecline(userData.id)}
                          >
                            <Text style={styles.buttonText}>Decline</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))}

                    <Modal visible={showImageModal} transparent={true} animationType="none">
                      <TouchableOpacity
                        style={styles.modalContainer}
                        onPress={closeImageModal} // Close modal on outside press
                        activeOpacity={1}
                      >
                        <View style={[styles.modalContent, { pointerEvents: 'box-none' }]}>
                          {selectedImage && (
                            <Image source={{ uri: selectedImage }} style={styles.fullImage} />
                          )}
                        </View>
                      </TouchableOpacity>
                    </Modal>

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
                            <TouchableOpacity
                              onPress={() => setShowAcceptModal(false)}
                              style={styles.modalCancelButton}
                            >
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
  headerContainer: {
  flexDirection: 'row', // Place items horizontally
  alignItems: 'center', // Center items vertically
  justifyContent: 'space-between', // Distribute space
  paddingHorizontal: 10, // Add padding
  marginBottom: 10, // Space below the header
  marginTop: 20,
},
searchContainer: {
  flex: 1, // Make search take remaining space
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 8,
  paddingHorizontal: 10,
  paddingVertical: 5,
  marginLeft: 10, // Space between back button and search bar
},
searchIcon: {
  marginRight: 10,
},
searchInput: {
  flex: 1,
  fontSize: 20,
  color: '#333',
  },
  fullImageModalContainer: {
    flex: 1,  // Ensure the container fills the screen
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Dark background for the modal
    padding: 10,
  },
  // Adjusted full image style for proper fit
  fullImage: {
    width: '100%',  
    height: '80%', 
    resizeMode: 'contain',  
  },       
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


