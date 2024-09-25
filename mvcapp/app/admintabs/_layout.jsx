import React from 'react';
import { Tabs } from 'expo-router';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const AdminLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          height: 60,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarItemStyle: {
          marginHorizontal: 0, // Adjust as needed
        },
        headerStyle: {
          backgroundColor: '#213A57', // Apply the background color to the header
          height: 70, // Adjust the height of the header as needed
        },
        headerTintColor: '#fff', // Set the text color for the header
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 16, // Adjust the font size for the title
        },
        headerTitleAlign: 'center', // Ensure the title stays centered horizontally
        headerTitleContainerStyle: {
          justifyContent: 'center', // Vertically center the title
          alignItems: 'center', // Horizontally center the title
        },
      }}
    >
      <Tabs.Screen
        name="admindashb"
        options={{
          title: "Dashboard",
          headerTitleAlign: 'center', // Center the title in this screen
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="chalkboard-teacher" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="bookings"
        options={{
          title: "Bookings",
          headerTitleAlign: 'center', // Center the title in this screen
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="calendar-alt" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          headerTitleAlign: 'center', 
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="file" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="adminprofile"
        options={{
          title: "Profile",
          headerTitleAlign: 'center', // Center the title in this screen
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="user" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default AdminLayout;
