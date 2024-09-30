import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';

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
  const [phoneNumber, setPhoneNumber] = useState(''); // Changed from numberOfPersons
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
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

  return (
    <View style={styles.container}>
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

      <Pressable style={styles.bookButton} onPress={handleBookRoom}>
        <Text style={styles.bookButtonText}>Book Room</Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.push('/admintabs/bookings')}>
        <Text style={styles.backButtonText}>Return to Booking</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  calendarContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  closeButton: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#007bff',
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default CreateBooking;
