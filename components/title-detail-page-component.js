import { getTitle, getTitles, updateTitle } from '../data.js';

export default {
  name: 'title-detail-page-component',
  setup() {
    const route = VueRouter.useRoute();
    const watchlistStore = Vue.inject('watchlistStore');
    const state = Vue.reactive({
      isLoading: true,
      error: '',
      saveMessage: '',
      isSaving: false,
    });
    const selectedTitle = Vue.ref(null);
    const status = Vue.ref('Plan to Watch');
    const note = Vue.ref('');
    const rating = Vue.ref('');
    const episodeCurrent = Vue.ref(0);
    const episodeTotal = Vue.ref(0);

    async function loadTitle(id) {
      state.isLoading = true;
      state.error = '';

      try {
        selectedTitle.value = await getTitle(id);
        if (selectedTitle.value) {
          status.value = selectedTitle.value.status;
          note.value = selectedTitle.value.note || '';
          rating.value = selectedTitle.value.rating === undefined ||
            selectedTitle.value.rating === null
            ? ''
            : selectedTitle.value.rating;
          episodeCurrent.value = selectedTitle.value.episode_current ?? 0;
          episodeTotal.value = selectedTitle.value.episode_total ?? 0;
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

    async function saveTitleChanges() {
      if (!selectedTitle.value) {
        return;
      }

      state.isSaving = true;
      state.error = '';
      state.saveMessage = '';

      try {
        const updatedTitle = await updateTitle(selectedTitle.value.id, {
          status: status.value,
          note: note.value.trim() || undefined,
          rating: rating.value === '' ? undefined : rating.value,
          ...(selectedTitle.value.type === 'Series'
            ? {
                episode_current: episodeCurrent.value === ''
                  ? undefined
                  : episodeCurrent.value,
                episode_total: episodeTotal.value === ''
                  ? undefined
                  : episodeTotal.value,
              }
            : {}),
        });

        if (!updatedTitle) {
          state.error = 'Title not found.';
          return;
        }

        selectedTitle.value = updatedTitle;
        status.value = updatedTitle.status;
        note.value = updatedTitle.note || '';
        rating.value = updatedTitle.rating === undefined ||
          updatedTitle.rating === null
          ? ''
          : updatedTitle.rating;
        episodeCurrent.value = updatedTitle.episode_current ?? 0;
        episodeTotal.value = updatedTitle.episode_total ?? 0;
        watchlistStore.savedTitles = await getTitles();
        state.saveMessage = 'Changes saved.';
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
      note,
      rating,
      episodeCurrent,
      episodeTotal,
      saveTitleChanges,
    };
  },
  template: /* html */ `
    <section class="add-title-page">
      <div class="detail-actions">
        <router-link to="/" class="secondary-button">Back to watchlist</router-link>
      </div>

      <p v-if="state.isLoading" role="status">Loading title details...</p>
      <p v-else-if="!selectedTitle && state.error" class="field-error" role="alert">
        {{ state.error }}
      </p>

      <article v-else-if="selectedTitle" class="title-form">
        <h1>{{ selectedTitle.title }}</h1>
        <p v-if="state.error" class="field-error" role="alert">{{ state.error }}</p>
        <p class="title-meta"><strong>Type:</strong> {{ selectedTitle.type }}</p>
        <p class="title-meta"><strong>Origin:</strong> {{ selectedTitle.origin }}</p>
        <p class="title-status"><strong>Status:</strong> {{ selectedTitle.status }}</p>
        <p v-if="selectedTitle.note" class="title-meta">
          <strong>Note:</strong> {{ selectedTitle.note }}
        </p>
        <p v-if="selectedTitle.rating !== undefined && selectedTitle.rating !== null" class="title-meta">
          <strong>Rating:</strong> {{ selectedTitle.rating }} / 10
        </p>

        <form aria-label="Edit title details" @submit.prevent="saveTitleChanges">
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

          <div class="form-field">
            <label for="title-note">Note (optional)</label>
            <textarea id="title-note" v-model="note" rows="3" :disabled="state.isSaving"></textarea>
          </div>

          <div class="form-field">
            <label for="title-rating">Rating from 0 to 10 (optional)</label>
            <input
              id="title-rating"
              v-model.number="rating"
              type="number"
              min="0"
              max="10"
              step="1"
              :disabled="state.isSaving" />
          </div>

          <div v-if="selectedTitle.type === 'Series'" class="form-field">
            <label for="title-episode-current">Current episode</label>
            <input
              id="title-episode-current"
              v-model.number="episodeCurrent"
              type="number"
              min="0"
              step="1"
              :disabled="state.isSaving" />
          </div>

          <div v-if="selectedTitle.type === 'Series'" class="form-field">
            <label for="title-episode-total">Total episodes</label>
            <input
              id="title-episode-total"
              v-model.number="episodeTotal"
              type="number"
              min="0"
              step="1"
              :disabled="state.isSaving" />
          </div>

          <div class="form-actions status-actions">
            <button type="submit" class="primary-button" :disabled="state.isSaving">
              {{ state.isSaving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </form>

        <p v-if="state.saveMessage" class="status-message" role="status">
          {{ state.saveMessage }}
        </p>
      </article>

      <p v-else role="alert">Title not found.</p>
    </section>
  `,
};
