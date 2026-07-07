<!-- fitur bookmark -->

<template>
    <LayoutCom>
        <div id="header" class="flex justify-between items-center mb-8 border-b pb-2 mt-4">
            <button class="hover:bg-gray-900/10 col-span-1 w-12 flex justify-center" @click="router.go(-1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor"
                    class="bi bi-arrow-left-short" viewBox="0 0 16 16">
                    <path fill-rule="evenodd"
                        d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
                </svg>
            </button>
            <h1 class="col-span-4 text-left">Detail</h1>
            <button class="">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="var(--color-error)"
                    class="bi bi-heart-fill" viewBox="0 0 16 16">
                    <path fill-rule="evenodd"
                        d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314" />
                </svg>
            </button>
        </div>
        <picture class="w-full h-48 overflow-hidden flex items-center px-2 object-cover ">
            <img v-if="menu && menu.img_link" loading="lazy" :src="order.photoUrl+ menu?.img_link" :alt="menu?.name" class="w-full h-auto ">
            <div v-else class="w-full h-48 bg-cafe-secondary animate-pulse items-center flex justify-center"><h1>Loading</h1></div>
        </picture>
        <section class="grid relative shadow-[0px_-11px_11px_6px_rgba(0,0,0,0.1)] bg-(--color-selection) -mt-2 padd z-10 rounded-t-xl">
            <div class="flex items-center justify-between my-4">
                <h2>{{ menu?.name }}</h2>
                <h3>Rp{{ menu?.price }}</h3>
            </div>
            <br>
            <p>{{ menu?.description }}</p>
            <div class="flex w-72 mx-auto justify-around bg-(--color-secondary) items-center-safe mt-8">
                <legend class="text-[14pt]">QTY : </legend>

                <button :disabled="counter >= 10" class="bg-(--color-success) size-12 act text-[24pt] hover:scale-90 active:scale-90 " @click="counter++">+</button>
                    <input type="number" name="" min="1" max="10" class="text-center no-control h-8 w-14" v-model.number="counter" @input="handleInput">
                <button :disabled="counter <=1" class="bg-(--color-error) size-12 act text-[24pt] hover:scale-90 active:scale-90 " @click="counter--">-</button>
            </div>
            <h3>Total: Rp{{( counter * menu?.price).toLocaleString('id', 'ID') }}</h3>
            <button class="bg-(--color-accent) act rounded-2xl my-8 text-[16pt] hover:scale-90 active:scale-90 duration-200 py-2" @click="handleOrderBtn">Add to cart </button>
            <p class="my-4 text-(--color-error)" v-if="order.error"></p>
        </section>
    </LayoutCom>
</template>
<script setup >
import { useRoute, useRouter } from 'vue-router';
import LayoutCom from '../LayoutCom.vue';
import { onMounted, ref } from 'vue';
import { useOrderStore } from '@/stores/order.js';



const route = useRoute()
const router = useRouter()
const id = Number(route.params.id)
const isLoading = ref(false)
const order = useOrderStore()
const menu = ref([])
const counter = ref(1)
const handleInput = (event) => {
    const target = event.target
    const num = Number(target.value) 
    if(num >10) return counter.value = 10
    if(num < 1) return counter.value = 1

    else return counter.value = num
}

const fetchDetailMenu = async (id) => {
    isLoading.value = true
    try {
        const response = await fetch(`${order.baseUrl}/api/menu/${id}`)

        if (!response.ok) {
            const rawText = await response.text();
            let errorMessage = 'Something went wrong';

            try {
                const errorJson = JSON.parse(rawText);
                errorMessage = errorJson.message || errorJson.error || errorMessage;
            } catch {
                errorMessage = rawText || errorMessage;
            }
            throw new Error(errorMessage);
        }
        menu.value = await response.json()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}


const handleOrderBtn = () =>  {
    const draft = ref({
        id: menu.value.id,
        price_at_purchase: menu.value.price,
        qty: counter.value,
        menus: menu
    })
    order.orderState.push({...draft.value})
}


onMounted(() => fetchDetailMenu(id))
</script>