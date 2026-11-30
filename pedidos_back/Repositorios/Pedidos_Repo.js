const db = require("../Base_De_Datos/conexion");

function ObtenerPedidos() {
    const consulta = db.prepare(`
        SELECT * FROM PEDIDOS
        ORDER BY codigo DESC
    `);

    return consulta.all();
}

function ObtenerPedidoPorCodigo(codigo) {
    const consulta = db.prepare(`
        SELECT * FROM PEDIDOS
        WHERE codigo = ?
    `);

    return consulta.get(codigo);
}

function CrearPedido(pedido) {
    const consulta = db.prepare(`
        INSERT INTO PEDIDOS (
            codigo,
            cliente,
            categoria,
            cantidad,
            precio_unitario,
            total,
            codigo_despacho
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    consulta.run(
        pedido.codigo,
        pedido.cliente,
        pedido.categoria,
        pedido.cantidad,
        pedido.precio_unitario,
        pedido.total,
        pedido.codigo_despacho
    );

    return ObtenerPedido(pedido.codigo);
}

module.exports = {
    ObtenerPedidos,
    ObtenerPedidoPorCodigo,
    CrearPedido
};

