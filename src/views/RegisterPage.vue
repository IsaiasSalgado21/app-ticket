<template>
  <ion-page>
    <ion-content class="ion-padding">

      <h2>Registro</h2>

      <ion-input v-model="name" placeholder="Nombre"></ion-input>
      <ion-input v-model="email" placeholder="Email"></ion-input>
      <ion-input v-model="password" type="password" placeholder="Password"></ion-input>
      <ion-input v-model="password_confirmation" type="password" placeholder="Confirmar Password"></ion-input>

      <ion-button expand="full" @click="handleRegister">
        Registrarse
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
import { register } from '@/services/auth';

const name = ref('');
const email = ref('');
const password = ref('');
const password_confirmation = ref('');

const router = useRouter();

const handleRegister = async () => {
  try {
    await register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value
    });

    alert('Usuario creado');

    router.push('/login');

  } catch (error: any) {
    console.log(error.response?.data);
    alert('Error en registro');
  }
};
</script>