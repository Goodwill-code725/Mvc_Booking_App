import React from 'react';
import { Tabs } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome'; // Import FontAwesome from react-native-vector-icons

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          height: 60, // Adjust the height to make it shorter
          paddingBottom: 5, // Reduce padding to bring buttons closer
          paddingTop: 5, // Reduce padding to bring buttons closer
        },
        tabBarLabelStyle: {
          fontSize: 12, // Adjust the font size if needed
        },
        tabBarItemStyle: {
          marginHorizontal: -5, // Adjust horizontal margins for closer buttons
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="book"
        options={{
          title: "Book",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="book" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
