import { createApp } from 'vue'
import {Quasar , Notify} from 'quasar'
import { router } from './router/router.js'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createPinia } from 'pinia'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'
import App from './App.vue'



const pinia= createPinia()
pinia.use(piniaPluginPersistedstate)
const app = createApp(App)
/* app.use(router); */
app.use(router)
app.use(pinia)
app.use(Quasar,{
    plugins:{
        Notify
    },
})

app.mount('#app')