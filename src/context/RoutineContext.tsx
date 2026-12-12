import React, { createContext, useState, useContext, ReactNode } from "react";

export type Routine = {
    id: string;
    name: string;
    muscleGroup: string;
    duration: number;
    createdAt: string;
}

//Diccionario del contexto
type RoutineContextType = {
    routines: Routine[]
    addRoutine: (routine: Omit<Routine, 'id' | 'createdAt'>) => void;
    upDateRoutine: (id: string, routine: Omit<Routine, 'id' | 'createdAt'>) => void;
    deleteRoutine: (id: string) => void;
}

//Pasamos el contexto
const RoutineContext = createContext<RoutineContextType | undefined>(undefined);

//Componente especial que va a compartir información con toda la aplicación mediante Context.
export function RoutineProvider({ children }: { children: ReactNode }) {
    const [routines, setRutinas] = useState<Routine[]>([
        {
            id: '1', name: 'Pecho y Triceps', muscleGroup: 'Superior', duration: 60,
            createdAt: new Date().toLocaleDateString()
        }
    ])

    const addRoutine = (routine: Omit<Routine, 'id' | 'createdAt'>) => {
        const newRoutine = {
            ...routine,
            id: Date.now().toString(),
            createdAt: new Date().toLocaleDateString()
        };

        setRutinas([...routines, newRoutine])
    }


    const upDateRoutine = (id: string, upDateRoutine: Omit<Routine, 'id' | 'createdAt'>) => {
        setRutinas(routines.map(r => r.id === id ? { ...r, ...upDateRoutine } : r))
    }

    const deleteRoutine = (id: string) => {
        setRutinas(routines.filter(r => r.id !== id))
    }

    return (
        <RoutineContext.Provider

            value={{
                routines,
                addRoutine,
                upDateRoutine,
                deleteRoutine
            }}



        >

            {children}

        </RoutineContext.Provider>
    );

}

export function useRoutines(){
    const context = useContext(RoutineContext);
    if(!context) throw new Error('useRoutines debe ser usado dentro de un RoutineProvider')
        return context;
}