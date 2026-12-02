import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Deniz Can</Text>
      <Text style={styles.id}>101591488</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  name: {
    fontSize: 20,
    marginBottom: 8,
  },
  id: {
    fontSize: 18,
  },
});
