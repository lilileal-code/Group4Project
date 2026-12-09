import LandingPageComponent from './components/landing-page-component.js';
import NavbarComponent from './components/navbar-component.js';
import AddTitlePageComponent from './components/add-title-page-component.js';
import TitleDetailPageComponent from './components/title-detail-page-component.js';
import { getDemoTitles, getTitles } from './data.js';

const routes = [
  {
    path: '/',
    component: LandingPageComponent,
  },
  {
    path: '/add',
    component: AddTitlePageComponent,
  },
  {
    path: '/titles/:id',
    component: TitleDetailPageComponent,
  },
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes,
});

const app = Vue.createApp({
  setup() {
    const watchlistStore = Vue.reactive({
      savedTitles: [],
      demoItems: [],
      is_demo: false,
      label: '',
      isLoading: true,
      error: '',
    });

    Promise.all([getTitles(), getDemoTitles()])
      .then(([savedTitles, demo]) => {
        watchlistStore.savedTitles = savedTitles;
        watchlistStore.demoItems = demo.items;
        watchlistStore.is_demo = demo.is_demo;
        watchlistStore.label = demo.label;
        watchlistStore.error = '';
      })
      .catch((error) => {
        watchlistStore.error = error.message;
      })
      .finally(() => {
        watchlistStore.isLoading = false;
      });

    Vue.provide('watchlistStore', watchlistStore);

    return {};
  },
});

app.component('navbar-component', NavbarComponent);

app.use(router);
app.mount('#app');
