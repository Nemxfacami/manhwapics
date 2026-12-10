/* ManhwaPics SEO helper - keeps title, description, canonical, Open Graph,
   Twitter and JSON-LD correct on the pages that are built from data.js
   (manhwa.html?m=slug and image.html?m=slug&n=number). */
(function(){
 var SITE_NAME="ManhwaPics";
 function abs(u){try{return new URL(u,location.href).href}catch(e){return u}}
 function clip(s,n){s=String(s||"").replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,"")+"\u2026":s}
 function meta(attr,key,val){
  var el=document.head.querySelector("meta["+attr+'="'+key+'"]');
  if(!el){el=document.createElement("meta");el.setAttribute(attr,key);document.head.appendChild(el)}
  el.setAttribute("content",val);
 }
 function canon(href){
  var el=document.head.querySelector('link[rel="canonical"]');
  if(!el){el=document.createElement("link");el.rel="canonical";document.head.appendChild(el)}
  el.href=href;
 }
 function ld(obj){
  var el=document.getElementById("seo-ld");
  if(!el){el=document.createElement("script");el.type="application/ld+json";el.id="seo-ld";document.head.appendChild(el)}
  el.textContent=JSON.stringify(obj);
 }
 function apply(o){
  var url=abs(o.url),img=o.image?abs(o.image):abs("images/logo.png");
  document.title=o.title;
  meta("name","description",o.desc);
  if(o.keywords)meta("name","keywords",o.keywords);
  meta("name","robots","index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1");
  canon(url);
  meta("property","og:site_name",SITE_NAME);
  meta("property","og:type",o.ogType||"website");
  meta("property","og:title",o.title);
  meta("property","og:description",o.desc);
  meta("property","og:url",url);
  meta("property","og:image",img);
  meta("property","og:image:alt",o.imageAlt||o.title);
  meta("name","twitter:card","summary_large_image");
  meta("name","twitter:title",o.title);
  meta("name","twitter:description",o.desc);
  meta("name","twitter:image",img);
  if(o.ld)ld(o.ld);
 }
 /* use on placeholder / demo views so they never get indexed */
 window.noindexPage=function(){meta("name","robots","noindex,follow")};

 /* manhwa.html?m=slug */
 window.seoManhwa=function(M){
  var n=M.images.length,t=M.title,genres=M.genres||[],alts=M.altNames||[];
  var desc=clip(t+" art gallery: "+n+" HD wallpapers, panels and fan art to view and download free. "+(M.description||""),158);
  var cover=assetUrl(M,M.cover),url="manhwa.html?m="+encodeURIComponent(M.slug);
  var kw=[t,t+" wallpaper",t+" fan art",t+" manhwa",t+" HD images",t+" panels",t+" pfp"]
   .concat(alts,genres.map(function(g){return g+" manhwa"}),["manhwa wallpapers","manhwa art","ManhwaPics"]).join(", ");
  var people=function(v){return(Array.isArray(v)?v:[v]).filter(Boolean).map(function(x){return{"@type":"Person",name:x}})};
  var series={"@type":"ComicSeries",name:t,url:abs(url),image:abs(cover),genre:genres,
   description:clip(M.description||desc,300),inLanguage:"ko"};
  if(alts.length)series.alternateName=alts;
  if(people(M.author).length)series.author=people(M.author);
  if(people(M.artist).length)series.illustrator=people(M.artist);
  apply({title:t+" Wallpapers, Art & Images | "+SITE_NAME,desc:desc,keywords:kw,url:url,image:cover,
   imageAlt:t+" cover",ld:{"@context":"https://schema.org","@graph":[series,
   {"@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"Home",item:abs("index.html")},
    {"@type":"ListItem",position:2,name:"Manhwa",item:abs("manhwa-list.html")},
    {"@type":"ListItem",position:3,name:t,item:abs(url)}]}]}});
 };

 /* image.html?m=slug&n=number */
 window.seoImage=function(M,I,N){
  var nm=I.name||M.title+" #"+N,img=assetUrl(M,I.file),url="image.html?m="+encodeURIComponent(M.slug)+"&n="+N;
  var desc=clip(I.caption||(nm+" from "+M.title+". View and download this manhwa image in HD for free on "+SITE_NAME+"."),158);
  var kw=[nm,M.title+" wallpaper",M.title+" fan art"].concat(I.tags||[],M.genres||[],["manhwa wallpaper","manhwa art"]).join(", ");
  apply({title:nm+" \u2013 "+M.title+" Art | "+SITE_NAME,desc:desc,keywords:kw,url:url,image:img,imageAlt:nm,
   ld:{"@context":"https://schema.org","@graph":[
    {"@type":"ImageObject",name:nm,description:desc,contentUrl:abs(img),thumbnailUrl:abs(img),url:abs(url),
     keywords:(I.tags||[]).concat(M.genres||[]).join(", "),isPartOf:{"@type":"ComicSeries",name:M.title,url:abs("manhwa.html?m="+encodeURIComponent(M.slug))}},
    {"@type":"BreadcrumbList",itemListElement:[
     {"@type":"ListItem",position:1,name:"Home",item:abs("index.html")},
     {"@type":"ListItem",position:2,name:M.title,item:abs("manhwa.html?m="+encodeURIComponent(M.slug))},
     {"@type":"ListItem",position:3,name:nm,item:abs(url)}]}]}});
 };
})();
