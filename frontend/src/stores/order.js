import { defineStore } from "pinia";
import { computed, reactive, ref } from "vue";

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

  const bookmark = ref(JSON.parse(localStorage.getItem("bookmarklist")) ?? []);

  const filterInput = ref({
    query: "",
    cat: "",
  });

  const clearHistory = () => {
    recentSearch.value = [];
    localStorage.setItem("recentSearch", []);
  };

  const isBookmarked = (id) => {
    const findId = bookmark.value.find((b) => b === id);
    if (findId) {
      bookmark.value = bookmark.value.filter((i) => i !== id)
      localStorage.setItem("bookmarklist", JSON.stringify(bookmark.value));
    }
    if (!findId) {
      bookmark.value.push(id);
      localStorage.setItem("bookmarklist", JSON.stringify(bookmark.value));
    }
  };

  const orderState = ref([]);
  const orderCount = computed(()=>orderState.value.length)
  const saveOrder = () =>{
      localStorage.setItem('order_list', JSON.stringify(orderState.value) || [])
  }
  return {
    cart,
    baseUrl,
    activeModal,
    recentSearch,
    mes,
    saveOrder,
    clearHistory,
    isBookmarked,
    photoUrl,
    error,
    filterInput,
    orderState,
    bookmark,
    orderCount
  };
});
