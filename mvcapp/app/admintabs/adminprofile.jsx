import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter hook

const AdminProfile = () => {
  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Doe');
  const [contactNumber, setContactNumber] = useState('123-456-7890');
  const [email, setEmail] = useState('admin@example.com');
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter(); // Initialize router

  // Handle the 'Edit' button functionality
  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  // Handle the 'Logout' button functionality
  const handleLogout = () => {
    router.push('/adminlogin'); // Navigate to the admin login screen
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            {/* Placeholder for Profile Picture */}
            <Image
              source={{ uri: 'https://via.placeholder.com/100' }} // Placeholder image URI
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.profileName}>{firstName} {lastName}</Text>
        </View>

        {/* Profile Details */}
        <View style={styles.detailsContainer}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.inputReadonly]}
            value={firstName}
            onChangeText={setFirstName}
            editable={isEditing}
          />

          <Text style={styles.label}>Last Name:</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.inputReadonly]}
            value={lastName}
            onChangeText={setLastName}
            editable={isEditing}
          />

          <Text style={styles.label}>Contact Number:</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.inputReadonly]}
            value={contactNumber}
            onChangeText={setContactNumber}
            editable={isEditing}
          />

          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.inputReadonly]}
            value={email}
            onChangeText={setEmail}
            editable={isEditing}
          />
        </View>

        {/* Edit Button */}
        <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
          <Text style={styles.editButtonText}>{isEditing ? 'Save' : 'Edit'}</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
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
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: 10,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  detailsContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    color: '#777',
    marginTop: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 5,
    fontSize: 16,
    color: '#333',
    marginBottom: 15,
  },
  inputReadonly: {
    color: '#888',
  },
  editButton: {
    backgroundColor: '#1877f2',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: '#d9534f', // Red color for logout
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default AdminProfile;
