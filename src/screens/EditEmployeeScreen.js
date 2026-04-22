import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { updateEmployee } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';
import MessageBox from '../components/MessageBox';

const EditEmployeeScreen = ({ route, navigation }) => {
  // Recibe los datos del empleado a editar
  const { employee } = route.params; 
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleUpdate = async (updatedData) => {
    try {
      // CORRECCIÓN: Se cambió ._id por .id para ser compatible con JSON Server
      await updateEmployee(employee.id, updatedData);
      
      setMessage({ type: 'success', text: '¡Información actualizada con éxito!' });
      
      // Regresa a la lista automáticamente después de 2 segundos
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
      
    } catch (error) {
      console.error("Error al actualizar:", error);
      setMessage({ type: 'error', text: 'No se pudo actualizar el registro' });
    }
  };

  return (
    <ScrollView>
      {/* Muestra el mensaje de éxito o error */}
      <MessageBox type={message.type} message={message.text} />
      
      <EmployeeForm 
        initialData={employee} 
        onSubmit={handleUpdate} 
        buttonTitle="ACTUALIZAR DATOS" 
      />
    </ScrollView>
  );
};

export default EditEmployeeScreen;