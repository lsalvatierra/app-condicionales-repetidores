import { useState } from "react";
import TareaItem from "./TareItem";

export default function ListaTareas(){
    const [filtro, setFiltro] = useState('todas')
    const tareas = [
        {id: 1, titulo: "Estudiar React", completado: true},
        {id: 2, titulo: "Avanzar Proyecto", completado: false},
        {id: 3, titulo: "Repasar ejercicios de React", completado: false},
        {id: 4, titulo: "Preparar avances de React", completado: true},
        {id: 5, titulo: "Investigar sobre Hooks en React", completado: false},
        {id: 6, titulo: "Reunirse con el grupo de trabajo", completado: true},
        {id: 7, titulo: "Prepararse para el examen", completado: true},
        {id: 8, titulo: "Documentar el proyecto", completado: true},
        {id: 8, titulo: "Investigar más sobre React", completado: false},
        {id: 9, titulo: "Preparar clase", completado: true},
        {id: 10, titulo: "Reunirse con amigos", completado: false}
    ]

    const tareasFiltradas = tareas.filter((tarea) => 
    filtro === 'todas' ? true : 
    filtro === 'completadas' ? tarea.completado : !tarea.completado);

    return (
       <div>
        <h2>Lista de Tareas</h2>
        <div>
            <button onClick={() => setFiltro('todas')}>Todas</button>
            <button onClick={() => setFiltro('completadas')}>Completadas</button>
            <button onClick={() => setFiltro('pendientes')}>Pendientes</button>
        </div>
        {tareasFiltradas.length === 0 ? (<p>No hay tareas por mostrar</p>):
        (
            <ul>
                {tareasFiltradas.map((tarea) =>  (
                    <TareaItem titulo={tarea.titulo}
                    completada={tarea.completado}></TareaItem>
                ))}
            </ul>
        )}
       </div> 
    )

}

