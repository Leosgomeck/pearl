/* v28 (2026-12-10): gallery replaced by 9 team photos (M = Marcio, Malu = Maria Luiza, O = Omar), captions from Dr. Marcio */
GALLERY.length=0;
GALLERY.push(["gallery/m1","g9"],["gallery/m2","g9"],["gallery/m3","g9"],["gallery/malu1","g9"],["gallery/malu2","g9"],["gallery/malu3","g9"],["gallery/o1","g9"],["gallery/o2","g9"],["gallery/o3","g9"]);
const V28={
"en":["Follicle tracking","Congress lecture","Semen collection","Recipient evaluation","Congress talk","Embryo handling","Poster presentation","Ovum pick-up (OPU)","Intracytoplasmic Sperm Injection (ICSI)"],
"es":["Seguimiento folicular","Conferencia en congreso","Colecta de semen","Evaluación de receptoras","Charla en congreso","Manipulación de embriones","Presentación de póster","Aspiración folicular (OPU)","Inyección intracitoplasmática de espermatozoides (ICSI)"],
"ar":["متابعة الجريبات","محاضرة في مؤتمر","جمع السائل المنوي","تقييم الأفراس المستقبلة","حديث في مؤتمر","التعامل مع الأجنة","عرض ملصق علمي","سحب البويضات (OPU)","الحقن المجهري للحيوان المنوي داخل البويضة (ICSI)"],
"hi":["फॉलिकल ट्रैकिंग","कांग्रेस में व्याख्यान","वीर्य संग्रह","रिसिपिएंट घोड़ी का मूल्यांकन","कांग्रेस में वक्तव्य","भ्रूण संभालना","पोस्टर प्रस्तुति","अंडाणु संग्रह (OPU)","इंट्रासाइटोप्लाज़्मिक स्पर्म इंजेक्शन (ICSI)"]};
for(const l in V28) if(I18N[l]) I18N[l].gallery=V28[l];
