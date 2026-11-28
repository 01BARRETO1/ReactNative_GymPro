import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChestDetailScreen from './ChestDetailScreen';

export default function RoutineListScreen({navigation}: any) {
  return (
    <SafeAreaView>
        <View style={styles.container}>
      
      <Button
        title='Ver Rutina de Pecho'
        onPress={()=> navigation.navigate('detail')} 
      />
    </View> 
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    
  },
});