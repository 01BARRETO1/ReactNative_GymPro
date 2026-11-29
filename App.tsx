import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './src/screens/Navigators/DrawerNavigator';
import ChestDetailScreen from './src/screens/ChestDetailScreen';


import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import 'react-native-gesture-handler'

export type RootStackParamList = {
  MainDrawer: undefined,
  detail: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName='MainDrawer'>
          
            <Stack.Screen
                name='MainDrawer'
                component={DrawerNavigator}
                options={{headerShown:false}}
            />

            <Stack.Screen
                name='detail'
                component={ChestDetailScreen}
                options={{title:'Rutina de pecho' , headerShown:true}}
            />
        </Stack.Navigator>
    </NavigationContainer>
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
