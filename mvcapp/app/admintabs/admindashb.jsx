import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';

const AdminDashboard = () => {
  return (
    <View style={styles.container}>
      <Calendar
        // You can customize the calendar here with props as needed
        markedDates={{ '2024-09-01': { selected: true, marked: true } }}
        style={styles.calendar}
      />
      <Text style={styles.earningsText}>Total Earnings This Month</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  calendar: {
    marginBottom: 20,
  },
  earningsText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default AdminDashboard;
