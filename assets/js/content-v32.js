/* v32 (2026-12-16): Testimonials from the client doc "Testimonials.docx": 3 quotes (verbatim English in every language) + 9 training photos (img/testimonials/p1..p9). */
// v34: photos per testimonial (index = img/testimonials/pN)
const TS_PH=[[1,2,8],[4,5,9],[3,6,7]];
const V32_TS=[
 {who:"Dr. Rayan Alkhudair", nat:"sa", work:"sa", q:["During an intensive four-day clinical training program under the guidance and mentorship of Dr. Marcio and Dr. Maria Luiza, I had the opportunity to deepen my practical knowledge and understanding of several key aspects of equine reproduction.","This valuable experience strengthened my practical skills, expanded my clinical perspective, and enhanced my confidence in managing equine reproductive cases in the field.","I am sincerely grateful to Dr. Marcio and Dr. Maria Luiza for sharing their knowledge, experience, and professional guidance throughout these four days. I truly appreciate this opportunity and look forward to further learning experiences and future collaborations."]},
 {who:"Dr. Ahmed Hussien", nat:"eg", work:"qa", q:["I’d like to send my thanks and regards to both Dr Marcio Nunes and Dr Maria Luiza for their precious training, one of the best in my career from all aspects regarding data, way of learning and even in their way which is fully humbly.","Really, I’m so grateful for them!"]},
 {who:"Dr. Muhammad Taha", nat:"pk", work:"qa", q:["Bridging the gap between textbook theory and real-world equine reproduction takes experienced field guidance. During a one-day clinical session with Dr. Marcio in Doha, we explored mare estrus cycles, insemination timing, and hormonal protocols in practical detail. That one-day session under the mentorship of Dr Marcio, transformed how I approach cases and apply my knowledge in the field. I am truly thankful to Dr. Marcio and eagerly look forward to future sessions."]}
];
const V32={
 en:{"ts.nat":"Nationality","ts.work":"Works in","ts.phcap":"PEARL hands-on training",c:{sa:"Saudi Arabia",eg:"Egypt",pk:"Pakistan",qa:"Qatar"}},
 es:{"ts.nat":"Nacionalidad","ts.work":"Trabaja en","ts.phcap":"Capacitación práctica PEARL",c:{sa:"Arabia Saudita",eg:"Egipto",pk:"Pakistán",qa:"Catar"}},
 ar:{"ts.nat":"الجنسية","ts.work":"مكان العمل","ts.phcap":"تدريب عملي مع بيرل",c:{sa:"المملكة العربية السعودية",eg:"مصر",pk:"باكستان",qa:"قطر"}},
 hi:{"ts.nat":"राष्ट्रीयता","ts.work":"कार्य देश","ts.phcap":"PEARL व्यावहारिक प्रशिक्षण",c:{sa:"सऊदी अरब",eg:"मिस्र",pk:"पाकिस्तान",qa:"क़तर"}}
};
for(const l in V32) if(I18N[l]){const c=V32[l].c; Object.assign(I18N[l],{"ts.nat":V32[l]["ts.nat"],"ts.work":V32[l]["ts.work"],"ts.phcap":V32[l]["ts.phcap"]}); I18N[l]["ts.items"]=V32_TS.map(x=>({who:x.who,q:x.q,nat:c[x.nat],work:c[x.work]}));}
