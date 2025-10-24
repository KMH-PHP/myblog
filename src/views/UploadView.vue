<template>
  <div class="absolute top-20 left-20 md:w-full">
    <div class="md:max-w-2xl mx-auto">
      

      <h2 class="text-2xl  ext-center mt-4 mb-8 font-mono">Write down your feeling</h2>

      <form @submit.prevent="handleUpload" >
        <div class="mb-4">
          <label for="userId" class="font-semibold sr-only">Header</label>
          <input
            type="text"
            id="header"
            v-model="form.title"
            placeholder="Enter title"
            class="w-full px-4 py-3 border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-gray-700"
            aria-label="Header"
          />
        </div>
        <div class="mb-4">
          <label for="userId" class="font-semibold sr-only">Sub header</label>
          <input
            type="text"
            id="sub_header"
            v-model="form.sub_title"
            placeholder="Enter sub header"
            class="w-full px-4 py-3 border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-gray-700"
            aria-label="Sub header"
          />
        </div>
        <div class="mb-4">
          <label for="userId" class="font-semibold sr-only"></label>
          <textarea
            type="textarea"
            id="content"
            v-model="form.content"
            placeholder="Enter description"
            class="w-full px-4 py-3 border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-gray-700"
            aria-label="Content"
          />
        </div>
        
        <div class="flex gap-3">
             <button
          type="submit"
          class="w-full bg-green-600 hover:bg-gray-700 text-white font-mono  font-bold py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition duration-200"
        >
          Upload
        </button>
        <button
          type="reset"
          class="w-full bg-red-600 hover:bg-gray-700 text-white font-mono  font-bold py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition duration-200"
        >
          Cancel
        </button>
        </div>
       
      </form>
  <p v-if="message" class="text-green-600 text-center">{{ message }}</p>
      <p v-if="error" class="text-red-500 text-center">{{ error }}</p>
     
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { createPost } from '../api/posts';
import { jwtDecode } from 'jwt-decode';

let owner_id;
let username;

const user = localStorage.getItem('token');
if(user){
  const decoded = jwtDecode(user);
owner_id = decoded.id;
username = decoded.sub;
}


const form = ref({
    title: "",
    sub_title: "",
    content: ""
})

const message = ref('');    
const error = ref('');


const handleUpload = async () => {
     // Reset messages
  message.value = '';
  error.value = '';
  
  // Validation
  if (!form.value.title || !form.value.sub_title || !form.value.content) {
    error.value = 'Please enter all fields.';
    return;
  }
  
  try {
    // const payload = {
    //     ...form.value,
    //     user_id: userId,
    // }

    const res = await createPost(form.value, owner_id);
        
    // Show success message
    message.value = 'Upload successful! Redirecting..';
    
     // Reset form
    form.value = {
      header: '',
      sub_header: '',
      content: ''
    };
    
  } catch (err) {
    error.value =  'Upload failed. ';
  }
};
</script>

<style scoped>
/* No additional custom CSS needed if Tailwind is configured correctly */
/* For demonstration, I'm using a simple gray-300 background, 
   but you can match the exact background color from your image */
.bg-gray-300 { 
  background-color: #d4cfc8; /* Approximate background color from image */
}
.bg-gray-600 {
  background-color: #6c635b; /* Approximate darker brown */
}
.hover\:bg-gray-700:hover {
  background-color: #5c534c; /* Slightly darker on hover */
}
.text-gray-700 {
  color: #4a4a4a;
}
.text-gray-500 {
  color: #7a7a7a;
}
.focus\:ring-gray-400:focus {
  --tw-ring-color: #a0a0a0; /* A soft gray for focus rings */
}
</style>