import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';

const MonthlyReport = () => {
  const router = useRouter();
  const [date, setDate] = useState(new Date());

  const monthlyIncomeData = {
    January: 5000,
    February: 6000,
    March: 7000,
    April: 8000,
    May: 7500,
    June: 9000,
    July: 8500,
    August: 9500,
    September: 7000,
    October: 8000,
    November: 9000,
    December: 10000,
  };

  const selectedMonth = date.toLocaleString('default', { month: 'long' });
  const totalIncome = monthlyIncomeData[selectedMonth] || 0;


  const handleMonthChange = (month) => {
    const newDate = new Date(month.dateString);
    setDate(newDate);
  };

  // This function is for handling day presses, you can keep or remove it based on your needs
  const handleDayPress = (day) => {
    const selectedDate = new Date(day.dateString);
    setDate(selectedDate);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Monthly Report</Text>

      <Calendar
        onDayPress={handleDayPress} // This can be kept for additional functionality
        onMonthChange={handleMonthChange} // Update date when the month changes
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
          [date.toISOString().split('T')[0]]: { selected: true, marked: true },
        }}
        style={styles.calendar}
      />

      <Text style={styles.incomeText}>
        Total Accumulated Income for {selectedMonth}: P{totalIncome}
      </Text>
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
  incomeText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },
  calendar: {
    marginTop: 20,
    borderRadius: 10,
  },
});

export default MonthlyReport;
