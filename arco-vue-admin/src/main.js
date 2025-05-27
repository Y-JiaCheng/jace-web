import { createApp } from 'vue'
import ArcoVue from '@arco-design/web-vue';
import App from './App.vue';
import router from './router'; // Import the router
import '@arco-design/web-vue/dist/arco.css'; // Import Arco Design styles
import './style.css'; // Keep your existing global styles

const app = createApp(App);

app.use(router); // Use the router
app.use(ArcoVue); // Use Arco Design

app.mount('#app');
