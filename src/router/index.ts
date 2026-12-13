import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import InspectorVisitView from '../views/InspectorVisitView.vue'
import PunishView from '../views/PunishView.vue'
import NewsView from '../views/NewsView.vue'
import { news } from '../news'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/contact', name: 'contact', component: ContactView },
    { path: '/inspector', name: 'inspector', component: InspectorVisitView },
    { path: '/punish', name: 'punish', component: PunishView },
    ...news.map((article) => ({
      path: `/news/${article.slug}`,
      name: `news-${article.key}`,
      component: NewsView,
      props: { article: article.key },
    })),
  ],
})

export default router
