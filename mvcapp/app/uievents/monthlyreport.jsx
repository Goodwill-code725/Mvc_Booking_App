import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';
import moment from 'moment'; // To handle date formatting

// Mock data for booking payments with date (for display purposes)
const paymentData = [
  { name: 'John Doe', payment: 5000, date: '10/01/2024' },
  { name: 'Jane Smith', payment: 6000, date: '10/01/2024' },
  { name: 'Robert Johnson', payment: 4500, date: '10/02/2024' },
  { name: 'Emily Davis', payment: 5200, date: '10/03/2024' },
  { name: 'Michael Brown', payment: 4900, date: '10/01/2024' },
];

const MonthlyReport = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(moment(new Date()).format('MM/DD/YYYY')); // Default to current date

  // Handle date selection and format as MM/DD/YYYY
  const handleDayPress = (day) => {
    const formattedDate = moment(day.dateString).format('MM/DD/YYYY');
    setSelectedDate(formattedDate);
  };

  // Filter payments based on the selected date
  const filteredPayments = paymentData.filter(item => item.date === selectedDate);

  const renderTableHeader = () => (
    <View style={[styles.tableRow, styles.tableHeader]}>
      <Text style={[styles.tableCell, styles.headerText]}>Name</Text>
      <Text style={[styles.tableCell, styles.headerText]}>Payment</Text>
    </View>
  );

  const renderTableRow = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.name}</Text>
      <Text style={styles.tableCell}>P{item.payment}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Monthly Report</Text>

      <Calendar
        onDayPress={handleDayPress}  // Trigger when a day is pressed
        theme={{
          backgroundColor: 'white',
          calendarBackground: 'white',
          textSectionTitleColor: 'black',
          selectedDayBackgroundColor: 'blue',
          selectedDayTextColor: 'white',
          todayTextColor: 'red',
          dayTextColor: 'black',
          textDisabledColor: '#d9e1e8',
          arrowColor: 'black',
          monthTextColor: 'black',
          indicatorColor: 'blue',
        }}
        markedDates={{
          [moment(selectedDate, 'MM/DD/YYYY').format('YYYY-MM-DD')]: { selected: true, marked: true },
        }}
        style={styles.calendar}
      />

      <Text style={styles.selectedDateText}>
        Selected Date: {selectedDate}
      </Text>

      {/* Table for Name and Payment */}
      <View style={styles.tableFlexContainer}>
        <View style={styles.tableContainer}>
          {renderTableHeader()}
          <FlatList
            data={filteredPayments}
            renderItem={renderTableRow}
            keyExtractor={(item) => item.name}
            style={styles.tableBody}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  backButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
  },
  calendar: {
    marginTop: 20,
    borderRadius: 10,
  },
  selectedDateText: {
    marginTop: 10,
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
  headerText: {
    fontWeight: 'bold',
  },
});

export default MonthlyReport;
