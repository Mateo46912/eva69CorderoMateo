
const servicio = require("../Servicios/PedidosServicio");

function ObtenerPedidos(req, res) {
    try {
        const pedidos = servicio.ObtenerPedidos();

        res.status(200).json(pedidos);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
}

function CrearPedido(req, res) {
    try {
        const pedido = servicio.CrearPedido(req.body);

        res.status(201).json(pedido);

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
}

module.exports = {
    ObtenerPedidos,
    CrearPedido
};
