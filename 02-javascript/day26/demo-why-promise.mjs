// ============================================================================
// 为什么非要用 Promise 包一层？—— 因为 await 不认普通的 setTimeout
// ============================================================================

const t0 = Date.now();
const 经过 = () => String(Date.now() - t0).padStart(5);

// ---------- 版本 A：不用 Promise，直接 setTimeout ----------
console.log("========== 版本 A：不用 Promise ==========");

function delay_无Promise(ms) {
  setTimeout(() => {
    console.log(`${经过()}ms  [A] 定时器到点了`);
  }, ms);
}

console.log(`${经过()}ms  [A] 准备 await`);
await delay_无Promise(100);
console.log(`${经过()}ms  [A] await 之后的代码（注意时间戳！）`);

// ↑ 如果 await 真的等了 100ms，这里应该是 100ms 之后

// ---------- 版本 B：用 Promise ----------
setTimeout(async () => {
  console.log("\n========== 版本 B：用 Promise ==========");

  function delay_有Promise(ms) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`${经过()}ms  [B] 定时器到点了，调用 resolve`);
        resolve();
      }, ms);
    });
  }

  console.log(`${经过()}ms  [B] 准备 await`);
  await delay_有Promise(100);
  console.log(`${经过()}ms  [B] await 之后的代码（时间戳变了）`);

  // ---------- 关键区别 ----------
  setTimeout(() => {
    console.log("\n========== 关键区别 ==========");
    console.log(
      "  版本 A：await 立刻返回，根本没等 —— 因为 delay 返回的是 undefined",
    );
    console.log(
      "  版本 B：await 真的等了 100ms —— 因为 delay 返回的是 Promise",
    );
    console.log("");
    console.log("  await 的规则：");
    console.log("    后面是 Promise → 等它完成");
    console.log("    后面不是 Promise → 立刻返回（等于没写 await）");

    // ---------- Promise 在这里的真正作用 ----------
    setTimeout(async () => {
      console.log("\n========== Promise 在这里的真正作用 ==========");
      console.log("  setTimeout 只有一个『到点了要执行的回调』");
      console.log("  它没有『完成了』这个概念，也没有状态");
      console.log("  Promise 有状态：pending → fulfilled");
      console.log("  await 等的就是这个状态变化");
      console.log("");
      console.log(
        "  所以 Promise 不是为了传值，是为了造一个『可以被等待的东西』",
      );

      // ---------- 想让 delay 传值也可以 ----------
      function delay_带值(ms, 值) {
        return new Promise((resolve) => setTimeout(() => resolve(值), ms));
      }
      const v = await delay_带值(50, "我带了值出来");
      console.log("\n  如果 resolve 传值，await 就能拿到：", v);

      // ---------- 现代写法：node 自带的 Promise 版 setTimeout ----------
      console.log("\n========== node 22+ 自带的版本 ==========");
      const { setTimeout: sleep } = await import("node:timers/promises");
      const t = Date.now();
      await sleep(100);
      console.log("  await sleep(100) 耗时：", Date.now() - t, "ms");
      console.log("  ← 官方库内部也是用 Promise 包出来的，思路一样");
    }, 200);
  }, 300);
}, 200);
