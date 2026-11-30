const repositorio = require("../Repositorios/Pedidos_Repo");

function ObtenerPedidos() {
    return repositorio.ObtenerPedidos();
}

function CrearPedido(datos) {

    const codigo = datos.codigo;
    const cliente = datos.cliente;
    const categoria = datos.categoria;
    const cantidad = datos.cantidad;
    const precio_unitario = datos.precio_unitario;

    if (codigo[3] !== "-") {
        throw new Error("El código debe tener un guion en la cuarta posición");
    }

    if (repositorio.ObtenerPedido(codigo)) {
        throw new Error("El código de ese producto ya existe");
    }

    const base = cantidad * precio_unitario;

    let total = base;

    if (cantidad > 10) {
        total = total - base * 0.10;
    }

    const primera_letra = categoria.charAt(0).toLowerCase();

    if (["a", "e", "i", "o", "u", "á", "é", "í", "ó", "ú"].includes(primera_letra)) {
        total = total - 15;
    }

    if (total < 0) {
        total = 0;
    }

    total = Number(total.toFixed(2));

    const primeros_caracteres = codigo.slice(0, 3);
    const longitud_cliente = cliente.trim().length;
    const ultimo_digito = String(cantidad).slice(-1);

    const codigo_despacho = primeros_caracteres + longitud_cliente + ultimo_digito;

    const nuevo_pedido = {
        codigo: codigo,
        cliente: cliente,
        categoria: categoria,
        cantidad: cantidad,
        precio_unitario: precio_unitario,
        total: total,
        codigo_despacho: codigo_despacho
    };

    return repositorio.CrearPedido(nuevo_pedido);
}

module.exports = {
    ObtenerPedidos,
    CrearPedido
};