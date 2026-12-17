<script setup>
// 每个 .vue 文件就是一个组件：数据 + 模板 + 样式 住在一起
import { ref } from "vue";

const num = ref(0);          // 自己的数据，跟别的组件没关系
</script>

<template>
  <span class="counter">
    <button @click="num--">-1</button>
    <b>{{ num }}</b>
    <button @click="num++">+1</button>
  </span>
</template>

<style scoped>
/* scoped：这几行样式只对当前组件生效，不会污染别的组件 */
.counter { display: inline-flex; align-items: center; gap: 8px; }
b { color: #2f8f63; font-size: 18px; min-width: 24px; text-align: center; }
</style>
