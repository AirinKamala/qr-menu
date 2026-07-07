import number from "lodash-es/number";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useOrderStore = defineStore("order", () => {
  const cart = ref([]);
  const baseUrl = "http://localhost:3000";
  const photoUrl = "http://localhost:3000/uploads/";
  const activeModal = ref("");
  const mes = ref("");
  const error = ref("");
  const recentSearch = ref(
    JSON.parse(localStorage.getItem("recentSearch")) ?? [],
  );

  const filterInput = ref({
    query: "",
    cat: "",
  });

  const clearHistory = () => {
    recentSearch.value = [];
    localStorage.setItem("recentSearch", []);
  };

  const orderState = ref([]);

  return {
    cart,
    baseUrl,
    activeModal,
    recentSearch,
    mes,
    clearHistory,
    photoUrl,
    error,
    filterInput,
    orderState,
  };
});
