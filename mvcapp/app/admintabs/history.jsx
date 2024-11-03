import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

const History = () => {
  const router = useRouter();
  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminBookings = async () => {
    try {
        const response = await fetch('http://192.168.100.67:4000/mvcapp/Requestresponse');
        console.log('Response Status:', response.status);
        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(`Error: ${response.status} - ${errorMessage}`);
        }
        const data = await response.json();
        setBookingRequests(data);
    } catch (error) {
        console.error('Error fetching request responses:', error);
    } finally {
        setLoading(false);
    }
};


  useEffect(() => {
    fetchAdminBookings();
  }, []);

  const handleView = () => {
    router.push('/uievents/viewhistory');  
  };

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={styles.tableHeaderText}>Name</Text>
      <Text style={styles.tableHeaderText}>House</Text>
      <Text style={styles.tableHeaderText}>Status</Text>
    </View>
  );

const TableRow = ({ item }) => (
    <View style={styles.tableRow}>
      <View style={styles.cellContainer}>
        <Text style={styles.tableCell}>
          {item.firstname} {item.lastname}
        </Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.tableCell}>{item.houseName}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.tableCell}>{item.status}</Text>
      </View>
    </View>
  );


  return (
    <View style={styles.container}>
      <View style={styles.tableContainer}>
        {renderTableHeader()}
        {loading ? (
          <ActivityIndicator size="large" color="#007bff" />
        ) : bookingRequests.length === 0 ? (
          <Text style={styles.noRequestsText}>No admin bookings for today</Text>
        ) : (
          <FlatList
            data={bookingRequests}
            renderItem={({ item }) => <TableRow item={item} />}
            keyExtractor={(item, index) => index.toString()}
            style={styles.tableBody}
          />
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleView} style={styles.viewButton}>
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.otherContent}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  tableContainer: {
    marginTop: 10,
    flexDirection: 'column',
    width: '100%',
    maxWidth: 600,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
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
  cellContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 1,
  },
  tableCell: {
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  viewButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  noRequestsText: {
    textAlign: 'center',
    paddingVertical: 20,
    fontSize: 16,
    color: '#555',
  },
  otherContent: {
    flex: 1,
    marginTop: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});

export default History;
