import { createTitle, getTitles } from '../data.js';

export default {
  name: 'add-title-page-component',
  setup() {
    const router = VueRouter.useRouter();
    const watchlistStore = Vue.inject('watchlistStore');
    const form = Vue.reactive({
      title: '',
      type: 'Movie',
      origin: 'U.S.',
      status: 'Plan to Watch',
    });
    const titleError = Vue.ref('');
    const isSaving = Vue.ref(false);

    function validateTitle() {
      titleError.value = form.title.trim()
        ? ''
        : 'Type a title to save it.';
    }

    async function saveTitle() {
      validateTitle();
      if (titleError.value) {
        return;
      }

      isSaving.value = true;
      try {
        await createTitle({
          title: form.title,
          type: form.type,
          origin: form.origin,
          status: form.status,
        });
        watchlistStore.savedTitles = await getTitles();
        await router.push('/');
      } catch (error) {
        titleError.value = error.message;
      } finally {
        isSaving.value = false;
      }
    }

    function clearTitleError() {
      if (form.title.trim()) {
        titleError.value = '';
      }
    }

    return {
      form,
      titleError,
      isSaving,
      validateTitle,
      saveTitle,
      clearTitleError,
    };
  },
  template: /* html */ `
    <section class="add-title-page">
      <h1>Add Title</h1>

      <form class="title-form" aria-label="Add title" @submit.prevent="saveTitle">
        <div class="form-field">
          <label for="title">Title</label>
          <input
            id="title"
            v-model="form.title"
            type="text"
            :aria-invalid="Boolean(titleError)"
            :aria-describedby="titleError ? 'title-error' : null"
            @input="clearTitleError" />
          <p v-if="titleError" id="title-error" class="field-error" role="alert">
            {{ titleError }}
          </p>
        </div>

        <div class="form-field">
          <label for="type">Type</label>
          <select id="type" v-model="form.type">
            <option value="Movie">Movie</option>
            <option value="Series">Series</option>
          </select>
        </div>

        <div class="form-field">
          <label for="origin">Origin</label>
          <select id="origin" v-model="form.origin">
            <option value="U.S.">U.S.</option>
            <option value="International">International</option>
          </select>
        </div>

        <div class="form-field">
          <label for="status">Status</label>
          <select id="status" v-model="form.status">
            <option value="Plan to Watch">Plan to Watch</option>
            <option value="Watching">Watching</option>
            <option value="Completed">Completed</option>
            <option value="Dropped">Dropped</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>

        <div class="form-actions">
          <button type="submit" class="primary-button" :disabled="isSaving">
            {{ isSaving ? 'Saving...' : 'Save' }}
          </button>
          <router-link to="/" class="secondary-button">Cancel</router-link>
        </div>
      </form>
    </section>
  `,
};
