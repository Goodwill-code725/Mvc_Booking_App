import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Pressable, Modal } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router'; // Ensure this import is correct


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
            backgroundColor: 'white', // Background color of the calendar
            calendarBackground: 'white', // Background color of the calendar
            textSectionTitleColor: 'black', // Color of the month title
            selectedDayBackgroundColor: 'blue', // Color of the selected day
            selectedDayTextColor: 'white', // Color of the text on the selected day
            todayTextColor: 'red', // Color of the text for today
            dayTextColor: 'black', // Color of the text for days
            textDisabledColor: '#d9e1e8', // Color of the disabled text
            arrowColor: 'black', // Color of the arrows
            monthTextColor: 'black', // Color of the month text
            indicatorColor: 'blue', // Color of the indicator
          }}
        />
        <Pressable style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Close</Text>
        </Pressable>
      </View>
    </View>
  </Modal>
);

const Alumni = () => {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [numberOfPersons, setNumberOfPersons] = useState('');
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
      Check-in Date: ${checkInDate ? checkInDate.toLocaleDateString() : ''}
      Check-out Date: ${checkOutDate ? checkOutDate.toLocaleDateString() : ''}
      Number of Persons: ${numberOfPersons}
    `);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book Alumni Room</Text>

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

      {/* Check-in Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={styles.dateInput}
          placeholder="Check-in"
          placeholderTextColor="#b0b0b0"
          value={checkInDate ? checkInDate.toLocaleDateString() : ''}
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
          onDateSelect={(date) => handleDateSelect(new Date(date), 'checkIn')}
        />
      )}

      {/* Check-out Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={styles.dateInput}
          placeholder="Check-out"
          placeholderTextColor="#b0b0b0"
          value={checkOutDate ? checkOutDate.toLocaleDateString() : ''}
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
          onDateSelect={(date) => handleDateSelect(new Date(date), 'checkOut')}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Number of Persons"
        placeholderTextColor="#b0b0b0"
        keyboardType="numeric"
        value={numberOfPersons}
        onChangeText={setNumberOfPersons}
      />

      <Pressable style={styles.uploadButton} onPress={() => { /* Future functionality */ }}>
        <Text style={styles.uploadButtonText}>Upload Receipt</Text>
      </Pressable>

      <Button title="Book Room" onPress={handleBookRoom} />

      <Pressable style={styles.backButton} onPress={() => router.push('/book')}>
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
  uploadButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 15,
  },
  uploadButtonText: {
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

export default Alumni;
