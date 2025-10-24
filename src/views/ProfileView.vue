<template>
  <div class="absolute top-20 left-20 md:w-full">
    <div
      v-for="blog in blogs.reverse()"
      :key="blog.id"
      class="border-b-1 border-gray-200 p-5 md:max-w-7xl mx-auto my-5"
    >
    <div class="flex justify-between items-center">
         <p class="mb-3 text-blue-500">author by {{ username }}</p>
         <div class="flex gap-3 justify-center items-center">
            <router-link :to="`/edit/${blog.id}`"> 
                <font-awesome-icon
          :icon="['fas', 'pen-to-square']"
          class="cursor-pointer hover:underline hover:text-green-900 text-green-500"
        />  </router-link>
            
             <font-awesome-icon
          :icon="['fas', 'trash']"
          class="cursor-pointer hover:underline hover:text-red-900 text-red-500"
          @click="handleDelete(blog.id)"
        />
        
         </div>
        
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
</template>

<script setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { onMounted, ref } from "vue";
import { deletePost, getPostById } from "../api/posts";

import { jwtDecode } from "jwt-decode";
import router from "../router";

import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';


const user = localStorage.getItem("token");
const blogs = ref([]); // to store API data
const userId = ref(null);
const username = ref("");

if (user) {
  const decoded = jwtDecode(user);
  userId.value = decoded.id;
  username.value = decoded.sub;
}



onMounted(async () => {
  try {
    const res = await getPostById(userId.value);
    blogs.value = res.data;
    console.log("Fetched blogs:", blogs.value);
  } catch (err) {
    console.error("Failed to fetch blogs:", err);
  }
});

const handleDelete = async (blogId) => {
  try {
    const res = await deletePost(blogId);
     if (res.status === 200 || res.status === 204) {
      blogs.value = blogs.value.filter((blog) => blog.id !== blogId);
      blogs.value = [...blogs.value]; 
      toast.success("Blog deleted successfully!");
    }
  } catch (err) {
    toast.error("Failed to delete blog:", err);
  }
};
</script>
