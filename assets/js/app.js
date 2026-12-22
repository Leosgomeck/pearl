function renderV2(){
  const T=I18N[lang];
  $("#gallery").innerHTML=GALLERY.map(([f,c],i)=>`<figure class="${c}"><img src="img/${f}.jpg" alt="${esc(T.gallery[i])}" loading="lazy"><figcaption>${esc(T.gallery[i])}</figcaption></figure>`).join("");
  $("#mentorGrid").innerHTML=[0,1,2,3].map(()=>`<article class="mentor"><div class="ph"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7"/><path d="M6 36c0-8 6-12 14-12s14 4 14 12"/></svg></div><div><h3>${esc(T["mt.name"])}</h3><div class="cred" style="color:var(--gold);font-size:.82rem;font-weight:600">${esc(T["mt.role"])}</div></div><p>${esc(T["mt.bio"])}</p><div class="social">${SOCIAL_ICONS.map(s=>`<span>${s}</span>`).join("")}</div></article>`).join("");
  $("#posters").innerHTML=T.posters.map(p=>`<article class="poster"><button type="button" class="thumb" data-zoom="${esc(p.img.replace('.jpg','-full.jpg'))}" data-cap="${esc(p.t)}" aria-label="${esc(T.zoom)}"><img src="${esc(p.img)}" alt="${esc(p.t)}" loading="lazy"><span class="zi"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M11 8v6M8 11h6"/></svg></span></button><div><span class="ev">${esc(p.ev)}</span><h3>${esc(p.t)}</h3><p>${esc(p.a)}</p>${p.k?`<div class="key">${esc(p.k)}</div>`:""}<button type="button" class="hint" data-zoom="${esc(p.img.replace('.jpg','-full.jpg'))}" data-cap="${esc(p.t)}">${esc(T.zoom)} →</button></div></article>`).join("");
  $$(".lec").forEach((el,i)=>{const l=T.lecs[i]; if(l&&l.m) el.querySelector(".meta span").textContent=l.m;});
  $$(".lec .go").forEach(a=>{a.href="https://www.youtube.com/@realmarcionunes";a.target="_blank";a.rel="noopener";a.removeAttribute("data-interest");a.setAttribute("aria-label",T["lec.yt"]);});
  $$(".event").forEach((el,i)=>{const e=T.events[i]; const b=el.querySelector(".badge"); b.className="badge"+(e.k==="past"?" past":""); b.textContent=T["ag.badge."+e.k]; if(!e.d) el.querySelector(".date .d").textContent="•";});
  $$(".member").forEach((el,i)=>{const m=T.team[i]; if(m.img){el.querySelector(".portrait").innerHTML=`<img src="${esc(m.img)}" alt="${esc(m.n)}">`;}});
}



function openVideo(i){
  const T=I18N[lang]; const l=T.lecs[i]||{}; const id=LEC_IDS[i];
  let vp=document.getElementById("vp");
  if(!vp){document.body.insertAdjacentHTML("beforeend",`<div class="vp" id="vp" role="dialog" aria-modal="true" aria-label="Video"><div class="vp-box"><button type="button" class="vp-x" aria-label="Close">×</button><div class="vp-frame"></div><div class="vp-cap"></div></div></div>`);vp=document.getElementById("vp");
    vp.addEventListener("click",e=>{if(e.target===vp||e.target.closest(".vp-x"))closeVideo();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&vp.classList.contains("open"))closeVideo();});}
  const cc=`&cc_load_policy=1&cc_lang_pref=${lang}&hl=${lang}`;
  const src=id?`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1${cc}`:`https://www.youtube-nocookie.com/embed/videoseries?list=${YT_UPLOADS}&autoplay=1&rel=0&modestbranding=1${cc}`;
  vp.querySelector(".vp-frame").innerHTML=`<iframe src="${src}" title="${esc(l.t||"")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`;
  vp.querySelector(".vp-cap").textContent=(l.t||"")+(l.by?" · "+l.by:"");
  vp.classList.add("open"); document.documentElement.style.overflow="hidden";
  vpOpener=document.activeElement; const x=vp.querySelector(".vp-x"); x.setAttribute("aria-label",(LBI[lang]||LBI.en).close); x.focus();
}
let vpOpener=null;
function closeVideo(){const vp=document.getElementById("vp"); if(!vp)return; vp.classList.remove("open"); vp.querySelector(".vp-frame").innerHTML=""; document.documentElement.style.overflow=""; if(vpOpener&&vpOpener.focus&&vpOpener!==document.body) vpOpener.focus();}
function renderV7(){
  $$(".lec").forEach((el,i)=>{const a=el.querySelector(".go"); if(!a)return; a.removeAttribute("target"); a.href=LEC_IDS[i]?`https://www.youtube.com/watch?v=${LEC_IDS[i]}`:"#lectures"; a.onclick=e=>{e.preventDefault();openVideo(i);}; el.style.cursor="pointer"; el.onclick=e=>{if(!e.target.closest("a"))openVideo(i);};});
}
function renderV4(){
  const T=I18N[lang];
  $$(".member").forEach((el,i)=>{const m=T.team[i]; if(m&&m.li&&!el.querySelector(".li-link")){el.querySelector(".yrs").insertAdjacentHTML("beforebegin",`<a class="li-link" href="${esc(m.li)}" target="_blank" rel="noopener">${SOCIAL_ICONS[0]}<span>${esc(T.li)}</span></a>`);}});
  $$(".art").forEach((el,i)=>{const a=T.arts[i]; const s=el.querySelector(".foot span:last-child"); if(a&&a.u&&s){s.outerHTML=`<a class="art-link" href="${esc(a.u)}recent-activity/all/" target="_blank" rel="noopener">${esc(T.soon)} →</a>`;}});
  const c=T.collab;
  const card=(m,tag,cls)=>{const ini=m.n.replace(/^(Prof\.|Dra?\.|أ\.د\.|د\.)\s*/,"").split(" ").map(s=>s[0]).slice(0,2).join("");return `<article class="mentor${cls}"><div class="ph"><span>${esc(ini)}</span></div><div><h3>${esc(m.n)}</h3><div class="cred" style="color:var(--gold);font-size:.82rem;font-weight:600">${esc(m.r)}</div></div><p>${esc(m.b)}</p>${tag}</article>`};
  $("#mentorGrid").innerHTML=card(c,`<span class="sample collab-tag">${esc(c.r)}</span>`," collab")+T.real.map(m=>card(m,`<span class="sample collab-tag">${esc(T["mt.real"])}</span>`," collab")).join("");
  $$(".member").forEach((el,i)=>{const m=T.team[i]; if(m&&!m.y){const y=el.querySelector(".yrs"); if(y) y.style.display="none";}});
  $$("#logbook .sec-head .sample, #articles .sec-head .sample").forEach(s=>s.style.display="none");
}
function renderV3(){
  const T=I18N[lang];
  $("#logList").innerHTML=T.logbook.map((e,i)=>`<article class="log${i%2?" alt":""}"><figure><img src="img/${e.img}.jpg" alt="${esc(e.t)}" loading="lazy"></figure><div class="log-body"><span class="log-when">${esc(e.d)} · ${esc(e.w)}</span><h3>${esc(e.t)}</h3><p>${esc(e.p)}</p></div></article>`).join("");
  $("#mentorGrid").innerHTML=T.mentors.map(m=>{const ini=m.n.replace(/^(Prof\.|Dra?\.|أ\.د\.|د\.)\s*/,"").split(" ").map(s=>s[0]).slice(0,2).join("");return `<article class="mentor"><div class="ph"><span>${esc(ini)}</span></div><div><h3>${esc(m.n)}</h3><div class="cred" style="color:var(--gold);font-size:.82rem;font-weight:600">${esc(m.r)}</div></div><p>${esc(m.b)}</p><div class="social">${SOCIAL_ICONS.map(s=>`<span>${s}</span>`).join("")}</div><span class="sample" style="font-size:.64rem">${esc(T["mt.sample"])}</span></article>`}).join("");
}

