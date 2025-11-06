import { createRouter, createWebHistory } from "vue-router";
import UsuariosView from "../views/UsuariosView.vue";
import FormularioView from "../views/FormularioView.vue";

const routes = [
  { path: "/", redirect: "/formulario" }, // Redirección automática
  { path: "/usuarios", name: "Usuarios", component: UsuariosView },
  { path: "/formulario", name: "Formulario", component: FormularioView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
