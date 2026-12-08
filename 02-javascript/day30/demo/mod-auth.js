// 演示 live binding：导出一个 let，外部能读到实时变化
export let currentUser = null;

export function login(user) {
  currentUser = user;
  return currentUser;
}

export function logout() {
  currentUser = null;
  return currentUser;
}
