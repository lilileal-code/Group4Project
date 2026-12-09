import { getTitle } from '../data.js';

export default {
  name: 'title-detail-page-component',
  setup() {
    const route = VueRouter.useRoute();
    const state = Vue.reactive({
      isLoading: true,
      error: '',
    });
    const selectedTitle = Vue.ref(null);

    async function loadTitle(id) {
      state.isLoading = true;
      state.error = '';

      try {
        selectedTitle.value = await getTitle(id);
      } catch (error) {
        state.error = error.message;
        selectedTitle.value = null;
      } finally {
        state.isLoading = false;
      }
    }

    Vue.watch(
      () => route.params.id,
      (id) => {
        loadTitle(id);
      },
      { immediate: true },
    );

    return {
      state,
      selectedTitle,
    };
  },
  template: /* html */ `
    <section class="add-title-page">
      <div class="detail-actions">
        <router-link to="/" class="secondary-button">Back to watchlist</router-link>
      </div>

      <p v-if="state.isLoading" role="status">Loading title details...</p>
      <p v-else-if="state.error" class="field-error" role="alert">{{ state.error }}</p>

      <article v-else-if="selectedTitle" class="title-form">
        <h1>{{ selectedTitle.title }}</h1>
        <p class="title-meta"><strong>Type:</strong> {{ selectedTitle.type }}</p>
        <p class="title-meta"><strong>Origin:</strong> {{ selectedTitle.origin }}</p>
        <p class="title-status"><strong>Status:</strong> {{ selectedTitle.status }}</p>
      </article>

      <p v-else role="alert">Title not found.</p>
    </section>
  `,
};
