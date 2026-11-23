// ============================================================================
// delay 在 await 下到底怎么发挥作用 —— 全过程时间线
// ============================================================================

const t0 = Date.now();
const 经过 = () => String(Date.now() - t0).padStart(5);

function delay(ms) {
  console.log(`${经过()}ms  [delay] ① 被调用，参数 ms = ${ms}`);
  console.log(`${经过()}ms  [delay] ② 创建 Promise（此刻是 pending）`);

  return new Promise((resolve) => {
    console.log(`${经过()}ms  [delay] ③ executor 立刻执行（同步的）`);
    console.log(`${经过()}ms  [delay] ④ 登记一个 ${ms}ms 后的定时器，然后把 resolve 存起来`);
    console.log(`${经过()}ms  [delay] ⑤ executor 结束，delay 立刻返回 pending 的 Promise`);

    setTimeout(() => {
      console.log(`${经过()}ms  [delay] ⑦ 定时器到点了，调用 resolve()`);
      console.log(`${经过()}ms  [delay] ⑧ Promise 变成 fulfilled`);
      resolve();
    }, ms);
  });
}

console.log(`${经过()}ms  主流程：A`);
const p = delay(100);
console.log(`${经过()}ms  主流程：B  —— 拿到 p，它现在是：`, p);
console.log(`${经过()}ms  主流程：C  —— 注意 delay 已经返回了，没有卡住`);

console.log(`${经过()}ms  主流程：⑥ 执行到 await p，在这里等（其他代码不受影响）`);
await p;
console.log(`${经过()}ms  主流程：D  —— await 结束了！`);

// ============================================================================
// 为什么 setTimeout(resolve, ms) 能直接写，不用包一层函数
// ============================================================================
setTimeout(() => {
  console.log("\n========== setTimeout(resolve, ms) 的简写 ==========");

  // 下面两种写法完全等价：
  //   new Promise((resolve) => setTimeout(resolve, 100))
  //   new Promise((resolve) => setTimeout(() => resolve(), 100))

  function delayA(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function delayB(ms) {
    return new Promise((resolve) => setTimeout(() => resolve(), ms));
  }

  console.log("  两种写法都行，因为 setTimeout 的第一个参数就是个函数，resolve 正好是函数");
  console.log("  typeof resolve = function");

  // ============================================================================
  // resolve 传值 vs 不传值
  // ============================================================================
  setTimeout(async () => {
    console.log("\n========== resolve 传不传值的区别 ==========");

    function delay带值(ms, 值) {
      return new Promise((resolve) => setTimeout(() => resolve(值), ms));
    }

    const 空 = await delayA(20);
    const 有值 = await delay带值(20, "好了");

    console.log("  resolve() 没传值 → await 拿到：", 空);
    console.log("  resolve('好了')   → await 拿到：", 有值);
    console.log("  ← delay 里 resolve 不带值，所以 await delay() 永远得到 undefined");

    // ============================================================================
    // 多个 delay 串起来，时长会累加
    // ============================================================================
    console.log("\n========== 连续 await 会累加时长 ==========");
    const t1 = Date.now();
    await delayA(100);
    await delayA(100);
    await delayA(100);
    console.log("  三个 delay(100) 串起来，实际耗时：", Date.now() - t1, "ms");
    console.log("  ← 因为 await 是真的一个一个等");

    const t2 = Date.now();
    await Promise.all([delayA(100), delayA(100), delayA(100)]);
    console.log("  Promise.all 三个 delay(100)，耗时：", Date.now() - t2, "ms");
    console.log("  ← 同时等，所以只要一个的时间");
  }, 50);
}, 300);
