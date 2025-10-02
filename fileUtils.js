

//MANIPULACION DE ARCHIVOS

const fs = require('fs/promises');  //importar el modulo de file system promises para trabajar con archivos de manera asincrona

const FILE_PATH = './tareas.json'; // Ruta del archivo


const guardarTareas = async (tareas) => {
    try {
        await fs.writeFile(FILE_PATH, JSON.stringify(tareas, null, 2)); // Escribo el archivo en la ruta especificada
        console.log('Archivo guardado');
    }
    catch (error) {
        console.error('Error al guardar el archivo', error);
    }
}

const leerTareas = async () => {
    try {
        const data = await fs.readFile(FILE_PATH, 'utf-8'); // Leo el archivo en la ruta especificada
        const tareas = JSON.parse(data); // Convierto el archivo a un objeto
        console.log(tareas);
        return (tareas);
    }
    catch (error) {
        console.error('Error al leer el archivo', error);
    }
}

const agregarTarea = async (tarea) => {
    console.log("Agregando tarea:", tarea);
    //VALIDACIONES
    if (!tarea.titulo || !tarea.completada === undefined) {
        console.error('Faltan datos de la tarea');
        return;
    }
    try {
        const data = await fs.readFile(FILE_PATH, 'utf-8'); // Leo el archivo en la ruta especificada
        const tareas = JSON.parse(data); // Convierto el archivo a un objeto
        const ultimaTarea = tareas.at(-1); // Obtengo la ultima tarea
        const nuevoId = ultimaTarea ? ultimaTarea.id + 1 : 1; // Si no hay tareas, el id sera 1
        const nuevaTarea = { id: nuevoId, ...tarea };
        tareas.push(nuevaTarea); // Agrego la nueva tarea al array
        await guardarTareas(tareas); // Guardo el archivo con la nueva tarea
    }
    catch (error) {
        console.error('Error al agregar la tarea', error);
    }

}

const eliminarTarea = async (id) => {
    try {
        const tareas = await leerTareas(); // Leo el archivo en la ruta especificada
        const idx = tareas.findIndex(tarea => tarea.id === id); // Busco la tarea por id
        if (idx === -1) {
            console.error('Tarea no encontrada');
            return;
        }
        tareas.splice(idx, 1); // Elimino la tarea del array
        await guardarTareas(tareas); // Guardo el archivo sin la tarea eliminada
    } catch (error) {
        console.error('Error al eliminar la tarea', error);
    }
}

const actualizarTarea = async (id, tareaActualizada) => {
    try {
        const tareas = await leerTareas(); // Leo el archivo en la ruta especificada
        const idx = tareas.findIndex(tarea => tarea.id === id); // Busco la tarea por id
        if (idx === -1) {
            console.error('Tarea no encontrada');
            return;
        }
        tareas[idx] = { id, ...tareaActualizada }; // Actualizo la tarea del array
        await guardarTareas(tareas); // Guardo el archivo con la tarea actualizada
    } catch (error) {
        console.error('Error al actualizar la tarea', error);
    }
}


module.exports={
    guardarTareas,
    leerTareas,
    agregarTarea,
    eliminarTarea,
    actualizarTarea,
}