let libF="all", lbIdx=0, lbList=[];
function renderV11(){
  const T=I18N[lang], it=T["lib.items"];
  lbList=it.map((x,i)=>i);
  const n3=i=>String(i+1).padStart(3,"0");
  $("#libOpen").innerHTML=`<span class="lib-mosaic" aria-hidden="true">${[0,1,12,26,50,52].filter(i=>i<it.length).map(i=>`<img src="img/lib/lib-${n3(i)}-th.jpg?v=2" alt="" loading="lazy" width="480" height="480">`).join("")}</span><span class="lib-open-txt"><b>${esc(T["lib.open"])}</b><small>${esc(T["lib.count"])} · ${esc(T["lib.hint"])}</small></span><span class="lib-open-arr" aria-hidden="true">&rarr;</span>`;
  $("#libxTitle").innerHTML=T["lib.title"]; $("#libxCount").textContent=T["lib.count"];
  $("#libx .libx-x").setAttribute("aria-label",T["lib.close"]);
  $("#libGrid").innerHTML=lbList.map((i,j)=>{const x=it[i];return `<figure class="lib-item" data-j="${j}" tabindex="0" role="button" aria-label="${esc(x.t)}"><img src="img/lib/lib-${n3(i)}-th.jpg?v=2" alt="${esc(x.t)}" loading="lazy" width="${x.w}" height="${x.h}"><figcaption><span class="lib-n">${n3(i)}</span><b>${esc(x.t)}</b></figcaption></figure>`}).join("");
  $$(".lib-item").forEach(el=>{const o=()=>openLb(+el.dataset.j); el.onclick=o; el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();o();}};});
  const lb=$("#lb"); lb.querySelector(".lb-x").setAttribute("aria-label",T["lib.close"]); lb.querySelector(".lb-prev").setAttribute("aria-label",T["lib.prev"]); lb.querySelector(".lb-next").setAttribute("aria-label",T["lib.next"]);
  if(lb.classList.contains("open")) paintLb();
}
let libxOpener=null;
function openLibx(){libxOpener=document.activeElement; const d=$("#libx"); d.classList.add("open"); d.setAttribute("aria-hidden","false"); document.documentElement.style.overflow="hidden"; d.querySelector(".libx-x").focus();}
function closeLibx(){const d=$("#libx"); d.classList.remove("open"); d.setAttribute("aria-hidden","true"); document.documentElement.style.overflow=""; if(libxOpener&&libxOpener.focus) libxOpener.focus();}
document.addEventListener("click",e=>{if(e.target.closest("#libOpen")) openLibx(); else if(e.target.closest(".libx-x")) closeLibx();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#libx").classList.contains("open")&&!$("#lb").classList.contains("open")) closeLibx();});
let lbMode="lib";
/* tip images carry a ?v= query so browsers fetch a fresh copy after an image is replaced; bump TIP_VER (content.js) when a tip image changes */
const tipSrc=n=>`img/tips/tip-${n}.jpg?v=${TIP_VER[n]||2}`;
function lbItem(){
  const T=I18N[lang];
  if(lbMode==="tips"){const it=T["tips.items"], x=it[lbIdx], n=String(lbIdx+1).padStart(2,"0");
    return {src:tipSrc(n), t:x.t, p:`${T["tips.tip"]} ${n} · ${x.c} · ${x.by.map(b=>b[0]).join(" & ")}`, c:T["tips.credit"], name:`pearl-tip-${n}.jpg`, len:it.length};}
  const i=lbList[lbIdx], x=T["lib.items"][i], n=String(i+1).padStart(3,"0");
  return {src:`img/lib/lib-${n}.jpg`, t:x.t, p:`${T["lib.ph"]} ${n}`, c:T["lib.credit"]+` · ${x.w}×${x.h}px`, name:`pearl-library-${n}.jpg`, len:lbList.length};
}
function paintLb(){
  const T=I18N[lang], x=lbItem(), lb=$("#lb");
  const img=lb.querySelector("img"); img.src=x.src; img.alt=x.t;
  lb.querySelector("h3").textContent=x.t; lb.querySelector("p").textContent=x.p;
  lb.querySelector("small").textContent=x.c;
  const a=lb.querySelector(".lb-dl"); a.href=x.src; a.setAttribute("download",x.name); a.textContent=T["lib.dl"];
}
let lbOpener=null;
function openLb(j,mode){lbOpener=document.activeElement; lbMode=mode||"lib"; lbIdx=j; paintLb(); const lb=$("#lb"); lb.classList.add("open"); lb.setAttribute("aria-hidden","false"); document.documentElement.style.overflow="hidden"; lb.querySelector(".lb-x").focus();}
function closeLb(){const lb=$("#lb"); lb.classList.remove("open"); lb.setAttribute("aria-hidden","true"); document.documentElement.style.overflow=$("#libx").classList.contains("open")?"hidden":""; if(lbOpener&&lbOpener.focus) lbOpener.focus();}
function stepLb(d){const L=lbItem().len; lbIdx=(lbIdx+d+L)%L; paintLb();}
document.addEventListener("click",e=>{const b=e.target.closest("[data-lb]"); if(b){const a=b.dataset.lb; if(a==="close")closeLb(); else stepLb(a==="next"?1:-1);} else if(e.target.id==="lb") closeLb();});
document.addEventListener("keydown",e=>{if(!$("#lb").classList.contains("open"))return; if(e.key==="Escape")closeLb(); else if(e.key==="ArrowRight")stepLb(document.documentElement.dir==="rtl"?-1:1); else if(e.key==="ArrowLeft")stepLb(document.documentElement.dir==="rtl"?1:-1);});

function renderV12(){
  const T=I18N[lang];
  $("#tipList").innerHTML=T["tips.items"].map((x,i)=>{const n=String(i+1).padStart(2,"0");return `<article class="tip${i%2?" alt":""}">
    <button type="button" class="tip-fig" data-i="${i}" aria-label="${esc(T["tips.zoom"])}: ${esc(x.t)}"><img src="${tipSrc(n)}" alt="${esc(x.t)}" loading="lazy"><span class="tip-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span></button>
    <div class="tip-body"><div class="tip-top"><span class="tip-n">${esc(T["tips.tip"])} <b>${n}</b></span><span class="tip-cat">${esc(x.c)}</span></div>
    <h3>${esc(x.t)}</h3>
    <div class="tip-blk tsci"><span>${esc(T["tips.sci"])}</span><p class="tip-clamp">${esc(x.s)}</p><button type="button" class="tip-more" data-i="${i}">${esc(T["tips.more"]||"Read more")} →</button></div>
    <div class="tip-blk tprac"><span>${esc(T["tips.prac"])}</span><p>${esc(x.p)}</p></div>
    <div class="tip-by">${esc(T["tips.by"])} ${x.by.map(b=>/^https?:/.test(b[1])?`<a href="${esc(b[1])}" target="_blank" rel="noopener">${esc(b[0])}</a>`:esc(b[0])).join(" &amp; ")}</div></div></article>`}).join("");
  $$(".tip-fig, .tip-more").forEach(b=>b.onclick=()=>openRd("tips",+b.dataset.i));
}

function renderV13(){
  const T=I18N[lang];
  // team: skill highlights list instead of tags, no years
  $$(".member").forEach((el,i)=>{const sk=V13_SK[lang][i]; const tg=el.querySelector(".tags"); if(sk&&tg){tg.outerHTML=`<div class="skills"><span>${esc(T["tm.skills"])}</span><ul>${sk.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;} const y=el.querySelector(".yrs"); if(y) y.remove();});
  // colleagues: move collaborating professor card(s) out of the mentors grid
  const cg=$("#colGrid"); cg.innerHTML=""; $$("#mentorGrid .mentor.collab").forEach(c=>{ if(!c.querySelector(".collab-tag")||c.querySelector(".collab-tag").textContent!==T["mt.real"]) cg.appendChild(c); });
  // publications, newest first
  $("#pubList").innerHTML=[...PUBS].sort((a,b)=>b.y-a.y).map(x=>`<li class="pub"><span class="pub-y">${esc(x.y)}</span><div class="pub-b"><h3>${esc(x.t)}</h3><p class="pub-c">${esc(x.a)}. ${esc(x.y)}. “${esc(x.t)}” <i>${esc(x.j)}</i> ${esc(x.v)}. <a href="https://doi.org/${esc(x.doi)}" target="_blank" rel="noopener">https://doi.org/${esc(x.doi)}</a></p><div class="pub-act">${x.pdf?`<a class="pub-btn gold" href="${esc(x.pdf)}" download>${esc(T["pb.pdf"])} ↓</a>`:""}<a class="pub-btn" href="https://doi.org/${esc(x.doi)}" target="_blank" rel="noopener">${esc(T["pb.doi"])} ↗</a></div></div></li>`).join("");
}
function renderV19(){
  const T=I18N[lang];
  $("#tsCards").innerHTML=(T["ts.items"]||[]).map((x,i)=>`<div class="ts-col"><figure class="ts-quote"><span class="ts-mark" aria-hidden="true">&ldquo;</span><blockquote dir="ltr" lang="en">${x.q.map(p=>`<p>${esc(p)}</p>`).join("")}</blockquote><figcaption><b><bdi>${esc(x.who)}</bdi></b><span>${esc(T["ts.nat"])}: ${esc(x.nat)}</span><span>${esc(T["ts.work"])}: ${esc(x.work)}</span></figcaption></figure><div class="ts-box">${((typeof TS_PH!=="undefined"&&TS_PH[i])||[]).map(n=>`<button type="button" class="ts-ph" data-zoom="img/testimonials/p${n}.jpg" data-cap="${esc(T["ts.phcap"])} · ${esc(x.who)}" aria-label="${esc(T.zoom||"")}: ${esc(T["ts.phcap"])} · ${esc(x.who)}"><img src="img/testimonials/p${n}-th.jpg" alt="" loading="lazy" width="640" height="640"></button>`).join("")}</div></div>`).join("");
}
/* v21: reader dialog (image + full text side by side) for tips and posters; lectures audio/CC; publications by year */
let rdMode="tips", rdIdx=0, rdOpener=null;
function rdData(){
  const T=I18N[lang];
  if(rdMode==="tips"){const it=T["tips.items"], x=it[rdIdx], n=String(rdIdx+1).padStart(2,"0");
    const full=(x.full||x.s).split(/\n\s*\n/).map(p=>`<p${x.full?' dir="ltr" lang="en"':""}>${esc(p)}</p>`).join("");
    const refs=(x.refs&&x.refs.length)?`<div class="rd-refs"><span>${esc(T["tips.refs"])}</span><ol dir="ltr" lang="en">${x.refs.map(r=>`<li>${esc(r)}</li>`).join("")}</ol></div>`:"";
    return {len:it.length, src:tipSrc(n), alt:x.t, meta:`${T["tips.tip"]} ${n} · ${x.c}`, t:x.t,
      html:`<div class="rd-blk"><span>${esc(T["tips.sci"])}</span>${full}</div>${refs}<div class="rd-blk rd-key"><span>${esc(T["tips.prac"])}</span><p>${esc(x.p)}</p></div><div class="rd-by">${esc(T["tips.by"])} ${x.by.map(b=>/^https?:/.test(b[1])?`<a href="${esc(b[1])}" target="_blank" rel="noopener">${esc(b[0])}</a>`:esc(b[0])).join(" &amp; ")}</div><small>${esc(T["tips.credit"])}</small>`};}
  const P=T.posters, p=P[rdIdx], X=(T["poster.x"]||[])[rdIdx]||{}, au=p.a.split(" · ")[0];
  if(X.ref){ const L=[X.doi_url?`<a class="pub-btn gold" href="${esc(X.doi_url)}" target="_blank" rel="noopener">DOI ↗</a>`:"", X.rg?`<a class="pub-btn" href="${esc(X.rg)}" target="_blank" rel="noopener">ResearchGate ↗</a>`:""].join("");
    return {len:P.length, src:p.img.replace(".jpg","-full.jpg"), alt:p.t, meta:p.ev, t:p.t,
      html:`<dl class="rd-dl"><dt>${esc(T["sd.ref"])}</dt><dd dir="ltr">${esc(X.ref)}</dd></dl>${L?`<div class="pub-act">${L}</div>`:""}<div class="rd-blk rd-key"${X.lang?` lang="${X.lang}" dir="ltr"`:` dir="ltr"`}><span>${esc(T["sd.abs"])}${X.lang&&T["sd.pt"]?` · ${esc(T["sd.pt"])}`:""}</span>${X.b.split(/\n\s*\n/).map(q=>`<p>${esc(q)}</p>`).join("")}</div>${X.np&&T["sd.np"]?`<small>${esc(T["sd.np"])}</small>`:""}`};}
  return {len:P.length, src:p.img.replace(".jpg","-full.jpg"), alt:p.t, meta:p.ev, t:p.t,
    html:`<dl class="rd-dl"><dt>${esc(T["sd.ref"])}</dt><dd dir="ltr">${esc(`${au}. ${I18N.en.posters[rdIdx].t}. ${((I18N.en["poster.x"]||[])[rdIdx]||X).r||p.a}.`)}${X.doi?` <a href="https://doi.org/${esc(X.doi)}" target="_blank" rel="noopener">doi:${esc(X.doi)}</a>`:(X.rg||RG_PROFILE)?` <a href="${esc(X.rg||RG_PROFILE)}" target="_blank" rel="noopener">ResearchGate ↗</a>`:""}</dd></dl>${X.b?`<div class="rd-blk rd-key"><span>${esc(T["sd.abs"])}</span><p>${esc(X.b)}</p></div>`:""}`};
}
function paintRd(){
  const T=I18N[lang], d=rdData(), rd=$("#rd"), box=rd.querySelector(".rd-img");
  const im=box.querySelector("img"); im.src=d.src; im.alt=d.alt; box.classList.remove("z"); box.scrollTo(0,0);
  rd.querySelector(".rd-meta").textContent=d.meta; rd.querySelector("h3").textContent=d.t; rd.querySelector(".rd-body").innerHTML=d.html; rd.querySelector(".rd-txt").scrollTo(0,0);
  rd.querySelector(".rd-x").setAttribute("aria-label",T["lib.close"]); rd.querySelector(".rd-prev").setAttribute("aria-label",T["lib.prev"]); rd.querySelector(".rd-next").setAttribute("aria-label",T["lib.next"]);
  box.setAttribute("aria-label",(LBI[lang]||LBI.en).zin);
}
function openRd(mode,i){
  let rd=$("#rd");
  if(!rd){document.body.insertAdjacentHTML("beforeend",`<div class="rd" id="rd" role="dialog" aria-modal="true" aria-labelledby="rdT" hidden><div class="rd-box"><button type="button" class="rd-img"><img alt=""></button><div class="rd-txt"><div class="rd-top"><span class="rd-meta"></span><span class="rd-ctl"><button type="button" class="rd-prev">&#8249;</button><button type="button" class="rd-next">&#8250;</button><button type="button" class="rd-x">&times;</button></span></div><h3 id="rdT"></h3><div class="rd-body"></div></div></div></div>`); rd=$("#rd");
    rd.addEventListener("click",e=>{ if(e.target===rd||e.target.closest(".rd-x")) closeRd(); else if(e.target.closest(".rd-prev")) stepRd(-1); else if(e.target.closest(".rd-next")) stepRd(1); else if(e.target.closest(".rd-img")) rd.querySelector(".rd-img").classList.toggle("z"); });
    document.addEventListener("keydown",e=>{ if(rd.hidden) return; const r=document.documentElement.dir==="rtl"; if(e.key==="Escape") closeRd(); else if(e.key==="ArrowRight") stepRd(r?-1:1); else if(e.key==="ArrowLeft") stepRd(r?1:-1); });}
  rdOpener=document.activeElement; rdMode=mode; rdIdx=i; paintRd(); rd.hidden=false; requestAnimationFrame(()=>rd.classList.add("open")); document.documentElement.style.overflow="hidden"; rd.querySelector(".rd-x").focus();
}
function stepRd(d){const L=rdData().len; rdIdx=(rdIdx+d+L)%L; paintRd();}
function closeRd(){const rd=$("#rd"); rd.classList.remove("open"); rd.hidden=true; document.documentElement.style.overflow=""; if(rdOpener&&rdOpener.focus) rdOpener.focus();}
function renderV21(){
  const T=I18N[lang];
  // posters open the reader (poster + abstract side by side)
  $$("#posters .poster").forEach((el,i)=>{ el.querySelectorAll("[data-zoom]").forEach(b=>{b.removeAttribute("data-zoom"); b.onclick=()=>openRd("posters",i);}); const h=el.querySelector(".hint"); if(h) h.textContent=T["sd.view"]+" →"; const t=el.querySelector(".thumb"); if(t) t.setAttribute("aria-label",T["sd.view"]+": "+T.posters[i].t); });
  // lectures: original audio + subtitles
  $$(".lec").forEach((el,i)=>{const l=T.lecs[i]; if(!l) return; const m=el.querySelector(".meta"); const au=(l.m||"").split(" · ")[1]||""; m.querySelectorAll(".lec-au").forEach(x=>x.parentNode.removeChild(x));
    m.insertAdjacentHTML("beforeend",`${au?`<span class="lec-au"><i>${esc(T["lec.audio"])}:</i> ${esc(au)}</span>`:""}<span class="lec-au cc"><b aria-hidden="true">CC</b> ${esc(T["lec.cc"])}</span>`);});
  const ic=$("#invChips"); if(ic) ic.innerHTML=(T["lec.inv.c"]||[]).map(c=>`<li>${esc(c)}</li>`).join("");
  // publications: grouped by year, newest first, external link only (no uploads)
  const ys=[...new Set(PUBS.map(x=>x.y))].sort((a,b)=>b-a);
  $("#pubList").innerHTML=ys.map(y=>`<li class="pub-yr"><h3 class="pub-yh">${esc(y)}</h3><ol>${PUBS.filter(x=>x.y===y).map(x=>{const u=x.url||(x.doi?`https://doi.org/${x.doi}`:""); const cite=x.r?(()=>{const k=x.r.lastIndexOf(u); return k<0?esc(x.r):`${esc(x.r.slice(0,k))}<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>${esc(x.r.slice(k+u.length))}`;})():`<i>${esc(x.j)}</i> ${esc(x.v)}, ${esc(x.y)}.${u?` <a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>`:""}`;
    return `<li class="pub"><div class="pub-b"><h3>${esc(x.t)}</h3>${x.a?`<p class="pub-a">${esc(x.a)}</p>`:""}<p class="pub-c">${cite}</p>${u?`<div class="pub-act"><a class="pub-btn gold" href="${esc(u)}" target="_blank" rel="noopener">${esc(T["pb.doi"])} ↗</a></div>`:""}</div></li>`}).join("")}</ol></li>`).join("");
}
/* v38: search metadata per language, complete link texts, photo descriptions, and the full tip/abstract texts in the page (hidden; the reader dialog shows them) */
function renderV38(){
  const T=I18N[lang];
  if(T["seo.title"]) document.title=T["seo.title"];
  const ds=$('meta[name="description"]'); if(ds&&T["seo.desc"]) ds.content=T["seo.desc"];
  const cn=$('link[rel="canonical"]'), alt=$(`link[hreflang="${lang}"]`); if(cn&&alt) cn.href=alt.href;
  const more=(el,t)=>{if(el&&t) el.insertAdjacentHTML("beforeend",`<span class="vh"> · ${esc(t)}</span>`);};
  $$(".member").forEach((el,i)=>more(el.querySelector(".li-link"),T.team[i]&&T.team[i].n));
  $$("#pubList .pub").forEach(el=>more(el.querySelector(".pub-btn"),el.querySelector("h3").textContent));
  $$(".lec").forEach((el,i)=>{const a=el.querySelector(".go"), l=T.lecs[i]; if(!a||!l) return; a.removeAttribute("aria-label"); a.insertAdjacentHTML("beforeend",`<span class="vh">${esc(T["lec.yt"])}: ${esc(l.t)}</span>`);});
  $$(".ts-ph").forEach(b=>{b.querySelector("img").alt=b.dataset.cap;});
  const m0=rdMode, i0=rdIdx;
  [["tips","#tipList .tip"],["posters","#posters .poster"]].forEach(([m,sel])=>$$(sel).forEach((el,i)=>{rdMode=m; rdIdx=i; el.insertAdjacentHTML("beforeend",`<div class="rd-src" hidden>${rdData().html}</div>`);}));
  rdMode=m0; rdIdx=i0;
}
let lang="en", tabIdx=0, filter="all", interestPref="";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function render(){
  const T=I18N[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir = lang==="ar"?"rtl":"ltr";
  document.documentElement.setAttribute("translate","no");
  $$("[data-i18n]").forEach(el=>{const v=T[el.dataset.i18n]; if(v!=null) el.textContent=v;});
  $$("[data-i18n-html]").forEach(el=>{const v=T[el.dataset.i18nHtml]; if(v!=null) el.innerHTML=v;});
  $$(".lang a").forEach(b=>b.dataset.lang===lang?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));

  const mq=T.marquee.map(m=>`<span>${esc(m)}</span>`).join("");
  $("#marquee").innerHTML=mq+mq;

  $("#lecList").innerHTML=T.lecs.map(l=>`<article class="lec">
    <div><h3>${esc(l.t)}</h3><div class="tags">${l.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div></div>
    <div class="meta"><b>${esc(l.by)}</b><span>${esc(T["lec.fmt"])}</span></div>
    <a class="go" href="#contact" data-interest="lecture" aria-label="${esc(T["lec.invite"])}">${ARROW}</a></article>`).join("");

  $("#steps").innerHTML=T.steps.map((s,i)=>`<div class="step"><span class="num">0${i+1}</span><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`).join("");

  $("#tablist").innerHTML=T.topics.map((t,i)=>`<button type="button" role="tab" id="tab${i}" aria-selected="${i===tabIdx}" aria-controls="tabpanel"><span>${esc(t.t)}</span><span class="dot"></span></button>`).join("");
  $$("#tablist button").forEach((b,i)=>b.addEventListener("click",()=>{tabIdx=i;paintTab();}));
  paintTab();

  $("#formats").innerHTML=T.formats.map(f=>`<div class="fmt${f.f?" feat":""}">
    ${f.f?`<span class="sample" style="border-style:solid">${esc(T.popular)}</span>`:""}
    <span class="dur">${esc(f.d)}<small>${esc(T.min)}</small></span><h3>${esc(f.h)}</h3><p>${esc(f.p)}</p><span class="price">${esc(T.price)}</span></div>`).join("");
  $("#who").innerHTML=T.who.map(w=>`<span>${esc(w)}</span>`).join("");

  $("#events").innerHTML=T.events.map(e=>`<article class="event" data-k="${esc(e.k)}">
    <div class="date"><span class="d">${esc(e.d)}</span><span class="m">${esc(e.m)}</span></div>
    <div><h3>${esc(e.t)}</h3><div class="where"><span>${esc(e.w)}</span><span>· ${esc(e.by)}</span></div></div>
    <span class="badge${e.k==="online"?" online":""}">${esc(T["ag.badge."+e.k])}</span></article>`).join("");
  applyFilter();

  $("#teamGrid").innerHTML=T.team.map(m=>`<article class="member">
    <div class="portrait"><span>${esc(m.i)}</span><small>${esc(T.photo)}</small></div>
    <div><h3>${esc(m.n)}</h3><div class="cred">${esc(m.c)}</div></div>
    <p>${esc(m.p)}</p>
    <div class="tags">${m.t.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>
    <div class="yrs"><b>${esc(m.y)}</b>${esc(T.yrs)}</div></article>`).join("");
  $$(".member").forEach(tilt);

  $("#studyGrid").innerHTML=T.studies.map((s,i)=>`<div class="study">${STUDY_ICONS[i]}<h3>${esc(s.h)}</h3><p>${esc(s.p)}</p><span class="lead">${esc(s.l)}</span></div>`).join("");
  $("#sciList").innerHTML=T.sci.map(s=>`<li>${esc(s)}</li>`).join("");

  $("#artGrid").innerHTML=T.arts.map((a,i)=>`<article class="art${i===0?" big":""}">
    <div class="cover"><canvas data-seed="${i}"></canvas><span class="cat">${esc(a.c)}</span></div>
    <div class="body"><h3>${esc(a.t)}</h3><p>${esc(a.p)}</p><div class="foot"><span>${esc(a.r)} ${esc(T.read)}</span><span>${esc(T.soon)}</span></div></div></article>`).join("");
  $$(".art canvas").forEach(drawCover);

  $("#footLinks").innerHTML=["about","team","logbook","tips","studies","lectures","publications","agenda","classes","colleagues","mentors","library","testimonials","contact"].map(k=>`<li><a href="#${k}">${esc(T["nav."+k])}</a></li>`).join("");

  renderV2();
  renderV3();
  renderV4();
  renderV7();
  renderV11();
  renderV12();
  renderV13();
  renderV19();
  renderV21();
  renderV38();
  buildSelects();
  bindInterestLinks();
  if($("#form .done")) showDone();
}

function paintTab(){
  const T=I18N[lang], t=T.topics[tabIdx];
  $$("#tablist button").forEach((b,i)=>b.setAttribute("aria-selected",i===tabIdx));
  $("#tabpanel").setAttribute("aria-labelledby","tab"+tabIdx);
  $("#tabpanel").innerHTML=`<h3>${esc(t.t)}</h3><p>${esc(t.p)}</p><ul>${t.i.map((x,i)=>`<li style="animation-delay:${i*45}ms">${esc(x)}</li>`).join("")}</ul>`;
}

function applyFilter(){
  $$(".filters button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===filter));
  $$(".event").forEach(e=>e.classList.toggle("hide",filter!=="all"&&e.dataset.k!==filter));
}
$$(".filters button").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.f;applyFilter();}));

function buildSelects(){
  const T=I18N[lang];
  let names; try{names=new Intl.DisplayNames([lang],{type:"region"});}catch(e){names={of:c=>c};}
  const coll=new Intl.Collator(lang);
  const codes=Object.keys(DIAL).sort((a,b)=>coll.compare(names.of(a)||a,names.of(b)||b));
  const keep=id=>$(id).value;
  const d=keep("#f-dial"), c=keep("#f-country"), it=keep("#f-interest")||interestPref;
  $("#f-dial").innerHTML=`<option value="">${esc(T["f.choose"])}</option>`+codes.map(k=>`<option value="${k}">${esc(names.of(k)||k)} (+${DIAL[k]})</option>`).join("");
  $("#f-country").innerHTML=`<option value="">${esc(T["f.choose"])}</option>`+codes.map(k=>`<option value="${k}">${esc(names.of(k)||k)}</option>`).join("")+`<option value="OTHER">${lang==="ar"?"أخرى":lang==="es"?"Otro":lang==="hi"?"अन्य":"Other"}</option>`;
  $("#f-interest").innerHTML=`<option value="">${esc(T["f.choose"])}</option>`+INTEREST_KEYS.map(k=>`<option value="${k}">${esc(T.interests[k])}</option>`).join("");
  $("#f-dial").value=d; $("#f-country").value=c; $("#f-interest").value=it;
}
$("#f-country")?.addEventListener("change",e=>{ if(!$("#f-dial").value && DIAL[e.target.value]) $("#f-dial").value=e.target.value; });

function bindInterestLinks(){
  $$("[data-interest]").forEach(a=>a.onclick=()=>{interestPref=a.dataset.interest; const s=$("#f-interest"); if(s) s.value=interestPref;});
}

/* form */
function setErr(input,msg){const f=input.closest(".field");f.classList.toggle("bad",!!msg);f.querySelector(".err").textContent=msg||"";}
$("#form").addEventListener("submit",e=>{
  e.preventDefault();
  const T=I18N[lang]; let ok=true;
  ["#f-name","#f-city","#f-country","#f-interest"].forEach(id=>{const el=$(id);const bad=!el.value.trim();setErr(el,bad?T["f.req"]:"");if(bad)ok=false;});
  const em=$("#f-email"); const emBad=!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim()); setErr(em,em.value.trim()?(emBad?T["f.bademail"]:""):T["f.req"]); if(emBad)ok=false;
  const ph=$("#f-phone"), dial=$("#f-dial"); const digits=($("#f-area").value+ph.value).replace(/\D/g,"");
  const phBad=!dial.value||digits.length<6||digits.length>14; setErr(ph,phBad?(dial.value&&ph.value?T["f.badphone"]:T["f.req"]):""); if(phBad)ok=false;
  if(!ok){ $("#form .bad input, #form .bad select")?.focus(); return; }
  showDone();
});
function showDone(){
  const T=I18N[lang]; const f=$("#form");
  f.innerHTML=`<div class="done"><div class="check"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12l5 5 9-10"/></svg></div><h3>${esc(T["f.ok"])}</h3><p>${esc(T["f.okp"])}</p><button type="button" class="btn btn-ghost" id="again">${esc(T["f.again"])}</button></div>`;
  $("#again").onclick=()=>location.reload();
}
$$("#form input, #form select").forEach(el=>el.addEventListener("input",()=>setErr(el,"")));
$("#f-area").addEventListener("input",e=>e.target.value=e.target.value.replace(/\D/g,""));
$("#f-phone").addEventListener("input",e=>e.target.value=e.target.value.replace(/[^\d\s-]/g,""));

/* language */
/* each language has its own page (./, es.html, ar.html, hi.html); a plain click switches in place and updates the address */
$$(".lang a").forEach(b=>b.addEventListener("click",ev=>{
  try{localStorage.setItem("pearl-lang",b.dataset.lang);}catch(e){}
  if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey) return;
  ev.preventDefault();
  if(b.dataset.lang===lang) return;
  document.body.classList.add("switching");
  setTimeout(()=>{lang=b.dataset.lang; try{history.replaceState(null,"",b.getAttribute("href")+location.search+location.hash);}catch(e){} render(); document.body.classList.remove("switching");},300);
}));

/* nav */
const nav=$("#nav"), burger=$("#burger");
burger.addEventListener("click",()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o);});
$$("#menu a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");burger.setAttribute("aria-expanded",false);}));
const prog=$("#progress");
function onScroll(){
  const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
  nav.classList.toggle("scrolled",y>30);
  prog.style.transform=`scaleX(${h>0?y/h:0})`;
}
addEventListener("scroll",onScroll,{passive:true}); onScroll();
const secIO=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ $$("#menu a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+en.target.id)); } }),{rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s=>secIO.observe(s));

/* counters */
const cIO=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting) return; const el=en.target; cIO.unobserve(el);
  const to=+el.dataset.count, t0=performance.now(), dur=1600;
  const step=t=>{const p=Math.min(1,(t-t0)/dur), v=Math.round(to*(1-Math.pow(1-p,3))); el.textContent=v+"+"; if(p<1) requestAnimationFrame(step);};
  requestAnimationFrame(step);
}),{threshold:.6});
$$("[data-count]").forEach(el=>{el.textContent=el.dataset.count+"+"; cIO.observe(el);});

