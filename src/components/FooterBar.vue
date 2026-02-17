<template>
  <footer class="footer">
    <div>
      <div class="ftitle">moVie</div>

      <div class="flinks">
        <router-link class="flink" to="/">Home</router-link>
        <router-link class="flink" to="/drama">Drama</router-link>
        <router-link class="flink" to="/comedy">Comedy</router-link>
        <router-link class="flink" to="/animation">Animation</router-link>
        <router-link class="flink" to="/action">Action</router-link>
      </div>
    </div>

    <div class="fcenter">
      <div class="ftitle">Site Info</div>
      <div>Creo que apruebo by Angel Perez</div>
      <div>©2026</div>
    </div>

    <div class="flogo">V</div>
  </footer>
</template>

<script>
export default {
  name: "FooterBar"
}
</script>
