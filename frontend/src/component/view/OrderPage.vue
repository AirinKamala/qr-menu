<template>
    <BaseModal :is-open="order.activeModal === 'order'" @click="order.activeModal = ''">
        <h1 class="text-center">Confirm</h1>
        <h2>Name: {{ draft.name }} <br>
            Location: {{ draft.location }}
        </h2>
        <hr>
        <h2>Order</h2>
        <div>
            <p v-for="me in order.orderState" :key="me.id"> {{ me.menus.name }} : {{ me.qty + ' x Rp' +
                me.price_at_purchase.toLocaleString('id', 'ID') }} = Rp{{ (me.qty * me.price_at_purchase
                ).toLocaleString('id', 'ID') }}</p>
        </div>
        <hr>
        <h3>Grand total : Rp{{ gTotal.toLocaleString('id', 'ID') }}</h3>
        <div class="flex gap-8 mt-4">
            <button class="act p-2 text-[14pt] bg-(--color-success)" @click="handleOrder">Yes, order now</button>
            <button class=" p-2 text-[14pt] bg-(--color-selection)" @click="order.activeModal = ''">No,cancel</button>
        </div>
    </BaseModal>

    <BaseModal :is-open="order.activeModal === 'clear-modal'" @click="order.activeModal = ''">
        <div class="h-36 grid items-center-safe">
            <h2>Are you sure clear all order?</h2>
            <div class="flex gap-8">
                <button class="act p-2 text-[14pt] bg-(--color-error)"
                    @click="() => { order.activeModal = ''; order.orderState = [] }">Yes, clear order</button>
                <button class=" p-2 text-[14pt] bg-(--color-selection)" @click="order.activeModal = ''">No,
                    cancel</button>
            </div>
        </div>
    </BaseModal>

    <LayoutCom>
        <div id="header" class="grid grid-cols-5 pb-4 mb-8 border-b mt-4">
            <button class="hover:bg-gray-900/10 col-span-1 w-12 flex justify-center items-center-safe" @click="router.go(-1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor"
                    class="bi bi-arrow-left-short" viewBox="0 0 16 16">
                    <path fill-rule="evenodd"
                        d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
                </svg>
            </button>
            <h1 class="col-span-4 text-left">Order Page</h1>
        </div>
        <div id="form" class="grid gap-4">
            <input required type="text" id="name" class="w-[inherit]  padd  shadow-sm focus:shadow-xl transition duration-200"
                placeholder="Name: e.g. Ayu" v-model="draft.name">
            <input required type="text" id="location"
                class=" w-[inherit] padd  shadow-sm focus:shadow-xl transition duration-200"
                placeholder="Location: e.g. Ruang guru" v-model="draft.location">
            <p v-if="order.error" class="error-text ">{{ order.error }}</p>
            <div id="wrapper" class="flex flex-col w-[inherit]  mx-2 gap-4" v-if="order.orderState.length > 0">
                <div class="bg-(--color-selection) shadow" v-for="me in order.orderState" :key="me.id ">
                    <div class="flex flex-3 relative justify-between items-center-safe padd ">
                        <button
                            class="absolute act flex bg-(--color-error) -right-2 -top-2  text-2xl size-8 rounded-full justify-center-safe items-center "
                            @click="order.orderState = order.orderState.filter(i => i.id !== me.id)"
                            >x</button>
                        <picture class="object-cover overflow-hidden size-24 flex items-center" v-if="windowWidth > 480">
                            <img :src="order.photoUrl + me.menus.img_link" :alt="me.menus.name"
                            class="h-full w-auto flex">
                        </picture>
                        <div class="h-full grid">
                            <h2>{{ me.menus.name }}</h2>
                            <p> {{ me.qty }} x {{ me.price_at_purchase.toLocaleString('id', 'ID') }}</p>
                        </div>
                        <h3>Rp{{ (me.qty * me.price_at_purchase).toLocaleString('id', 'ID') }}</h3>
                    </div>
                </div>

            </div>

            <h1 v-else>You don't have any order</h1>
            <h2 class="flex">Grand total: <p class="ml-8">Rp{{ gTotal.toLocaleString('id', 'ID') }}</p>
            </h2>
            <div class="grid sm:flex gap-4 mx-auto justify-between mt-8">
                <button
                    class="act hover:scale-95 active:scale-90 duration-200 text-[14pt] padd bg-(--color-success) w-48"
                    @click="handleOpenOrder">Order it</button>
                <button class="act hover:scale-95 active:scale-90 duration-200 text-[14pt] padd bg-(--color-error) w-48"
                    @click="order.activeModal = 'clear-modal'">Clear Order</button>
            </div>
        </div>
    </LayoutCom>
</template>
<script setup>
import { router } from '@/router/index.js';
import LayoutCom from '../LayoutCom.vue';
import { useRouter } from 'vue-router';
import { useOrderStore } from '@/stores/order.js';
import { ref, onMounted, onUnmounted, computed } from 'vue';
import BaseModal from '../BaseModal.vue';

const windowWidth = ref(window.innerWidth)
const updateWidth = () => {
  windowWidth.value = window.innerWidth
}


const order = useOrderStore()
const menu = ref([])
const isLoading = ref(false)
const draft = ref({
    name: '',
    location: '',
    data: []
})
const handleOrder = async () => {
    isLoading.value = true
    const cleanItems = draft.value.data.map(item => ({ id: item.menus.id, qty: item.qty, price_at_purchase: item.price_at_purchase }))
    const payload = {
        name: draft.value.name,
        location: draft.value.location,
        total_price: Number(gTotal.value),
        items: cleanItems
    }
    try {
        const response = await fetch(`${order.baseUrl}/api/order`, {
            method: 'POST',
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(payload)
        })
        return response.json()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const handleOpenOrder = () => {
    order.error = ''
    draft.value.data = [...order.orderState]
    if (!draft.value.name.trim()) { window.scrollTo(0, 0); return order.error = "The name column has not been filled in yet" }
    else if (!draft.value.location.trim()) { window.scrollTo(0, 0); return order.error = "The location column has not been filled in yet" }
    else if (draft.value.data.length === 0) { window.scrollTo(0, 0); return order.error = "You dont have any order yet" }
    else order.error = ''

    order.activeModal = 'order'
}

const gTotal = computed(() => {
    const copy = order.orderState
    let finalTotal = 0
    copy.filter(item => {
        const total = Number(item.qty * item.price_at_purchase)
        finalTotal += total || 0
    })
    return finalTotal
})
const fetchProduct = async () => {
    isLoading.value = true
    try {
        const response = await fetch(`${order.baseUrl}/api/menu/user`)
        menu.value = await response.json()

    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}
onMounted(() => {
    fetchProduct()
    window.addEventListener('resize', updateWidth)

})

onUnmounted(() => {
  window.removeEventListener('resize', updateWidth)
})
</script>