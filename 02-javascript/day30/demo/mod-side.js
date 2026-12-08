// 只为了副作用：不导出任何东西
console.log("[mod-side] 我只是被引入，没导出任何东西");
window.__sideLoaded = (window.__sideLoaded || 0) + 1;
