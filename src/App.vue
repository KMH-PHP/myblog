<script setup>
import {  ref } from 'vue';
import WelcomView from './views/WelcomView.vue';
import Header from './components/Header.vue';



// login state
const isLoggedIn = ref(!!localStorage.getItem('token'))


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
