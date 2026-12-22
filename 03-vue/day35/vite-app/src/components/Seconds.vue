<script setup>
import { ref, onMounted, onUnmounted } from "vue";
const s = ref(0);
let timer = null;
onMounted(() => {
  timer = setInterval(() => s.value++, 1000);
});
onUnmounted(() => {
  clearInterval(timer);
});
</script>

<template>
  <p>{{ s }}</p>
</template>
<style scoped>
p {
  color: #000;
}
</style>
