<script setup>
import { ref, computed, watch, onMounted } from "vue";
const newText = ref("");
const list = ref([
  { id: 1, text: "学习单词", done: false },
  { id: 2, text: "编程练习", done: false },
]);

const left = computed(() => list.value.filter((t) => !t.done).length);

function add() {
  if (!newText.value.trim()) return;
  list.value.push({
    id: Date.now(),
    text: newText.value.trim(),
    done: false,
  });
  newText.value = "";
}
function remove(id) {
  list.value = list.value.filter((x) => x.id !== id);
}
watch(
  list,
  (newList) => {
    localStorage.setItem("todo-list", JSON.stringify(newList));
    console.log("我监控到newList了");
  },
  { deep: true },
);
onMounted(() => {
  const readList = localStorage.getItem("todo-list");

  if (readList !== null) {
    list.value = JSON.parse(readList);
    console.log(readList);
  }
});
</script>

<template>
  <input v-model="newText" placeholder="新待办" @keyup.enter="add" />
  <button @click="add">添加</button>
  <ul>
    <li
      v-for="(item, i) in list"
      :key="item.id"
      @click="item.done = !item.done"
      :class="{ done: item.done }"
    >
      {{ i + 1 }}. {{ item.text }}
      <button @click.stop="remove(item.id)">删</button>
    </li>
  </ul>
  <p>还剩 {{ left }} 条没做</p>
</template>
<style scoped>
li {
  list-style: none;
}
.done {
  text-decoration: line-through;
  color: rgb(99, 98, 98);
}
</style>
