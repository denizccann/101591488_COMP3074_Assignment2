import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(null);
  const [overtimePay, setOvertimePay] = useState(null);
  const [totalPay, setTotalPay] = useState(null);
  const [tax, setTax] = useState(null);
  const [error, setError] = useState('');

  function calculate() {
    const h = parseFloat(hours);
    const r = parseFloat(rate);
    const t = parseFloat(taxRate);

    if (isNaN(h) || isNaN(r) || isNaN(t) || h < 0 || r < 0 || t < 0) {
      setError('Please enter valid numbers.');
      setPay(null);
      setOvertimePay(null);
      setTotalPay(null);
      setTax(null);
      return;
    }

    setError('');

    let regularPay;
    let overtime;
    if (h <= 40) {
      regularPay = h * r;
      overtime = 0;
    } else {
      regularPay = 40 * r;
      overtime = (h - 40) * r * 1.5;
    }

    const total = regularPay + overtime;
    const taxAmount = regularPay * t;

    setPay(regularPay);
    setOvertimePay(overtime);
    setTotalPay(total);
    setTax(taxAmount);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Number of hours worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        keyboardType="numeric"
        placeholder="e.g. 45"
      />

      <Text style={styles.label}>Hourly rate</Text>
      <TextInput
        style={styles.input}
        value={rate}
        onChangeText={setRate}
        keyboardType="numeric"
        placeholder="e.g. 20"
      />

      <Text style={styles.label}>Tax rate (e.g. 0.20)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        keyboardType="numeric"
        placeholder="e.g. 0.20"
      />

      <Pressable style={styles.button} onPress={calculate}>
        <Text style={styles.buttonText}>Calculate</Text>
      </Pressable>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {totalPay !== null && (
        <View style={styles.results}>
          <Text style={styles.resultText}>Pay: ${pay.toFixed(2)}</Text>
          <Text style={styles.resultText}>Overtime pay: ${overtimePay.toFixed(2)}</Text>
          <Text style={styles.resultText}>Total pay: ${totalPay.toFixed(2)}</Text>
          <Text style={styles.resultText}>Tax: ${tax.toFixed(2)}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999999',
    borderRadius: 4,
    padding: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0066cc',
    padding: 12,
    borderRadius: 4,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  error: {
    color: '#b00020',
    marginTop: 12,
    fontSize: 15,
  },
  results: {
    marginTop: 24,
  },
  resultText: {
    fontSize: 17,
    marginBottom: 6,
  },
});
