import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importamos las pantallas de tu carpeta screens basándonos en tu estructura de archivos
import EmployeeListScreen from './src/screens/EmployeeListScreen';
import CreateEmployeeScreen from './src/screens/CreateEmployeeScreen';
import EditEmployeeScreen from './src/screens/EditEmployeeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="List"
        screenOptions={{
          headerStyle: { backgroundColor: '#007bff' }, // El azul que se ve en tus capturas
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* Pantalla principal: Lista de empleados */}
        <Stack.Screen 
          name="List" 
          component={EmployeeListScreen} 
          options={{ title: 'Gestión de Empleados' }} 
        />

        {/* Pantalla de registro: El nombre debe ser exacto para que el botón funcione */}
        <Stack.Screen 
          name="CreateEmployee" 
          component={CreateEmployeeScreen} 
          options={{ title: 'Registrar Nuevo Empleado' }} 
        />

        {/* Pantalla de edición */}
        <Stack.Screen 
          name="EditEmployee" 
          component={EditEmployeeScreen} 
          options={{ title: 'Modificar Empleado' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}