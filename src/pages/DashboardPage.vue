<!-- src/pages/DashboardPage.vue -->
<template>
    <div>
      <h2>Личный кабинет. Вы авторизованы.</h2>
      <button @click="logout">Выйти</button>
    </div>
  </template>
  
  <script setup>
  import { useRouter } from 'vue-router'
  const router = useRouter()
  
  const logout = () => {
    localStorage.removeItem('authToken')
    router.push('/login')
  }
  </script>