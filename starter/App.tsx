import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from './src/screens/HomeScreen';
import { DetailScreen } from './src/screens/DetailScreen'; // 1. Importamos la pantalla de detalles

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Panel de Control' }} 
        />
        {/* 2. Registramos la pantalla de detalles */}
        <Stack.Screen 
          name="Details" 
          component={DetailScreen} 
          options={{ title: 'Detalle del Incidente' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}