s
import { createRouter, createWebHistory } from 'vue-router'
import CoursesListPage from '../pages/CoursesListPage.vue'
import CoursePage from '../pages/CoursePage.vue'
import CourseDescriptionPage from '../pages/CourseDescriptionPage.vue'
import CourseProgramPage from '../pages/CourseProgramPage.vue'
import CourseReviewsPage from '../pages/CourseReviewsPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

const routes = [
  { path: '/', redirect: '/courses' },
  { path: '/courses', component: CoursesListPage },
  {
    path: '/courses/:id',
    component: CoursePage,
    children: [
      { path: '', redirect: 'description' },
      { path: 'description', component: CourseDescriptionPage },
      { path: 'program', component: CourseProgramPage },
      { path: 'reviews', component: CourseReviewsPage }
    ]
  },
  { path: '/login', component: LoginPage, meta: { guestOnly: true } },
  { path: '/dashboard', component: DashboardPage, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', component: NotFoundPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Простая защита
router.beforeEach((to, from, next) => {
  const isAuth = localStorage.getItem('authToken')

  if (to.meta.requiresAuth && !isAuth) {
    next({ path: '/login', query: { redirect: to.fullPath } }) 
  } else if (to.meta.guestOnly && isAuth) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router