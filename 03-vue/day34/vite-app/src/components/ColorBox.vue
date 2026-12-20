<script setup>
import { ref } from "vue";
const done = ref(false);
</script>

<template>
  <div class="box" :class="{ done: done }">你好</div>
  <button @click="done = !done">点我</button>
</template>

<style scoped>
.box {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 8px;
  background: #e8ecf1;
  color: #1c1f24;
  transition: background 0.2s;
}
.box.done {
  background: #ff8a5c; /* 换成别的颜色也行 */
  color: #fff;
}
</style>
