<template>
    <nav class="w-50 h-screen bg-gray-0 flex flex-col items-center py-8 border-r border-gray-300">
        <ul class="flex flex-col ml-5 gap-4">
            <li class="flex items-center gap-3 border-b pb-2 mb-2">
                 <font-awesome-icon
          :icon="['fas', 'house']"
          size="2x"
          class="cursor-pointer"
        />
                <router-link to="/home" class="text-gray-700 hover:text-gray-900 font-mono font-semibold">Home</router-link>
            </li>
            <li class="flex items-center gap-3  border-b pb-2 mb-2">
                 <font-awesome-icon
          :icon="['fas', 'user']"
          size="2x"
          class="cursor-pointer"
        />
                <router-link to="/profile" class="text-gray-700 hover:text-gray-900 font-mono font-semibold">Profile</router-link>
            </li>
            <li class="font-semibold font-mono hover:underline hover:text-red-900 text-red-600 cursor-pointer text-end">
                <button @click="handleLogout">
                    Logout
                </button>
                
            </li>
           
        </ul>
    </nav>
</template>

<script setup> 
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { useRouter } from "vue-router";

const router = useRouter();

const handleLogout = () => {

    router.push("/");
  // Clear user session or token here
  localStorage.removeItem("token");
  window.dispatchEvent(new Event('auth-changed')) // notify app
    localStorage.clear();
  // Redirect to login page or home page
};

</script>