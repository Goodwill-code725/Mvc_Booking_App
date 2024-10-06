import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, Keyboard } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router'; // Ensure this import is correct
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient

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
          style={{ height: 400 }}
        />
      </View>
      <Pressable style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeButtonText}>Close</Text>
      </Pressable>
    </View>
  </Modal>
);

const Guesthouse = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [numberOfPersons, setNumberOfPersons] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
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
      Phone Number: ${phoneNumber} 
    `);
  };

  return (
    <LinearGradient 
      colors={['#E2E4E6', '#F5F7FA']} 
      style={styles.container}
    >
      <Text style={styles.header}>Book Guesthouse Room</Text>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="First Name"
          placeholderTextColor="#b0b0b0"
          value={firstName}
          onChangeText={setFirstName}
          returnKeyType="next"
          onSubmitEditing={() => { 
            lastNameInput.focus();
            Keyboard.dismiss();
          }}
        />
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          placeholderTextColor="#b0b0b0"
          value={lastName}
          onChangeText={setLastName}
          returnKeyType="next"
          onSubmitEditing={() => { 
            numberOfPersonsInput.focus();
            Keyboard.dismiss();
          }}
        />
        <TextInput
          ref={(input) => { numberOfPersonsInput = input; }}
          style={styles.input}
          placeholder="Number of Persons"
          placeholderTextColor="#b0b0b0"
          keyboardType="numeric"
          value={numberOfPersons}
          onChangeText={setNumberOfPersons}
          returnKeyType="next"
          onSubmitEditing={() => { 
            phoneNumberInput.focus();
            Keyboard.dismiss();
          }}
        />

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
          ref={(input) => { phoneNumberInput = input; }}
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#b0b0b0"
          keyboardType="numeric"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          returnKeyType="done"
          onSubmitEditing={() => { 
            Keyboard.dismiss();
          }}
        />

        <Pressable style={styles.uploadButton} onPress={() => { /* Future functionality */ }}>
          <Text style={styles.uploadButtonText}>Upload Receipt</Text>
        </Pressable>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.buttonWrapper}>
          <Pressable style={styles.bookRoomButton} onPress={handleBookRoom}>
            <Text style={styles.bookRoomButtonText}>Book Room</Text>
          </Pressable>
        </View>
        <Pressable style={styles.backButton} onPress={() => router.push('/book')}>
          <Text style={styles.backButtonText}>Return</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  calendarContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
    width: '90%',
    maxHeight: '80%',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#CEB657',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 1,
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
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  uploadButton: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 5,
    marginBottom: 15,
  },
  uploadButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 40,
    alignItems: 'center',
  },
  buttonWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  bookRoomButton: {
    backgroundColor: '#8B4513', // Darker brown for the "Book Room" button
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    width: '80%',
    alignItems: 'center',
  },
  bookRoomButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#6C757D', // Adjusted color
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    width: '80%',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#8B4513',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default Guesthouse;
