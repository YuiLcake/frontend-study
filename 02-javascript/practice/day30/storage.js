const PREFIX = "todo-";

export function save(key, data) {
  console.log("【storage.save 被调用】key =", key, "data =", data);
  localStorage.setItem(PREFIX + key, JSON.stringify(data));
}

export function load(key) {
  console.log("【storage.load 被调用】key =", key);
  const raw = localStorage.getItem(PREFIX + key);
  if (raw === null) {
    return null;
  }
  return JSON.parse(raw);
}

export function test() {
  console.log("【storage.test 被调用】");
}
