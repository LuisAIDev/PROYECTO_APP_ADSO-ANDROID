import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { createEmployee } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';
import MessageBox from '../components/MessageBox';

const CreateEmployeeScreen = ({ navigation }) => {
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleCreate = async (employee) => {
    // Validación de campos obligatorios
    if (!employee.name || !employee.position) {
      setMessage({ type: 'error', text: 'Por favor llena los campos obligatorios' });
      return;
    }

    try {
      await createEmployee(employee);
      setMessage({ type: 'success', text: '¡Empleado creado con éxito!' });
      
      // Regresa a la lista después de 2 segundos para que el usuario vea el mensaje
      setTimeout(() => navigation.goBack(), 2000); 
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al conectar con el servidor' });
    }
  };

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
      <MessageBox type={message.type} message={message.text} />
      <EmployeeForm 
        onSubmit={handleCreate} 
        buttonTitle="Guardar Empleado" 
      />
    </ScrollView>
  );
};

export default CreateEmployeeScreen;