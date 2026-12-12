import Activity, { STATUS, Meeting, ApiError, request } from "./activity.js";
const act = new Activity({ title: "活动1", capacity: 100 });
console.log(act.title);
console.log(act.capacity);
console.log(act.status);
console.log(STATUS.DRAFT, STATUS.PUBLISHED);

act.join();
act.join();
act.join();
console.log(act.enrolled);
console.log(act.full);

console.log(Object.keys(act));

const meeting = new Meeting({ title: "会议1", capacity: 50, room: "A101" });
console.log(meeting.title);
console.log(meeting.capacity);
console.log(meeting.room);
console.log("是不是活动？", meeting instanceof Activity);

act.enrolled = 999;

try {
  await request("./this-file-does-not-exist.json");
} catch (e) {
  if (e instanceof ApiError) {
    console.log("状态码", e.status);
    console.log("错误名", e.name);
  } else {
    console.log("不是 ApiError：", e);
  }
}