/* reveal below-the-fold blocks */
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function setupReveal(){
  if(reduce) return;
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("revealed"); en.target.classList.remove("pending"); io.unobserve(en.target);} }),{rootMargin:"0px 0px -8% 0px"});
  $$(".sec-head, .about-text, .mv-card, .lec-list, .steps, .topics, .formats, .events, .team-grid, .studies .grid, .sci, .art-grid, .contact-side, form, .stats-grid, .gallery, .mentor-grid, .posters, .log").forEach((el,i)=>{
    if(el.getBoundingClientRect().top>innerHeight*0.95){ el.classList.add("pending"); io.observe(el); }
  });
}

/* tilt */
function tilt(card){
  if(reduce || matchMedia("(hover: none)").matches) return;
  card.addEventListener("mousemove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`;});
  card.addEventListener("mouseleave",()=>card.style.transform="");
}

/* hero parallax on pearl */
const art=$("#heroArt");
if(!reduce) addEventListener("mousemove",e=>{ const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5; art.style.translate=`${x*-18}px ${y*-14}px`; },{passive:true});

/* article covers: generated gold line studies */
function drawCover(cv){
  const seed=+cv.dataset.seed, dpr=Math.min(2,devicePixelRatio||1), w=cv.clientWidth||400, h=cv.clientHeight||250;
  cv.width=w*dpr; cv.height=h*dpr; const g=cv.getContext("2d"); g.scale(dpr,dpr);
  const bg=g.createRadialGradient(w*.7,h*.3,10,w*.5,h*.5,w); bg.addColorStop(0,"#1c2d55"); bg.addColorStop(1,"#070d1c");
  g.fillStyle=bg; g.fillRect(0,0,w,h);
  g.lineWidth=1;
  if(seed===0){ // sperm-like motility tracks
    for(let k=0;k<26;k++){ let x=Math.random()*w,y=Math.random()*h,a=Math.random()*6.28; g.strokeStyle=`rgba(236,211,161,${.15+Math.random()*.4})`; g.beginPath(); g.moveTo(x,y); for(let s=0;s<40;s++){a+=Math.sin(s*.6+k)*.25; x+=Math.cos(a)*4; y+=Math.sin(a)*4; g.lineTo(x,y);} g.stroke(); g.fillStyle="rgba(244,240,232,.85)"; g.beginPath(); g.ellipse(x,y,2.6,1.8,a,0,6.28); g.fill(); }
  } else if(seed===1){ // follicle / embryo rings
    for(let k=0;k<7;k++){ const cx=w*(.2+Math.random()*.6),cy=h*(.2+Math.random()*.6),r=14+Math.random()*48; g.strokeStyle=`rgba(201,164,106,${.25+Math.random()*.4})`; g.beginPath(); g.arc(cx,cy,r,0,6.28); g.stroke(); g.beginPath(); g.arc(cx,cy,r*.82,0,6.28); g.stroke(); for(let c=0;c<6;c++){ g.fillStyle="rgba(244,240,232,.18)"; g.beginPath(); g.arc(cx+Math.cos(c)*r*.4,cy+Math.sin(c)*r*.4,r*.22,0,6.28); g.fill(); } }
  } else { // ultrasound fan
    const ox=w/2, oy=-h*.15; for(let a=-.55;a<=.55;a+=.012){ g.strokeStyle=`rgba(236,211,161,${.05+Math.random()*.12})`; g.beginPath(); g.moveTo(ox,oy); g.lineTo(ox+Math.sin(a)*h*1.3,oy+Math.cos(a)*h*1.3); g.stroke(); }
    g.fillStyle="rgba(6,11,24,.92)"; g.beginPath(); g.ellipse(w*.52,h*.58,w*.12,h*.16,.3,0,6.28); g.fill();
    g.strokeStyle="rgba(244,240,232,.7)"; g.stroke();
  }
}
addEventListener("resize",()=>$$(".art canvas").forEach(drawCover));

/* hero sky: drifting gold network (global reach) */
(function sky(){
  const cv=$("#sky"), g=cv.getContext("2d"); let w,h,pts=[],dpr=Math.min(2,devicePixelRatio||1);
  function size(){ w=cv.clientWidth; h=cv.clientHeight; cv.width=w*dpr; cv.height=h*dpr; g.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.round(Math.min(90,w*h/14000)); pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,r:Math.random()*1.4+.3})); }
  let visible=true, running=false;
  function loop(){ if(running) return; running=true; requestAnimationFrame(frame); }
  function frame(){
    running=false;
    g.clearRect(0,0,w,h);
    for(const p of pts){ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1; }
    for(let i=0;i<pts.length;i++){ const a=pts[i]; g.fillStyle="rgba(236,211,161,.7)"; g.beginPath(); g.arc(a.x,a.y,a.r,0,6.28); g.fill();
      for(let j=i+1;j<pts.length;j++){ const b=pts[j], d=Math.hypot(a.x-b.x,a.y-b.y); if(d<130){ g.strokeStyle=`rgba(201,164,106,${(1-d/130)*.22})`; g.lineWidth=.6; g.beginPath(); g.moveTo(a.x,a.y); g.lineTo(b.x,b.y); g.stroke(); } } }
    if(!reduce && visible && !document.hidden) loop();
  }
  size(); frame(); addEventListener("resize",()=>{size(); if(reduce) frame();});
  if("IntersectionObserver" in window) new IntersectionObserver(es=>{ visible=es[0].isIntersecting; if(visible&&!reduce) loop(); }).observe(cv);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&visible&&!reduce) loop(); });
})();


