import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createVuetify } from 'vuetify'
import 'vuetify/styles' // Estilos base
import '@mdi/font/css/materialdesignicons.css' // Iconos
import { aliases, mdi } from 'vuetify/iconsets/mdi'


// Crea instancia de Vuetify
const vuetify = createVuetify({
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    },
  })

  
createApp(App).use(vuetify).mount('#app')

