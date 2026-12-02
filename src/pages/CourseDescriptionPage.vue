<template>
    <div class="tab-content">
      <p>{{ course.description }}</p>
    </div>
  </template>
  <script setup>
  defineProps({ course: Object })
  </script>