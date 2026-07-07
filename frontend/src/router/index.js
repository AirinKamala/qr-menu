import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {path: '/', component: ()=>import('@/component/view/AdminPage.vue'), name: 'AdminPage'},
    {path: '/home', component: ()=>import('@/component/view/UserPage.vue'), name: 'UserPage'},
    {path: '/order', component: ()=>import('@/component/view/OrderPage.vue'), name: 'OrderPage'},
    {path: '/category', component: ()=>import('@/component/view/CategoryPage.vue'), name: 'CategoryPage'},
    {path: '/menu/:id', component: ()=>import('@/component/view/DetailPage.vue'), name: 'DetailPage'}

]

export const router = createRouter({
    history: createWebHistory(),
    routes
})
