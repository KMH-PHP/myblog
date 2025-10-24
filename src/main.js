import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import router from './router'

/* import the fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'

/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* import specific icons */
import { faBars, faPenToSquare, faUser, faBook, faHouse, faTrash } from '@fortawesome/free-solid-svg-icons' // လိုချင်တဲ့ icon တွေကို import လုပ်ပါ။

import { faReadme } from '@fortawesome/free-brands-svg-icons'


/* add icons to the library so they can be used everywhere */
library.add(faBars, faPenToSquare, faUser, faBook, faReadme, faHouse, faTrash)

const app = createApp(App)

/* globally register the component */
app.component('font-awesome-icon', FontAwesomeIcon)

app.use(router).mount('#app')
