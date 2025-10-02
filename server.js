

//Importaciones
const express = require('express');
const tareasFunc = require('./fileUtils.js');  //importo el modulo de funciones

//configuraciones
const app = express();

app.use(express.json()); //middleware para parsear el body de las peticiones

const port = 8080;


//procesos
app.get('/tareas',(req,res)=>{
    const tareas = tareasFunc.leerTareas();
    res.json(tareas);
})

app.post('/tareas',(req,res)=>{
    const nuevaTarea = req.body;
    const tareas = tareasFunc.agregarTarea(nuevaTarea);
    res.json(tareas);
})

app.delete('/tareas/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const tareas = tareasFunc.eliminarTarea(id);
    res.json(tareas);
})



//servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});