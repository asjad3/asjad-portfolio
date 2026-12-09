// Tells Bing (and through it ChatGPT search), Yandex and others that the site changed.
// Run after a deploy: npm run indexnow
const host = "www.asjad.codes";
const key = "8be9a693bd2f9a4e11e8e38e2fe8d54a";
const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(res.status, res.statusText, `${urlList.length} URLs`);
