<template>
    <BaseModal :isOpen="order.activeModal === 'add'" @click="order.activeModal = ''">
        <legend>Add New Menu</legend>
        <select required v-model="draft.category_id" class="border border-gray-500 rounded h-12 p-2 shadow-sm"
            name="category" id="category">
            <option value="0" selected disabled hidden>Category</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>
        <input required v-model="draft.name" type="text" placeholder="name"
            class="border border-gray-500 rounded h-12 p-2 shadow-sm">
        <input type="text" v-model="draft.description" placeholder="description"
            class="border border-gray-500 rounded h-12 p-2 shadow-sm">
        <input required type="number" v-model="draft.price" min="1" placeholder="price"
            class="border border-gray-500 rounded h-12 p-2 shadow-sm">
        <select required v-model="draft.is_available" class="border border-gray-500 rounde d h-12 p-2 shadow-sm" name=""
            id="">
            <option value="1">Available</option>
            <option value="0">Sold</option>
        </select>
        <input type="file" @change="(e: any) => selectedFiles = e.target.files[0]" accept="images/*"
            class="border border-gray-500 rounded h-12 p-2 mb-4 shadow-sm">
        <p class="info" v-if="mes">{{ mes }}</p>
        <button @click="addNewItem"
            class="bg-(--color-primary) hover:scale-95 active:scale-90 transition duration-200 padd mb-4 font-bold">{{
                isLoading ?
                    'Loading....' : 'Add Product' }}</button>
    </BaseModal>
    <BaseModal :isOpen="order.activeModal === 'edit'" @click="order.activeModal = ''">
        <legend>Edit Menu</legend>
        <select required v-model="draft.category_id" class="border border-gray-500 rounded h-12 p-2 shadow-sm"
            name="category" id="category">
            <option value="0" selected disabled hidden>Category</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>
        <input required v-model="draft.name" type="text" placeholder="name"
            class="border border-gray-500 rounded h-12 p-2 shadow-sm">
        <input type="text" v-model="draft.description" placeholder="description"
            class="border border-gray-500 rounded h-12 p-2 shadow-sm">
        <input required type="number" v-model="draft.price" min="1" placeholder="price"
            class="border border-gray-500 rounded h-12 p-2 shadow-sm">
        <select required v-model="draft.is_available" class="border border-gray-500 rounded d h-12 p-2 shadow-sm"
            name="" id="">
            <option value="1">Available</option>
            <option value="0">Sold</option>
        </select>
        <input type="file" @change="(e: any) => selectedFiles = e.target.files[0]" accept="images/*"
            class="border border-gray-500 rounded h-12 p-2 mb-4 shadow-sm">
        <p class="info">{{ draft }}</p>
        <button @click="updateItem(draft.id)"
            class="bg-(--color-primary) hover:scale-95 active:scale-90 transition duration-200 padd mb-4 font-bold">{{
                isLoading ?
                    'Loading....' : 'Edit Product' }}</button>
    </BaseModal>


    <LayoutCom>
        <h1 class="text-center">Cafetaria <br> <span class="text-sm ">admin</span> </h1>
        <hr>
        <div class="shadow my-2 grid padd rounded-2xl">
            <div id="search" class="flex flex-col md:flex-row gap-2 justify-between my-1 ">
                <input type="text" placeholder="Search menu" class="border padd flex-1 md:flex-4 rounded-2xl me-2"
                    v-model="filterSettings.query" id="searcingBar">
                <button
                    class="padd rounded-2xl flex-1 bg-(--color-info) hover:scale-95 active:scale-90 transition ease-in-out duration-200"
                    @click="() => { filterSettings.avai = ''; filterSettings.catId = '', filterSettings.query = '' }">Clear</button>
            </div>
            <div id="filter" class="flex flex-col sm:flex-row items-center justify-between gap-2 my-1 w-[inherit]">
                <p class="">Filter by</p>
                <select class="border rounded-md w-full md:w-auto sm:flex-2 padd" name="category" id="category"
                    v-model="filterSettings.catId">
                    <option value="" disabled hidden selected>Category</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                </select>
                <select class="border rounded-md w-full md:w-auto sm:flex-2  padd" name="" id=""
                    v-model="filterSettings.avai">
                    <option value="" selected disabled hidden>Stock</option>
                    <option value="true">Availble</option>
                    <option value="false">Sold</option>
                </select>
            </div>
            <button class="padd bg-(--color-primary) hover:scale-95 active:scale-90 transition duration-300 ease-in-out"
                @click="order.activeModal = 'add'">Add New Product</button>
        </div>

        <div id="result" class="">
            <div class="card bg-amber-50 m-4 padd grid " v-for="me in menuFilter" :key="me.id">
                <picture class="md:flex-2 w-auto h-48 overflow-hidden flex ">
                    <img v-if="me.img_link" class="w-full md:h-full  object-cover"
                        :src="order.baseUrl + '/uploads/' + me.img_link" :alt="me.name">
                    <div v-else
                        class="h-48 text-[48pt] bg-amber-900/70 flex items-center justify-center font-black text-white">
                        <span>{{ me.name[0] }}</span>
                    </div>
                </picture>
                <h2>{{ me.name }}</h2>
                <p>{{ me.description }}</p>
                <button :class="me.is_available ? 'bg-(--color-success)' : 'bg-(--color-error)'">{{ me.is_available ?
                    'Avalaible' : 'Sold' }}</button>
                <h2 class="text-right">Rp{{ me.price.toLocaleString() }}</h2>
                <hr>
                <div class="flex">
                    <button @click="editItem(me)" class="flex-1 act bg-(--color-warning) m-2">Edit</button>
                    <button @click="deleteItem(me.id)" class="flex-1 act bg-(--color-error) m-2">Delete</button>
                </div>
            </div>
        </div>
    </LayoutCom>
