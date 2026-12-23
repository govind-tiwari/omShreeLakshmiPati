// IndexNow ping for Bing/Yandex (Google does not use IndexNow).
// Usage: node scripts/indexnow-ping.mjs [url ...]
// No args: submits sitemap URLs fetched from the live sitemap (max 10000).
// Key file must stay live at https://www.waterproofingoslservices.com/3f80cae7c58dfd507e0678e3a1730d05.txt
const KEY = '3f80cae7c58dfd507e0678e3a1730d05'
const HOST = 'www.waterproofingoslservices.com'
let urls = process.argv.slice(2)
if (!urls.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
})
console.log('IndexNow', res.status, urls.length, 'urls')
