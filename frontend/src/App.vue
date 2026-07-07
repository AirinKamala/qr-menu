<script setup>
import { onMounted, ref } from 'vue'
import AdminPage from './component/view/AdminPage.vue'
import OrderPage from './component/view/OrderPage.vue';
import UserPage from './component/view/UserPage.vue';
import BaseModal from './component/BaseModal.vue';
import { RouterView } from 'vue-router';

// const isLoading = ref(false)
// const menu = ref([])

// const fetchMenu = async() =>{
//   isLoading.value = true
//   try {
//     const response = await fetch('http://localhost:3000/api/menu')
//     const results = await response.json()

//     menu.bind
//     menu.value = results
//   } catch (err) {
//     throw err
//   } finally{
//     isLoading.value = false
//   }
// }

// onMounted(()=>fetchMenu())
</script>

<template>
  <!-- <div id="applayout">
    <div id="header">
      <h1>Cafetaria</h1>
      <p>Enjoy, brew, and chill</p>
    </div>
    <div v-if="isLoading" id="loading">Loading menu items ......</div>
    <div id="menu-list">
      <div v-for="me in menu" :key="me.id" class="card">
        <h3>{{me.name}}</h3>
        <p>{{me.description}}</p>
        <h4>${{me.price.toLocaleString('id','ID')}}</h4>
        <hr>
      </div>
    </div>


  </div> -->
<RouterView></RouterView>
  
</template>

<style scoped></style>
