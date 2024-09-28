import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router'; // Import the useRouter hook

const Home = () => {
  const router = useRouter(); // Initialize the useRouter hook

  // Sample data to represent user requests and their statuses
  const requests = [
    { id: 1, room: 'Alumni', status: 'Accepted' },
    { id: 2, room: 'Guest House', status: 'Pending' },
    { id: 3, room: 'Pioneer', status: 'Declined' },
  ];

  return (
    <View style={styles.container}>
      {/* Page Title */}
      <Text style={styles.title}>View Rooms</Text>

      {/* Room Categories */}
      <TouchableOpacity
        style={styles.categoryButton}
        onPress={() => router.push('/Viewrooms/alumni')} // Use router.push to navigate to Alumni screen
      >
        <Text style={styles.buttonText}>Alumni</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.categoryButton}
        onPress={() => router.push('/Viewrooms/guesthouse')} // Use router.push to navigate to Guest House screen
      >
        <Text style={styles.buttonText}>Guest House</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.categoryButton}
        onPress={() => router.push('/Viewrooms/pioneer')} // Use router.push to navigate to Pioneer screen
      >
        <Text style={styles.buttonText}>Pioneer</Text>
      </TouchableOpacity>

      {/* Request Table */}
      <View style={styles.tableContainer}>
        {/* Table Header */}
        <View style={styles.tableRow}>
          <Text style={[styles.tableCell, styles.headerCell]}>Room</Text>
          <Text style={[styles.tableCell, styles.headerCell]}>Status</Text>
        </View>

        {/* Table Rows */}
        {requests.map((request) => (
          <View key={request.id} style={styles.tableRow}>
            <Text style={styles.tableCell}>{request.room}</Text>
            <Text style={styles.tableCell}>{request.status}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 40,
    width: '100%',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20, // Adjusted margin to move it closer to the buttons
    textAlign: 'left',
    alignSelf: 'flex-start',
    fontFamily: 'Roboto',
  },
  categoryButton: {
    backgroundColor: '#F0F0F0',
    paddingVertical: 20,
    borderRadius: 8,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  buttonText: {
    color: '#333',
    fontSize: 22,
    fontWeight: '600',
    fontFamily: 'Roboto',
  },
  tableContainer: {
    marginTop: 20, // Adjusted margin to bring the table closer to the buttons
    width: '100%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F8F8F8',
    borderTopWidth: 1,
    borderColor: '#DDD',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  headerCell: {
    fontWeight: 'bold',
    backgroundColor: '#EAEAEA',
  },
});

export default Home;
