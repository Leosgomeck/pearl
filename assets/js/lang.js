/* Loaded in the head, before the page is drawn. GitHub Pages cannot send a 301, so this sends the old ?lang=xx
   addresses to the page of that language. It also opens the visitor's saved language from the main address. */
(function(){
  var PAGES={en:"./",es:"es.html",ar:"ar.html",hi:"hi.html"}, here=document.documentElement.lang;
  try{
    var u=new URL(location.href), q=u.searchParams.get("lang"), to=null;
    if(q&&PAGES[q]){ u.searchParams.delete("lang"); to=q; try{localStorage.setItem("pearl-lang",q);}catch(e){} }
    else if(here==="en"){ var s=null; try{s=localStorage.getItem("pearl-lang");}catch(e){} if(PAGES[s]) to=s; }
    if(!to) return;
    if(to!==here) location.replace(PAGES[to]+u.search+u.hash);
    else if(q) history.replaceState(null,"",u);
  }catch(e){}
})();
