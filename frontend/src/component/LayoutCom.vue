<template>
    <div class="w-full bg-(--color-base) relative min-h-screen overflow-x-hidden">
        <div id="layout" class="max-w-120 mx-auto shadow-lg p-4 mb-24 ">
            <slot></slot>
        </div>
        <alert-com></alert-com>
        <div class="z-990 fixed bottom-0 w-full bg-(--color-base) rounded-t-xl   flex justify-evenly padd  ">
            <router-link :class="`flex padd  ${currentPath === '/home' ? 'dark bg-(--color-base)' : '' }`" to="/home">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                    class="bi bi-house-door-fill" viewBox="0 0 16 16">
                    <path
                        d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5" />
                </svg>
                <span class="ms-2" v-if="currentPath === '/home'">Home</span>
            </router-link >
            <router-link :class="`flex padd relative ${currentPath === '/order' ? 'dark bg-(--color-base)' : '' }`"  to="/order">
                <span v-if="order.orderCount" class="bg-(--color-error) me-1 size-6 text-center">{{order.orderCount}}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                    class="bi bi-cart-plus" viewBox="0 0 16 16">
                    <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                    <path
                        d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                </svg>
                <span class="ms-2" v-if="currentPath === '/order'">Order </span>
            </router-link >
            <router-link :class="`flex padd  ${currentPath === '/category' ? 'dark bg-(--color-base)' : '' }`"to="/category">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                    class="bi bi-grid-1x2-fill" viewBox="0 0 16 16">
                    <path
                        d="M0 1a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm9 0a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zm0 9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1z" />
            </svg>
            <span class="ms-2" v-if="currentPath === '/category'">Category </span>
            </router-link >
        </div> 

    </div>

</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AlertCom from './AlertCom.vue';
import { useOrderStore } from '@/stores/order.js';

const route = useRoute()
const order = useOrderStore()
const currentPath = computed(()=> route.path)
</script>