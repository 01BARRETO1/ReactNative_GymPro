import { View, Text, StyleSheet } from 'react-native';

export default function ChestDetailScreen() {
  return (
    <View style={styles.container}>
      <Text>Detalles</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});