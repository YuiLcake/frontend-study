// 命名导出：一个文件导出多个
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function mul(a, b) {
  return a * b;
}

// 顺带一个默认导出，演示「两者共存」
export default function square(n) {
  return n * n;
}

console.log("[mod-math] 被求值了");
