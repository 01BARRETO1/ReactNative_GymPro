// Importamos las herramientas que vamos a usar de React
import React, { createContext, useContext, useState, ReactNode } from "react";

/*
  Definimos cómo será una rutina.
  Es como una plantilla que dice:
  "Toda rutina debe tener estos datos".
*/
export type Routine = {
    id: string;
    name: string;
    muscleGroup: string
    duration: number;
    createdAt: string;
}

/*
  Definimos qué información compartirá el Context.
*/
type RoutineContextType = {
    routines: Routine[];

    addRoutine: (
        routine: Omit<Routine, "id" | 'createdAt'>
    ) => void;

    upDateRoutine: (
        id: string,
        routine: Omit<Routine, "id" | 'createdAt'>
    ) => void;

    deleteRoutine: (
        id: string
    ) => void;
}

/*
  Creamos el Context.

  Empieza como undefined porque todavía
  nadie le ha dado datos.
*/
const RoutineContext = createContext<
    RoutineContextType | undefined
>(undefined);



/*
  Este componente será el encargado
  de compartir información con toda la app.
*/
export function RoutineProvider({
    children,
}: { children: ReactNode }) {

    /*
      Aquí guardamos las rutinas.
      useState crea una variable de estado.
    */
    const [routines, setRoutines] = useState<Routine[]>([
        {
            id: "1",
            name: "Pecho y Triceps",
            muscleGroup: 'Superior',
            duration: 60,
            createdAt: new Date().toLocaleDateString()
        },
    ]);

    /*
      Agregar rutina
    */
    const addRoutine = (
        routine: Omit<Routine, "id" | 'createdAt'>
    ) => {

        const newRoutine = {
            ...routine,

            // Generamos un id único
            id: Date.now().toString(),
            createdAt: new Date().toLocaleDateString()
        };

        /*
          Tomamos todas las rutinas actuales
          y agregamos la nueva al final.
        */
        setRoutines([
            ...routines,
            newRoutine,
        ]);
    };

    /*
      Actualizar rutina
    */
    const upDateRoutine = (
        id: string,
        updatedRoutine: Omit<Routine, "id" | 'createdAt'>
    ) => {

        setRoutines(
            routines.map((r) =>
                r.id === id
                    ? {
                        ...r,
                        ...updatedRoutine
                    }
                    : r
            )
        );
    };

    /*
      Eliminar rutina
    */
    const deleteRoutine = (
        id: string
    ) => {

        setRoutines(
            routines.filter(
                (r) => r.id !== id
            )
        );
    };

    /*
      Compartimos toda la información.
    */
    return (
        <RoutineContext.Provider
            value={{
                routines,
                addRoutine,
                upDateRoutine,
                deleteRoutine,
            }}
        >
            {children}
        </RoutineContext.Provider>
    );
}

/*
  Hook personalizado.

  Nos permite escribir:

  const { routines } = useRoutines();

  en lugar de usar useContext directamente.
*/
export function useRoutines() {

    const context =
        useContext(RoutineContext);

    if (!context) {
        throw new Error(
            "useRoutines debe ser usado dentro de un RoutineProvider"
        );
    }

    return context;
}