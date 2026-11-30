import { defineStore } from "pinia";
import { ref } from "vue";

export const usePedidosStore = defineStore("pedidosAPI", () => {

    const pedidos = ref([]);

    async function ObtenerPedidos() {

        const respuesta = await fetch("http://localhost:3000/pedidos");

        if (!respuesta.ok) {
            throw new Error("Error al obtener los pedidos");
        }

        pedidos.value = await respuesta.json();
    }

    async function CrearPedido(nuevo_pedido) {

        const respuesta = await fetch("http://localhost:3000/pedidos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevo_pedido)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }

        await ObtenerPedidos();

        return resultado;
    }

    return {
        pedidos,
        ObtenerPedidos,
        CrearPedido
    };
});


