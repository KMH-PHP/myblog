<template>
  <div class="absolute top-20 left-20 md:w-full">
    <div
        v-for="user in users"
        :key="user.id"
    >
     <div
      v-for="blog in user.blogs"
      :key="blog.id"
      class="border-b-1 border-gray-200 p-5 md:max-w-2xl mx-auto my-5"
    >
    <div class="flex justify-between items-center">
         <p class="mb-3 text-blue-500">author by {{ user.name }}</p>
         <!-- <font-awesome-icon
          :icon="['fas', 'trash']"
          class="cursor-pointer hover:underline hover:text-red-900 text-red-500"
          @click="deletePost(blog.id)"
        /> -->
    </div>
     
      <h1 class="font-semibold font-mono mb-5">{{ blog.title }}</h1>
      <h2 class="font-semibold font-mono mb-5">{{ blog.sub_title }}</h2>
      <div class="flex items-center gap-2 justify-end">
        <font-awesome-icon
          :icon="['fab', 'readme']"
          class="cursor-pointer hover:underline hover:text-green-900 text-green-500"
        />
        <router-link :to="`/book/${blog.title}`">
          <p
            class="cursor-pointer hover:underline hover:text-blue-900 text-blue-500"
          >
            read more
          </p>
        </router-link>
      </div>
    </div>
    </div>
   
  </div>
</template>

<script setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { onMounted, ref } from "vue";
import { getUserPosts } from "../api/posts";


const users = ref([]); // to store API data

onMounted(async () => {
  try {
    const res = await getUserPosts();
    users.value = res.data;
    console.log("Fetched Userdata:", users.value);
  } catch (err) {
    console.error("Failed to fetch blogs:", err);
  }
});
</script>
