/* v31 (2026-12-10; "by" arrays are shared between languages, so they are cloned first): title of Maria Luiza Munhoz follows each language's grammar (Leo): EN/AR/HI "Dr.", ES "Dra.". Verbatim LinkedIn texts (full, refs) are left as written. */
{const fix=(o,es,seen)=>{if(!o||typeof o!=="object"||seen.has(o))return; seen.add(o);
  for(const k of Object.keys(o)){ if(k==="full"||k==="refs") continue; let v=o[k]; if(Array.isArray(v)&&k==="by") v=o[k]=JSON.parse(JSON.stringify(v));
    if(typeof v==="string") o[k]=es?v.replace(/\bDr\. Maria Luiza/g,"Dra. Maria Luiza"):v.replace(/\bDra\. Maria Luiza/g,"Dr. Maria Luiza");
    else fix(v,es,seen);}};
 for(const l in I18N){ fix(I18N[l],l==="es",new Set()); if(typeof LBI!=="undefined"&&LBI[l]) fix(LBI[l],l==="es",new Set()); }}
