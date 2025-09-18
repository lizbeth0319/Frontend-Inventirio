<template>
    <div id="Contenedor" class="flex flex-center q-pa-md">

        <!-- Tarjeta del formulario -->
        <q-card class="q-pa-xl shadow-10" style="max-width: 400px; width: 100%; border-radius: 20px;">

            <!-- Header con ícono -->
            <q-card-section class="text-center">
                <q-avatar size="80px" class="bg-primary text-white shadow-5">
                    <q-icon name="storefront" size="48px" />
                </q-avatar>
                <div class="text-h5 text-primary q-mt-md" style=" font-weight: bold;font-size:2.5em">Marketplace</div>
            </q-card-section>

            <!-- Formulario -->
            <q-form @submit.prevent="onSubmit" @reset="onReset" class="q-gutter-md q-mt-lg">

                <!-- Campo de correo -->
                <q-input outlined dense rounded v-model="name" label="Correo *" hint="Escribe tu Correo"
                    autocomplete="username" :rules="[
                        val => val && val.length > 0 || 'Por favor escribe Correo',
                        val => /.+@.+\..+/.test(val) || 'Correo no válido'
                    ]">
                    <template v-slot:prepend>
                        <q-icon name="email" color="primary" />
                    </template>
                </q-input>

                <!-- Campo de contraseña -->
                <q-input outlined dense rounded v-model="password" :type="isPwd ? 'password' : 'text'"
                    label="Contraseña *" hint="Escribe tu Contraseña" autocomplete="current-password" :rules="[
                        val => val !== null && val !== '' || 'Por favor escribe tu contraseña',
                        val => val.length >= 6 || 'La contraseña debe tener al menos 6 caracteres'
                    ]">
                    <template v-slot:prepend>
                        <q-icon name="lock" color="primary" />
                    </template>
                    <template v-slot:append>
                        <q-icon :name="isPwd ? 'visibility_off' : 'visibility'" class="cursor-pointer"
                            @click="isPwd = !isPwd" />
                    </template>
                </q-input>

                <!-- Botones -->
                <div class="row q-gutter-sm q-mt-md">
                    <q-btn label="Ingresar" type="submit" color="primary" class="full-width" rounded
                        :disable="loading" />
                </div>
                <div class="row justify-center">
                    <q-btn label="Crear Cuenta" flat color="primary" @click="crearCuenta" class="q-mt-sm" />
                </div>

            </q-form>
        </q-card>

        <!-- Overlay de carga pantalla completa -->
        <div v-if="loading" class="fullscreen bg-black bg-opacity-75 text-white flex flex-center z-max">
            <div class="column items-center">
                <q-circular-progress indeterminate size="60px" :thickness="0.2" color="orange" track-color="grey-8" />
                <div class="q-mt-md text-h6">Cargando...</div>
            </div>
        </div>

    </div>
</template>

<script setup>
// 🔁 Importar utilidades
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'

// 🗂 Lógica de estado y API (ajusta las rutas si son distintas)
import { UseLoginStore } from '../stores/LoginStore.js' //token 
import { postData } from '../services/api_Clients.js'//funciones para llamadas a API 

// 🔧 Instancias
const $q = useQuasar()//muestre en pantalla
const router = useRouter()
const LoginStore = UseLoginStore()

// 📦 Variables reactivas del formulario
const name = ref('')
const password = ref('')
const isPwd = ref(true)  // Para mostrar u ocultar contraseña
const err = ref('')
const loading = ref(false) // Controla si se muestra el loader

// 📤 Función que se llama al enviar el formulario
function onSubmit() {
    login() // Llama a la función de login
}

// 🔄 Restablecer el formulario
function onReset() {
    name.value = ''
    password.value = ''
    isPwd.value = true
    err.value = ''
}

// ✅ Función que realiza el login con la API
async function login() {
    err.value = ''
    loading.value = true // Mostrar loader

    try {
        const res = await postData('/user/login', {
            email: name.value,
            password: password.value
        })

        // Guardar token en el store (si tienes auth)
        LoginStore.setToken(res.token)

        // Mostrar notificación de éxito
        $q.notify({
            color: 'green-4',
            textColor: 'white',
            icon: 'cloud_done',
            message: 'Login exitoso',
            position: top
        })

        // Redirigir al dashboard o productos
        router.push('/menu')

    } catch (error) {
        "err".value = error.response?.data?.msg || 'Error al iniciar sesión'
        $q.notify({
            color: 'red-5',
            textColor: 'white',
            icon: 'error',
            message: err.value
        })
    } finally {
        // Ocultar loader pase lo que pase
        loading.value = false
    }
}

// 🆕 Crear cuenta (proximamente)
function crearCuenta() {
    router.push('/registre')
}
</script>

<style scoped>
#Contenedor {
    width: 100%;
    min-height: 100vh;
    background: linear-gradient(135deg, #e3f2fd, #ffffff);
}
</style>
<!-- <template>
    <div>
        <div class="login-container ">
            <input type="text" placeholder="Username" v-model="username"/>
            <input type="password" placeholder="Password" v-model="password" />
            <button @click="login">Login</button>
        </div>
    </div>

</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const username = ref('');
const password = ref('');

function login(){
    axios.post('')
}
</script>

<style scoped></style>
 -->