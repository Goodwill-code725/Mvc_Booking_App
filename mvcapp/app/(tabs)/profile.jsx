import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Modal } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router'; 
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { Alert } from 'react-native';

const Profile = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState(''); // State for editing password
  const [isModalVisible, setIsModalVisible] = useState(false); // Modal visibility
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false); // Loading state for password update
  const { apiUrl } = Constants.expoConfig.extra; 

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userId = await AsyncStorage.getItem('userId');
        if (!userId) {
          router.push('/'); 
          return;
        }

        const response = await fetch(`${apiUrl}/profile/${userId}`);
        const data = await response.json();

        if (response.ok) {
          setUser(data);
        } else {
          Alert.alert('Error', data.message || 'Failed to fetch user profile.');
        }
      } catch (error) {
        Alert.alert('Error', 'Error fetching user profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [apiUrl]);

  const handleLogout = () => {
    router.push('/');
  };

  const handlePasswordChange = async () => {
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long.');
      return;
    }

    setIsUpdatingPassword(true); // Start loading state

    try {
      const response = await fetch(`${apiUrl}/update-password/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Password updated successfully!');
        setPassword('');
        setIsModalVisible(false); // Close the modal
      } else {
        const errorData = await response.json();
        Alert.alert('Error', `Failed to update password: ${errorData.message}`);
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while updating the password.');
    } finally {
      setIsUpdatingPassword(false); // End loading state
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#007bff" style={styles.loader} />;
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error fetching user profile.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.username}>{user.username}</Text>
      <Text style={styles.userId}>User ID: {user.id}</Text>
      <Text style={styles.createdAt}>Account Created: {new Date(user.createdAt).toLocaleDateString()}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setIsModalVisible(true)}>
        <Text style={styles.buttonText}>Change Password</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
        <Text style={styles.buttonText}>Log Out</Text>
      </TouchableOpacity>

      {/* Modal for password change */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)} // Close the modal on back press
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Change Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true} // Mask the password
              placeholder="Enter new password"
            />
            <TouchableOpacity style={styles.button} onPress={handlePasswordChange}>
              <Text style={styles.buttonText}>Submit New Password</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={() => setIsModalVisible(false)} // Close the modal without saving
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  loader: {
    marginTop: 20,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  userId: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 10,
  },
  createdAt: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 12,
    marginBottom: 20,
    width: '80%',
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 5,
    marginTop: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: '#dc3545',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  cancelButton: {
    backgroundColor: '#dc3545',
  },
});

export default Profile;
