import { View, Text, Button, StyleSheet, Alert, ScrollView, TextInput, Modal } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { SelectList } from 'react-native-dropdown-select-list';
import Constants from 'expo-constants';
import DateTimePicker from '@react-native-community/datetimepicker';

const RoomStatus = () => {
  const router = useRouter();

  // Room data states
  const [alumniRooms, setAlumniRooms] = useState([]);
  const [guestHouseRooms, setGuestHouseRooms] = useState([]);
  const [pioneerRooms, setPioneerRooms] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [guestHouseModalVisible, setGuestHouseModalVisible] = useState(false);
  const [pioneerModalVisible, setPioneerModalVisible] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  
  // States for holding the updated room details
  const [updatedRoomDetails, setUpdatedRoomDetails] = useState({
    roomType: '',
    roomNumber: '',
    status: '',
    date: new Date(), 
  });

  const { apiUrl } = Constants.expoConfig.extra;

  // Status data for the dropdown
  const statusData = [
    { key: '1', value: 'Available' },
    { key: '2', value: 'Not Available' },
    { key: '3', value: 'Fully Booked' },
  ];

  // Fetch room data when the component mounts
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        // Fetch all rooms data
        const response = await fetch(`${apiUrl}/api/rooms`);
        const allRooms = await response.json();

        // Filter rooms based on their location or id and assign them accordingly
        const alumni = allRooms.filter(room => room.location === 'Alumni');
        const guestHouse = allRooms.filter(room => room.id === 3); // id = 3 for Guest House
        const pioneer = allRooms.filter(room => room.id === 4); // id = 4 for Pioneer

        setAlumniRooms(alumni);
        setGuestHouseRooms(guestHouse);
        setPioneerRooms(pioneer);
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch room data');
      }
    };

    fetchRooms();
  }, [apiUrl]);

  const handleRoomEdit = (room) => {
    setUpdatedRoomDetails({
      roomType: room.roomType,
      roomNumber: room.roomNumber,
      status: room.status,
      date: new Date(),
    });
    setSelectedRoomId(room.id);  // Store the room ID here
    setModalVisible(true);  // Open modal
  };
  
  const handleGuestHouseRoomEdit = (room) => {
    setUpdatedRoomDetails({
      roomType: room.roomType,
      roomNumber: room.roomNumber,
      status: room.status,
      date: new Date(),
    });
    setSelectedRoomId(room.id);  // Store the room ID here
    setGuestHouseModalVisible(true);
  };
  
  const handlePioneerRoomEdit = (room) => {
    setUpdatedRoomDetails({
      roomType: room.roomType,
      roomNumber: room.roomNumber,
      status: room.status,
      date: new Date(),  
    });
    setSelectedRoomId(room.id);  // Store the room ID here
    setPioneerModalVisible(true);
  };
  
  // Function to update the room status (send PUT request)
  const handleUpdateRoomStatus = async () => {
    if (selectedRoomId) {
      try {
        const response = await fetch(`${apiUrl}/api/rooms/${selectedRoomId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedRoomDetails),
        });
  
        if (response.ok) {
          Alert.alert('Success', 'Room details updated successfully');
          setModalVisible(false);
          setGuestHouseModalVisible(false);
          setPioneerModalVisible(false);
        } else {
          Alert.alert('Error', 'Failed to update room details');
        }
      } catch (error) {
        Alert.alert('Error', 'An error occurred while updating the room details');
      }
    } else {
      Alert.alert('Error', 'No room selected');
    }
  };
  
//new

const handleDateChange = (event, selectedDate) => {
  const currentDate = selectedDate || updatedRoomDetails.date;
  // Remove the time portion by setting the time to 00:00:00
  const cleanedDate = new Date(currentDate.setHours(0, 0, 0, 0));  // Setting time to 00:00:00
  setUpdatedRoomDetails({ ...updatedRoomDetails, date: cleanedDate });
};



  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Manage Room Status</Text>

      {/* Alumni Rooms Section */}
      <View style={styles.roomSectionContainer}>
        <Text style={styles.subTitle}>Alumni Rooms</Text>
        <View style={styles.roomsContainer}>
          {alumniRooms.map((room) => (
            <View key={room.id} style={styles.roomBox}>
              <Text style={styles.roomTitle}>{room.roomType} Room</Text>
              <Text style={styles.roomDetail}>Room Number: {room.roomNumber}</Text>
              <Text style={styles.roomDetail}>Status: {room.status}</Text>
              <Text style={styles.roomDetail}>Location: {room.location}</Text>
              <Text style={styles.roomDetail}>Date: {new Date(room.date).toDateString()}</Text>
              <Button
                title="Edit Room"
                onPress={() => handleRoomEdit(room)}
                color="orange"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Edit Room Modal for Alumni */}
      <Modal visible={modalVisible} animationType="slide" transparent={true} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Room Details</Text>

            {/* Room Type Input */}
            <Text style={styles.label}>Room Type</Text>
            <TextInput
              placeholder="Room Type"
              value={updatedRoomDetails.roomType}
              onChangeText={(text) => setUpdatedRoomDetails({ ...updatedRoomDetails, roomType: text })}
              style={styles.input}
            />

            {/* Room Number Input */}
            <Text style={styles.label}>Room Number</Text>
            <TextInput
              placeholder="Room Number"
              value={updatedRoomDetails.roomNumber}
              onChangeText={(text) => setUpdatedRoomDetails({ ...updatedRoomDetails, roomNumber: text })}
              style={styles.input}
            />

            {/* Status Dropdown */}
            <Text style={styles.label}>Status</Text>
            <SelectList
              setSelected={(status) => setUpdatedRoomDetails({ ...updatedRoomDetails, status })}
              data={statusData}
              save="value"
              placeholder="Select Status"
              value={updatedRoomDetails.status}
              style={styles.input}
            />



            {/* Date Picker */}
                        <Text style={styles.label}>Select Date</Text>
                        <DateTimePicker
                          value={updatedRoomDetails.date}
                          mode="date"
                          display="default"
                          onChange={handleDateChange}
                          style={styles.input}
                        />

              {/* Display selected date in TextInput */}
                <TextInput
                  placeholder="Selected Date"
                  value={updatedRoomDetails.date.toDateString()}  // Show date in a readable format
                  style={styles.input}
                  editable={false}  // Make the TextInput read-only
               />



              <Button
                title="Save Changes"
                onPress={handleUpdateRoomStatus}  // No need to pass room.id now
                color="green"
              />

             


            <Button title="Close" onPress={() => setModalVisible(false)} color="red" />
          </View>
        </View>
      </Modal>

      {/* Guest House Rooms */}
      <View style={styles.roomSectionContainer}>
        <Text style={styles.subTitle}>Guest House Rooms</Text>
        <View style={styles.roomsContainer}>
          {guestHouseRooms.map((room) => (
            <View key={room.id} style={styles.roomBox}>
              <Text style={styles.roomTitle}>{room.roomType} Room</Text>
              <Text style={styles.roomDetail}>Room Number: {room.roomNumber}</Text>
              <Text style={styles.roomDetail}>Status: {room.status}</Text>
              <Text style={styles.roomDetail}>Location: {room.location}</Text>
              <Text style={styles.roomDetail}>Date: {new Date(room.date).toDateString()}</Text>

              <Button
                title="Edit Room"
                onPress={() => handleGuestHouseRoomEdit(room)}
                color="orange"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Edit Room Modal for Guest House */}
      <Modal visible={guestHouseModalVisible} animationType="slide" transparent={true} onRequestClose={() => setGuestHouseModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Room Details</Text>

            {/* Room Type Input */}
            <Text style={styles.label}>Room Type</Text>
            <TextInput
              placeholder="Room Type"
              value={updatedRoomDetails.roomType}
              onChangeText={(text) => setUpdatedRoomDetails({ ...updatedRoomDetails, roomType: text })}
              style={styles.input}
            />

            {/* Room Number Input */}
            <Text style={styles.label}>Room Number</Text>
            <TextInput
              placeholder="Room Number"
              value={updatedRoomDetails.roomNumber}
              onChangeText={(text) => setUpdatedRoomDetails({ ...updatedRoomDetails, roomNumber: text })}
              style={styles.input}
            />

            {/* Status Dropdown */}
            <Text style={styles.label}>Status</Text>
            <SelectList
              setSelected={(status) => setUpdatedRoomDetails({ ...updatedRoomDetails, status })}
              data={statusData}
              save="value"
              placeholder="Select Status"
              value={updatedRoomDetails.status}
              style={styles.input}
            />

            {/* Date Picker */}
            <Text style={styles.label}>Select Date</Text>
                        <DateTimePicker
                          value={updatedRoomDetails.date}
                          mode="date"
                          display="default"
                          onChange={handleDateChange}
                          style={styles.input}
                        />

              {/* Display selected date in TextInput */}
                <TextInput
                  placeholder="Selected Date"
                  value={updatedRoomDetails.date.toDateString()}  // Show date in a readable format
                  style={styles.input}
                  editable={false}  // Make the TextInput read-only
               />

            <Button
              title="Save Changes"
              onPress={handleUpdateRoomStatus}  // No need to pass room.id now
              color="green"
            />


            <Button title="Close" onPress={() => setGuestHouseModalVisible(false)} color="red" />
          </View>
        </View>
      </Modal>

      {/* Pioneer Rooms */}
      <View style={styles.roomSectionContainer}>
        <Text style={styles.subTitle}>Pioneer Rooms</Text>
        <View style={styles.roomsContainer}>
          {pioneerRooms.map((room) => (
            <View key={room.id} style={styles.roomBox}>
              <Text style={styles.roomTitle}>{room.roomType} Room</Text>
              <Text style={styles.roomDetail}>Room Number: {room.roomNumber}</Text>
              <Text style={styles.roomDetail}>Status: {room.status}</Text>
              <Text style={styles.roomDetail}>Location: {room.location}</Text>
              <Text style={styles.roomDetail}>Date: {new Date(room.date).toDateString()}</Text>

              <Button
                title="Edit Room"
                onPress={() => handlePioneerRoomEdit(room)}
                color="orange"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Edit Room Modal for Pioneer */}
      <Modal visible={pioneerModalVisible} animationType="slide" transparent={true} onRequestClose={() => setPioneerModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Room Details</Text>

            {/* Room Type Input */}
            <Text style={styles.label}>Room Type</Text>
            <TextInput
              placeholder="Room Type"
              value={updatedRoomDetails.roomType}
              onChangeText={(text) => setUpdatedRoomDetails({ ...updatedRoomDetails, roomType: text })}
              style={styles.input}
            />

            {/* Room Number Input */}
            <Text style={styles.label}>Room Number</Text>
            <TextInput
              placeholder="Room Number"
              value={updatedRoomDetails.roomNumber}
              onChangeText={(text) => setUpdatedRoomDetails({ ...updatedRoomDetails, roomNumber: text })}
              style={styles.input}
            />

            {/* Status Dropdown */}
            <Text style={styles.label}>Status</Text>
            <SelectList
              setSelected={(status) => setUpdatedRoomDetails({ ...updatedRoomDetails, status })}
              data={statusData}
              save="value"
              placeholder="Select Status"
              value={updatedRoomDetails.status}
              style={styles.input}
            />


            {/* Date Picker */}
            <Text style={styles.label}>Select Date Availability</Text>
                        <DateTimePicker
                          value={updatedRoomDetails.date}
                          mode="date"
                          display="default"
                          onChange={handleDateChange}
                          style={styles.input}
                        />

              {/* Display selected date in TextInput */}
                <TextInput
                  placeholder="Selected Date"
                  value={updatedRoomDetails.date.toDateString()}  // Show date in a readable format
                  style={styles.input}
                  editable={false}  // Make the TextInput read-only
               />

                <Button
                  title="Save Changes"
                  onPress={handleUpdateRoomStatus}  // No need to pass room.id now
                  color="green"
                />


            <Button title="Close" onPress={() => setPioneerModalVisible(false)} color="red" />
          </View>
        </View>
      </Modal>

      <Button title="Go Back" onPress={() => router.push('/admintabs/admindashb')} color="blue" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#333', textAlign: 'center' },
  subTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: '#555', textAlign: 'center' },
  roomSectionContainer: { flex: 1, marginBottom: 30, borderWidth: 2, borderColor: '#333', borderRadius: 8, padding: 10 },
  roomsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  roomBox: { width: '48%', padding: 15, marginBottom: 20, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  roomTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  roomDetail: { fontSize: 14, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15, fontSize: 16, backgroundColor: '#fff' },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#333' },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  modalContainer: { backgroundColor: '#fff', padding: 30, borderRadius: 8, width: '80%', alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});

export default RoomStatus;