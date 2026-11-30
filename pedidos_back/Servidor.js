const express = require("express");
const cors = require("cors");

const controlador = require("./Controladores/PedidosControlador");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/pedidos", controlador.ObtenerPedidos);
app.post("/pedidos", controlador.CrearPedido);

app.listen(3000, () => {
    console.log("Se esta ejecutando el servidor en http://localhost:3000");
});