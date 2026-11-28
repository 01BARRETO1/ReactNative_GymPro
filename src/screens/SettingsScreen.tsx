import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
export default function SettingsScreen() {
  return (
    <SafeAreaView>
        <View style={styles.container}>
      <Text>Configuración</Text>
    </View>
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    
  },
});