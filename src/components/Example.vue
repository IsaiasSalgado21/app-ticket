<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" href="/home">
          <ion-icon :icon="home" />
          <ion-label>Inicio</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="calendar" href="/calendar">
          <ion-icon :icon="calendar" />
          <ion-label>calendario</ion-label>
        </ion-tab-button>

    <ion-tab-button tab="agenda" href="/agenda">
          <ion-icon :icon="library" />
          <ion-label>Agenda</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="ticket" href="/ticket">
          <ion-icon :icon="ticket" />
          <ion-label>Ticket</ion-label>
        </ion-tab-button>
        
        <ion-tab-button tab="search" href="/search">
          <ion-icon :icon="search" />
          <ion-label>Search</ion-label>
        </ion-tab-button>
        </ion-tab-bar>

        
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
  import { IonPage, IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonLabel, IonIcon } from '@ionic/vue';
  import { home, calendar, library, search, ticket } from 'ionicons/icons';
</script>