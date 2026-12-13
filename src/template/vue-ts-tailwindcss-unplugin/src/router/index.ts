import { createRouter, createWebHistory } from "vue-router";
import { handleHotUpdate, routes } from "vue-router/auto-routes";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...routes,
    {
      path: "/:pathMatch(.*)*",
      redirect: "/"
    }
  ]
});

if (import.meta.hot) {
  handleHotUpdate(router);
}

export default router;
