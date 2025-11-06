<template>
  <div class="container mt-4">
    <h2>Usuarios desde MockAPI</h2>
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Teléfono</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="usuario in usuarios" :key="usuario.id">
          <td>{{ usuario.Nombre }}</td>
          <td>{{ usuario.Email }}</td>
          <td>{{ usuario.telefono }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      usuarios: [],
    };
  },
  mounted() {
    axios
      .get("https://690bf51d6ad3beba00f6aed7.mockapi.io/api/v1/usuarios")
      .then((response) => {
        this.usuarios = response.data;
      })
      .catch((error) => {
        console.error("Error al obtener usuarios:", error);
      });
  },
};
</script>
