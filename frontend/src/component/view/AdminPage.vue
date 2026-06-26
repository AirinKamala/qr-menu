<template>
    {{ mes }}
    <h1>Cafetaria</h1>
    <div id="wrapper" style="display: flex; flex-wrap: wrap; gap:2rem;">
        <div class="card" v-for="me in menu" :key="me.id">
            <h1>{{ me.name }}</h1>
            <p>{{ me.description }}</p>
            <h2>{{ me.price }} {{ me.is_available ?? 'sold' }}</h2>
            <img :src="me.img_link" :alt="me.name">

            <hr style="width: 80%;">
            <button @click="deleteItem(me.id)">Delete</button>
            <button @click="fetchDetailMenu(me.id)">Detail</button>
            <button @click="() => {
                draft.id = me.id
                draft.category_id = me.category_id
                draft.name = me.name
                draft.description = me.description
                draft.price = me.price
                draft.is_available = me.is_available

            }">Update</button>
        </div>
    </div>
    <!-- {{  JSON.stringify(formData, null, 2) }} -->
    <div style="display: grid; width: 20rem; gap:1rem; margin: 10px auto;">
        <h2>Form Edit</h2>
        <input style="height: 2rem; border-radius: 10px; padding: 2px 8px;" type="text" placeholder="id"
            v-model="draft.id" disabled>
        <input style="height: 2rem; border-radius: 10px; padding: 2px 8px;" type="text" placeholder="Category"
            v-model="draft.category_id">
        <input style="height: 2rem; border-radius: 10px; padding: 2px 8px;" type="text" placeholder="Nama"
            v-model="draft.name">
        <input style="height: 2rem; border-radius: 10px; padding: 2px 8px;" type="text" placeholder="Description"
            v-model="draft.description">
        <input style="height: 2rem; border-radius: 10px; padding: 2px 8px;" type="number" placeholder="Price"
            v-model="draft.price">
        <select style="height: 2rem; border-radius: 10px; padding: 2px 8px;" name="avalaible" id="avalaible"
            v-model="draft.is_available">
            <option value="" hidden selected>--Select avalaible---</option>
            <option value="true">avalaible</option>
            <option value="false">sold</option>
        </select>
        <input style="height: 2rem; border-radius: 10px; padding: 2px 8px;" type="file"
            @change="(e: any) => selectedFiles = e.target.files[0]" accept="images/*">
        <button @click="updateItem(draft.id)">Submit</button>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

interface MenuItem {
    id: number
    category_id: number
    name: string
    description: string
    price: number
    is_available: any,
    img_link: any
}
const menu = ref<MenuItem[]>([])
// const id = ref<any>(null);
const draft = ref({
    id: 0,
    name: '',
    category_id: 0,
    description: '',
    price: 0,
    is_available: 1,
})

const selectedFiles = ref<any>(null)
const mes = ref('')
const isLoading = ref(false)
const baseUrl = 'http://localhost:3000'
const fetchMenu = async () => {
    isLoading.value = true
    try {
        const response = await fetch(`${baseUrl}/api/menu`)
        const rawData = await response.json()

        menu.value = rawData.map((item: any) => ({
            ...item,
            is_available: item.is_available === 1

        }))
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const fetchDetailMenu = async (id: number) => {
    isLoading.value = true
    try {
        const response = await fetch(`${baseUrl}/api/menu/${id}`)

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
        mes.value = await response.json()
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

// let item = { "category_id": 1, "name": "Cappucino", "description": "Double espresso with fresh milk", "price": "8.50", "is_available": 1 }


const addNewItem = async (data: object) => { //belum terkoneksi img
    isLoading.value = true

    try {
        const formData = new FormData()
        for (const [key, value] of Object.entries(draft.value)) {
            if (value === null || value === undefined) continue
            if (key === 'is_available') { formData.append(key, value ? '1' : '0') }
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
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const updateItem = async (id: number) => {
    isLoading.value = true

    try {
        const formData = new FormData()
        for (const [key, value] of Object.entries(draft.value)) {
            if (value === null || value === undefined) continue
            if (key === 'is_available') { formData.append(key, value ? '1' : '0') }
            else { formData.append(key, String(value)) }
        }
         if (selectedFiles.value) {
            formData.append('image', selectedFiles.value);
        }
        const response = await fetch(`${baseUrl}/api/menu/${id}`, {
            method: 'PUT',
            // headers: { 'content-type': 'application/json' },
            body: formData
        })

        if (!response.ok) throw new Error(await response.text())
        mes.value = await response.json()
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
// onMounted(() => fetchDetailMenu(1))
</script>

