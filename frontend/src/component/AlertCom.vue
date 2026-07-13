<template>
    <div class="wrapper-alert fixed bottom-12 right-2 z-99 flex flex-col-reverse items-end-safe">
        <div :class="`text-center relative bg-(--color-selection)  w-fit my-2 ${borderType(al.type)} border-4 padd items-center-safe`"
            v-for="al in alerts" @dblclick="removeAlert(al.id)">
            <div :id="al.id" :class="al.type" v-if="al.type === 'success'" class="flex justify-center-safe ">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    :stroke="`var(--color-${al.type})`" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-circle-check-big-icon lucide-circle-check-big">
                    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                    <path d="m9 11 3 3L22 4" />
                </svg>
            </div>
            <div :id="al.id" :class="al.type" v-if="al.type === 'info'" class="flex justify-center-safe padd">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    :stroke="`var(--color-${al.type})`" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-info-icon lucide-info">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4" />
                    <path d="M12 8h.01" />
                </svg>
            </div>
            <div :id="al.id" :class="al.type" v-if="al.type === 'error'" class="flex justify-center-safe padd">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    :stroke="`var(--color-${al.type})`" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-circle-x-icon lucide-circle-x">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m15 9-6 6" />
                    <path d="m9 9 6 6" />
                </svg>
            </div>
            <div :id="al.id" :class="al.type" v-if="al.type === 'warning'" class="flex justify-center-safe padd">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    :stroke="`var(--color-${al.type})`" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-triangle-alert-icon lucide-triangle-alert">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                </svg>
            </div>
            <p>{{ al.message }}</p>

        </div>

    </div>
</template>

<script setup>
import { useAlert } from './composables/useAlert';


const { alerts, removeAlert } = useAlert()
const borderType = (type) => {
    if(type === 'success') return 'border-(--color-success)'
    if(type === 'error') return 'border-(--color-error)'
    if(type === 'info') return 'border-(--color-info)'
    if(type === 'warning') return 'border-(--color-warning)'
}
</script>