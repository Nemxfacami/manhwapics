/* ManhwaPics sitemap + robots generator
   Run from the site folder (the one that has js/data.js):

     node gen_sitemap.js https://yourdomain.com

   - writes sitemap.xml (pages + every manhwa + every image, with image tags for Google Images)
   - writes robots.txt
   - swaps the YOUR-DOMAIN.com placeholder in the .html files for your real domain
   Run it again after adding new manhwa/images to data.js. */
const fs=require("fs"),path=require("path"),vm=require("vm");
const SITE=(process.argv[2]||"https://YOUR-DOMAIN.com").replace(/\/+$/,"");
const root=__dirname,today=new Date().toISOString().slice(0,10);

const ctx={window:{},document:{},location:{href:SITE+"/",origin:SITE},navigator:{},console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,"js","data.js"),"utf8"),ctx);
const MANHWA=vm.runInContext("MANHWA",ctx),assetUrl=vm.runInContext("assetUrl",ctx);

const x=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
const abs=u=>/^https?:\/\//i.test(u)?u:SITE+"/"+String(u).replace(/^\/+/,"");
const url=(loc,pri,freq,extra="")=>`  <url>\n    <loc>${x(abs(loc))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>${extra}\n  </url>`;
const imgTag=(loc,title,cap)=>`\n    <image:image>\n      <image:loc>${x(abs(loc))}</image:loc>${title?`\n      <image:title>${x(title)}</image:title>`:""}${cap?`\n      <image:caption>${x(cap)}</image:caption>`:""}\n    </image:image>`;

const out=[];
out.push(url("",  "1.0","daily"));
out.push(url("manhwa-list.html","0.9","daily"));
out.push(url("links.html","0.6","weekly"));
let imgPages=0;
MANHWA.forEach(m=>{
 const imgs=m.images.slice(0,1000).map(im=>imgTag(assetUrl(m,im.file),im.name||m.title,im.caption)).join("");
 out.push(url("manhwa.html?m="+encodeURIComponent(m.slug),"0.8","weekly",imgTag(assetUrl(m,m.cover),m.title+" cover",m.title)+imgs));
 m.images.forEach((im,i)=>{imgPages++;
  out.push(url("image.html?m="+encodeURIComponent(m.slug)+"&n="+(i+1),"0.5","monthly",imgTag(assetUrl(m,im.file),im.name||m.title+" #"+(i+1),im.caption)))});
});
if(out.length>50000)console.warn("WARNING: over 50,000 URLs. Split the sitemap into several files and add a sitemap index.");

fs.writeFileSync(path.join(root,"sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${out.join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(root,"robots.txt"),
`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

let swapped=0;
fs.readdirSync(root).filter(f=>f.endsWith(".html")).forEach(f=>{
 const p=path.join(root,f),s=fs.readFileSync(p,"utf8");
 if(s.includes("YOUR-DOMAIN.com")&&SITE!=="https://YOUR-DOMAIN.com"){fs.writeFileSync(p,s.split("https://YOUR-DOMAIN.com").join(SITE));swapped++}
});
console.log(`sitemap.xml: ${out.length} URLs (${MANHWA.length} manhwa, ${imgPages} image pages) | robots.txt written | domain set in ${swapped} html file(s)`);
