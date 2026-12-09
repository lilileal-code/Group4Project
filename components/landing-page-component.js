export default {
  name: 'landing-page-component',
  setup() {
    const watchlistStore = Vue.inject('watchlistStore');

    return {
      watchlistStore,
      displayedTitles: Vue.computed(() => {
        const titles = watchlistStore.savedTitles.length
          ? watchlistStore.savedTitles
          : watchlistStore.demoItems;

        return [...titles].sort((a, b) => b.created_at.localeCompare(a.created_at));
      }),
      showingDemo: Vue.computed(
        () => watchlistStore.savedTitles.length === 0 && watchlistStore.is_demo,
      ),
    };
  },
  template: /* html */ `
    <section class="watchlist-page">
      <div class="watchlist-heading">
        <h1>Watchlist</h1>
        <router-link to="/add" class="primary-button">Add title</router-link>
      </div>
      <p v-if="showingDemo" class="demo-label">{{ watchlistStore.label }}</p>

      <p v-if="watchlistStore.isLoading" role="status">Loading titles...</p>
      <p v-else-if="watchlistStore.error" role="alert">{{ watchlistStore.error }}</p>
      <ul v-else class="title-list">
        <li v-for="title in displayedTitles" :key="title.id" class="title-card">
          <router-link
            v-if="!showingDemo"
            :to="{ path: '/titles/' + title.id }"
            class="title-card-link"
            :aria-label="'Open details for ' + title.title">
            <h2>{{ title.title }}</h2>
            <p class="title-meta">{{ title.type }} · {{ title.origin }}</p>
            <p class="title-status">{{ title.status }}</p>
          </router-link>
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
