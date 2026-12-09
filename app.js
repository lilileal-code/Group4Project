import LandingPageComponent from './components/landing-page-component.js';
import NavbarComponent from './components/navbar-component.js';
import { getDemoTitles } from './data.js';

const routes = [
  {
    path: '/',
    component: LandingPageComponent,
  },
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes,
});

const app = Vue.createApp({
  setup() {
    const demoStore = Vue.reactive({
      items: [],
      is_demo: false,
      label: '',
      isLoading: true,
      error: '',
    });

    getDemoTitles()
      .then((demo) => {
        demoStore.items = demo.items;
        demoStore.is_demo = demo.is_demo;
        demoStore.label = demo.label;
        demoStore.error = '';
      })
      .catch((error) => {
        demoStore.error = error.message;
      })
      .finally(() => {
        demoStore.isLoading = false;
      });

    Vue.provide('demoStore', demoStore);

    return {};
  },
});

app.component('navbar-component', NavbarComponent);

app.use(router);
app.mount('#app');
