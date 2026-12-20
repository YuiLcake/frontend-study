<script setup>
// 这个组件专门用来观察"生命周期"：它被创建、更新、销毁时会各留下一条记录
import { ref, onMounted, onUpdated, onUnmounted } from "vue";

const log = ref(["setup：组件刚被创建（DOM 还没挂上）"]);
const n = ref(0);

onMounted(() => {
  log.value.push("onMounted：DOM 已经挂上了");
});

onUpdated(() => {
  // 注意：这里只用 console.log，不往 log 里 push。
  // 如果在 onUpdated 里改响应式数据 → 又触发一次更新 → onUpdated 再来 → 无限循环。
  console.log("onUpdated：数据变了，DOM 更新完了（第 " + n.value + " 次）");
});

onUnmounted(() => {
  // 组件销毁后它也显示不出来了，所以写在 console 里
  console.log("onUnmounted：组件要销毁了");
});
</script>

<template>
  <div class="life">
    <p>n = {{ n }}</p>
    <button @click="n++">n +1</button>
    <p class="tip">点 n +1，F12 的 Console 里会多一行 onUpdated。</p>
    <ul>
      <li v-for="(item, i) in log" :key="i">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
.life { border: 1px dashed #b9c2cc; border-radius: 8px; padding: 10px 16px; }
li { font-size: 14px; }
.tip { color: #5f6772; font-size: 13px; }
</style>
