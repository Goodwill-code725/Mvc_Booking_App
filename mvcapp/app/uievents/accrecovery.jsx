import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router'; // For navigation with router.push
import Icon from 'react-native-vector-icons/FontAwesome'; // For icons
import Constants from 'expo-constants';

const AccRecovery = () => {
  const router = useRouter(); // Hook for navigation
  const [loginData, setLoginData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { apiUrl } = Constants.expoConfig.extra;

  const fetchLoginData = async () => {
    try {
      const response = await fetch(`${apiUrl}/api/login`); 
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch login data');
      }

      setLoginData(data);
    } catch (error) {
      console.error('Error fetching login data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoginData();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.id}</Text>
      <Text style={styles.cell}>{item.username}</Text>
      <Text style={styles.cell}>{item.phonenumber}</Text>
      <Text style={styles.cell}>{item.password}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Back Button with Icon */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push('/admintabs/admindashb')}
      >
        <Icon name="arrow-left" size={20} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Account Recovery</Text>

      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor="#aaa"
        />
      </View>

      {/* Table Section */}
      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <>
          <View style={styles.headerRow}>
            <Text style={styles.headerCell}>ID</Text>
            <Text style={styles.headerCell}>Username</Text>
            <Text style={styles.headerCell}>Phone Number</Text>
            <Text style={styles.headerCell}>Password</Text>
          </View>
          <FlatList
            data={loginData}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 100, // Adjusted to create space below the back button
    alignSelf: 'center',
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 20,
    width: '100%',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  backButton: {
    position: 'absolute', // Makes it overlay the screen
    top: 40, // Position from the top of the screen
    left: 20, // Position from the left of the screen
    backgroundColor: '#007BFF', // Button color
    padding: 10,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    elevation: 5, // Adds shadow for better visibility
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  headerCell: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#ccc',
    padding: 5,
  },
  row: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    padding: 5,
    color: '#333',
    borderRightWidth: 1,
    borderRightColor: '#ccc',
  },
  
});

export default AccRecovery;
