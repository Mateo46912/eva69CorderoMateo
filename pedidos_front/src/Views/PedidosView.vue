<script setup>
import { ref, onMounted } from "vue";
import { usePedidosStore } from "../stores/PedidosStore";

const store = usePedidosStore();

const codigo = ref("");
const cliente = ref("");
const categoria = ref("");
const cantidad = ref("");
const precio_unitario = ref("");

const mensaje_error = ref("");
const error_listado = ref("");

onMounted(async () => {
  try {
    await store.ObtenerPedidos();
  } catch (error) {
    error_listado.value = error.message;
  }
});

function AbrirDialogo() {
  codigo.value = "";
  cliente.value = "";
  categoria.value = "";
  cantidad.value = "";
  precio_unitario.value = "";
  mensaje_error.value = "";

  document.getElementById("dialog_crearPed").showModal();
}

function CerrarDialogo() {
  document.getElementById("dialog_crearPed").close();
}

async function RegistrarPedido() {
  mensaje_error.value = "";

  const nuevo_pedido = {
    codigo: codigo.value,
    cliente: cliente.value,
    categoria: categoria.value,
    cantidad: Number(cantidad.value),
    precio_unitario: Number(precio_unitario.value),
  };

  try {
    await store.CrearPedido(nuevo_pedido);

    CerrarDialogo();
  } catch (error) {
    mensaje_error.value = error.message;
  }
}
</script>

<template>
  <h1>Pedidos de una distribuidora</h1>

  <button @click="AbrirDialogo">Registrar pedido nuevo</button>

  <p v-if="error_listado" class="error">
    {{ error_listado }}
  </p>

  <div class="lista_pedidos">
    <div v-for="pedido in store.pedidos" :key="pedido.codigo" class="tarjeta" :class="{ destacado: pedido.total > 500 }">
      <h2>{{ pedido.codigo }}</h2>

      <p>Cliente: {{ pedido.cliente }}</p>

      <p>Categoría: {{ pedido.categoria }}</p>

      <p>Cantidad: {{ pedido.cantidad }}</p>

      <p>Precio unitario: ${{ pedido.precio_unitario.toFixed(2) }}</p>

      <p>Total: ${{ pedido.total.toFixed(2) }}</p>

      <p>Código de despacho: {{ pedido.codigo_despacho }}</p>

      <p v-if="pedido.total > 500" class="advertencia">Advertencia: pedido superior a USD 500</p>
    </div>
  </div>

  <dialog id="dialog_crearPed">
    <h2>Registrar pedido</h2>

    <form @submit.prevent="RegistrarPedido">
      <label>Código:</label>

      <input type="text" v-model="codigo" pattern=".{3}-.*" placeholder="PED-123" required />

      <label>Nombre del Cliente:</label>

      <input type="text" v-model="cliente" />

      <label>Categoría:</label>

      <input type="text" v-model="categoria" />

      <label>Cantidad:</label>

      <input type="number" v-model.number="cantidad" min="1" step="1" required />

      <label>Precio unitario:</label>

      <input type="number" v-model.number="precio_unitario" min="0" step="any" required />

      <p v-if="mensaje_error" class="error">
        {{ mensaje_error }}
      </p>

      <button type="submit">Guardar</button>

      <button type="button" @click="CerrarDialogo">Cancelar</button>
    </form>
  </dialog>
</template>


