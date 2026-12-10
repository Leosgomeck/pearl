/* v28 (2026-12-10): gallery = 9 team photos (m = Marcio, malu = Maria Luiza, o = Omar), captions from the client, mixed order */
const V28_ORDER=["o1","malu1","m2","o3","m1","malu2","m3","malu3","o2"];
const V28={
"en":{m1:"Follicle tracking",m2:"Congress lecture",m3:"Semen collection",malu1:"Recipient evaluation",malu2:"Embryo searching",malu3:"Embryo handling",o1:"Poster presentation",o2:"Ovum pick-up (OPU)",o3:"Intracytoplasmic Sperm Injection (ICSI)"},
"es":{m1:"Seguimiento folicular",m2:"Conferencia en congreso",m3:"Colecta de semen",malu1:"Evaluación de receptoras",malu2:"Búsqueda de embriones",malu3:"Manipulación de embriones",o1:"Presentación de póster",o2:"Aspiración folicular (OPU)",o3:"Inyección intracitoplasmática de espermatozoides (ICSI)"},
"ar":{m1:"متابعة الجريبات",m2:"محاضرة في مؤتمر",m3:"جمع السائل المنوي",malu1:"تقييم الأفراس المستقبلة",malu2:"البحث عن الأجنة",malu3:"التعامل مع الأجنة",o1:"عرض ملصق علمي",o2:"سحب البويضات (OPU)",o3:"الحقن المجهري للحيوان المنوي داخل البويضة (ICSI)"},
"hi":{m1:"फॉलिकल ट्रैकिंग",m2:"कांग्रेस में व्याख्यान",m3:"वीर्य संग्रह",malu1:"रिसिपिएंट घोड़ी का मूल्यांकन",malu2:"भ्रूण की खोज",malu3:"भ्रूण संभालना",o1:"पोस्टर प्रस्तुति",o2:"अंडाणु संग्रह (OPU)",o3:"इंट्रासाइटोप्लाज़्मिक स्पर्म इंजेक्शन (ICSI)"}};
GALLERY.length=0;
V28_ORDER.forEach(k=>GALLERY.push(["gallery/"+k,"g9"]));
for(const l in V28) if(I18N[l]) I18N[l].gallery=V28_ORDER.map(k=>V28[l][k]);
