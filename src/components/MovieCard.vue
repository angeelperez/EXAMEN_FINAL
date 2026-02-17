<template>
  <div class="card">
    <img class="poster" :src="movie.Poster" :alt="movie.Title" />
    <p class="movieTitle">{{ movie.Title }}</p>
  </div>
</template>

<script>
export default {
  name: "MovieCard",
  props: {
    movie: Object
  }
}
</script>
