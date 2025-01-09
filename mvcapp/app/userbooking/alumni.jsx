import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, Keyboard, Image, ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as FileSystem from 'expo-file-system';  
import { SelectList } from 'react-native-dropdown-select-list';

const handleImagePick = async () => {
  const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (permissionResult.granted === false) {
    alert("Permission to access camera roll is required!");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
    selectionLimit: 0, // Set to 0 to allow multiple selections
  });

  if (!result.canceled) {
    try {
      const base64Images = await Promise.all(
        result.assets.map(async (asset) => {
          const base64 = await FileSystem.readAsStringAsync(asset.uri, {
            encoding: FileSystem.EncodingType.Base64,
          });
          return base64;
        })
      );
      setReceiptImages((prevImages) => [...prevImages, ...base64Images]);
    } catch (error) {
      console.error("Error converting images to Base64:", error);
      alert("An error occurred while processing the images. Please try again.");
    }
  }
};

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

  const Alumni = () => {
    const { apiUrl } = Constants.expoConfig.extra;
    const [userId, setUserId] = useState(null);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [checkInDate, setCheckInDate] = useState(null);
    const [checkOutDate, setCheckOutDate] = useState(null);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [amount, setAmount] = useState('');
    const [showCheckInPicker, setShowCheckInPicker] = useState(false);
    const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
    const [receiptImages, setReceiptImages] = useState([]);
    const [roomType, setRoomType] = useState('');
    const [roomNumber, setRoomNumber] = useState('');
    const [availableRooms, setAvailableRooms] = useState([]);

    const router = useRouter();

    useEffect(() => {
      const loadUserId = async () => {
        try {
          const storedUserId = await AsyncStorage.getItem('userId');
          if (storedUserId) {
            setUserId(storedUserId);
            console.log('User ID loaded from storage:', storedUserId);
          } else {
            console.warn('No user ID found in storage');
          }
        } catch (error) {
          console.error('Error loading user ID:', error);
        }
      };
      loadUserId();
    }, []); 


    useEffect(() => {
      const fetchAvailableRooms = async () => {
        try {
          const response = await fetch(`${apiUrl}/api/rooms`);
          const rooms = await response.json();
          
          // Filter rooms based on availability and id (only include rooms with id 1 or 2 that are available)
          const filteredRooms = rooms.filter(room => (room.id === 1 || room.id === 2) && room.status === 'Available');
          
          setAvailableRooms(filteredRooms);  // Store the available rooms
        } catch (error) {
          console.error("Error fetching rooms:", error);
        }
      };
    
      fetchAvailableRooms();
    }, [apiUrl]);
    
    useEffect(() => {
      if (roomType) {
        const filteredRooms = availableRooms.filter(room => room.roomType === roomType);
        setAvailableRooms(filteredRooms);  // Update available rooms based on selected roomType
      }
    }, [roomType]);
    
    
    


  const handleDateSelect = (date, type) => {
    if (type === 'checkIn') {
      setCheckInDate(date);
    } else {
      setCheckOutDate(date);
    }
  };
  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setCheckInDate(null);
    setCheckOutDate(null);
    setPhoneNumber('');
    setAmount('');
    setRoomType('');
    setRoomNumber('');
    setReceiptImages([]);
  };
  


  const handleBookRoom = async () => {
    if (!firstName || !lastName || !checkInDate || !checkOutDate || !phoneNumber || !amount || !roomType || !roomNumber) {
      alert('Please fill all the fields.');
      return;
    }
  
    try {
      const storedUserId = await AsyncStorage.getItem('userId');
      if (!storedUserId) {
        alert('User not logged in. Please log in to book a room.');
        return;
      }
  
      const formData = new FormData();
      formData.append('firstname', firstName);
      formData.append('lastname', lastName);
      formData.append('checkin', checkInDate.toISOString());
      formData.append('checkout', checkOutDate.toISOString());
      formData.append('phonenumber', phoneNumber);
      formData.append('amount', amount);
      formData.append('houseName', 'Alumni');
      formData.append('roomType', roomType); // Add roomType
      formData.append('roomNumber', roomNumber); // Add roomNumber
      formData.append('userId', storedUserId);
  
      receiptImages.forEach((uri, index) => {
        const file = {
          uri: uri,
          name: `receipt-${index}.jpg`,
          type: 'image/jpeg',
        };
        formData.append('receiptImages', file);
      });
  
      const response = await fetch(`${apiUrl}/mvcapp/userbooking/Alumni`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });
  
      if (response.ok) {
        const booking = await response.json();
        alert('Booking successful!');
        resetForm();
      } else {
        const error = await response.json();
        alert(error.error || 'Something went wrong.');
      }
    } catch (error) {
      console.error('Error booking room:', error);
      alert('Error booking room. Please try again.');
    }
  };
  


  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      selectionLimit: 0, // Set to 0 to allow multiple selections
    });

    if (!result.canceled) {
      setReceiptImages((prevImages) => [...prevImages, ...result.assets.map(asset => asset.uri)]);
    }
  };

  const removeImage = (uri) => {
    setReceiptImages(receiptImages.filter(image => image !== uri));
  };

  return (
    <LinearGradient 
      colors={['#E2E4E6', '#F5F7FA']}
      style={styles.container}
    >
      <Text style={styles.header}>Book Alumni Room</Text>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="First Name"
            placeholderTextColor="#b0b0b0"
            value={firstName}
            onChangeText={setFirstName}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          <TextInput
            style={styles.input}
            placeholder="Last Name"
            placeholderTextColor="#b0b0b0"
            value={lastName}
            onChangeText={setLastName}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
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
            placeholder="Phone Number"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={phoneNumber}
            onChangeText={(text) => {
              if (text.length <= 11) {
                setPhoneNumber(text);
              }
            }}
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
          />


            <SelectList
              setSelected={setRoomType}  // Set the selected value to the roomType state
              data={availableRooms.map(room => ({
                key: room.id.toString(),  // Make sure keys are strings
                value: room.roomType,     // Room type should be a property of the room
              }))}
              placeholder="Select Room Type"
              boxStyles={styles.input}
              dropdownStyles={styles.dropdown}
              maxHeight={150}  // Adjust dropdown height as needed
            />


            <TextInput
              style={styles.input}
              placeholder="Room Number"
              placeholderTextColor="#b0b0b0"
              value={roomNumber}
              keyboardType="numeric"
              onChangeText={setRoomNumber}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
            />

          <TextInput
            style={styles.input}
            placeholder="Amount"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          {/* Upload Receipt Button */}
          <Pressable style={styles.uploadButton} onPress={handleImagePick}>
            <Text style={styles.uploadButtonText}>Upload Receipt</Text>
          </Pressable>

          {/* Display Uploaded Images */}
          <View style={styles.imageContainer}>
            {receiptImages.map((uri, index) => (
              <View key={index} style={styles.imageWrapper}>
                <Image source={{ uri }} style={styles.image} />
                <Pressable style={styles.removeButton} onPress={() => removeImage(uri)}>
                  <Text style={styles.removeButtonText}>Remove</Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable style={styles.bookRoomButton} onPress={handleBookRoom}>
            <Text style={styles.bookRoomButtonText}>Book Room</Text>
          </Pressable>
          <Pressable style={styles.backButton} onPress={() => router.push('/home')}>
            <Text style={styles.backButtonText}>Return</Text>
          </Pressable>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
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
    backgroundColor: '#4E3B31', // Dark brown
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
  },
  uploadButton: {
    backgroundColor: '#4E3B31', // Dark brown
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  uploadButtonText: {
    color: '#fff',
    textAlign: 'center',
  },
  imageContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 10,
  },
  imageWrapper: {
    position: 'relative',
    margin: 5,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  removeButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'red',
    borderRadius: 5,
    padding: 2,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 10,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  bookRoomButton: {
    backgroundColor: '#4E3B31', // Dark brown
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    width: '85%',
  },
  bookRoomButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 20, // Increased font size for "Book Room" button text
  },
  backButton: {
    backgroundColor: '#4E3B31', // Dark brown
    padding: 12,
    borderRadius: 10,
    width: '85%',
  },
  backButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
  },
  closeButton: {
    backgroundColor: '#4E3B31',
    padding: 10,
    borderRadius: 5,
    marginTop: 15,
  },
  closeButtonText: {
    color: '#fff',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

export default Alumni;
