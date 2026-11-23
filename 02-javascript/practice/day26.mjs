//写一个延时函数 delay(ms)，返回一个在 ms 毫秒后完成的 Promise，用 await delay(1000) 验证
function delay(ms) {
  return new Promise((resolve) => setTimeout(() => resolve(), ms));
}
await delay(1000);
console.log("等了1000ms");

//观察顺序：写出下面代码的输出顺序，再跑一次验证
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
//A C D B
//实测是A D C B

//fetch 真实数据：请求 https://api.github.com/users/YuiLcake/repos， 打印每个仓库的 name 和 stargazers_count
async function loadRepo() {
  const res = await fetch("https://api.github.com/users/YuiLcake/repos");
  const repos = await res.json();
  repos.forEach((repo) => {
    console.log(`${repo.name}-${repo.stargazers_count}★`);
  });
  return repos;
}
await loadRepo();

async function loadRepo2(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}
try {
  const data = await loadRepo2(
    "https://api.github.com/repos/YuiLcake/this-does-not-exist-xyz",
  );
  console.log("成功", data);
} catch (e) {
  console.log("catch 接住：", e.message);
}
//后面没有头绪了

//加错误处理：把第 3 题包进 try/catch，并判断 res.ok。 然后用一个不存在的地址（如 .../repos/YuiLcake/不存在的仓库）测试 catch 能不能接住

//串行 vs 并行：用 delay 做三个 200ms 的任务，分别用串行和 Promise.all 跑， 用 Date.now() 打印两者耗时
const t1 = Date.now();
await delay(200);

await delay(200);

await delay(200);
console.log("串行耗时：", Date.now() - t1, "ms");

const t2 = Date.now();
await Promise.all([delay(200), delay(200), delay(200)]);
console.log("并行耗时：", Date.now() - t2, "ms");

//挑战：写 loadAll(urls)，接收一个地址数组， 并行请求全部地址，返回每个地址的 { url, status, ok }。 提示：Promise.all(urls.map(async (u) => {...}))
const webs = [
  "https://api.github.com/users/YuiLcake/repos",
  "https://www.bilibili.com/",
  "https://www.douyu.com/6657",
];
async function loadAll(urls) {
  return Promise.all(
    urls.map(async (u) => {
      try {
        const res = await fetch(u);
        return { url: u, status: res.status, ok: res.ok };
      } catch (e) {
        return { url: u, status: 0, ok: false }; // 网络失败也要有返回值
      }
    }),
  );
}
const b = await loadAll(webs);
console.log(b);
