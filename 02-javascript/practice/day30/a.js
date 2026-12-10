import { inc } from "./counter.js"; // 静态 import，放在文件顶部

export function a() {
  for (let i = 0; i < 3; i++) {
    inc();
  }
}
