<template>
  <ion-page>
    <ion-content class="ion-padding">

      <h2>Bienvenido</h2>

      <p v-if="user">Usuario: {{ user.email }}</p>

      <ion-button @click="logout">
        Cerrar sesión
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonButton
} from '@ionic/vue';

import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getUser } from '@/services/auth';

const user = ref<any>(null);
const router = useRouter();

onMounted(async () => {
  try {
    const res = await getUser();
    user.value = res.data;
  } catch (error) {
    router.push('/login');
  }
});

const logout = () => {
  localStorage.removeItem('token');
  router.push('/login');
};
</script>