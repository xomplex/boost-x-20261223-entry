// Validator for POSTS.json — deterministic shape check for the boost-x entry.
// Exits non-zero on any malformed or duplicate post URL.
const data = JSON.parse(await Deno.readTextFile(new URL("./POSTS.json", import.meta.url)));
const errors: string[] = [];
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  errors.push("posts must be an array of 1-4 URLs");
}
const seen = new Set<string>();
for (const url of data.posts ?? []) {
  if (!/^https:\/\/x\.com\/musafirlah\/status\/\d+$/.test(url)) errors.push(`bad post url: ${url}`);
  if (seen.has(url)) errors.push(`duplicate post: ${url}`);
  seen.add(url);
}
if (errors.length) { console.error(errors.join("\n")); Deno.exit(1); }
console.log(`OK: ${data.posts.length} posts listed for boost-x`);
