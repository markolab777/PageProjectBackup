import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/Home.vue'
import ObjectDetails from '@/views/ObjectDetails.vue'
import Objects from '@/views/Objects.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    {path: '/', component: Home},
    {path: '/objects', component: Objects},
    {path: '/objects/:id', component: ObjectDetails}
  ]
})

export default router
