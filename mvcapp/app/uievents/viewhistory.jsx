import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';

const ViewHistory = () => {
  const router = useRouter();
  const [requestData, setRequestData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { apiUrl } = Constants.expoConfig.extra;
  const [adminBookings, setAdminBookings] = useState([]);  // State for storing admin bookings

  useEffect(() => {
    const fetchUserBookings = async () => {
      try {
        const response = await fetch(`${apiUrl}/mvcapp/Requestresponse`);
        console.log('User Bookings Response Status:', response.status);
        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(`Error fetching user bookings: ${response.status} - ${errorMessage}`);
        }
        const data = await response.json();
        setRequestData(data);
      } catch (error) {
        console.error('Error fetching user bookings:', error);
      }
    };
  
    const fetchAdminBookings = async () => {
      try {
        const response = await fetch(`${apiUrl}/mvcapp/adminbooking`); // Singular form
        console.log('Admin Bookings Response Status:', response.status);
        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(`Error fetching admin bookings: ${response.status} - ${errorMessage}`);
        }
        const data = await response.json();
        setAdminBookings(data);
      } catch (error) {
        console.error('Error fetching admin bookings:', error);
      }
    };
    
    const fetchData = async () => {
      setLoading(true);
      try {
        await Promise.all([fetchUserBookings(), fetchAdminBookings()]);
      } catch (error) {
        console.error('Error in fetchData:', error);
      } finally {
        setLoading(false);
      }
    };
  
    fetchData();
  }, [apiUrl]);

  const handleBack = () => {
    router.push('/admintabs/history');
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  if (requestData.length === 0 && adminBookings.length === 0) {
    return <Text>No data found</Text>;
  }

  // Combine user and admin bookings into one array
  const combinedData = [...requestData, ...adminBookings];

  const renderItem = ({ item }) => (
    <View style={styles.requestItem}>
      {item.adminId && <Text style={styles.adminLabel}>Admin</Text>} {/* Only display Admin for admin bookings */}
      <Text style={styles.requestHeader}>Request Information</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.infoText}>{item.firstname} {item.lastname}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Cell Number:</Text>
        <Text style={styles.infoText}>{item.phonenumber}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Location:</Text>
        <Text style={styles.infoText}>{item.houseName}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Room Type:</Text>
        <Text style={styles.infoText}>{item.roomType}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Room Number:</Text>
        <Text style={styles.infoText}>{item.roomNumber}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Check-In Date:</Text>
        <Text style={styles.infoText}>{item.checkin}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Check-Out Date:</Text>
        <Text style={styles.infoText}>{item.checkout}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Status:</Text>
        <Text style={[styles.infoText, item.status === 'Accepted' ? styles.accepted : styles.declined]}>
          {item.status}
        </Text>
      </View>

      <View style={styles.receiptContainer}>
        <Text style={styles.label}>Uploaded Receipt:</Text>
        {item.receipts && item.receipts.length > 0 ? (
          <Image source={{ uri: item.receipts[0].fileUrl }} style={styles.receiptImage} />
        ) : (
          <Text>No receipt uploaded</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <FlatList
        data={combinedData} // Use the combined data
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()} // Use the id for the key
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  backButton: {
    padding: 10,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
    color: '#007bff',
  },
  requestItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    position: 'relative', // This allows us to position elements inside the box
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  adminLabel: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ff6f61',
    color: '#fff',
    padding: 5,
    borderRadius: 4,
    fontWeight: 'bold',
  },
  requestHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#666',
    width: '40%',
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    width: '60%',
  },
  accepted: {
    color: 'green',
  },
  declined: {
    color: 'red',
  },
  receiptContainer: {
    marginTop: 10,
    marginBottom: 10,
  },
  receiptImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    borderRadius: 4,
    borderColor: '#ddd',
    borderWidth: 1,
  },
});

export default ViewHistory;
  