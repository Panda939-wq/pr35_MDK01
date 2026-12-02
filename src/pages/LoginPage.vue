<!-- src/pages/LoginPage.vue -->
<template>
    <div>
      <h2>Вход</h2>
      <input v-model="password" placeholder="Введите пароль" type="password" />
      <button @click="login">Войти</button>
      <p v-if="error" style="color:red">{{ error }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  
  const password = ref('')
  const error = ref('')
  const router = useRouter()
  const route = useRoute()
  
  const login = () => {
    if (password.value === '1234') {
      localStorage.setItem('authToken', 'demo')
      // Возврат на страницу, с которой пришли, или в кабинет
      const redirectPath = route.query.redirect || '/dashboard'
      router.push(redirectPath)
    } else {
      error.value = 'Неверный пароль'
    }
  }
  </script>