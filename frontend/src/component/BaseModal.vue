<template>
    <div v-if="props.isOpen" class="z-998 fixed h-screen w-full m-0 p-0 flex justify-center">
        <div id="overlay" class="absolute  z-998 bg-slate-900/20 backdrop-blur-xs w-full h-screen" @click="$emit('click', $event)"></div>
        <div class="absolute z-999 self-center padd rounded-xl bg-white flex flex-col gap-2">
            <slot></slot>
        </div>

    </div> 
</template>

<script setup lang="ts">

const props = defineProps({
    isOpen: {type: Boolean , default: false},
})
defineEmits(['click'])
</script>

<!-- Base modal-overlay

redeign admin Ui  -->