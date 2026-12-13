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
            {item.muscleGroup}
          </Text>

          <Text style={styles.detail}>
            ⏱️ {item.duration} min
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() =>
              navigation.navigate('detail', { id: item.id })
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
  backgroundColor: '#E5E7EB',
},

  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },

  addButton: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 10,
    borderRadius: 50,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 4,
  },

  card: {
  backgroundColor: '#F8FAFC',

  marginHorizontal: 15,
  marginVertical: 10,
  padding: 18,

  borderRadius: 28,

  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',

  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 10,
  },
  shadowOpacity: 0.12,
  shadowRadius: 20,

  elevation: 10,
},

  infoContainer: {
    flex: 1,
  },

  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 6,
  },

  detail: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 3,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    marginLeft: 14,
    padding: 8,
    borderRadius: 62,
    backgroundColor: 'rgba(255, 255, 255, 0)',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 10,
    color: '#1F2937',
    letterSpacing: 1,
  },
});