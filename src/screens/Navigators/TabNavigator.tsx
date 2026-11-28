import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RoutineListScreen from '../RoutineListScreen';
import ProgressScreen from '../ProgressScreen';
import {Ionicons} from '@expo/vector-icons'

const Tab = createBottomTabNavigator();



export default function TabNavigator() {
  return (
    
    <Tab.Navigator screenOptions={({route})=>({
        headerShown:false,
        tabBarIcon: ({focused, color, size})=>{
            let iconName: any = 'List';

            if(route.name === 'RutinasTab'){
                iconName = focused? 'barbell':'barbell-outline'
            }else if(route.name === 'ProgresoTab'){
                iconName = focused? 'trending-up':'trending-up-outline'
            }
            return <Ionicons name={iconName} size={size} color={color}/>
        },
        tabBarActiveTintColor: '#213092',
        tabBarInactiveTintColor: '#f0f405cd'
    })}>
      <Tab.Screen
            name='RutinasTab'
            component={RoutineListScreen}
            options={{title: 'Rutinas'}}
      />

      <Tab.Screen
            name='ProgresoTab'
            component={ProgressScreen}
            options={{title: 'Progreso'}}
      />

    </Tab.Navigator>
  );
}

