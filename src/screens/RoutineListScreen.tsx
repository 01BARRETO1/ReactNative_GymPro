import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChestDetailScreen from './ChestDetailScreen';

export default function RoutineListScreen({navigation}: any) {
  return (
    
    
        <View style={styles.container} >
      
      <Button
        title='Ver Rutina de Pecho'
        onPress={()=> navigation.navigate('detail')} 
      />

      <Button
        title='Comenzar rutina'
        onPress={()=> Alert.alert('Exito!!','Has iniciado la rutina')}
      />
    </View> 
    
    
  );
}

const styles = StyleSheet.create({
  container: {
    
  },
});