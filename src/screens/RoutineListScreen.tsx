import React from 'react';
import { View, Text, StyleSheet, Button, Alert, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChestDetailScreen from './ChestDetailScreen';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
import {Fontisto} from '@expo/vector-icons';
import {Entypo} from '@expo/vector-icons';
import { useRoutines } from '../context/RoutineContext';

export default function RoutineListScreen({ navigation }: any) {

  const { routines, deleteRoutine } = useRoutines();
  return (

    <SafeAreaView style={styles.safeArea}>
  <View style={styles.header}>
    <TouchableOpacity
      style={styles.addButton}
      onPress={() => navigation.navigate('AddRoutine')}>
      <Ionicons name="add-circle-outline" size={32} color="#2563EB" />
    </TouchableOpacity>
  </View>

  <FlatList
    data={routines}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <View style={styles.card}>

        <View style={styles.infoContainer}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.detail}>
            💪 {item.muscleGroup}
          </Text>

          <Text style={styles.detail}>
            ⏱️ {item.duration} min
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() =>
              navigation.navigate('Detail', { id: item.id })
            }>
            <Fontisto name="eye" size={22} color="#3B82F6" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={() =>
              navigation.navigate('AddRoutine', { id: item.id })
            }>
            <FontAwesome5
              name="pencil-alt"
              size={20}
              color="#F59E0B"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => deleteRoutine(item.id)}>
            <Entypo
              name="trash"
              size={22}
              color="#EF4444"
            />
          </TouchableOpacity>
        </View>

      </View>
    )}
  />
</SafeAreaView>



  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  addButton: {
    backgroundColor: '#DBEAFE',
    padding: 8,
    borderRadius: 50,
  },

  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 15,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  infoContainer: {
    flex: 1,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 5,
  },

  detail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    marginLeft: 12,
    padding: 6,
  },
});