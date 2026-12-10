import { save, load } from "./storage.js";
import { a } from "./a.js";
import { b } from "./b.js";
import Activity, { STATUS } from "./activity.js";

const input = document.querySelector("#newTodo");
const addBtn = document.querySelector("#addBtn");
const errorBox = document.querySelector("#error");
const countBox = document.querySelector("#count");
const list = document.querySelector("#list");
const roleSelect = document.querySelector("#role");
const adminZone = document.querySelector("#admin-zone");

const STORAGE_KEY = "list";

// ---------- 2. 从 localStorage 读出来 ----------
// 读不到就是 []，保证后面能用数组方法
let todos = load(STORAGE_KEY) || [];

// ---------- 3. 存回去 ----------
//用storaged代替了

// ---------- 4. 显示错误 ----------
function showError(msg) {
  errorBox.textContent = msg;
  if (msg) {
    input.classList.add("invalid");
  } else {
    input.classList.remove("invalid");
  }
}

// ---------- 5. 校验 ----------
// 返回 true 表示通过，false 表示拦住
function validate(text) {
  if (text === "") {
    showError("内容不能为空");
    return false;
  }
  if (text.length < 2) {
    showError("至少 2 个字");
    return false;
  }
  if (text.length > 50) {
    showError("最多 50 个字");
    return false;
  }
  // 重复检查：已有的待办里有没有同名的
  const dup = todos.some(function (t) {
    return t.text === text;
  });
  if (dup) {
    showError("这条待办已经有了");
    return false;
  }
  showError("");
  return true;
}

// ---------- 6. 渲染列表 ----------
function render() {
  list.innerHTML = ""; // 先清空（数据量小，重画最简单）

  todos.forEach(function (todo) {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = todo.text; // 用 textContent，不用 innerHTML（防 XSS）

    const delBtn = document.createElement("button");
    delBtn.textContent = "×";

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);

    // 用 dataset 把 id 挂在 DOM 上，事件委托时能取回来
    li.dataset.id = todo.id;
  });

  // 统计
  const left = todos.filter(function (t) {
    return !t.done;
  }).length;
  countBox.textContent = "共 " + todos.length + " 条，未完成 " + left + " 条";
}

// ---------- 7. 添加 ----------
function addTodo() {
  const text = input.value.trim();
  if (!validate(text)) return; // 不合格就退出

  todos.push({
    id: Date.now(), // 用时间戳当唯一 id
    text: text,
    done: false,
  });

  save("list", todos); // ← 关键：每次改动都要存
  render();
  input.value = "";
  input.focus();
}

// ---------- 8. 事件：点击 + 回车 ----------
addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTodo();
});

// 边打边撤掉错误提示（第 7 节的 input 策略）
input.addEventListener("input", function () {
  if (input.value.trim() !== "") showError("");
});

// ---------- 9. 事件委托：切换完成态 + 删除 ----------
list.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.tagName === "BUTTON") {
    // 删除：filter 留下不等于这个 id 的
    todos = todos.filter(function (t) {
      return t.id !== id;
    });
  } else {
    // 切换完成态：map 生成新数组
    todos = todos.map(function (t) {
      if (t.id === id) t.done = !t.done;
      return t;
    });
  }

  save("list", todos);
  render();
});

// ---------- 10. 首次渲染（把存过的显示出来）----------
render();

a();
b();

const act = new Activity({ title: "活动1", capacity: 100 });
console.log(act.title);
console.log(act.capacity);
console.log(act.status);
console.log(STATUS.DRAFT, STATUS.PUBLISHED);

let adminloaded = false;
roleSelect.addEventListener("change", async function () {
  if (roleSelect.value != "admin") return;
  if (adminloaded) return;

  console.log("当前选择的角色是", roleSelect.value);

  const admin = await import("./admin.js");
  adminZone.appendChild(admin.showPanel());
  adminloaded = true;
});
