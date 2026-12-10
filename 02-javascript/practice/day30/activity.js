export const STATUS = { DRAFT: "草稿", PUBLISHED: "已发布" };
export default function Activity({ title, capacity = 0 }) {
  this.title = title;
  this.capacity = capacity;
  this.enrolled = 0;
  this.status = STATUS.DRAFT;
}
