<script setup>
import { ref, watch, reactive } from "vue";
const keyword = ref("");
const state = reactive({ history: [] });
function addHistory() {
  const k = keyword.value.trim(); // ① 取输入框的字，去掉前后空格这个正则忘了
  if (k === "") return;
  if (state.history.includes(k)) {
  } else {
    state.history.push(k);
  }
  keyword.value = "";
}
watch(
  () => state.history, // 监听 reactive 的属性要写 getter
  (newVal) => console.log("历史变了：", newVal),
  { deep: true }, // 数组内容变了也要听（push 不改引用）
);
</script>

<template>
  <input v-model="keyword" @keyup.enter="addHistory" placeholder="搜索关键字" />
  <ul>
    <li v-for="h in state.history" :key="h">{{ h }}</li>
  </ul>
</template>
<style scoped>
p {
  color: #000;
}
</style>
