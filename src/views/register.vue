<template>
    <div id="Contenedor" class="flex flex-center q-pa-md">
        <q-card class="q-pa-xl shadow-10" style="max-width: 400px; width: 100%; border-radius: 20px;">

            <q-card-section class="text-center">
                <q-avatar size="80px" class="bg-primary text-white shadow-5">
                    <q-icon name="storefront" size="48px" />
                </q-avatar>
                <div class="text-h5 text-primary q-mt-md" style=" font-weight: bold;font-size:2.5em">Marketplace</div>
            </q-card-section>

            <q-form @submit.prevent="onSubmit" @reset="onReset" class="q-gutter-md q-mt-lg">
                <!--  document, name, email, password  -->
                <q-input outlined dense rounded v-model="document" label="Documento *"  hint="Escribe tu documento"
                    autocomplete="Document":rules="[
                        val => val.length <= 10 || 'Please use maximum 10 characters']">
                    <template v-slot:prepend>
                        <q-icon name="email" color="primary" />
                    </template>
                </q-input>
                
                <q-input outlined dense rounded v-model="name"  label="Full name" hint="Escribe tu nombre " autocomplete="name">
                        <template v-slot:prepend>
                            <q-icon name="email" color="primary" />
                        </template> 
                    </q-input>

                <q-input outlined dense rounded v-model="email" label="Correo *" hint="Escribe tu Correo"
                    autocomplete="username" :rules="[
                        val => val && val.length > 0 || 'Por favor escribe Correo',
                        val => /.+@.+\..+/.test(val) || 'Correo no válido'
                    ]">
                    <template v-slot:prepend>
                        <q-icon name="email" color="primary" />
                    </template>
                </q-input>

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

                <div class="row q-gutter-sm q-mt-md">
                    <q-btn label="regitrar" type="submit" color="primary" class="full-width" rounded
                        :disable="loading" />
                </div>
            </q-form>
        </q-card>
    </div>


</template>

<script setup>
import { computed } from 'vue'
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
const isValid = computed(() => model.value.length <= 10) // para document

// document, name, email, password//
import { UseLoginStore } from '../stores/LoginStore.js' //token 
import { postData } from '../services/api_Clients.js'

const $q = useQuasar()
const router = useRouter()


const err = ref('')
const loading = ref(false) 

const document = ref('')
const name = ref('') 
const email = ref('')
const password = ref('')
console.log(err)
function onSubmit() {
    registro()
}

/* function onReset() {
    document.value = ''
    name.value = ''
    email.value =''
    password.value = ''
} */

//funcion registro
async function registro(){
    err.value=''
    loading.value= true
    
    try { 
        const res =await postData('/user/create',{
            document:document.value,
            name:name.value,
            email:email.value,
            password:password.value
        })
        console.log({
            document:document.value,
            name:name.value,
            email:email.value,
            password:password.value
        })
        $q.notify({
            type:'positive',
            message:'Usuario creado con exito'
        })

        router.push('/login')
    } catch (error) {
        err.value=error.response?.data?.msg || 'error al crear usuarip'
        $q.notify({
            type:'negative',
            message:err.value
        })
    }finally{
        loading.value=false
    }
}
</script>

<style scoped>
#Contenedor {
    width: 100%;
    min-height: 100vh;
    background: linear-gradient(135deg, #e3f2fd, #ffffff);
}
</style>