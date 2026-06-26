<template>
    
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const isLoading = ref(false)
const fetchProduct = async() => {
    isLoading.value = true

    try {
        const response = await fetch('/api/menu')
        if(!response.ok) return 
    } catch (err) {
        throw err
    } finally{
        isLoading.value = false
    }
}

onMounted(fetchProduct())
</script>