import { ref } from "vue";

const alerts = ref([

])
let counter = 0

export function useAlert () {
    function showAlert (type,message, duration = 4000) {
        const id = counter++
        alerts.value.push({id, type, message})

        if(duration > 0) {
            setTimeout(()=>{
                removeAlert(id)
            },duration)
        }
    }

    function removeAlert(id) {
        alerts.value = alerts.value.filter(a => a.id !== id)
    }

    const error = (message) => showAlert('error', message)
    const info = (message) => showAlert('info', message)
    const success = (message) => showAlert('success', message)
    const warning = (message) => showAlert('warning', message)
    return {
        error, info, success, warning, showAlert, removeAlert, alerts
    }
}

