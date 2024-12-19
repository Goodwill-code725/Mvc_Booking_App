import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants'; 

const AdminDashboard = () => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const router = useRouter(); // Initialize router
  const { apiUrl } = Constants.expoConfig.extra;

  useEffect(() => {
    // Fetch pending requests from the server
    const fetchPendingRequests = async () => {
      try {
        const response = await fetch(`${apiUrl}/mvcapp/userbooking`); 
        const data = await response.json();
        setPendingRequests(data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };
  
    fetchPendingRequests();
  }, []);

  const handleViewReport = () => {
    router.push('/uievents/monthlyreport');
  };

  const handleSampleImage = () => {
    router.push('/uievents/accrecovery');
  };

  const handleRoomStatus = () => {
    router.push('/uievents/roomstatus'); // Replace with your actual route for room status
  };

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={styles.tableHeaderText}>Name</Text>
      <Text style={styles.tableHeaderText}>Room Type</Text>
    </View>
  );

  const renderTableRow = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{`${item.firstname} ${item.lastname}`}</Text>
      <Text style={styles.tableCell}>{item.houseName}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Calendar style={styles.calendar} />
        <TouchableOpacity onPress={handleViewReport} style={styles.button}>
          <Text style={styles.buttonText}>View Report</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSampleImage} style={styles.buttonSecondary}>
          <Text style={styles.buttonText}>Account Recovery Requests</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleRoomStatus} style={styles.buttonSecondary}>
          <Text style={styles.buttonText}>Room Status</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Pending Requests</Text>
        <View style={styles.tableFlexContainer}>
          <View style={styles.tableContainer}>
            {renderTableHeader()}
            <FlatList
              data={pendingRequests}
              renderItem={renderTableRow}
              keyExtractor={(item) => item.id.toString()}
              style={styles.tableBody}
              nestedScrollEnabled // Allow FlatList to scroll inside ScrollView
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  calendar: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 10,
  },
  buttonSecondary: {
    backgroundColor: '#28a745',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tableFlexContainer: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#cbcbcb',
    borderRadius: 20,
    padding: 10,
  },
  tableContainer: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
    alignItems: 'center',
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
    alignItems: 'center',
  },
  tableCell: {
    flex: 1,
    textAlign: 'center',
  },
});

export default AdminDashboard;
