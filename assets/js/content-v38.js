/* v38 (2026-12-22): search titles and descriptions of each language page. app.js puts them in the head; tools/build.cjs writes them into the static files. */
const V38={
en:{"seo.title":"PEARL Equine Advisory | Online Equine Reproduction Advisory","seo.desc":"Private online sessions with three equine reproduction specialists. PEARL helps veterinarians work through real cases in mares, stallions and embryo transfer."},
es:{"seo.title":"PEARL Equine Advisory | Asesoría en reproducción equina en línea","seo.desc":"Sesiones privadas en línea con tres especialistas en reproducción equina. PEARL ayuda a veterinarios con casos reales de yeguas, sementales y embriones."},
ar:{"seo.title":"PEARL Equine Advisory | استشارات تناسل الخيول عبر الإنترنت","seo.desc":"جلسات خاصة عبر الإنترنت مع ثلاثة متخصصين في تناسل الخيول. تساعد PEARL الأطباء البيطريين على التعامل مع حالات حقيقية في الأفراس والفحول ونقل الأجنة."},
hi:{"seo.title":"PEARL Equine Advisory | अश्व प्रजनन में ऑनलाइन परामर्श","seo.desc":"तीन अश्व प्रजनन विशेषज्ञों के साथ निजी ऑनलाइन सत्र। PEARL घोड़ियों, स्टैलियन और भ्रूण स्थानांतरण के वास्तविक मामलों में पशु चिकित्सकों की मदद करता है।"}
};
for(const l in V38) if(I18N[l]) Object.assign(I18N[l],V38[l]);
