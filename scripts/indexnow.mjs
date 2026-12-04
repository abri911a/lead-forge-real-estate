// Tell Bing and the other IndexNow engines that pages are new or changed. Run by hand AFTER a deploy is live:
//   node scripts/indexnow.mjs            -> every page in the live sitemap
//   node scripts/indexnow.mjs /path ...  -> only these pages
// The key is public by design: it only proves that we control the site.
const HOST = "waleedproperty.com";
const KEY = "3439e4ad07961e3a701aa16193e3b012";
const BASE = `https://${HOST}`;
const keyLocation = `${BASE}/${KEY}.txt`;

const keyRes = await fetch(keyLocation);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file is not live at ${keyLocation}. Deploy first.`);
  process.exit(1);
}
const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => new URL(p, BASE).href)
  : [...(await (await fetch(`${BASE}/sitemap.xml`)).text()).matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
// 200 = accepted, 202 = accepted, key check pending
console.log(res.status, res.statusText, `${urlList.length} pages`, await res.text());
process.exit(res.ok ? 0 : 1);
