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
  name: "Action",
  data() {
    return {
      movies: [],
      error: ""
    }
  },
  mounted() {
    this.loadMovies()
  },
  methods: {
    async loadMovies() {
      this.error = ""
      this.movies = []

      try {
        for (let i = 0; i < movieIds.length; i++) {
          const res = await fetch(API_URL + movieIds[i])
          const data = await res.json()

          if (data && data.Response !== "False") {
            const genre = data.Genre || ""
            if (genre.includes("Action")) {
              this.movies.push(data)
            }
          }
        }
      } catch (e) {
        this.error = "Error al cargar"
      }
    }
  }
}
</script>
