import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';

const Guesthouse = () => {
  const router = useRouter();

  const [isModalVisible, setModalVisible] = useState(false);

  const guesthouseInfo = {
    ratePerNight: '₱2,000',
    view: 'Mountain View',
    inclusions: [
      'Free Wi-Fi',
      'Complimentary breakfast',
      'Air conditioning',
      'Private bathroom',
      'Hot and cold shower',
    ],
    roomDetails: {
      roomType: 'Deluxe',
      roomNumber: 'A101',
      status: 'Available',
      location: '1st Floor, Guesthouse',
    },
  };

  const handleBack = () => {
    router.replace('/(tabs)/home');
  };

  const handleBookNow = () => {
    router.push('/userbooking/guesthouse');
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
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
          <Text style={styles.value}>{guesthouseInfo.ratePerNight}</Text>

          <Text style={styles.label}>View:</Text>
          <Text style={styles.value}>{guesthouseInfo.view}</Text>

          <Text style={styles.label}>Inclusions:</Text>
          {guesthouseInfo.inclusions.map((item, index) => (
            <Text key={index} style={styles.inclusionItem}>- {item}</Text>
          ))}

          <TouchableOpacity style={styles.bookNowButton} onPress={handleBookNow}>
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>

          {/* New Button to Show Modal */}
          <TouchableOpacity style={styles.detailsButton} onPress={toggleModal}>
            <Text style={styles.detailsButtonText}>View Room Details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal for Room Details */}
      <Modal
        transparent={true}
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={toggleModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Room Details</Text>
            <Text style={styles.modalText}>Room Type: {guesthouseInfo.roomDetails.roomType}</Text>
            <Text style={styles.modalText}>Room Number: {guesthouseInfo.roomDetails.roomNumber}</Text>
            <Text style={styles.modalText}>Status: {guesthouseInfo.roomDetails.status}</Text>
            <Text style={styles.modalText}>Location: {guesthouseInfo.roomDetails.location}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Text style={styles.closeButtonText}>Close</Text>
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 5,
  },
  closeButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 15,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Guesthouse;
