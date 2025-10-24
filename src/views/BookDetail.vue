<template>
    <div class="absolute top-20  w-[90%] mx-auto ">
        <div class="" v-if="blog">
            <span class="flex justify-end text-sm text-blue-900">author by {{  username }} </span>
        <h1 class="text-center font-bold font-mono mb-5 text-2xl">{{ blog.title }}</h1>
        <span class="font-semibold font-mono mb-5">{{ blog.sub_title }} </span>
        <div class="my-5">
            <p>{{ blog.content }}</p>
        </div>
        </div>
        
    </div>
</template>

<script setup>

import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getBook } from "../api/posts";

import { jwtDecode } from "jwt-decode";

const userId = ref();
const username = ref();

const user = localStorage.getItem("token");
if (user) {
  const decoded = jwtDecode(user);
  userId.value = decoded.id;
  username.value = decoded.sub;
}

    const route = useRoute();
    const blog = ref(null);
    

    onMounted(async () => {
        const titleparam = route.params.title;
        const res = await getBook(titleparam);
        blog.value = res.data;
    })
</script>