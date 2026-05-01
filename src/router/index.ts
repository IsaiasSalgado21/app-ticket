import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import Example from '@/components/Example.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/',
    component: Example,
    children: [
      {
        path: '',
        redirect: '/home',
      },
      {
        path: 'home',
        component: () => import('@/views/HomePage.vue'), 
      },
      {
        path: 'calendar',
        component: () => import('@/views/RadioPage.vue'), 
      },
      {
        path: 'agenda',
        component: () => import('@/views/LibraryPage.vue'), 
      },
      {
        path: 'ticket',
        component: () => import('@/views/TicketPage.vue'),
      },
      {
        path: 'search',
        component: () => import('@/views/SearchPage.vue'), 
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;