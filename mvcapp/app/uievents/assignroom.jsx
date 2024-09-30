import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';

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

const AssignRoom = () => {
  const router = useRouter();

  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

  const handleBack = () => {
    router.back(); // Navigate back to the previous screen
  };

  const handleAssign = () => {
    console.log('Room assigned');
  };

  const handleAddCheckInDate = (date) => {
    setCheckInDate(date);
  };

  const handleAddCheckOutDate = (date) => {
    setCheckOutDate(date);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Assign Room</Text>

      <TextInput
        style={styles.input}
        placeholder="Location"
        placeholderTextColor="#b0b0b0"
      />

      <TextInput
        style={styles.input}
        placeholder="Room Type"
        placeholderTextColor="#b0b0b0"
      />

      <TextInput
        style={styles.input}
        placeholder="Cell Number"
        placeholderTextColor="#b0b0b0"
      />

      {/* Check-in Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={styles.inputDate}
          placeholder="Check-In Date"
          placeholderTextColor="#b0b0b0"
          value={checkInDate}
          editable={false}
        />
        <TouchableOpacity style={styles.addDateButton} onPress={() => setShowCheckInPicker(true)}>
          <Text style={styles.buttonText}>Add Date</Text>
        </TouchableOpacity>
      </View>
      {showCheckInPicker && (
        <CustomDatePicker
          visible={showCheckInPicker}
          onClose={() => setShowCheckInPicker(false)}
          onDateSelect={handleAddCheckInDate}
        />
      )}

      {/* Check-out Date Picker */}
      <View style={styles.dateContainer}>
        <TextInput
          style={styles.inputDate}
          placeholder="Check-Out Date"
          placeholderTextColor="#b0b0b0"
          value={checkOutDate}
          editable={false}
        />
        <TouchableOpacity style={styles.addDateButton} onPress={() => setShowCheckOutPicker(true)}>
          <Text style={styles.buttonText}>Add Date</Text>
        </TouchableOpacity>
      </View>
      {showCheckOutPicker && (
        <CustomDatePicker
          visible={showCheckOutPicker}
          onClose={() => setShowCheckOutPicker(false)}
          onDateSelect={handleAddCheckOutDate}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Input Room Number"
        placeholderTextColor="#b0b0b0"
      />

      <TouchableOpacity style={styles.assignButton} onPress={handleAssign}>
        <Text style={styles.buttonText}>Assign</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'flex-start',
  },
  backButton: {
    padding: 10,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
    color: '#007bff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    color: '#333',
    textAlign: 'center',
    width: '100%',
  },
  input: {
    height: 50,
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  inputDate: {
    flex: 1,
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  addDateButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  assignButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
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

export default AssignRoom;
