import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text , View } from 'react-native';
import styles from './style/styles.js';

import ListaTareas  from './app/ListaTareas.js';  

export default function App() {
  return (
    <View style={styles.container}>
      <ListaTareas /> 
      <Text>Inicio de navegación</Text>
      <StatusBar style="auto" />
    </View>
  );
}




