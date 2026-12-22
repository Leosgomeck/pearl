/* Writes the static pages index.html (English), es.html, ar.html and hi.html, plus sitemap.xml.
   index.html is also the template: edit its markup, the texts in assets/js or app.js, then run
       node tools/build.cjs
   It opens index.html in Chromium (needs the "playwright" package), lets app.js fill in each language,
   and saves the result, so that every text is in the HTML without JavaScript. Running it twice changes nothing. */
const {chromium}=require("playwright"), http=require("http"), fs=require("fs"), path=require("path");
const ROOT=path.resolve(__dirname,".."), SITE="https://leosgomeck.github.io/pearl/", NAME="PEARL Equine Advisory";
const PAGES={en:{file:"index.html",url:SITE,loc:"en_US"},es:{file:"es.html",url:SITE+"es.html",loc:"es_ES"},ar:{file:"ar.html",url:SITE+"ar.html",loc:"ar_AE"},hi:{file:"hi.html",url:SITE+"hi.html",loc:"hi_IN"}};
const MIME={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css",".jpg":"image/jpeg",".png":"image/png",".woff2":"font/woff2"};

function serve(){
  return new Promise(ok=>{const s=http.createServer((q,r)=>{
    let p=decodeURIComponent(new URL(q.url,"http://x").pathname); if(p.endsWith("/")) p+="index.html";
    const f=path.join(ROOT,p); if(!f.startsWith(ROOT)){r.writeHead(403);return r.end();}
    fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{"content-type":MIME[path.extname(f)]||"application/octet-stream"});r.end(e?"":d);});
  }).listen(0,"127.0.0.1",()=>ok(s));});
}

/* runs inside the page */
function fill({l,page,SITE,NAME}){
  lang=l; render();
  const T=I18N[l], $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const set=(s,v)=>$(s).setAttribute("content",v);
  set('meta[property="og:title"]',T["seo.title"]); set('meta[property="og:description"]',T["seo.desc"]);
  set('meta[property="og:url"]',page.url); set('meta[property="og:locale"]',page.loc);
  // structured data: only facts that are already on the site
  const org={"@type":"Organization","@id":SITE+"#organization",name:NAME,alternateName:["PEARL","PEARL – Professional Equine Advisory for Results & Learning"],url:SITE,
    logo:{"@type":"ImageObject",url:SITE+"img/emblem-360.png",width:360,height:360},image:SITE+"img/og-image.jpg",description:T["seo.desc"],
    areaServed:"Worldwide",knowsAbout:[...new Set(I18N.en.team.flatMap(m=>m.t))],member:I18N.en.team.map((m,i)=>({"@id":SITE+"#person-"+(i+1)}))};
  const people=I18N.en.team.map((m,i)=>({"@type":"Person","@id":SITE+"#person-"+(i+1),name:m.n.replace(/^Dra?\.\s*/,""),honorificPrefix:"Dr.",honorificSuffix:m.c,
    image:SITE+m.img,description:T.team[i].p,knowsAbout:m.t,memberOf:{"@id":SITE+"#organization"},sameAs:[m.li,...(/Marcio Nunes/.test(m.n)?["https://www.youtube.com/@realmarcionunes"]:[])]}));
  const web=[{"@type":"WebSite","@id":SITE+"#website",name:NAME,url:SITE,inLanguage:["en","es","ar","hi"],publisher:{"@id":SITE+"#organization"}},
    {"@type":"WebPage","@id":page.url+"#webpage",url:page.url,name:T["seo.title"],description:T["seo.desc"],inLanguage:l,isPartOf:{"@id":SITE+"#website"},about:{"@id":SITE+"#organization"}}];
  let ld=$("#ld"); if(!ld){ld=document.createElement("script"); ld.type="application/ld+json"; ld.id="ld"; document.head.append(ld,"\n");}
  ld.textContent=JSON.stringify({"@context":"https://schema.org","@graph":[org,...people,...web]}).replace(/</g,"\\u003c");
  // leave out what only makes sense in a running page
  $("#artGrid").innerHTML=""; $("#studyGrid").innerHTML=""; // both hidden by the CSS
  $$("form select").forEach(s=>s.innerHTML="");
  $$("[data-count]").forEach(e=>e.textContent=e.dataset.count+"+");
  $$("#menu a").forEach(a=>{a.classList.remove("active"); if(!a.className) a.removeAttribute("class");});
  $("#nav").classList.remove("scrolled");
  ["#sky","#heroArt","#progress","html","body"].forEach(s=>$(s).removeAttribute("style"));
  $("#sky").removeAttribute("width"); $("#sky").removeAttribute("height");
  return "<!doctype html>\n"+document.documentElement.outerHTML.replace(/ style=""/g,"").replace(/\s*<\/body>\s*<\/html>\s*$/,"\n</body>\n</html>\n");
}

(async()=>{
  const srv=await serve(), browser=await chromium.launch();
  const pg=await browser.newPage({reducedMotion:"reduce"}); let bad=null; pg.on("pageerror",e=>bad=e);
  const out={};
  for(const [l,page] of Object.entries(PAGES)){
    await pg.goto(`http://127.0.0.1:${srv.address().port}/`); // always from the template, with nothing saved
    out[page.file]=await pg.evaluate(fill,{l,page,SITE,NAME});
    if(bad) throw bad;
  }
  await browser.close(); srv.close();
  let changed=false;
  for(const f in out){const p=path.join(ROOT,f); if(!fs.existsSync(p)||fs.readFileSync(p,"utf8")!==out[f]){fs.writeFileSync(p,out[f]); changed=true; console.log("updated",f);}}
  if(!changed) return console.log("nothing to update");
  const day=new Date().toISOString().slice(0,10);
  const alts=[...Object.entries(PAGES).map(([l,p])=>[l,p.url]),["x-default",SITE]].map(([l,u])=>`    <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join("\n");
  fs.writeFileSync(path.join(ROOT,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${Object.values(PAGES).map(p=>`  <url>\n    <loc>${p.url}</loc>\n    <lastmod>${day}</lastmod>\n${alts}\n  </url>`).join("\n")}\n</urlset>\n`);
  console.log("updated sitemap.xml");
})().catch(e=>{console.error(e);process.exit(1);});
