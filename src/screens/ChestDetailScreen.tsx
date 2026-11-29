// useState nos permite guardar información que puede cambiar.
// En este caso, vamos a guardar si la imagen está grande o no.
import { useState } from 'react';

// Importamos los componentes que vamos a usar.
import { View, Image, Pressable, StyleSheet } from 'react-native';

export default function ChestDetailScreen() {
  
  // fullScreen comienza en false.
  // false = imagen normal.
  // true = imagen ocupando toda la pantalla.
  const [fullScreen, setFullScreen] = useState(false);

  return (

    // Pressable detecta cuando el usuario toca la pantalla.
    <Pressable
      style={styles.container}

      // Cada vez que se toca la imagen:
      // si estaba en false pasa a true
      // si estaba en true pasa a false
      onPress={() => setFullScreen(!fullScreen)}
    >

      <Image

        // Ruta de la imagen
        source={require('../assets/img/pecho.png')}

        // Operador ternario:
        // Si fullScreen es true -> usa styles.fullImage
        // Si fullScreen es false -> usa styles.image
        style={fullScreen ? styles.fullImage : styles.image}

        // Mantiene las proporciones de la imagen
        // para que no se deforme
        resizeMode="contain"
      />

    </Pressable>
  );
}

const styles = StyleSheet.create({

  // Contenedor principal
  container: {
    flex: 1, // ocupa toda la pantalla

    // centra verticalmente
    justifyContent: 'center',

    // centra horizontalmente
    alignItems: 'center',

    // opcional: fondo oscuro para que se vea mejor
    backgroundColor: '#fff',
  },

  // Tamaño inicial de la imagen
  image: {
    width: 250,
    height: 250,
  },

  // Tamaño cuando está en modo pantalla completa
  fullImage: {

    // ocupa todo el ancho disponible
    width: '100%',

    // ocupa todo el alto disponible
    height: '100%',
  },
});