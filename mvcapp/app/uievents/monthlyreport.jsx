import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';

const MonthlyReport = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(moment(new Date()).format('YYYY/DD/MM')); // Default to current date
  const [payments, setPayments] = useState([]); // State to hold payment data
  const [filteredPayments, setFilteredPayments] = useState([]); // State to hold filtered payments
  const [totalIncome, setTotalIncome] = useState(0); // State to hold total monthly income

  useEffect(() => {
    // Fetch payments from the server
    const fetchPayments = async () => {
      try {
        const response = await fetch('https://fc7d-202-137-112-200.ngrok-free.app/requestresponse'); // Update to your correct endpoint
        const data = await response.json();
        setPayments(data);
        // Filter payments for the initial selected date
        filterPayments(selectedDate, data);
      } catch (error) {
        console.error('Error fetching payments:', error);
      }
    };

    fetchPayments();
  }, []);

  // Filter payments based on the selected date and calculate the total income for the month
  const filterPayments = (date, payments) => {
    const formattedDate = moment(date, 'YYYY/DD/MM', true); // Strict parsing
    if (formattedDate.isValid()) {
      // Filter for the same month
      const filtered = payments.filter(item =>
        moment(item.checkin, 'YYYY-MM-DD').isSame(formattedDate, 'month')
      );
      setFilteredPayments(filtered);

      // Calculate total income for the month
      const total = filtered.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
      setTotalIncome(total);
    }
  };  

  const handleDayPress = (day) => {
    const formattedDate = moment(day.dateString).format('YYYY/DD/MM');
    setSelectedDate(formattedDate);
    filterPayments(formattedDate, payments); // Re-filter payments on date selection
  };

  // Handle row press in the table
  const handleRowPress = (date) => {
    const formattedDate = moment(date).format('YYYY/DD/MM');
    setSelectedDate(formattedDate);
  };

  const renderHeader = () => (
    <View>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Monthly Report</Text>

      <Calendar
        onDayPress={handleDayPress}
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
          [moment(selectedDate, 'YYYY/DD/MM').format('YYYY-MM-DD')]: { selected: true, marked: true },
        }}
        style={styles.calendar}
      />

      <Text style={styles.selectedDateText}>
        Selected Date: {selectedDate}
      </Text>
      <Text style={styles.totalIncomeText}>
        Total Monthly Income: P{totalIncome.toFixed(2)}
      </Text>
    </View>
  );

  const renderTableHeader = () => (
    <View style={[styles.tableRow, styles.tableHeader]}>
      <Text style={[styles.tableCell, styles.headerText]}>Name</Text>
      <Text style={[styles.tableCell, styles.headerText]}>Payment</Text>
      <Text style={[styles.tableCell, styles.headerText]}>Check-in</Text>
    </View>
  );

  const renderTableRow = ({ item }) => (
    <TouchableOpacity onPress={() => handleRowPress(item.checkin)} style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.firstname} {item.lastname}</Text>
      <Text style={styles.tableCell}>P{item.amount}</Text>
      <Text style={styles.tableCell}>{moment(item.checkin).format('YYYY/DD/MM')}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={filteredPayments}
      renderItem={renderTableRow}
      keyExtractor={(item) => item.id.toString()} // Ensure the keyExtractor is unique
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={<Text style={styles.emptyText}>No payments found for this date.</Text>}
      contentContainerStyle={styles.container}
    />
  );
};
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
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
  totalIncomeText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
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
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
  },
});

export default MonthlyReport;
