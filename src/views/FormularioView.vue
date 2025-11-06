<template>
  <div class="container mt-4">
    <h2>Formulario de Usuario</h2>
    <form @submit.prevent="agregarUsuario">
      <div class="mb-3">
        <label class="form-label">Nombre</label>
        <input
          v-model="nuevoUsuario.nombre"
          type="text"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Edad</label>
        <input
          v-model="nuevoUsuario.edad"
          type="number"
          class="form-control"
          required
          min="18"
          max="120"
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          v-model="nuevoUsuario.email"
          type="email"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Teléfono</label>
        <input
          v-model="nuevoUsuario.telefono"
          type="tel"
          class="form-control"
          required
        />
      </div>

      <button type="submit" class="btn btn-primary">Agregar</button>
    </form>

    <!-- Carteles de error -->
    <div v-if="errores.length" class="alert alert-danger mt-3">
      <ul>
        <li v-for="(error, index) in errores" :key="index">{{ error }}</li>
      </ul>
    </div>

    <hr />

    <h3>Usuarios ingresados</h3>
    <table class="table table-bordered mt-3" v-if="usuarios.length">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Edad</th>
          <th>Email</th>
          <th>Teléfono</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(usuario, index) in usuarios" :key="index">
          <td>{{ usuario.nombre }}</td>
          <td>{{ usuario.edad }}</td>
          <td>{{ usuario.email }}</td>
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
      nuevoUsuario: {
        nombre: "",
        edad: "",
        email: "",
        telefono: "",
      },
      usuarios: [],
      errores: [],
    };
  },
  methods: {
    agregarUsuario() {
      this.errores = [];

      // Validaciones
      if (
        !this.nuevoUsuario.nombre ||
        this.nuevoUsuario.nombre.length < 5 ||
        this.nuevoUsuario.nombre.length > 15
      ) {
        this.errores.push("El nombre debe tener entre 5 y 15 caracteres.");
      }

      if (
        !this.nuevoUsuario.edad ||
        this.nuevoUsuario.edad < 18 ||
        this.nuevoUsuario.edad > 120
      ) {
        this.errores.push("La edad debe estar entre 18 y 120 años.");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.nuevoUsuario.email)) {
        this.errores.push("El email no es válido.");
      }

      if (this.errores.length === 0) {
        axios
          .post(
            "https://690bf51d6ad3beba00f6aed7.mockapi.io/api/v1/usuarios",
            this.nuevoUsuario
          )
          .then((response) => {
            this.usuarios.push(response.data);
            this.nuevoUsuario = {
              nombre: "",
              edad: "",
              email: "",
              telefono: "",
            };
          })
          .catch((error) => {
            console.error("Error al agregar usuario:", error);
          });
      }
    },
  },
};
</script>
