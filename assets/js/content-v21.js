/* v21: client feedback of 2026-12-02 — tips "Take-home message" + full-text reader, posters with abstract,
   lectures audio/subtitles + invite block, publications by year with external links, "External Consultants".
   Loaded after content.js and content-hi.js. */
const V21={
en:{
 "tips.prac":"Take-home message","tips.more":"Read the full text","tips.refs":"References",
 "nav.colleagues":"External Consultants","co.eyebrow":"External Consultants",
 "lec.audio":"Original audio","lec.cc":"Subtitles: choose your language in the player (CC)",
 "lec.inv.eb":"Talks, courses & congresses","lec.inv.c":["English · Portuguese · Spanish","In person or online","One advisor or the full board","Congresses, universities, clinics and farms"],
 "sd.view":"View poster and abstract","sd.abs":"Abstract in brief","sd.ref":"Reference","sd.authors":"Authors","sd.event":"Event",
 "pb.doi":"Open article",
 "poster.x":[
  {r:"Journal of Equine Veterinary Science, v.125, 104605, 2023",doi:"10.1016/j.jevs.2023.104605",b:"Two commercial frozen extenders (Violet and Botucrio) were compared with two lyophilized extenders (STAR and MX3) that can be kept at room temperature for up to one year. One ejaculate from each of 28 stallions was frozen with every extender in two freezing curves. Average post-thaw motility was similar for all extenders, and with freezing curve 1 the lyophilized extenders gave the best motility in 20 of the 28 stallions. No single extender or curve was best for every stallion. Lyophilized extenders are promising for freezing protocols, given their easier storage, price and freight."},
  {r:"8th International Symposium on Stallion Reproduction (ISSR), Córdoba, Spain, 12–14 February 2025",b:"One ejaculate from each of ten Quarter Horse stallions was split and stored for 8 h at 5 °C in BotuSêmen® or EquiPlus®, then test-frozen with nine freezing extenders. Motility after cooled storage was similar (73.4% vs 72.8%), but post-thaw progressive motility was higher after EquiPlus® (28.6% vs 16.2%, P<0.0001), and 48.8% vs 8% of protocols exceeded 30% progressive motility. With the curve tested, Violet, Star and BotuCrio were the most suitable freezing extenders."},
  {r:"20th International Congress on Animal Reproduction (ICAR), Obihiro, Japan, 22–26 June 2026",b:"Two field studies with Arabian stallions at Albaydaa Equine Hospital, Egypt. Microfluidic processing cut the bacterial load of chilled semen from 5.4×10³ to 1.5×10³ CFU/mL and kept motility higher after 24 h at 5 °C, in washed and unwashed stallions. In semen contaminated with 33% urine, untreated samples fell to 0.4% progressive motility within 12 h, while microfluidic-processed samples kept 23.5%."}
 ]
},
es:{
 "tips.prac":"Mensaje para llevar","tips.more":"Leer el texto completo","tips.refs":"Referencias",
 "nav.colleagues":"Consultores externos","co.eyebrow":"Consultores externos",
 "lec.audio":"Audio original","lec.cc":"Subtítulos: elija su idioma en el reproductor (CC)",
 "lec.inv.eb":"Charlas, cursos y congresos","lec.inv.c":["Inglés · Portugués · Español","Presencial u online","Un asesor o el equipo completo","Congresos, universidades, clínicas y haras"],
 "sd.view":"Ver póster y resumen","sd.abs":"Resumen breve","sd.ref":"Referencia","sd.authors":"Autores","sd.event":"Evento",
 "pb.doi":"Abrir artículo",
 "poster.x":[
  {r:"Journal of Equine Veterinary Science, v.125, 104605, 2023",doi:"10.1016/j.jevs.2023.104605",b:"Se compararon dos diluyentes comerciales congelados (Violet y Botucrio) con dos diluyentes liofilizados (STAR y MX3) que pueden guardarse a temperatura ambiente hasta un año. Un eyaculado de cada uno de 28 sementales se congeló con todos los diluyentes en dos curvas de congelación. La motilidad media poscongelación fue similar con todos los diluyentes, y con la curva 1 los liofilizados dieron la mejor motilidad en 20 de los 28 sementales. Ningún diluyente ni curva fue el mejor para todos los sementales. Los liofilizados son prometedores por su almacenamiento, precio y transporte más sencillos."},
  {r:"8th International Symposium on Stallion Reproduction (ISSR), Córdoba, España, 12–14 de febrero de 2025",b:"Un eyaculado de cada uno de diez sementales Cuarto de Milla se dividió y se almacenó 8 h a 5 °C en BotuSêmen® o EquiPlus®, y luego se sometió a una prueba de congelación con nueve diluyentes. La motilidad tras la refrigeración fue similar (73,4% vs 72,8%), pero la motilidad progresiva poscongelación fue mayor con EquiPlus® (28,6% vs 16,2%, P<0,0001), y el 48,8% vs el 8% de los protocolos superó el 30% de motilidad progresiva. Con la curva probada, Violet, Star y BotuCrio fueron los diluyentes de congelación más adecuados."},
  {r:"20th International Congress on Animal Reproduction (ICAR), Obihiro, Japón, 22–26 de junio de 2026",b:"Dos estudios de campo con sementales árabes en el Albaydaa Equine Hospital, Egipto. El procesamiento por microfluídica redujo la carga bacteriana del semen refrigerado de 5,4×10³ a 1,5×10³ UFC/mL y mantuvo una motilidad mayor tras 24 h a 5 °C, en sementales lavados y no lavados. En semen contaminado con un 33% de orina, las muestras sin tratar cayeron al 0,4% de motilidad progresiva en 12 h, mientras que las procesadas por microfluídica mantuvieron el 23,5%."}
 ]
},
ar:{
 "tips.prac":"الرسالة المستخلصة","tips.more":"اقرأ النص الكامل","tips.refs":"المراجع",
 "nav.colleagues":"مستشارون خارجيون","co.eyebrow":"مستشارون خارجيون",
 "lec.audio":"الصوت الأصلي","lec.cc":"الترجمة: اختر لغتك من المشغّل (CC)",
 "lec.inv.eb":"محاضرات ودورات ومؤتمرات","lec.inv.c":["الإنجليزية · البرتغالية · الإسبانية","حضوريًا أو عبر الإنترنت","مستشار واحد أو الفريق كاملًا","مؤتمرات وجامعات وعيادات ومزارع"],
 "sd.view":"عرض الملصق والملخص","sd.abs":"ملخص موجز","sd.ref":"المرجع","sd.authors":"المؤلفون","sd.event":"الحدث",
 "pb.doi":"فتح المقال",
 "poster.x":[
  {r:"Journal of Equine Veterinary Science, v.125, 104605, 2023",doi:"10.1016/j.jevs.2023.104605",b:"قورن مخففان تجاريان مجمّدان (Violet وBotucrio) بمخففين مجففين بالتجميد (STAR وMX3) يمكن حفظهما في درجة حرارة الغرفة حتى عام كامل. جُمّد قذف واحد من كل فحل من 28 فحلًا بكل المخففات وفق منحنيي تجميد. كانت الحركة المتوسطة بعد الإذابة متقاربة لكل المخففات، ومع منحنى التجميد الأول أعطت المخففات المجففة أفضل حركة لدى 20 من أصل 28 فحلًا. لم يكن أي مخفف أو منحنى هو الأفضل لكل الفحول. المخففات المجففة واعدة لسهولة تخزينها وسعرها وشحنها."},
  {r:"8th International Symposium on Stallion Reproduction (ISSR)، قرطبة، إسبانيا، 12–14 فبراير 2025",b:"قُسّم قذف واحد من كل فحل من عشرة فحول كوارتر هورس وخُزّن 8 ساعات عند 5 °م في BotuSêmen® أو EquiPlus®، ثم أُجري له اختبار تجميد بتسعة مخففات تجميد. كانت الحركة بعد التبريد متقاربة (73.4% مقابل 72.8%)، لكن الحركة التقدمية بعد الإذابة كانت أعلى مع EquiPlus® (28.6% مقابل 16.2%، P<0.0001)، وتجاوز 48.8% مقابل 8% من البروتوكولات نسبة 30% من الحركة التقدمية. ومع المنحنى المختبر كانت Violet وStar وBotuCrio أنسب مخففات التجميد."},
  {r:"20th International Congress on Animal Reproduction (ICAR)، أوبيهيرو، اليابان، 22–26 يونيو 2026",b:"دراستان ميدانيتان على فحول عربية في مستشفى البيضاء للخيول في مصر. خفّضت المعالجة بالموائع الدقيقة الحمل البكتيري للسائل المنوي المبرد من 5.4×10³ إلى 1.5×10³ وحدة/مل وحافظت على حركة أعلى بعد 24 ساعة عند 5 °م، في الفحول المغسولة وغير المغسولة. وفي السائل المنوي الملوث بنسبة 33% من البول انخفضت الحركة التقدمية في العينات غير المعالجة إلى 0.4% خلال 12 ساعة، بينما حافظت العينات المعالجة بالموائع الدقيقة على 23.5%."}
 ]
},
hi:{
 "tips.prac":"मुख्य सीख","tips.more":"पूरा पाठ पढ़ें","tips.refs":"संदर्भ",
 "nav.colleagues":"बाहरी सलाहकार","co.eyebrow":"बाहरी सलाहकार",
 "lec.audio":"मूल ऑडियो","lec.cc":"उपशीर्षक: प्लेयर में अपनी भाषा चुनें (CC)",
 "lec.inv.eb":"वार्ताएँ, कोर्स और सम्मेलन","lec.inv.c":["अंग्रेज़ी · पुर्तगाली · स्पेनिश","व्यक्तिगत रूप से या ऑनलाइन","एक सलाहकार या पूरा बोर्ड","सम्मेलन, विश्वविद्यालय, क्लिनिक और फ़ार्म"],
 "sd.view":"पोस्टर और सार देखें","sd.abs":"संक्षिप्त सार","sd.ref":"संदर्भ","sd.authors":"लेखक","sd.event":"कार्यक्रम",
 "pb.doi":"लेख खोलें",
 "poster.x":[
  {r:"Journal of Equine Veterinary Science, v.125, 104605, 2023",doi:"10.1016/j.jevs.2023.104605",b:"दो व्यावसायिक फ़्रोज़न एक्सटेंडर (Violet और Botucrio) की तुलना दो लायोफ़िलाइज़्ड एक्सटेंडर (STAR और MX3) से की गई, जिन्हें कमरे के तापमान पर एक वर्ष तक रखा जा सकता है। 28 स्टैलियनों में से प्रत्येक का एक स्खलन हर एक्सटेंडर के साथ दो फ़्रीज़िंग कर्व में फ़्रीज़ किया गया। पिघलाने के बाद औसत गतिशीलता सभी एक्सटेंडरों में समान रही, और फ़्रीज़िंग कर्व 1 में लायोफ़िलाइज़्ड एक्सटेंडरों ने 28 में से 20 स्टैलियनों में सबसे अच्छी गतिशीलता दी। कोई एक एक्सटेंडर या कर्व सभी स्टैलियनों के लिए सर्वश्रेष्ठ नहीं था। आसान भंडारण, कीमत और परिवहन के कारण लायोफ़िलाइज़्ड एक्सटेंडर आशाजनक हैं।"},
  {r:"8th International Symposium on Stallion Reproduction (ISSR), कॉर्डोबा, स्पेन, 12–14 फ़रवरी 2025",b:"दस क्वार्टर हॉर्स स्टैलियनों में से प्रत्येक का एक स्खलन विभाजित कर 5 °C पर 8 घंटे BotuSêmen® या EquiPlus® में रखा गया, फिर नौ फ़्रीज़िंग एक्सटेंडरों के साथ टेस्ट-फ़्रीज़ किया गया। शीतित भंडारण के बाद गतिशीलता समान रही (73.4% बनाम 72.8%), पर पिघलाने के बाद प्रगतिशील गतिशीलता EquiPlus® के साथ अधिक रही (28.6% बनाम 16.2%, P<0.0001), और 48.8% बनाम 8% प्रोटोकॉल 30% प्रगतिशील गतिशीलता से ऊपर गए। परीक्षित कर्व के साथ Violet, Star और BotuCrio सबसे उपयुक्त फ़्रीज़िंग एक्सटेंडर रहे।"},
  {r:"20th International Congress on Animal Reproduction (ICAR), ओबिहिरो, जापान, 22–26 जून 2026",b:"मिस्र के Albaydaa Equine Hospital में अरबी स्टैलियनों पर दो क्षेत्र अध्ययन। माइक्रोफ़्लूइडिक प्रसंस्करण ने शीतित वीर्य का बैक्टीरिया भार 5.4×10³ से घटाकर 1.5×10³ CFU/mL किया और 5 °C पर 24 घंटे बाद अधिक गतिशीलता बनाए रखी, धुले और बिना धुले दोनों स्टैलियनों में। 33% मूत्र से संदूषित वीर्य में अनुपचारित नमूनों की प्रगतिशील गतिशीलता 12 घंटे में 0.4% तक गिर गई, जबकि माइक्रोफ़्लूइडिक प्रसंस्कृत नमूनों ने 23.5% बनाए रखी।"}
 ]
}};
for(const l in V21) if(I18N[l]) Object.assign(I18N[l],V21[l]);
