import { getTitle, getTitles, updateTitle } from '../data.js';

export default {
  name: 'title-detail-page-component',
  setup() {
    const route = VueRouter.useRoute();
    const watchlistStore = Vue.inject('watchlistStore');
    const state = Vue.reactive({
      isLoading: true,
      error: '',
      statusMessage: '',
      isSaving: false,
    });
    const selectedTitle = Vue.ref(null);
    const status = Vue.ref('Plan to Watch');

    async function loadTitle(id) {
      state.isLoading = true;
      state.error = '';

      try {
        selectedTitle.value = await getTitle(id);
        if (selectedTitle.value) {
          status.value = selectedTitle.value.status;
        }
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

    async function saveStatus() {
      if (!selectedTitle.value) {
        return;
      }

      state.isSaving = true;
      state.error = '';
      state.statusMessage = '';

      try {
        const updatedTitle = await updateTitle(selectedTitle.value.id, {
          status: status.value,
        });

        if (!updatedTitle) {
          state.error = 'Title not found.';
          return;
        }

        selectedTitle.value = updatedTitle;
        status.value = updatedTitle.status;
        watchlistStore.savedTitles = await getTitles();
        state.statusMessage = 'Status saved.';
      } catch (error) {
        state.error = error.message;
      } finally {
        state.isSaving = false;
      }
    }

    return {
      state,
      selectedTitle,
      status,
      saveStatus,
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

        <form aria-label="Edit title status" @submit.prevent="saveStatus">
          <div class="form-field">
            <label for="title-status">Status</label>
            <select
              id="title-status"
              v-model="status"
              :disabled="state.isSaving">
              <option value="Plan to Watch">Plan to Watch</option>
              <option value="Watching">Watching</option>
              <option value="Completed">Completed</option>
              <option value="Dropped">Dropped</option>
              <option value="On Hold">On Hold</option>
            </select>
          </div>

          <div class="form-actions status-actions">
            <button type="submit" class="primary-button" :disabled="state.isSaving">
              {{ state.isSaving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </form>

        <p v-if="state.statusMessage" class="status-message" role="status">
          {{ state.statusMessage }}
        </p>
      </article>

      <p v-else role="alert">Title not found.</p>
    </section>
  `,
};
