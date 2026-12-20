<script setup>
// <script setup> 里写的东西，模板直接用，不用再 return（编译器自动帮你 return）
import { ref } from "vue";
import Counter from "./components/Counter.vue"; // 引入一个组件
import ColorBox from "./components/ColorBox.vue";
import Todo from "./components/Todo.vue";

const count = ref(0); // 昨天的 ref，用法一样
</script>

<template>
  <h1>Day 34 · 单文件组件</h1>

  <section class="card">
    <h2>① App.vue 自己的 ref</h2>
    <p>count = {{ count }}</p>
    <button @click="count++">+1</button>
    <button @click="count = count - 1">-1</button>
    <button @click="count = 0">归零</button>
  </section>

  <section class="card">
    <h2>② 同一个组件用了两次，各自独立</h2>
    <p>第一个：<Counter /></p>
    <p>第二个：<Counter /></p>

    <p class="tip">点第一个的 +1，第二个不会动 —— 每个组件有自己的 num。</p>
  </section>

  <section class="card">
    <p><ColorBox /></p>
  </section>

  <section class="card">
    <p><Todo /></p>
  </section>
</template>

<style scoped>
.card {
  background: #fff;
  border: 1px solid #e3e7ec;
  border-radius: 10px;
  padding: 14px 20px;
  margin: 14px 0;
}
h1 {
  color: #2f8f63;
  font-size: 22px;
}
.tip {
  color: #5f6772;
  font-size: 14px;
}
</style>
