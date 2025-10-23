<template>
    <div class="absolute top-20 left-20 md:w-full">
        <div class="border-b-1 border-gray-200 p-5 md:max-w-2xl mx-auto">
            <p class="mb-3">author by Maung Thant</p>
             <h1 class="font-semibold font-mono mb-5">Test</h1>
        <h2 class="font-semibold font-mono">SubHeader Test</h2>
             <font-awesome-icon
          :icon="['fab', 'readme']"
          class="cursor-pointer "
         
        />
        <p>Hello world</p>
        </div>
       
    </div>
</template>

<script setup>
 import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

</script>