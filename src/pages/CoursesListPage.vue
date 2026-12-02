
<template>
    <div>
      <h1>Каталог курсов</h1>
      <div class="filters">
        <button @click="setCategory('all')">Все</button>
        <button @click="setCategory('frontend')">Frontend</button>
        <button @click="setCategory('backend')">Backend</button>
      </div>
  
      <div v-if="isLoading" class="spinner">Загрузка...</div>
      
      <div v-else class="course-list">
        <div v-for="course in filteredCourses" :key="course.id" class="course-card">
          <h3>{{ course.title }}</h3>
          <p>Категория: {{ course.category }}</p>
          <router-link :to="`/courses/${course.id}`">Подробнее</router-link>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { courses } from '../data/courses'
  
  const route = useRoute()
  const router = useRouter()
  const isLoading = ref(true)
  

  onMounted(() => {
    setTimeout(() => {
      isLoading.value = false
    }, 1000)
  })
  
  const filteredCourses = computed(() => {
    const category = route.query.category
    if (!category || category === 'all') return courses
    return courses.filter(c => c.category === category)
  })
  
  const setCategory = (cat) => {
    router.push({ query: cat === 'all' ? {} : { category: cat } })
  }
  </script>