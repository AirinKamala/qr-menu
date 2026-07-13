<template>
    <LayoutCom>
        <div id="header" class="flex justify-between items-center">
            <h1>Cafetaria</h1>
            <button class="bg-(--color-primary) h-12 padd rounded" @click="router.push('/order')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" class="bi bi-cart2"
                    viewBox="0 0 16 16">
                    <path
                        d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
                </svg>
            </button>
        </div>
        <div id="searchbar" class="my-8 flex ">
            <input type="text" id="searching" class="w-full padd shadow-sm focus:shadow-xl transition duration-200"
                placeholder="Search...." v-model="query" @keyup.enter="()=>{order.filterInput.query = String(query); router.push('/category')}">
            <button class="act bg-(--color-info) padd mx-2 rounded" @click="()=>{order.filterInput.query = String(query); router.push('/category')}">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" class="bi bi-search"
                    viewBox="0 0 16 16">
                    <path
                        d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>
            </button>
        </div>
        <div id="by-category" class="grid">
            <h2>Menu by Category</h2>
            <div class="flex w-full overflow-x-auto ">
                <router-link to="/category" @click="order.filterInput.cat = String(cat.id)"
                    class="padd min-w-36 max-w-36 h-36 scroll-smooth active:scale-90 hover:scale-95 transition duration-200 text-[28pt] mx-2 bg-(--color-accent) items-center flex justify-center-safe "
                    v-for="cat in categories" :key="cat.id">
                    <span>{{ cat.name }}</span>
                </router-link>
            </div>
        </div>
        <div id="fav-menu" class="grid my-8">
            <h2>You might like</h2>
            <div class="grid">
                <router-link  class="card my-4 w-full grid md:flex md:h-48 h-96 rounded " v-for="men in preferenceItem" :to="`/menu/${men.id}`">
                    <picture class="md:flex-2  w-auto h-auto overflow-hidden flex ">
                        <img :src="order.baseUrl + '/uploads/' + men.img_link" :alt="men.name"
                        class="w-full md:h-full md:w-auto object-cover">
                    </picture>
                    <div class="md:flex-3 md:-ml-4 md:shadow-left grid padd md:rounded-l-2xl bg-(--color-secondary)">
                        <div class="h-auto">
                            <h3>{{ men.name }}</h3>
                            <p>{{ men.description }}</p>
                        </div>
                        <h3 class="text-right ">Rp{{ men.price.toLocaleString() }}</h3>
                    </div>
                </router-link>
            </div>
        </div> 
    </LayoutCom>
</template>

<script setup lang="ts">
import { useOrderStore } from '@/stores/order';
import { computed, onMounted, ref } from 'vue';
import LayoutCom from '../LayoutCom.vue';
import { router } from '@/router';
interface Category {
    id: number,
    name: string
}

interface Menu {
    id: number,
    name: string,
    category_id: number,
    description: string,
    price: number,
    is_available: number,
    img_link: string
}
const query = ref('')
const order = useOrderStore()
const isLoading = ref(false)
const menu = ref<Menu[]>([])
const categories = ref<Category[]>([])

const preferenceItem = computed(() =>{
    const likedItem = computed(()=>order.bookmark)
    const favoMenu = ref<Menu[]>([])
    const suggest  = ref<Menu[]>([])

   favoMenu.value = menu.value.filter(item => likedItem.value.includes(item.id))
   suggest.value = menu.value.filter( item => !likedItem.value.includes(item.id))

   const remain = 4-likedItem.value.length
   if(likedItem.value.length >= 4) return favoMenu.value
     else return [...favoMenu.value, ...suggest.value.slice(0,remain)]
})


const fetchProduct = async () => {
    isLoading.value = true

    try {
        const res = await fetch(`${order.baseUrl}/api/categories`)
        categories.value = await res.json()
        const response = await fetch(`${order.baseUrl}/api/menu/user`)
        menu.value = await response.json()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

onMounted(fetchProduct)
</script>