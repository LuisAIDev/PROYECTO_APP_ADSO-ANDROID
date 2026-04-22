import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';

const EmployeeForm = ({ onSubmit, buttonTitle }) => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');

  const handleSubmit = () => {
    // Al presionar el botón, enviamos los datos al componente padre
    onSubmit({ name, position });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre del Empleado:</Text>
      <TextInput 
        style={styles.input} 
        value={name} 
        onChangeText={setName} 
        placeholder="Ej. Luis Orlando Guerra" 
        placeholderTextColor="#999"
      />
      
      <Text style={styles.label}>Cargo / Posición:</Text>
      <TextInput 
        style={styles.input} 
        value={position} 
        onChangeText={setPosition} 
        placeholder="Ej. Analista de Software" 
        placeholderTextColor="#999"
      />

      <View style={styles.buttonContainer}>
        <Button 
          title={buttonTitle} 
          onPress={handleSubmit} 
          color="#28a745" 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 10,
    elevation: 3, // Sombra para Android
  },
  label: { 
    fontSize: 16, 
    marginBottom: 5, 
    fontWeight: 'bold',
    color: '#333'
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 12, 
    marginBottom: 20, 
    borderRadius: 8,
    fontSize: 16,
    color: '#000'
  },
  buttonContainer: {
    marginTop: 10,
    borderRadius: 8,
    overflow: 'hidden'
  }
});

export default EmployeeForm;