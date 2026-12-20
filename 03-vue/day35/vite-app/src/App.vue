<script setup>
import { ref, reactive, watch, onMounted } from "vue";
import LifeCycle from "./components/LifeCycle.vue";

/* ---------- ① reactive：整个对象变成响应式 ---------- */
const state = reactive({ count: 0, name: "熙熙" });

/* ---------- ② ref 对比：要写 .value ---------- */
const countRef = ref(0);

/* ---------- ③ watch：监听 state.count 的变化，记日志 ---------- */
const watchLog = ref([]);
watch(
  () => state.count,
  (newVal, oldVal) => {
    watchLog.value.unshift(`${oldVal} → ${newVal}`);
  }
);

/* ---------- ④ 综合：onMounted 读 + watch 写 localStorage ---------- */
const saved = ref(0);

onMounted(() => {
  const s = localStorage.getItem("day35-count");
  if (s !== null) saved.value = Number(s);
});

watch(saved, (v) => {
  localStorage.setItem("day35-count", String(v));
});

/* ---------- ⑤ 控制子组件显示/隐藏，看它的生命周期 ---------- */
const showChild = ref(true);
</script>

<template>
  <h1>Day 35 · reactive / watch / 生命周期</h1>

  <section class="card">
    <h2>① reactive：直接 state.count，不用 .value</h2>
    <p>state.count = {{ state.count }}，state.name = {{ state.name }}</p>
    <button @click="state.count++">state.count +1</button>
    <button @click="state.name = state.name === '熙熙' ? '麦俊熙' : '熙熙'">改名字</button>
    <p class="tip">运行时是：<code>state.count</code>；不用写 <code>state.value.count</code>。</p>
  </section>

  <section class="card">
    <h2>② 对比 ref：要写 .value</h2>
    <p>countRef = {{ countRef }}</p>
    <button @click="countRef++">countRef +1</button>
    <p class="tip">
      模板里 {{ countRef }} 自动拆（不用 .value）；但 <code>&lt;script&gt;</code> 里要 <code>countRef.value++</code>。
    </p>
  </section>

  <section class="card">
    <h2>③ watch：state.count 每变一次，记一条</h2>
    <p>点上面「state.count +1」再看这里。</p>
    <ul>
      <li v-for="(item, i) in watchLog" :key="i">{{ item }}</li>
    </ul>
    <p v-if="watchLog.length === 0" class="tip">还没有记录。</p>
  </section>

  <section class="card">
    <h2>④ 综合：onMounted 读 localStorage + watch 写回</h2>
    <p>saved = {{ saved }}</p>
    <button @click="saved++">saved +1（会存到 localStorage）</button>
    <p class="tip">刷新页面后 saved 会从 localStorage 里读回来（上一个人存的值）。</p>
  </section>

  <section class="card">
    <h2>⑤ 生命周期：子组件什么时候被创建、更新、销毁</h2>
    <button @click="showChild = !showChild">
      {{ showChild ? "隐藏它（销毁）" : "显示它（重新创建）" }}
    </button>
    <LifeCycle v-if="showChild" />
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
h1 { color: #2f8f63; font-size: 22px; }
.tip { color: #5f6772; font-size: 14px; }
code { background: #f2f4f7; padding: 1px 5px; border-radius: 4px; }
</style>
