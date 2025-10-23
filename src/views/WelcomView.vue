

<template>
    <div class="flex flex-col h-screen">
        <NavBar />
<main class="flex flex-1 justify-center items-center ">
    <router-view />
</main>
    </div>

</template>

<script setup>
import NavBar from '../components/NavBar.vue';

</script>