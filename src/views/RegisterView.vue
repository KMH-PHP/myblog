<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm relative mt-16 mb-16">
      <div class="absolute -top-16 left-1/2 -translate-x-1/2 bg-black rounded-full p-6 shadow-md flex items-center justify-center">
        <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
        </svg>
      </div>

      <h2 class="text-2xl  text-center mt-4 mb-8 font-mono">Member Register</h2>

      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label for="userId" class="sr-only">User Name</label>
          <input
            type="text"
            id="username"
            v-model="form.username"
            placeholder="Username"
            class="w-full px-4 py-3 border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-gray-700"
            aria-label="User Name"
          />
        </div>
        <div class="mb-6">
          <label for="password" class="sr-only">Password</label>
          <input
            type="password"
            id="password"
            v-model="form.password"
            placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
            class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-gray-700"
            aria-label="Password"
          />
        </div>
        <div class="mb-6">
          <label for="password" class="sr-only">Password</label>
          <input
            type="password"
            id="confirm_password"
            v-model="form.confirm_password"
            placeholder="Confirm Password"
            class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-gray-700"
            aria-label="confirm_password"
          />
        </div>
        <button
          type="submit"
          class="w-full bg-gray-600 hover:bg-gray-700 text-white font-mono  font-bold py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition duration-200"
        >
          Register
        </button>
      </form>

      <div class="text-center mt-6 text-sm text-gray-500">
        <router-link to="/sign_in" class="hover:underline">You have already account , please Login</router-link>
      </div>

      <p v-if="message" class="text-green-600 text-center">{{ message }}</p>
      <p v-if="error" class="text-red-500 text-center">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { register } from '../api/auth';

const form = ref({
    username: '',
    password: '',
    confirm_password: ''
});

console.log(form.value);

const message = ref('');
const error = ref('');

const handleRegister = async () => {
  // Reset messages
  message.value = '';
  error.value = '';
  
  // Validation
  if (!form.value.username || !form.value.password || !form.value.confirm_password) {
    error.value = 'Please fill in all fields.';
    return;
  }
  
  if (form.value.password !== form.value.confirm_password) {
    error.value = 'Passwords do not match.';
    return;
  }
  
  if (form.value.password.length < 6) {
    error.value = 'Password must be at least 6 characters long.';
    return;
  }
  
  try {
    const res = await register(form.value);
    message.value = 'Registration successful! You can now log in.';
    // Reset form
    form.value = {
      username: '',
      password: '',
      confirm_password: ''
    };
  } catch (err) {
    error.value = err.response?.data?.message || 'Registration failed. Please try again.';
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