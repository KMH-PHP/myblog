<template>
 
    
  <div class="border-b border-gray-300">
    <nav class="flex justify-between mx-10 items-center p-4">
      <div class="flex items-center gap-4">
        <font-awesome-icon
          :icon="['fas', 'bars']"
          size="2x"
          class="cursor-pointer"
          @click="toggleSideBar"
        />
        <router-link to="/home"><h1 class="logo text-2xl font-bold font-mono">My Blog</h1></router-link>

        
      </div>
      <div class="flex gap-4 font-mono justify-center items-center">
        <router-link to="/profile" class="hover:text-blue-500"
          ><div class="p-5  rounded-full bg-blue-600 cursor-pointer"></div
        ></router-link>

        <div class="flex gap-2 justify-center items-center">
          <font-awesome-icon
            :icon="['fas', 'pen-to-square']"
            class="cursor-pointer"
          />
          <router-link to="/upload" class="hover:underline"
            ><p class="font-mono">Write</p></router-link
          >
        </div>
         
      </div>
    </nav>
   

 
  </div>
    <div class="flex">
      <SideBar v-if="isSideBarOpen" @close="toggleSideBar"/>
      <main class="flex flex-1 justify-center items-center relative">
    <router-view />
</main>
    </div>
   

</template>

<script setup>
import { ref } from 'vue';
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import SideBar from "./SideBar.vue";

const isSideBarOpen = ref(false);

const toggleSideBar = () => {
  isSideBarOpen.value = !isSideBarOpen.value;
}
</script>
