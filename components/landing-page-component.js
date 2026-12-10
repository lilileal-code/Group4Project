import { deleteTitle, getTitles } from '../data.js';

export default {
  name: 'landing-page-component',
  setup() {
    const watchlistStore = Vue.inject('watchlistStore');
    const selectedFilter = Vue.ref('All');
    const searchQuery = Vue.ref('');
    const deleteError = Vue.ref('');
    const filters = [
      { label: 'All', status: null },
      { label: 'To Watch', status: 'Plan to Watch' },
      { label: 'Watching', status: 'Watching' },
      { label: 'Completed', status: 'Completed' },
    ];

    const showingDemo = Vue.computed(
      () => watchlistStore.savedTitles.length === 0 && watchlistStore.is_demo,
    );

    const displayedTitles = Vue.computed(() => {
      const titles = watchlistStore.savedTitles.length
        ? watchlistStore.savedTitles
        : watchlistStore.demoItems;
      let filteredTitles = [...titles].sort(
        (a, b) => b.created_at.localeCompare(a.created_at),
      );
      const selected = filters.find((filter) => filter.label === selectedFilter.value);

      if (selected && selected.status !== null) {
        filteredTitles = filteredTitles.filter(
          (title) => title.status === selected.status,
        );
      }

      const query = searchQuery.value.trim().toLowerCase();
      if (query) {
        filteredTitles = filteredTitles.filter((title) =>
          title.title.toLowerCase().includes(query),
        );
      }

      return filteredTitles;
    });

    function clearFilters() {
      searchQuery.value = '';
      selectedFilter.value = 'All';
    }

    async function deleteWatchlistTitle(id) {
      deleteError.value = '';

      try {
        const deleted = await deleteTitle(id);
        if (!deleted) {
          throw new Error('Could not delete title.');
        }
        watchlistStore.savedTitles = await getTitles();
      } catch (error) {
        deleteError.value = error.message;
      }
    }

    return {
      watchlistStore,
      selectedFilter,
      searchQuery,
      deleteError,
      filters,
      displayedTitles,
      showingDemo,
      clearFilters,
      deleteWatchlistTitle,
    };
  },
  template: /* html */ `
    <section class="watchlist-page">
      <div class="watchlist-heading">
        <h1>Watchlist</h1>
        <router-link to="/add" class="primary-button">Add title</router-link>
      </div>
      <div class="form-field watchlist-search">
        <label for="watchlist-search">Search titles here</label>
        <input
          id="watchlist-search"
          v-model="searchQuery"
          type="search"
          placeholder="Search titles here"
          autocomplete="off" />
      </div>
      <div class="watchlist-filters" role="group" aria-label="Filter watchlist by status">
        <button
          v-for="filter in filters"
          :key="filter.label"
          type="button"
          class="filter-button"
          :class="{ 'filter-button-selected': selectedFilter === filter.label }"
          :aria-pressed="selectedFilter === filter.label"
          @click="selectedFilter = filter.label">
          {{ filter.label }}
        </button>
      </div>
      <p v-if="showingDemo" class="demo-label">{{ watchlistStore.label }}</p>
      <p v-if="deleteError" class="field-error" role="alert">{{ deleteError }}</p>

      <p v-if="watchlistStore.isLoading" role="status">Loading titles...</p>
      <p v-else-if="watchlistStore.error" role="alert">{{ watchlistStore.error }}</p>
      <div v-else-if="displayedTitles.length === 0" class="no-results" role="status">
        <p>No titles match. Clear filters.</p>
        <button type="button" class="secondary-button" @click="clearFilters">
          Clear filters
        </button>
      </div>
      <ul v-else class="title-list">
        <li v-for="title in displayedTitles" :key="title.id" class="title-card">
          <div v-if="!showingDemo" class="title-card-row">
            <router-link
              :to="{ path: '/titles/' + title.id }"
              class="title-card-link"
              :aria-label="'Open details for ' + title.title">
              <h2>{{ title.title }}</h2>
              <p class="title-meta">{{ title.type }} · {{ title.origin }}</p>
              <p class="title-status">{{ title.status }}</p>
            </router-link>
            <button
              type="button"
              class="title-delete-button"
              :aria-label="'Delete ' + title.title"
              @click="deleteWatchlistTitle(title.id)">
              X
            </button>
          </div>
          <article v-else>
            <h2>{{ title.title }}</h2>
            <p class="title-meta">{{ title.type }} · {{ title.origin }}</p>
            <p class="title-status">{{ title.status }}</p>
          </article>
        </li>
      </ul>
    </section>
  `,
};
