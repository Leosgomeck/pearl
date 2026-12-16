/* v33 (2026-12-16): Arabic review fixes (Leo): one way of addressing the reader (singular), names in Arabic script, one spelling for Albaydaa and OPU, correct minute plurals, clearer tips 10 and 11. Verbatim English texts (full, refs, testimonial quotes) are left untouched. */
{const A=I18N.ar; if(A){
 Object.assign(A,{
  "about.quote":"أنت تأتي بأسئلتك، ونحن نأتي بالخبرة.",
  "cl.title":"حالتك وأسئلتك، <em>مباشرةً مع المختصين.</em>",
  "cl.p":"تُحضَّر كل جلسة مسبقًا وفق أهدافك. احجز بشكل فردي أو مع زملاء، أو كعيادة أو جامعة أو مزرعة خيول.",
  "tp.title":"كيف يمكننا مساعدتك",
  "ct.p":"أخبرنا من أنت وعلى ماذا تعمل، وسنقترح عليك الصيغة والمستشارين الأنسب لاحتياجاتك.",
  "f.note":"نستخدم بياناتك فقط للرد على هذا الطلب.",
  "f.ok":"شكرًا لك. طلبك في طريقه إلينا."});
 if(A.steps&&A.steps[3]) A.steps[3].p="مراجع وموارد موصى بها حين تساعدك على تطبيق ما نوقش.";
 if(A.formats&&A.formats[1]) A.formats[1].p="وقت كافٍ لمراجعة موادك بالتفصيل ووضع خطة معًا.";
 const it=A["tips.items"]||[];
 if(it[9]){ it[9]=Object.assign({},it[9],{
   s:"تبقى الاحتياجات قريبة من مستوى الصيانة في بداية الحمل، وترتفع بنحو 30–50% في أواخره، وقد تتضاعف أثناء الرضاعة. ويترك نقص التغذية والسمنة أثرًا على المهر: تأخر النضج ومقاومة الإنسولين والداء العظمي الغضروفي.",
   p:"خطط للنظام الغذائي حسب المرحلة وقلل النشا في كل وجبة: في البيانات، أصيب 80% من مهور الوجبات الغنية بالنشا بالداء العظمي الغضروفي مقابل 20% مع النشا المنخفض."}); }
 if(it[10]){ it[10]=Object.assign({},it[10],{
   s:"فرس عربية عمرها 17 عامًا لديها كيسات ووذمة متكررة، وجاء أول زرع بكتيري لها سلبيًا. وبعد دورات لم ينجح فيها الحمل، جاء الزرع البكتيري والفحص الخلوي اللذان أُجريا في المزرعة إيجابيين؛ فتغيّر العلاج وأكّد زرع بكتيري لاحق الاستجابة. ثم حملت بسائل منوي مبرد عمره 4 أيام.",
   p:"الزرع البكتيري السلبي لا يستبعد التهاب بطانة الرحم. كرر الزرع مع الفحص الخلوي، وعدّل العلاج حسب النتيجة، وتأكد قبل التلقيح مجددًا."}); }
 const NAMES=[["Dr. Maria Luiza Munhoz","د. ماريا لويزا مونيوز"],["Dr. Marcio Nunes","د. مارسيو نونيز"],["Dr. Omar Adel","د. عمر عادل"],["Dr. Rayan Alkhudair","د. ريان الخضير"],["Dr. Ahmed Hussien","د. أحمد حسين"],["Dr. Muhammad Taha","د. محمد طه"]];
 const mins=n=>n===1?"دقيقة واحدة":n===2?"دقيقتان":n<=10?n+" دقائق":n+" دقيقة";
 const dur=s=>s.replace(/^(?:(\d+) س)?\s*(?:(\d+) دقيقة)?\s*/,(m,h,mm)=>{if(!h&&!mm)return m;const H=h?(+h===1?"ساعة":+h===2?"ساعتان":h+" ساعات"):"";const M=mm?mins(+mm):"";return (H&&M?H+" و"+M:H||M)+" ";});
 const fix=s=>{let t=s;for(const [a,b] of NAMES) t=t.split(a).join(b);
   t=t.replace(/(د\. [^&،]+?) & (د\. )/g,"$1 و$2").replace(/مستشفى (البيضاء|البيداء) للخيول/g,"مستشفى البيضاء للخيول (Albaydaa)").replace(/سحب البويضات/g,"شفط البويضات");return t;};
 const seen=new Set();
 const walk=(o,k0)=>{if(!o||typeof o!=="object"||seen.has(o))return;seen.add(o);
   for(const k of Object.keys(o)){ if(k==="full"||k==="refs"||k==="q")continue; let v=o[k];
     if(Array.isArray(v)&&k==="by") v=o[k]=JSON.parse(JSON.stringify(v));
     if(typeof v==="string") o[k]=fix(v); else walk(v,k);}};
 walk(A);
 (A.lecs||[]).forEach(l=>{ if(l.m) l.m=dur(l.m); });
}}
