import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants';

const Guesthouse = () => {
  const router = useRouter();

  const { apiUrl } = Constants.expoConfig.extra;

  const [modalVisible, setModalVisible] = useState(false);
  const [roomDetails, setRoomDetails] = useState({});

  // Function to fetch room details based on room ID
  const fetchRoomDetails = async (roomId) => {
    try {
      const response = await fetch(`${apiUrl}/rooms/${roomId}`);
      const data = await response.json();
      setRoomDetails(data);
      setModalVisible(true);
    } catch (error) {
      console.error('Error fetching room details:', error);
    }
  };

  const handleBack = () => {
    router.replace('/(tabs)/home');
  };

  const handleBookNow = () => { 
    if (roomDetails.status === 'Not Available' || roomDetails.status === 'Fully Booked') {
    alert('Try again later');
  } else
    router.push('/userbooking/guesthouse');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'green';
      case 'Not Available':
        return 'red';
      case 'Fully Booked':
        return 'red';
      default:
        return 'black';
    }
  };

  return (
    <LinearGradient
      colors={['#e0f7fa', '#ffffff']}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#007bff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guesthouse</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.roomTitle}>Mountain View College Guesthouse</Text>

        <Image
          source={require('../pictures/dining.jpg')}
          style={styles.roomImage}
        />

        <View style={styles.roomInfoContainer}>
          <Text style={styles.label}>Rate per Night:</Text>
          <Text style={styles.value}>₱2,000</Text>

          <Text style={styles.label}>View:</Text>
          <Text style={styles.value}>Mountain View</Text>

          <Text style={styles.label}>Inclusions:</Text>
          <Text style={styles.inclusionItem}>- Free Wi-Fi</Text>
          <Text style={styles.inclusionItem}>- Complimentary breakfast</Text>
          <Text style={styles.inclusionItem}>- Air conditioning</Text>
          <Text style={styles.inclusionItem}>- Private bathroom</Text>
          <Text style={styles.inclusionItem}>- Hot and cold shower</Text>

          <TouchableOpacity style={styles.bookNowButton} onPress={handleBookNow}>
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => fetchRoomDetails(3)} // ID 3 for Guesthouse room details
          >
            <Text style={styles.detailsButtonText}>View Room Details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal for Room Details */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Room Availability</Text>

            {/* Room Type, Number of Rooms, and Location */}
            <View style={styles.modalContent}>
              <Text style={styles.modalLabel}>Room Type:</Text>
              <Text style={styles.modalValue}>{roomDetails.roomType}</Text>

              <Text style={styles.modalLabel}>Room(s):</Text>
              <Text style={styles.modalValue}>{roomDetails.roomNumber}</Text>
              <Text style={styles.modalLabel}>Location:</Text>
               <Text style={styles.modalValue}>{roomDetails.location}</Text>
               
               <Text style={styles.modalLabel}>Will be available on:</Text>
                      <Text style={styles.modalValue}>{new Date(roomDetails.date).toDateString()}</Text>
                  {/* Status with conditional color */}
                                <Text style={[styles.modalLabel, { color: getStatusColor(roomDetails.status) }]}>
                                  Status:
                                </Text>
                                <Text style={[styles.modalValue, { color: getStatusColor(roomDetails.status) }]}>
                                  {roomDetails.status}
                                </Text>
             
            </View>

            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#F8F8F8',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
    height: 60,
    zIndex: 1,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  scrollContent: {
    padding: 20,
  },
  roomTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  roomImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderRadius: 10,
    marginBottom: 20,
  },
  roomInfoContainer: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  inclusionItem: {
    fontSize: 14,
    color: '#333',
  },
  bookNowButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 15,
    alignItems: 'center',
    alignSelf: 'center',
  },
  bookNowButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  detailsButton: {
    backgroundColor: '#28a745',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 15,
    alignItems: 'center',
    alignSelf: 'center',
  },
  detailsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background for modal
  },
  modalContainer: {
    backgroundColor: 'white', // White background for modal
    padding: 20,
    borderRadius: 10,
    width: 300, // Fixed width for the modal
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center', // Center the title text
  },
  modalContent: {
    marginBottom: 20, // Space below content
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10, // Top margin for labels
  },
  modalValue: {
    fontSize: 16,
    color: '#555', // Default color for values
    marginBottom: 5, // Space between value items
  },
  modalCloseButton: {
    backgroundColor: '#007bff', // Blue background for close button
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: 'center',
    width: 150, // Fixed width for close button
    alignSelf: 'center', // Center the button
  },
  modalCloseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Guesthouse;
