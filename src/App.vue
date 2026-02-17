<template>
  <NavBar />
  <div class="page">
    <router-view />
  </div>
  <FooterBar />
</template>

<script>
import NavBar from "./components/NavBar.vue"
import FooterBar from "./components/FooterBar.vue"

export default {
  name: "App",
  components: { NavBar, FooterBar }
}
</script>

