import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';
import Constants from 'expo-constants';

const MonthlyReport = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(moment(new Date()).format('YYYY-MM-DD')); // Default to current date (YYYY-MM-DD format)
  const [payments, setPayments] = useState([]); // State to hold payment data
  const [filteredPayments, setFilteredPayments] = useState([]); // State to hold filtered payments
  const [totalIncome, setTotalIncome] = useState(0); // State to hold total monthly income
  const [dailyIncome, setDailyIncome] = useState(0); // State to hold total daily income
  const { apiUrl } = Constants.expoConfig.extra;

  useEffect(() => {
    // Fetch payments from the server
    const fetchPayments = async () => {
      try {
        const response = await fetch(`${apiUrl}/mvcapp/requestresponse`); // Update to your correct endpoint
        const data = await response.json();
        setPayments(data);
        // Filter payments for the initial selected month
        filterPayments(selectedDate, data);
        calculateDailyIncome(data, selectedDate); // Compute daily income on initial load
      } catch (error) {
        console.error('Error fetching payments:', error);
      }
    };

    fetchPayments();
  }, []);

  const handleGenerateReport = async () => {
    try {
      const response = await fetch(`${apiUrl}/mvcapp/requestresponse`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error('Failed to fetch booking data');
      }
  
      const filteredPayments = data.filter(item => item.status === 'Accepted');
      const csvData = createCSV(filteredPayments);
  
      // Debug: Log the CSV data
      console.log(csvData);  // Check if this outputs a valid CSV string
  
      const emailResponse = await fetch(`${apiUrl}/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: 'a.amparogamers@gmail.com',
          subject: 'Monthly Report',
          text: 'Please find the attached monthly report.',
          attachment: csvData,  // Send the CSV content
        }),
      });
  
      const emailResult = await emailResponse.json();
      if (emailResponse.ok) {
        alert('Report sent successfully!');
      } else {
        alert('Failed to send report: ' + emailResult.error);
      }
    } catch (error) {
      console.error('Error generating or sending the report:', error);
      alert('Error generating the report.');
    }
  };
  
  
  // Function to generate CSV from filtered payments
  const createCSV = (payments) => {
    const header = ['Name', 'Payment', 'Check-in'];
    const rows = payments.map(item => [
      `${item.firstname} ${item.lastname}`,
      `P${item.amount}`,
      moment(item.checkin).format('YYYY-MM-DD'),
    ]);
  
    // Combine header and rows into CSV format
    const csvRows = [header, ...rows].map(row => row.join(',')).join('\n');
    return csvRows;
  };
  
  



  // Filter payments based on the selected month and year, and calculate total monthly income
  const filterPayments = (date, payments) => {
    const formattedDate = moment(date, 'YYYY-MM-DD', true); // Strict parsing
    if (formattedDate.isValid()) {
      // Filter only accepted payments for the selected month
      const filtered = payments.filter(item =>
        item.status === 'Accepted' &&
        moment(item.checkin, 'YYYY-MM-DD').isSame(formattedDate, 'month') // Match month and year
      );
      setFilteredPayments(filtered);
  
      // Calculate total income for the selected month
      const total = filtered.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
      setTotalIncome(total);
    }
  };
  

  // Calculate daily income for the selected date
  const calculateDailyIncome = (payments, selectedDate) => {
    const today = moment(selectedDate, 'YYYY-MM-DD').format('YYYY-MM-DD');
    const daily = payments
      .filter(item => item.status === 'Accepted' && moment(item.checkin).isSame(today, 'day')) // Filter by day and status
      .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
    setDailyIncome(daily);
  };
  

  // Handle when the admin selects a day on the calendar
  const handleDayPress = (day) => {
    const formattedDate = moment(day.dateString).format('YYYY-MM-DD');
    setSelectedDate(formattedDate);
    filterPayments(formattedDate, payments); // Re-filter payments when a new date is selected
    calculateDailyIncome(payments, formattedDate); // Recalculate daily income for the selected date
  };


  // Handle the calendar header rendering
const renderHeader = () => (
  <View>
    <TouchableOpacity onPress={() => router.push("/admintabs/admindashb")} style={styles.backButton}>
      <Text style={styles.backButtonText}>Back</Text>
    </TouchableOpacity>
    <Text style={styles.title}>Monthly Report</Text>

    <Calendar
      onDayPress={handleDayPress}
      theme={{
        backgroundColor: 'white',
        calendarBackground: 'white',
        textSectionTitleColor: 'black',
        selectedDayBackgroundColor: 'lightblue', // Softer blue for selected day
        selectedDayTextColor: 'white',
        todayTextColor: 'red',
        dayTextColor: 'black',
        textDisabledColor: '#d9e1e8',
        arrowColor: 'black',
        monthTextColor: 'black',
        indicatorColor: 'blue',
      }}
      markedDates={{
        [moment(selectedDate, 'YYYY-MM-DD').format('YYYY-MM-DD')]: { selected: true, marked: true, selectedColor: 'lightblue' }, // Softer color for selected day
        ...filteredPayments.reduce((acc, item) => {
          const checkinDate = moment(item.checkin).format('YYYY-MM-DD');
          acc[checkinDate] = { selected: true, marked: true, selectedColor: '#d3d3d3' }; // Softer gray for check-in dates
          return acc;
        }, {}),
      }}
      style={styles.calendar}
    />

    {/* UI Box for Monthly Income */}
    <View style={styles.infoBox}>
      <Text style={styles.totalIncomeText}>
        Total Monthly Income: P{totalIncome.toFixed(2)}
      </Text>
    </View>

    {/* UI Box for Income Today */}
    <View style={styles.infoBox}>
      <Text style={styles.totalIncomeText}>
        Income Today: P{dailyIncome.toFixed(2)}
      </Text>
    </View>

    {/* Conditional Rendering for No Bookings in the Month */}
    {filteredPayments.length === 0 && (
      <Text style={styles.noBookingsText}>No bookings for this month</Text>
    )}
   <TouchableOpacity style={styles.generateReportButton} onPress={handleGenerateReport}>
  <Text style={styles.generateReportButtonText}>Generate Report</Text>
    </TouchableOpacity>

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
      <Text style={styles.tableCell}>{moment(item.checkin).format('YYYY-MM-DD')}</Text>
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
  infoBox: {
    marginTop: 10,
    padding: 15,
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },
  totalIncomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
  },
  tableRow: {
    flexDirection: 'row',
    borderWidth: 1, // Add this to make the borders visible
    borderColor: '#ccc', // Choose a visible border color (e.g., gray)
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#fff', // Optional: gives a cleaner look to the table rows
  },
  tableCell: {
    flex: 1,
    textAlign: 'center',
    borderRightWidth: 1, // Add vertical lines between cells
    borderColor: '#ccc', // Same border color as row
    paddingHorizontal: 5, // Adds some space inside cells
  },
  headerText: {
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
  },
  noBookingsText: {
    textAlign: 'center',
    fontSize: 18,
    color: 'gray',
    marginTop: 20,
    fontStyle: 'italic',
  },
  generateReportButton: {
    marginTop: 10,
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#28a745',  // Green button
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateReportButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MonthlyReport;
