import { createDrawerNavigator } from "@react-navigation/drawer";
import SettingsScreen from "../SettingsScreen";
import TabNavigator from "./TabNavigator";
import { Ionicons } from "@expo/vector-icons";


const Drawer = createDrawerNavigator();

import { View, Text, StyleSheet, Button } from 'react-native';

export default function DrawerNavigator() {
  return (



    <Drawer.Navigator initialRouteName="MiEntrenamiento" screenOptions={({route})=> ({
         
            
            drawerIcon: ({focused, color, size})=>{
            let iconName: any = 'List';

            if(route.name === 'Configuration'){
                iconName = focused? 'settings':'settings-outline'
                
            }else if(route.name === 'MiEntrenamiento'){
                iconName = focused? 'diamond':'diamond-outline'
            }
            return <Ionicons name={iconName} size={size} color={color}/>
        },
        drawerActiveTintColor: '#927d21',
        drawerInactiveTintColor: '#d4d4cb',


    })}>

         <Drawer.Screen
            name="MiEntrenamiento"
            component={TabNavigator}
            options={{title:'Mi entrenamiento'}}
        />

        <Drawer.Screen
            name="Configuration"
            component={SettingsScreen}
            options={{title:'Configuración'}}
        />

    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {},
});
