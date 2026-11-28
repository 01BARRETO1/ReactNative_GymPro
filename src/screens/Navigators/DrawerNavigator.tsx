import { createDrawerNavigator } from "@react-navigation/drawer";
import SettingsScreen from "../SettingsScreen";
import TabNavigator from "./TabNavigator";



const Drawer = createDrawerNavigator();

import { View, Text, StyleSheet, Button } from 'react-native';

export default function DrawerNavigator() {
  return (



    <Drawer.Navigator initialRouteName="Configuration">

        <Drawer.Screen
            name="Configuration"
            component={SettingsScreen}
            options={{title:'Configuración'}}
        />

        <Drawer.Screen
            name="Mi entrenamiento"
            component={TabNavigator}
            options={{title:'Mi entrenamiento'}}
        />

    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {},
});
