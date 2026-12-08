// 模块级状态：全页面只有一份
let n = 0;

console.log("[mod-counter] 我被求值了（只应该出现一次）");

export function inc() {
  n++;
  return n;
}

export function reset() {
  n = 0;
  return n;
}

export function get() {
  return n;
}
