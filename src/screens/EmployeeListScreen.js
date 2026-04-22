import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, Button, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getEmployees, deleteEmployee } from '../services/api';
import EmployeeItem from '../components/EmployeeItem';

const EmployeeListScreen = ({ navigation }) => {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const data = await getEmployees();
      if (Array.isArray(data)) {
        setEmployees(data);
      }
    } catch (error) {
      console.error("Error al traer empleados:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchEmployees();
    }, [])
  );

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      fetchEmployees();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Lista de Colaboradores</Text>
        <Button 
          title="REGISTRAR NUEVO" 
          // Asegúrate que este nombre 'CreateEmployee' sea igual al de tu App.js
          onPress={() => navigation.navigate('CreateEmployee')} 
          color="#28a745"
        />
      </View>
      
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <EmployeeItem 
            employee={item} 
            onDelete={handleDelete} 
            onEdit={(emp) => navigation.navigate('EditEmployee', { employee: emp })}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f4' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#ddd' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' }
});

export default EmployeeListScreen;