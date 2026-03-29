<template>
  <ion-page>
    <ion-content class="ion-padding">

      <h2>Login</h2>

      <ion-input v-model="email" placeholder="Email"></ion-input>
      <ion-input v-model="password" type="password" placeholder="Password"></ion-input>

      <ion-button expand="full" @click="handleLogin">
        Iniciar sesión
      </ion-button>

      <ion-button expand="full" fill="clear" @click="goRegister">
        Ir a registro
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonInput,
  IonButton
} from '@ionic/vue';

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '@/services/auth';

const email = ref('');
const password = ref('');

const router = useRouter();

const handleLogin = async () => {
  try {
    const response = await login({
      email: email.value,
      password: password.value
    });

    const token = response.data.token;

    localStorage.setItem('token', token);

    router.push('/home');

  } catch (error: any) {
    console.log(error.response?.data);
    alert('Error en login');
  }
};

const goRegister = () => {
  router.push('/register');
};
</script>