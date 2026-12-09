export default {
  name: 'landing-page-component',
  setup() {
    const demoStore = Vue.inject('demoStore');

    return {
      demoStore,
    };
  },
  template: /* html */ `
    <section class="container py-4">
      <h1 class="mb-2">BingeBound</h1>
      <p v-if="demoStore.is_demo" class="mb-4">{{ demoStore.label }}</p>

      <p v-if="demoStore.isLoading" role="status">Loading sample titles...</p>
      <p v-else-if="demoStore.error" role="alert">{{ demoStore.error }}</p>
      <ul v-else class="mb-0">
        <li v-for="title in demoStore.items" :key="title.id">
          {{ title.title }} - {{ title.origin }}
        </li>
      </ul>
    </section>
  `,
};
