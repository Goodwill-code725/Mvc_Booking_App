import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome'; // Import FontAwesome
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient
import Constants from 'expo-constants';


useEffect(() => {
  const fetchRoomData = async () => {
    try {
      const response = await fetch(`${apiUrl}/rooms/4`); // Fetch room data on mount
      const data = await response.json();

      if (response.ok) {
        setRoomData(data); // Update room data
      } else {
        console.error('Failed to fetch room data:', data.message);
      }
    } catch (error) {
      console.error('Error fetching room data:', error);
    }
  };

  fetchRoomData();
}, []);

const Pioneer = () => {
  const router = useRouter();
  const { apiUrl } = Constants.expoConfig.extra; // Replace with your API URL from app.json
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [roomData, setRoomData] = useState({roomType: '',
    roomNumber: '',
    location: '',
    status: '',
    date: '',}); // Room data state to display in modal
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      const fetchRoomData = async () => {
        try {
          setIsLoading(true);
          const response = await fetch(`${apiUrl}/rooms/4`);
          const data = await response.json();
    
          if (response.ok) {
            setRoomData(data);
          } else {
            console.error('Failed to fetch room data:', data.message);
          }
        } catch (error) {
          console.error('Error fetching room data:', error);
        } finally {
          setIsLoading(false); // Mark loading as complete
        }
      };
    
      fetchRoomData();
    }, []);
    
    const handleBookNow = () => {
      if (isLoading) {
        alert('Checking room availability. Please wait...');
        return;
      }
    
      if (!roomData || roomData.status === 'Not Available' || roomData.status === 'Fully Booked') {
        alert('The room is not available. Please try again later.');
      } else {
        router.push('/userbooking/pioneer');
      }
    };
    

  // Handle navigation back to home screen
  const handleBack = () => {
    router.push('/home');
  };

  // Handle booking navigation
 
  
  

  // Open Modal
  const openModal = async () => {
    try {
      setIsModalVisible(true);
      const response = await fetch(`${apiUrl}/rooms/4`); // Fetching room data by ID
      const data = await response.json();
      
      if (response.ok) {
        setRoomData(data); // Set the room data in state if successful
      } else {
        console.error('Failed to fetch room data:', data.message);
      }
    } catch (error) {
      console.error('Error fetching room data:', error);
    }
  };

  // Close Modal
  const closeModal = () => {
    setIsModalVisible(false);
    setRoomData(null); // Reset room data when closing modal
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
      colors={['#e0f7fa', '#ffffff']} // Gradient colors
      style={styles.container}
    >
      {/* Fixed Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#007bff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pioneer</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.roomTitle}>Pioneer Room</Text>
        
        {/* Guesthouse Image */}
        <Image
          source={require('../pictures/view.jpg')} // Updated image path
          style={styles.roomImage}
        />

        {/* Guesthouse Information */}
        <View style={styles.roomInfoContainer}>
          <Text style={styles.label}>Guesthouse Name:</Text>
          <Text style={styles.value}>Pioneer Guesthouse</Text>

          <Text style={styles.label}>Rate per Night:</Text>
          <Text style={styles.value}>₱2,500</Text>

          <Text style={styles.label}>Inclusions:</Text>
          <Text style={styles.value}>- Free Wi-Fi</Text>
          <Text style={styles.value}>- Complimentary breakfast</Text>
          <Text style={styles.value}>- Air conditioning</Text>
          <Text style={styles.value}>- Private bathroom</Text>
          <Text style={styles.value}>- Hot and cold shower</Text>

          {/* Book Now Button inside the inclusions container */}
          <TouchableOpacity style={styles.bookNowButton} onPress={handleBookNow}>
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>
          
          {/* Room Availability Button */}
          <TouchableOpacity style={styles.checkAvailabilityButton} onPress={openModal}>
            <Text style={styles.checkAvailabilityButtonText}>Room Availability</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Information */}
        <View style={styles.contactContainer}>
          <Text style={styles.contactTitle}>Contact Us</Text>
          <Text style={styles.contactInfo}>For inquiries or reservations, please contact us at:</Text>
          <Text style={styles.phoneNumber}>Smart: +63 917 123 4567</Text>
          <Text style={styles.phoneNumber}>Globe: +63 917 987 6543</Text>
        </View>
      </ScrollView>

      {/* Modal for Room Availability */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Room Availability</Text>
            {roomData ? (
              <View style={styles.modalContent}>
                <Text style={styles.modalLabel}>Room Type:</Text>
                <Text style={styles.modalValue}>{roomData.roomType}</Text>

                <Text style={styles.modalLabel}>Room(s):</Text>
                <Text style={styles.modalValue}>{roomData.roomNumber}</Text>
                <Text style={styles.modalLabel}>Location:</Text>
                <Text style={styles.modalValue}>{roomData.location}</Text>

                 {/* Status with conditional color */}
                              <Text style={[styles.modalLabel, { color: getStatusColor(roomData.status) }]}>
                                Status:
                              </Text>
                              <Text style={[styles.modalValue, { color: getStatusColor(roomData.status) }]}>
                                {roomData.status}
                              </Text>
                <Text style={styles.modalLabel}>Will be available on:</Text>
                <Text style={styles.modalValue}>{new Date(roomData.date).toDateString()}</Text>
                

                <TouchableOpacity style={styles.modalCloseButton} onPress={closeModal}>
                  <Text style={styles.modalCloseButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.modalValue}>Loading room data...</Text>
            )}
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
    marginBottom: 20,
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
  checkAvailabilityButton: {
    backgroundColor: '#28a745',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginTop: 15,
    alignItems: 'center',
    width: 200,
    alignSelf: 'center',
  },
  checkAvailabilityButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#F1F1F1',
    borderRadius: 10,
    marginBottom: 50,
  },
  contactTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  contactInfo: {
    fontSize: 16,
    marginBottom: 5,
    textAlign: 'center',
  },
  phoneNumber: {
    fontSize: 16,
    textAlign: 'center',
  },
  bookNowButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginTop: 15,
    alignItems: 'center',
    width: 200,
    alignSelf: 'center',
  },
  bookNowButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: 300,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalContent: {
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  modalValue: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  modalCloseButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: 'center',
    width: 150,
    alignSelf: 'center',
  },
  modalCloseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Pioneer;
