export const STATUS = { DRAFT: "草稿", PUBLISHED: "已发布" };
export default class Activity {
  #enrolled = 0;

  constructor({ title, capacity = 0 }) {
    this.title = title;

    this.capacity = capacity;
    this.status = STATUS.DRAFT;
  }

  static create(options) {
    if (
      !options ||
      typeof options.title !== "string" ||
      options.title.trim() === ""
    ) {
      throw new Error("title不能为空");
    }
    return new Activity(options);
  }

  get enrolled() {
    return this.#enrolled;
  }

  get full() {
    return this.#enrolled >= this.capacity;
  }

  set enrolled(v) {
    console.warn("enrolled 是只读的，请用 join()");
  }

  join() {
    if (this.full) return false;
    this.#enrolled++;
    return true;
  }
}

//
export class Meeting extends Activity {
  constructor(objects) {
    super(objects);
    this.room = objects.room;
  }
  join() {
    return "会议版 / " + super.join();
  }
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
export async function request(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new ApiError("请求失败", res.status);
  }
  return res.json();
}