</template>

<script setup lang="ts">
import BaseModal from '../BaseModal.vue';
import { computed, onMounted, ref } from 'vue';
import LayoutCom from '../LayoutCom.vue';
import { useOrderStore } from '@/stores/order.js';

interface Category {
    id: number,
    name: string
}

interface MenuItem {
    id: number,
    category_id: number,
    name: string,
    description: string,
    price: number,
    is_available: string,
    img_link: any
}
const order = useOrderStore()
const menu = ref<MenuItem[]>([])
const categories = ref<Category[]>([])
const draft = ref({
    id: 0,
    category_id: 0,
    name: '',
    description: '',
    price: 0,
    is_available: "1",
})

const selectedFiles = ref<any>(null)
const mes = ref('')
const isLoading = ref(false)
const baseUrl = 'http://localhost:3000'
const filterSettings = ref({
    query: '',
    catId: '',
    avai: ''
})

const menuFilter = computed(() => {
    const copyData = filterSettings.value
    const data = menu.value.filter(item => {
        const matchedQuery = !copyData.query || item.name.toLowerCase().includes(copyData.query.toLowerCase())
        const matchedCat = !copyData.catId || String(item.category_id) === String(copyData.catId)
        const matchedAva = !copyData.avai || String(item.is_available) === String(copyData.avai)

        return matchedAva && matchedCat && matchedQuery
    })
    return data
})

const fetchMenu = async () => {
    isLoading.value = true
    try {
        const catRes = await fetch(`${baseUrl}/api/categories`)
        categories.value = await catRes.json()

        const response = await fetch(`${baseUrl}/api/menu`)
        menu.value = await response.json()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const addNewItem = async () => { //belum terkoneksi img
    isLoading.value = true

    try {
        const formData = new FormData()
        for (const [key, value] of Object.entries(draft.value)) {
            if (value === null || value === undefined) continue
            else { formData.append(key, String(value)) }
        }
        if (selectedFiles.value) {
            formData.append('image', selectedFiles.value);
        }
        const response = await fetch(`${baseUrl}/api/menu`, {
            method: 'POST',
            body: formData

        })
        if (!response.ok) throw new Error(await response.text())
        mes.value = await response.json()
        window.location.reload()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const editItem = (data: any) => {
    order.activeModal = 'edit'
    draft.value = data

}

const updateItem = async (id: number) => {
    isLoading.value = true

    try {
        const formData = new FormData()
        for (const [key, value] of Object.entries(draft.value)) {
            if (value === null || value === undefined) continue
            else { formData.append(key, String(value)) }
        }
        if (selectedFiles.value) {
            formData.append('image', selectedFiles.value);
        }
        const response = await fetch(`${baseUrl}/api/menu/${id}`, {
            method: 'PUT',
            body: formData
        })

        if (!response.ok) throw new Error(await response.text())
        mes.value = await response.json()
        window.location.reload()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const deleteItem = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    isLoading.value = true
    try {
        const response = await fetch(`${baseUrl}/api/menu/${id}`, {
            method: 'DELETE',
            headers: { 'content-type': 'application/json' },
        })
        if (!response.ok) throw new Error(await response.text())

        mes.value = await response.json()
        window.location.reload()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}
onMounted(() => fetchMenu())
</script>
