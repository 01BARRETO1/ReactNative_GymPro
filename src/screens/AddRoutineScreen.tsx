import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";

import { useRoutines } from "../context/RoutineContext";
import { Ionicons } from "@expo/vector-icons";

export default function AddRoutineScreen({ navigation, route }: any) {

    const { addRoutine, upDateRoutine, routines } = useRoutines();

    const idToEdit = route.params?.id;

    const [name, setName] = useState('');
    const [muscleGroup, setMuscleGroup] = useState('');
    const [duration, setDuration] = useState('');

    useEffect(() => {
        if (idToEdit) {
            const routineFound = routines.find(r => r.id === idToEdit)
            if (routineFound) {
                setName(routineFound.name);
                setMuscleGroup(routineFound.muscleGroup);
                setDuration(routineFound.duration.toString())
            }
        }
    }, [idToEdit, routines])

    const handleSave = () => {
        if (!name || !muscleGroup || !duration) {
            Alert.alert('Error', "Faltan datos requeridos")
            return
        }

        const durationNumber = parseInt(duration);
        if (isNaN(durationNumber) || durationNumber < 0 || durationNumber > 240) {
            Alert.alert('Error', "El tiempo debe ser un numero valido")
            return
        }

        if (idToEdit) {
            upDateRoutine(idToEdit, { name, muscleGroup, duration: durationNumber })
        } else {
            addRoutine({ name, muscleGroup, duration: durationNumber })
        }

        navigation.goBack();
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView>
                <View style={styles.container}>

                    <View style={styles.card}>

                        {/* Icono superior */}
                        <Ionicons
                            name={idToEdit ? "create-outline" : "add-circle-outline"}
                            size={70}
                            color="#2563EB"
                            style={styles.icon}
                        />

                        {/* Título */}
                        <Text style={styles.title}>
                            {idToEdit ? 'Editar Rutina' : 'Nueva Rutina'}
                        </Text>

                        {/* Etiqueta del campo Nombre */}
                        <Text style={styles.label}>Nombre</Text>

                        {/* Input del nombre */}
                        <TextInput
                            style={styles.input}
                            value={name}
                            onChangeText={setName}
                            placeholder="Ej. Pecho y triceps"
                        />

                        {/* Etiqueta del Tiempo */}
                        <Text style={styles.label}>Tiempo</Text>

                        {/* Input del Tiempo */}
                        <TextInput
                            style={styles.input}
                            value={duration}
                            onChangeText={setDuration}
                            keyboardType="numeric"
                            placeholder="Tiempo en minutos"
                        />

                        {/* Etiqueta de Grupo muscular */}
                        <Text style={styles.label}>Grupo muscular</Text>

                        {/* Input de Grupo muscular */}
                        <TextInput
                            style={[styles.input, styles.descriptionInput]}
                            value={muscleGroup}
                            onChangeText={setMuscleGroup}
                            placeholder="Ej. Superior"
                            multiline
                        />

                        {/* Botón Guardar / Actualizar */}
                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleSave}
                        >
                            <Text style={styles.buttonText}>
                                {idToEdit ? 'Actualizar Rutina' : 'Guardar Rutina'}
                            </Text>
                        </TouchableOpacity>

                    </View>

                </View>
            </ScrollView>

        </KeyboardAvoidingView>


    );



}


const styles = StyleSheet.create({

    // Contenedor principal de toda la pantalla
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        padding: 20,
    },

    // Tarjeta blanca principal
    card: {
        backgroundColor: '#FFFFFF',

        borderRadius: 20,

        padding: 20,

        marginTop: 20,

        shadowColor: '#000',

        shadowOffset: {
            width: 0,
            height: 2,
        },

        shadowOpacity: 0.15,

        shadowRadius: 4,

        elevation: 6,
    },

    // Icono superior
    icon: {
        alignSelf: 'center',
        marginBottom: 5,
    },

    // Título principal
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 35,
        color: '#1F2937',
    },

    // Texto de las etiquetas (Nombre, Tiempo, etc.)
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 6,
        marginTop: 12,
    },

    // Estilo general de todos los TextInput
    input: {
        backgroundColor: '#FFFFFF',

        borderWidth: 1,

        borderColor: '#D1D5DB',

        borderRadius: 12,

        paddingHorizontal: 15,

        paddingVertical: 12,

        fontSize: 16,

        marginBottom: 10,
    },

    // Input especial para Grupo muscular
    descriptionInput: {
        minHeight: 100,
        textAlignVertical: 'top', // Hace que el texto empiece arriba en Android
    },

    // Botón principal
    button: {
        backgroundColor: '#2563EB',

        marginTop: 25,

        paddingVertical: 15,

        borderRadius: 12,

        alignItems: 'center',

        elevation: 4,

        shadowColor: '#2564eb62',

        shadowOpacity: 0.3,

        shadowRadius: 5,
    },

    // Texto dentro del botón
    buttonText: {
        color: '#FFFFFF',

        fontSize: 18,

        fontWeight: 'bold',
    },

});