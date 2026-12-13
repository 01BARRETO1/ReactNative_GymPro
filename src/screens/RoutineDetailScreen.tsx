import { View, Text, StyleSheet } from 'react-native';
import { useRoutines } from '../context/RoutineContext';

export default function DetailScreen({route}:any) {

  const idToView = route.params?.id;
  const {routines} = useRoutines();

  const routine = routines.find(r=> r.id === idToView);

  if(!routine) return <Text>Rutina no encontrada</Text>



  return (
  <View style={styles.container}>
    <View style={styles.card}>
      <Text style={styles.header}>
         💪 Rutina
      </Text>

      <Text style={styles.name}>
        {routine.name}
      </Text>

      <Text style={styles.price}>
        {routine.muscleGroup}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.label}>Tiempo estimado</Text>
      <Text style={styles.description}>
        {routine.duration} minutos
      </Text>

      <View style={styles.divider} />

      <Text style={styles.label}>Fecha de creación</Text>
      <Text style={styles.date}>
        {routine.createdAt}
      </Text>
    </View>
  </View>
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,

    elevation: 8,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111827',
    marginBottom: 25,
  },

  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
  },

  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a38b16',
    textAlign: 'center',
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6B7280',
    marginBottom: 8,
  },

  description: {
    fontSize: 17,
    color: '#111827',
    lineHeight: 25,
  },

  date: {
    fontSize: 16,
    color: '#374151',
  },
});