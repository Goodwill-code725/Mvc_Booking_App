import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const CustomHeader = ({ title }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        backgroundColor: '#213A57',
        paddingTop: insets.top,
        paddingBottom: 8,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center', // no right-side action here, so just center the title
      }}
    >
      <Text style={{ color: '#fff', fontSize: 20, fontWeight: '600' }}>{title}</Text>
    </View>
  );
};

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
          marginHorizontal: 0,
        },
        header: ({ options }) => <CustomHeader title={options.title} />,
      }}
    >
      <Tabs.Screen
        name="admindashb"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="chalkboard-teacher" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="bookings"
        options={{
          title: "Bookings",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="calendar-alt" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="file" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="adminprofile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="user" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default AdminLayout;