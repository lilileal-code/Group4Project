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
      note: '',
      rating: '',
    });
    const titleError = Vue.ref('');
    const formError = Vue.ref('');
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
      formError.value = '';
      try {
        const fields = {
          title: form.title,
          type: form.type,
          origin: form.origin,
          status: form.status,
        };
        const note = form.note.trim();
        if (note) fields.note = note;
        if (form.rating !== '' && form.rating !== null) {
          fields.rating = form.rating;
        }

        await createTitle(fields);
        watchlistStore.savedTitles = await getTitles();
        await router.push('/');
      } catch (error) {
        formError.value = error.message;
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
      formError,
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

        <div class="form-field">
          <label for="note">Note (optional)</label>
          <textarea id="note" v-model="form.note" rows="3"></textarea>
        </div>

        <div class="form-field">
          <label for="rating">Rating from 0 to 10 (optional)</label>
          <input
            id="rating"
            v-model.number="form.rating"
            type="number"
            min="0"
            max="10"
            step="1" />
        </div>

        <p v-if="formError" class="field-error" role="alert">{{ formError }}</p>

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
