import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Modal, TouchableOpacity, useColorScheme } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';

// Component for Date Picker Modal
const DatePickerModal = ({ visible, onClose, onDaySelect, selectedDate }) => (
  <Modal transparent={true} visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalContainer}>
      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={onDaySelect}
          markedDates={{ [selectedDate]: { selected: true, selectedColor: 'blue' } }}
        />
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const Pioneer = () => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [showCheckInCalendar, setShowCheckInCalendar] = useState(false);
  const [showCheckOutCalendar, setShowCheckOutCalendar] = useState(false);
  const [numberOfPersons, setNumberOfPersons] = useState('');

  const handleDateSelect = (date) => {
    if (showCheckInCalendar) {
      setCheckInDate(date.dateString);
      setShowCheckInCalendar(false);
    } else if (showCheckOutCalendar) {
      setCheckOutDate(date.dateString);
      setShowCheckOutCalendar(false);
    }
  };

  const handleBookRoom = () => {
    console.log(`Pioneer Booking Details:
      First Name: ${firstName}
      Last Name: ${lastName}
      Check-in Date: ${checkInDate}
      Check-out Date: ${checkOutDate}
      Number of Persons: ${numberOfPersons}
    `);
  };

  const handleBack = () => {
    router.push('/book');
  };

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' }]}>
      <Text style={[styles.header, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Book Guesthouse Room</Text>

      <TextInput
        style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
        placeholder="First Name"
        placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
        placeholder="Last Name"
        placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
        value={lastName}
        onChangeText={setLastName}
      />

      {/* Check-in Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={[styles.dateInput, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
          placeholder="Check-in"
          placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
          value={checkInDate ? new Date(checkInDate).toLocaleDateString() : ''}
          editable={false}
        />
        <TouchableOpacity onPress={() => setShowCheckInCalendar(true)} style={[styles.dateButton, { backgroundColor: colorScheme === 'dark' ? '#555' : '#007bff' }]}>
          <Text style={styles.buttonText}>Add Date</Text>
        </TouchableOpacity>
      </View>
      <DatePickerModal 
        visible={showCheckInCalendar}
        onClose={() => setShowCheckInCalendar(false)}
        onDaySelect={handleDateSelect}
        selectedDate={checkInDate}
      />

      {/* Check-out Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={[styles.dateInput, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
          placeholder="Check-out"
          placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
          value={checkOutDate ? new Date(checkOutDate).toLocaleDateString() : ''}
          editable={false}
        />
        <TouchableOpacity onPress={() => setShowCheckOutCalendar(true)} style={[styles.dateButton, { backgroundColor: colorScheme === 'dark' ? '#555' : '#007bff' }]}>
          <Text style={styles.buttonText}>Add Date</Text>
        </TouchableOpacity>
      </View>
      <DatePickerModal 
        visible={showCheckOutCalendar}
        onClose={() => setShowCheckOutCalendar(false)}
        onDaySelect={handleDateSelect}
        selectedDate={checkOutDate}
      />

      <TextInput
        style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
        placeholder="Number of Persons"
        placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
        keyboardType="numeric"
        value={numberOfPersons}
        onChangeText={setNumberOfPersons}
      />

      <TouchableOpacity style={[styles.uploadButton, { backgroundColor: colorScheme === 'dark' ? '#555' : '#007bff' }]} onPress={() => { /* Future functionality */ }}>
        <Text style={styles.uploadButtonText}>Upload Receipt</Text>
      </TouchableOpacity>

      <Button title="Book Room" onPress={handleBookRoom} color={colorScheme === 'dark' ? '#fff' : '#007bff'} />

      <TouchableOpacity style={[styles.backButton, { backgroundColor: colorScheme === 'dark' ? '#6c757d' : '#6c757d' }]} onPress={handleBack}>
        <Text style={styles.backButtonText}>Back to Booking</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 40,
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
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateButton: {
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  uploadButton: {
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
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  closeButton: {
    marginTop: 15,
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    fontSize: 16,
  },
});

export default Pioneer;
