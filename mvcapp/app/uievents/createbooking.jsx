import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, ScrollView, Image } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

const CustomDatePicker = ({ visible, onClose, onDateSelect }) => (
  <Modal transparent={true} visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalContainer}>
      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={(day) => {
            onDateSelect(day.dateString);
            onClose();
          }}
          theme={{
            backgroundColor: 'white',
            calendarBackground: 'white',
            textSectionTitleColor: 'black',
            selectedDayBackgroundColor: 'blue',
            selectedDayTextColor: 'white',
            todayTextColor: 'red',
            dayTextColor: 'black',
            textDisabledColor: '#d9e1e8',
            arrowColor: 'black',
            monthTextColor: 'black',
            indicatorColor: 'blue',
          }}
        />
        <Pressable style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Close</Text>
        </Pressable>
      </View>
    </View>
  </Modal>
);

const CreateBooking = () => {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [location, setLocation] = useState('');
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isImageModalVisible, setImageModalVisible] = useState(false); // State for the full-screen image modal
  const router = useRouter();

  const handleDateSelect = (date, type) => {
    if (type === 'checkIn') {
      setCheckInDate(date);
    } else {
      setCheckOutDate(date);
    }
  };

  const handleBookRoom = () => {
    console.log(`Booking Details:
      First Name: ${firstName}
      Last Name: ${lastName}
      Location: ${location}
      Room Type: ${roomType}
      Room Number: ${roomNumber}
      Check-in Date: ${checkInDate ? checkInDate : ''}
      Check-out Date: ${checkOutDate ? checkOutDate : ''}
      Phone Number: ${phoneNumber}
    `);
  };

  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Create Booking</Text>

      <TextInput
        style={styles.input}
        placeholder="First Name"
        placeholderTextColor="#b0b0b0"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        placeholderTextColor="#b0b0b0"
        value={lastName}
        onChangeText={setLastName}
      />

      <TextInput
        style={styles.input}
        placeholder="Location"
        placeholderTextColor="#b0b0b0"
        value={location}
        onChangeText={setLocation}
      />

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

      {/* Check-in Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={styles.dateInput}
          placeholder="Check-in"
          placeholderTextColor="#b0b0b0"
          value={checkInDate ? checkInDate : ''}
          editable={false}
        />
        <Pressable onPress={() => setShowCheckInPicker(true)} style={styles.dateButton}>
          <Text style={styles.buttonText}>Add Date</Text>
        </Pressable>
      </View>
      {showCheckInPicker && (
        <CustomDatePicker
          visible={showCheckInPicker}
          onClose={() => setShowCheckInPicker(false)}
          onDateSelect={(date) => handleDateSelect(date, 'checkIn')}
        />
      )}

      {/* Check-out Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={styles.dateInput}
          placeholder="Check-out"
          placeholderTextColor="#b0b0b0"
          value={checkOutDate ? checkOutDate : ''}
          editable={false}
        />
        <Pressable onPress={() => setShowCheckOutPicker(true)} style={styles.dateButton}>
          <Text style={styles.buttonText}>Add Date</Text>
        </Pressable>
      </View>
      {showCheckOutPicker && (
        <CustomDatePicker
          visible={showCheckOutPicker}
          onClose={() => setShowCheckOutPicker(false)}
          onDateSelect={(date) => handleDateSelect(date, 'checkOut')}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        placeholderTextColor="#b0b0b0"
        keyboardType="numeric"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
      />

      {/* Image Picker */}
      <Pressable style={styles.imagePickerButton} onPress={handleImagePick}>
        <Text style={styles.buttonText}>Pick an Image</Text>
      </Pressable>
      {selectedImage && (
        <Pressable onPress={() => setImageModalVisible(true)}>
          <Image source={{ uri: selectedImage }} style={styles.image} />
        </Pressable>
      )}

      {/* Full-screen Image Modal */}
      <Modal visible={isImageModalVisible} transparent={true}>
        <View style={styles.imageModalContainer}>
          <Image source={{ uri: selectedImage }} style={styles.fullImage} />
          <Pressable style={styles.closeButton} onPress={() => setImageModalVisible(false)}>
            <Text style={styles.closeButtonText}>Close</Text>
          </Pressable>
        </View>
      </Modal>

      <Pressable style={styles.bookButton} onPress={handleBookRoom}>
        <Text style={styles.bookButtonText}>Book Room</Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.push('/admintabs/bookings')}>
        <Text style={styles.backButtonText}>Return to Booking</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  dateInput: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  imagePickerButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 15,
    borderRadius: 5,
  },
  bookButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
  },
  bookButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  backButton: {
    backgroundColor: '#6c757d',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
  },
  backButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  calendarContainer: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
  },
  closeButton: {
    marginTop: 0, // Adjusted margin for better positioning
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 15,
    width: '50%', // Set width to 80% of the modal width or use a specific value
    alignSelf: 'center', // Center the button horizontally
  }
,
  closeButtonText: {
    color: '#fff',
    textAlign: 'center',
  },
  imageModalContainer: {
    flex: 1,
    justifyContent: 'flex-start', // Changed to 'flex-start' to push the button up
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingTop: 30, // Added padding to push the button down slightly
  },
  fullImage: {
    width: '100%',
    height: '80%', // Adjust height to give some space for the button
    resizeMode: 'contain',
  },
});

export default CreateBooking;
