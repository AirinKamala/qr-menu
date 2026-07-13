<template>
    <LayoutCom>
         <div id="searchbar" class="mb-8 mt-4 flex ">
            <input type="text" id="searching" class="w-full padd shadow-sm focus:shadow-xl transition duration-200"
                placeholder="Search...." :value="order.filterInput.query" @input="updateInput" @keyup.enter="pushNew()" >
            <button class="act bg-(--color-info) padd mx-2 rounded" @click="pushNew()">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" class="bi bi-search"
                    viewBox="0 0 16 16">
                    <path
                        d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>
            </button>

        </div> 

        <div id="recent-search" v-if="order.recentSearch.length > 0">
            <div class="flex items-center justify-between cursor-pointer ">
                <h2>Recent Search </h2>
                <p @click="order.clearHistory">Clear history</p>
            </div>
            <div class="flex flex-wrap">
                <button @click="order.filterInput.query = r" class="padd m-2 rounded-full bg-(--color-primary)"
                    v-for="(r, index) in order.recentSearch" :key="index">{{ r
                    }}</button>
            </div>
        </div> 

         <div id="filter-category" class="grid justify-center md:flex sm:justify-between my-8">
            <h2 class="sm:flex-1">By Category</h2>
            <div class="sm:flex-2 flex sm:justify-end w-auto sm:w-xs ">
                <select class="border rounded-md flex-3 padd" name="category" id="category" v-model="order.filterInput.cat">
                    <option value="" disabled hidden selected>Category</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                </select>
                <button class="flex-1 act bg-(--color-info) padd mx-2 rounded"
                    @click="() => { order.filterInput.query = ''; order.filterInput.cat = '' }"> Clear</button>

            </div>
        </div> 
        <hr>
        <div id="latest-menu" class="grid my-8">
            <div class="grid" v-if="result.length >0">
                <router-link  class="card my-4 grid md:flex md:h-48 h-96 rounded " v-for="men in result" :to="`/menu/${men.id}`">
                    <picture class="md:flex-2  w-auto h-auto overflow-hidden flex ">
                        <img :src="order.baseUrl + '/uploads/' + men.img_link" :alt="men.name"
                        class="w-full md:h-full md:w-auto object-cover">
                    </picture>
                    <div class="md:flex-3 md:-ml-4 md:shadow-left grid padd md:rounded-l-2xl bg-(--color-secondary)">
                        <div class="h-auto">
                            <h3>{{ men.name }}</h3>
                            <p>{{ men.description }}</p>
                        </div>
                        <h3 class="text-right ">Rp{{ men.price }}</h3>
                    </div>
                </router-link>
            </div>
            <h1 v-else class="text-center">Not Found</h1> 

        </div>

    </LayoutCom>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import LayoutCom from '../LayoutCom.vue';
import { useOrderStore } from '@/stores/order.js';
import { router } from '@/router/index.js';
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

const isLoading = ref(false)
const order = useOrderStore()
const categories = ref<Category[]>([])
const menu = ref<Menu[]>([])

const result = computed(() => {
        const filt = order.filterInput
        const data = menu.value.filter(item => {
            const matchedQuery = !filt.query || item.name.toLocaleLowerCase().includes(String(filt.query.toLocaleLowerCase()))
            const matchedCat = !filt.cat || String(filt.cat) === String(item.category_id).toLocaleLowerCase()

            return matchedQuery && matchedCat
        })
        return data
})

let timeoutId: ReturnType<typeof setTimeout> | null = null
    const updateInput = (event: Event) => {
        const target = event.target as HTMLInputElement
        const value = target.value

        if(timeoutId) clearTimeout(timeoutId)

        timeoutId = setTimeout(()=>{
            order.filterInput.query = value
        }, 800)
    }

const pushNew = () => {
    if(!order.filterInput.query.trim()) return
    order.recentSearch.push(order.filterInput.query)
    if (order.recentSearch.length > 5) order.recentSearch.shift()
    localStorage.setItem('recentSearch', JSON.stringify(order.recentSearch))
}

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
onMounted(() => fetchProduct())
</script>

<!-- bagaimana menerima data dari home langsung filter atau search  -->