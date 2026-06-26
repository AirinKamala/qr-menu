<template>
    <div id="layoutt">
        <div id="page">
            <h1>Order Page</h1>
            <hr>

            <div id="wrapper">
                <div class="class" style="display: flex; ">
                    <h2>me.name</h2>
                    <span> me.qty x me.price</span>
                    <h3>Rp me.qty x me.price</h3>
                </div>
            </div>

            <div>
                <h2>Grand total: <span>gTotal</span></h2>
            </div>

            <button @click="handleOrder">Order</button> 
            <button>Cancel</button> 
        </div>
    </div>
</template>
<script setup lang="ts">


const handleOrder = () => {
    console.log('handle order');
}
</script>