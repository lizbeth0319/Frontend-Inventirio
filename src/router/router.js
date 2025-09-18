import { createRouter, createWebHashHistory } from "vue-router"

import home from "../views/home.vue"
import Login from "../views/login.vue"
import Register from "../views/register.vue"
import Menu from "../views/menu.vue"

const routes = [
    { path: "/", component: home  },
    { path: "/login", component: Login  },
    { path: "/registre", component: Register  },
    { path: "/menu", component: Menu  },
]

export const router = createRouter({ 
    history: createWebHashHistory(),
    routes
})