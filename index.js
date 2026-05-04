import express from 'express';
import fs from 'fs';

//creando el objeto de la app
const app = express();

//Función para la lectura de datos tipo Json 
const readData = () => {
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch (error) {
        console.log(error);
    }   
};
//Función para la escritura de datos
const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json",JSON.stringify(data));
    } catch (error) {
        console.log(error);
    }
};

//definiendo una ruta y estableciendo funciones middleware
app.get('/', (req, res) => {
    res.send("Bienvenidos a mi API con Node JS - Ing Software con IA");
});

//Endpoint para mostrar los datos
app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books);
});

//estableciendo el puerto de escucha
app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});