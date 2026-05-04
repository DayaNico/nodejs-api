import express from 'express';
//creando el objeto de la app
const app = express();
//definiendo una ruta y estableciendo funciones middleware
app.get('/', (req, res) => {
    res.send("Bienvenidos a mi API con Node JS - Ing Software con IA");
});
//estableciendo el puerto de escucha
app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});