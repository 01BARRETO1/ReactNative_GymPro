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

      <Text style={styles.header} >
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
  backgroundColor: '#F8FAFC',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
},

 card: {
  width: '100%',
  backgroundColor: '#FFFFFF',

  borderRadius: 30,
  padding: 25,

  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 15,
  },
  shadowOpacity: 0.12,
  shadowRadius: 24,

  elevation: 12,
},

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  name: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
  },

  price: {
    fontSize: 22,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: '#D1D5DB',
    marginVertical: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#9CA3AF',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  description: {
    fontSize: 17,
    color: '#374151',
    lineHeight: 25,
  },

  date: {
    fontSize: 16,
    color: '#6B7280',
  },
});