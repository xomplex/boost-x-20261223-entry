// Validator for POSTS.json — checks the boost-x entry shape deterministically.
const data = JSON.parse(await Deno.readTextFile(new URL("./POSTS.json", import.meta.url)));
const errors: string[] = [];
if (typeof data.account !== "string" || !data.account) errors.push("account missing");
if (data.play_code !== "makefun-soybean-crocus-bulb") errors.push("play_code mismatch");
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) errors.push("posts must be 1-4");
const seen = new Set<string>();
for (const p of data.posts ?? []) {
  if (!/^https:\/\/x\.com\/musafirlah\/status\/\d+$/.test(p.url ?? "")) errors.push(`bad post url: ${p.url}`);
  if (!/^https:\/\/x\.com\/makefunai\/status\/\d+$/.test(p.in_reply_to_or_quote_of ?? "")) errors.push(`bad target url: ${p.in_reply_to_or_quote_of}`);
  if (seen.has(p.in_reply_to_or_quote_of)) errors.push(`duplicate target: ${p.in_reply_to_or_quote_of}`);
  seen.add(p.in_reply_to_or_quote_of);
}
if (errors.length) { console.error(errors.join("\n")); Deno.exit(1); }
console.log(`OK: ${data.posts.length} posts by @${data.account}, play code ${data.play_code}`);
