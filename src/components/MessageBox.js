import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MessageBox = ({ type, message }) => {
  if (!message) return null; // Si no hay mensaje, no dibuja nada [cite: 154]

  return (
    <View style={[styles.container, type === 'success' ? styles.success : styles.error]}>
      <Text style={type === 'success' ? styles.successText : styles.errorText}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, borderRadius: 8, marginVertical: 10 },
  success: { backgroundColor: '#dcfce7' },
  error: { backgroundColor: '#fee2e2' },
  successText: { color: '#166534', fontWeight: 'bold', textAlign: 'center' },
  errorText: { color: '#991b1b', fontWeight: 'bold', textAlign: 'center' },
});

export default MessageBox;