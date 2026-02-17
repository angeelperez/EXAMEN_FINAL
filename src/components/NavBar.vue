<template>
  <div class="nav">
    <img class="logo" src="../assets/logo.png" alt="logo" />

    <div class="menu">
      <router-link class="btn" to="/">HOME</router-link>
      <router-link class="btn" to="/drama">DRAMA</router-link>
      <router-link class="btn" to="/comedy">COMEDY</router-link>
      <router-link class="btn" to="/animation">ANIMATION</router-link>
      <router-link class="btn" to="/action">ACTION</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "NavBar"
}
</script>
