import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './src/screens/Navigators/DrawerNavigator';
import ChestDetailScreen from './src/screens/ChestDetailScreen';


import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import 'react-native-gesture-handler'

import { RoutineProvider } from './src/context/RoutineContext';
import RoutineDetailScreen from './src/screens/RoutineDetailScreen'
import AddRoutineScreen from './src/screens/AddRoutineScreen';

export type RootStackParamList = {
  MainDrawer: undefined,
  detail: undefined
  AddRoutine:{id?: String | undefined};
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <RoutineProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='MainDrawer'>

          <Stack.Screen
            name='MainDrawer'
            component={DrawerNavigator}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name='detail'
            component={RoutineDetailScreen}
            options={{ title: 'Detalles', headerShown: true }}
          />

          <Stack.Screen
          name='AddRoutine'
          component={AddRoutineScreen}
          options={({route})=>({
            title: route.params?.id ? 'Editar Rutina':'Nueva Rutina'
          })}
          /> 
        </Stack.Navigator>
      </NavigationContainer>
    </RoutineProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#840d0d',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
