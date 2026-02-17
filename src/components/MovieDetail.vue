<template>
  <div>
    <h1 class="detailTitle" v-if="movie">{{ movie.Title }}</h1>

    <div class="detailBox" v-if="movie">
      <img class="detailPoster" :src="movie.Poster" :alt="movie.Title" />

      <div class="detailInfo">
        <p class="line">📝 {{ movie.Plot }}</p>
        <p class="line">📅 {{ movie.Year }}</p>
        <p class="line">📆 {{ movie.Released }}</p>
        <p class="line">🎭 {{ movie.Genre }}</p>
        <p class="line">🎬 {{ movie.Director }}</p>
        <p class="line">⭐ {{ movie.Metascore }} / 100</p>
        <p class="line">💰 {{ movie.BoxOffice }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { API_URL } from "../data/movies"

export default {
  name: "MovieDetail",
  props: {
    id: String
  },
  data() {
    return {
      movie: null
    }
  },
  mounted() {
    this.loadMovie()
  },
  methods: {
    async loadMovie() {
      const res = await fetch(API_URL + this.id)
      const data = await res.json()
      this.movie = data
    }
  }
}
</script>
