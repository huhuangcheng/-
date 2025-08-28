import { createRouter, createWebHashHistory } from 'vue-router'
import News from '@/views/News.vue'
import Product from '@/views/Product.vue'
import Home from '@/views/Home.vue'
import New from '@/views/New.vue'
import NProgress from 'nprogress'
import NotFound from '@/views/NotFound.vue'
import "nprogress/nprogress.css"

const routes = [
  {
    path:"/news",
    name:"news",
    component:News,
  },
  {
    path:"/product",
    name:"product",
    component:Product,
  },
  {
    path:"/",
    name:"home",
    component:Home,
  },
  {
    path:'/news/:id',
    name:"new",
    component:New
  },
  {
    path:'/submit',
    redirect:"/",
  },
  {
    path:"/:pathMatch(.*)*",
    name:"Notfound",
    component:NotFound
  },

]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to,from,next)=>{
  NProgress.start();
  next()
})

router.afterEach((to,from,next)=>{
  NProgress.done();
})

export default router