/* polish: spotlight + image wipes (only for images below the fold) */
(function(){
  const hero=document.querySelector(".hero");
  if(!reduce) hero.addEventListener("mousemove",e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--mx",(e.clientX-r.left)+"px");hero.style.setProperty("--my",(e.clientY-r.top)+"px");},{passive:true});
})();
function setupWipes(){
  if(reduce) return;
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}}),{rootMargin:"0px 0px -10% 0px"});
  document.querySelectorAll(".gallery figure, .log figure").forEach(f=>{ if(f.getBoundingClientRect().top>innerHeight){ f.classList.add("wipe"); io.observe(f);} });
}

/* lightbox */
(function(){
  const lb=$("#zlb"), img=$("#lbImg"), cap=$("#lbCap"), zb=$("#lbZoom"), cb=$("#lbClose"); let last=null;
  const setZ=z=>{lb.classList.toggle("zoomed",z); zb.textContent=LBI[lang][z?"zout":"zin"];};
  function open(src,c,from){ last=from; img.src=src; img.alt=c||""; cap.textContent=c||""; cb.setAttribute("aria-label",LBI[lang].close); setZ(false); lb.hidden=false; requestAnimationFrame(()=>lb.classList.add("open")); document.documentElement.style.overflow="hidden"; cb.focus(); }
  function close(){ lb.classList.remove("open"); document.documentElement.style.overflow=""; setTimeout(()=>{lb.hidden=true; img.removeAttribute("src");},350); last&&last.focus&&last.focus(); }
  document.addEventListener("click",e=>{
    const z=e.target.closest("[data-zoom]"); if(z){ e.preventDefault(); open(z.dataset.zoom,z.dataset.cap,z); return; }
    const f=e.target.closest(".gallery figure, .log figure"); if(f){ const i=f.querySelector("img"); open(i.currentSrc||i.src,i.alt,f); }
  });
  img.addEventListener("click",e=>{ e.stopPropagation(); const r=img.getBoundingClientRect(); const fx=(e.clientX-r.left)/r.width, fy=(e.clientY-r.top)/r.height; const z=!lb.classList.contains("zoomed"); setZ(z); if(z){ const st=$("#lbStage"); requestAnimationFrame(()=>{ st.scrollLeft=fx*st.scrollWidth-st.clientWidth/2; st.scrollTop=fy*st.scrollHeight-st.clientHeight/2; }); } });
  zb.addEventListener("click",()=>setZ(!lb.classList.contains("zoomed")));
  cb.addEventListener("click",close);
  $("#lbStage").addEventListener("click",e=>{ if(e.target.id==="lbStage") close(); });
  addEventListener("keydown",e=>{ if(e.key==="Escape"&&!lb.hidden) close(); });
})();
lang=I18N[document.documentElement.lang]?document.documentElement.lang:"en";
if(lang==="en") try{ const s=localStorage.getItem("pearl-lang"); if(s&&I18N[s]) lang=s; }catch(e){}
try{ const q=new URLSearchParams(location.search).get("lang"); if(q&&I18N[q]) lang=q; }catch(e){}
render();
setupReveal();
setupWipes();
