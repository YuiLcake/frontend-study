// ============================================================================
// await 到底在干什么
// ============================================================================

function delay(ms) {
  return new Promise((resolve) => setTimeout(() => resolve(ms), ms));
}

// ============================================================================
// 【一】没有 await：拿到的是 Promise 对象，不是值
// ============================================================================
console.log("========== 一、没有 await ==========");

function 取钱(金额) {
  return delay(100).then(() => `取了 ${金额} 元`);
}

const 没await = 取钱(50);          // 没有 await
console.log("  没 await 拿到：", 没await);
console.log("  它是 Promise 吗：", 没await instanceof Promise);
console.log("  想读它的内容：", 没await.值, "← undefined，因为值还在容器里");

// ============================================================================
// 【二】有 await：拿到的是值本身
// ============================================================================
setTimeout(async () => {
  console.log("\n========== 二、有 await ==========");

  const 有await = await 取钱(50);   // 等 100ms，把容器打开
  console.log("  有 await 拿到：", 有await);
  console.log("  它是 Promise 吗：", 有await instanceof Promise, "← 是字符串了");

  // ============================================================================
  // 【三】await 是"暂停键"，只暂停当前这个函数
  // ============================================================================
  console.log("\n========== 三、await 暂停的是谁 ==========");

  async function 慢() {
    console.log("    慢：A");
    await delay(200);
    console.log("    慢：B   ← 200ms 后");
    await delay(200);
    console.log("    慢：C   ← 再 200ms 后");
  }

  async function 快() {
    console.log("    快：X");
    await delay(100);
    console.log("    快：Y   ← 100ms 后");
  }

  慢();
  快();

  // 注意看输出顺序：慢 打印 A 后暂停，快 立刻开始打印 X
  // 说明 await 只暂停"慢"这个函数，整个程序没停

  // ============================================================================
  // 【四】await 后面不是 Promise 会怎样
  // ============================================================================
  setTimeout(async () => {
    console.log("\n========== 四、await 一个普通值 ==========");
    const a = await 5;
    const b = await "字符串";
    const c = await { x: 1 };
    console.log("  await 5 =", a, "| await '字符串' =", b, "| await {x:1} =", JSON.stringify(c));
    console.log("  ← 不是 Promise 就原样返回，不会报错");

    // ============================================================================
    // 【五】await 用在真实请求上
    // ============================================================================
    console.log("\n========== 五、真实请求 ==========");

    const res = await fetch("https://api.github.com/users/YuiLcake");
    console.log("  第一层 await（fetch）→ 拿到响应对象：");
    console.log("    状态码 =", res.status, "| ok =", res.ok);

    const data = await res.json();
    console.log("  第二层 await（json）→ 拿到真正的数据：");
    console.log("    用户名 =", data.login, "| 公开仓库数 =", data.public_repos);

    console.log("  ← 为什么两次 await：fetch 给你响应头/状态码，json() 才把正文解析成对象");

    // ============================================================================
    // 【六】await 的三种错误处理
    // ============================================================================
    setTimeout(async () => {
      console.log("\n========== 六、await 出错了怎么办 ==========");

      async function 会失败() {
        throw new Error("接口挂了");
      }

      // 方式 1：try/catch
      try {
        await 会失败();
      } catch (e) {
        console.log("  方式1 try/catch：", e.message);
      }

      // 方式 2：.catch
      await 会失败().catch((e) => console.log("  方式2 .catch：", e.message));

      // 方式 3：不处理 → 会崩（这里故意注释掉）
      // await 会失败();
    }, 500);
  }, 500);
}, 200);
