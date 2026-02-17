<template>
  <div class="grid">
    <MovieCard v-for="m in movies" :key="m.imdbID" :movie="m" />
  </div>
</template>

<script>
import MovieCard from "./MovieCard.vue"

export default {
  name: "MovieGrid",
  components: {
    MovieCard
  },
  props: {
    movies: Array
  }
}
</script>
