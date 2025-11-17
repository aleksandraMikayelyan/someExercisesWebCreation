import React, { useState } from 'react';
import { View, Text, Pressable, FlatList, TextInput } from 'react-native';
import styles from '../style/styles.js';

export default function ListaTareas() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  const agregarTarea = () => {
    if (nuevaTarea.trim() === '') return; // Corrección: no agregar si está vacío
    setTareas([...tareas, { key: Date.now().toString(), text: nuevaTarea, completada: false }]);
    setNuevaTarea('');
  };

  const marcarCompletada = (key) => {
    setTareas(tareas.map(tarea => {
      if (tarea.key === key) {
        return { ...tarea, completada: !tarea.completada };
      }
      return tarea;
    }));
  };

  const eliminarTarea = (key) => {
    setTareas(tareas.filter(tarea => tarea.key !== key));
  };

  const renderTarea = ({ item }) => (
    <View style={styles.tareaContainer}>
      <Text style={[styles.tareaText, item.completada && styles.tareaCompletada]}>
        {item.text}
      </Text>
      <View style={styles.botonesContainer}>
        <Pressable style={styles.button} onPress={() => marcarCompletada(item.key)}>
          <Text style={styles.buttonText}>
            {item.completada ? 'Desmarcar' : 'Completar'}
          </Text>
        </Pressable>
        <Pressable style={[styles.button, styles.eliminarButton]} onPress={() => eliminarTarea(item.key)}>
          <Text style={styles.buttonText}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nueva tarea"
          value={nuevaTarea}
          onChangeText={setNuevaTarea}
        />
        <Pressable style={styles.button} onPress={agregarTarea}>
          <Text style={styles.buttonText}>Agregar Tarea</Text>
        </Pressable>
        </View>
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.key}
        renderItem={renderTarea}
      />
    </View>
  );
}