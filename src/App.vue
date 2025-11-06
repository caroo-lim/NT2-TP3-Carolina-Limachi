<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <div class="d-flex align-items-center gap-3">
          <router-link class="navbar-brand" to="/">NT2 - TP3</router-link>
          <a
            class="text-info text-decoration-none"
            href="https://github.com/caroo-lim/NT2-TP3-Carolina-Limachi"
            target="_blank"
          >
            github - NT2-TP3-Carolina-Limachi
          </a>
        </div>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" to="/formulario">
                Formulario
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/usuarios">
                Usuarios
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}
</style>
