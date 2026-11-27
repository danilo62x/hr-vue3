import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public careers site (navbar + footer)
    {
      path: '/',
      name: 'careers',
      component: () => import('@/views/public/CareersView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/vagas',
      name: 'jobs',
      component: () => import('@/views/public/JobsView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/vagas/:slug',
      name: 'job-detail',
      component: () => import('@/views/public/JobDetailView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('@/views/public/ContactView.vue'),
      meta: { layout: 'public' },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/esqueci-senha',
      name: 'forgot-password',
      component: () => import('@/views/public/ForgotPasswordView.vue'),
      meta: { layout: 'blank' },
    },

    // App (guarded, sidebar layout)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/funcionarios',
      name: 'employees',
      component: () => import('@/views/app/EmployeesView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/recrutamento',
      name: 'recruitment',
      component: () => import('@/views/app/RecruitmentView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/ponto',
      name: 'time',
      component: () => import('@/views/app/TimeView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/ferias',
      name: 'leave',
      component: () => import('@/views/app/LeaveView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/folha',
      name: 'payroll',
      component: () => import('@/views/app/PayrollView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/configuracoes',
      name: 'settings',
      component: () => import('@/views/app/SettingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/app/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
