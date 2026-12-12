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

    <SafeAreaView>
      <View style={styles.container} >
        <TouchableOpacity onPress={() => navigation.navigate('AddRoutine')}>
          <Ionicons name="add-circle-outline" size={24} color="Blue" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={routines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <View>
              <Text>
                {item.name}
              </Text>
              <Text>
                {item.muscleGroup}
              </Text>
              <Text>
                {item.duration}
              </Text>
            </View>
            <View>
              <TouchableOpacity onPress={()=> navigation.navigate('Detail', {id: item.id})}>
                  <Fontisto name="eye" size={24} color="red" />
              </TouchableOpacity>
              <TouchableOpacity onPress={()=> navigation.navigate('AddRoutine', {id: item.id})}>
                  <FontAwesome5 name='pencil-alt' size={24} color='#FF9800'/>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>deleteRoutine(item.id)}>
                  <Entypo name="trash" size={24} color="black" />
              </TouchableOpacity>

            </View>
          </View>
        )}
      />


    </SafeAreaView>



  );
}

const styles = StyleSheet.create({
  container: {

  },
});