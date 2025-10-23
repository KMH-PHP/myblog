<template>
    <nav class="w-50 h-screen bg-gray-0 flex flex-col items-center py-8 border-r border-gray-300">
        <ul class="flex flex-col ml-5 gap-4">
            <li class="flex items-center gap-3  border-b pb-2 mb-2">
                 <font-awesome-icon
          :icon="['fas', 'book']"
          size="2x"
          class="cursor-pointer"
        />
                <router-link to="/book" class="text-gray-700 hover:text-gray-900 font-mono font-semibold">Book</router-link>
            </li>
            <li class="flex items-center gap-3  border-b pb-2 mb-2">
                 <font-awesome-icon
          :icon="['fas', 'user']"
          size="2x"
          class="cursor-pointer"
        />
                <router-link to="/profile" class="text-gray-700 hover:text-gray-900 font-mono font-semibold">Profile</router-link>
            </li>
           
        </ul>
    </nav>
</template>

<script setup> 
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

</script>