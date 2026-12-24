import {readFileSync} from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
);
const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must contain 1-4 posts");
  process.exit(1);
}
const pattern = /^https:\/\/x\.com\/musafirlah\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`Invalid post URL: ${post}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json contains duplicate posts");
  process.exit(1);
}
console.log("OK");
