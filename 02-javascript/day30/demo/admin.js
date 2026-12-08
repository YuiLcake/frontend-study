// 演示动态 import：只有需要时才加载
console.log("[admin] 我被加载了");

export function showPanel() {
  const box = document.createElement("div");
  box.className = "admin-box";
  box.textContent = "🔧 管理后台已加载（这一段是 admin.js 动态生成的）";
  return box;
}
