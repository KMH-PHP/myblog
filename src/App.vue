<script setup>
import { onMounted, ref } from 'vue';
import BlogView from './views/BlogView.vue';
import WelcomView from './views/WelcomView.vue';
import Header from './components/Header.vue';


// const isLoggedIn = ref(false);

// login state
const isLoggedIn = ref(!!localStorage.getItem('token'))

// onMounted(() => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     isLoggedIn.value = true;
//   }
// });
// listen for login/logout events
window.addEventListener('auth-changed', () => {
  isLoggedIn.value = !!localStorage.getItem('token')
})


</script>

<template>
<WelcomView v-if="!isLoggedIn"/>
 <Header v-else/>
</template>

<style scoped>

</style>
