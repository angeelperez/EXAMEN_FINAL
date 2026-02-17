import { createRouter, createWebHistory } from "vue-router"

import Home from "../components/Home.vue"
import Drama from "../components/Drama.vue"
import Comedy from "../components/Comedy.vue"
import Animation from "../components/Animation.vue"
import Action from "../components/Action.vue"
import MovieDetail from "../components/MovieDetail.vue"

const routes = [
  { path: "/", component: Home },
  { path: "/drama", component: Drama },
  { path: "/comedy", component: Comedy },
  { path: "/animation", component: Animation },
  { path: "/action", component: Action },
  { path: "/movie/:id", component: MovieDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
