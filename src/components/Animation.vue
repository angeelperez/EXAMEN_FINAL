<template>
  <div>
    <div class="grid">
      <router-link class="card" v-for="m in movies" :key="m.imdbID" :to="'/movie/' + m.imdbID">
        <img class="poster" :src="m.Poster" :alt="m.Title" />
        <p class="movieTitle">{{ m.Title }}</p>
      </router-link>
    </div>
  </div>
</template>

<script>
import { movieIds, API_URL } from "../data/movies"

export default {
  name: "Animation",
  data() {
    return {
      movies: []
    }
  },
  mounted() {
    this.loadMovies()
  },
  methods: {
    async loadMovies() {
      this.movies = []

      for (let i = 0; i < movieIds.length; i++) {
        const res = await fetch(API_URL + movieIds[i])
        const data = await res.json()

        if (data && data.Response !== "False") {
          const genre = data.Genre || ""
          if (genre.includes("Animation")) {
            this.movies.push(data)
          }
        }
      }
    }
  }
}
</script>
