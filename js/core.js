"use strict";
const FACTS=[
{en:"The gaur (Bos gaurus), also called the Indian bison, is the largest living wild cattle — in Bangla, গয়াল (gayal) is the name most people know, though that word strictly belongs to its domesticated form.",bn:"গৌর (Bos gaurus), যাকে Indian bison-ও বলা হয়, পৃথিবীর সবচেয়ে বড় বন্য গরুজাতীয় প্রাণী — বাংলায় গয়াল নামেই বেশি পরিচিত, যদিও শব্দটি কঠোরভাবে এর গৃহপালিত রূপের জন্য।",src:"IUCN Red List assessment; Handbook of the Mammals of the World (via Zenodo record)"},
{en:"Bangladesh status is genuinely uncertain: IUCN (2008 assessment) lists Bangladesh as extant but non-breeding, and its text says gaur are probably extinct as residents here. Later camera-trap work recorded a few gaur in the Chittagong Hill Tracts, mostly Bandarban district — a fragmented, probably declining presence, not a counted population.",bn:"বাংলাদেশে অবস্থা সত্যিই অনিশ্চিত: IUCN (২০০৮ মূল্যায়ন) বাংলাদেশকে 'আছে কিন্তু প্রজনন করে না' তালিকায় রেখেছে, আর লেখায় বলেছে আবাসিক হিসেবে সম্ভবত বিলুপ্ত। পরে ক্যামেরা-ট্র্যাপে পার্বত্য চট্টগ্রামে, মূলত বান্দরবান জেলায়, কয়েকটি গৌর ধরা পড়েছে — ছিন্নভিন্ন, সম্ভবত কমতে থাকা উপস্থিতি, গোনা জনসংখ্যা নয়।",src:"IUCN Red List 2008 (Duckworth et al.); camera-trap records summarised in gaur range reviews"},
{en:"Globally the gaur is Vulnerable on the IUCN Red List (listed since 1986; decline likely over 70% in parts of its range over three generations) and in CITES Appendix I, legally protected in all range states. The 2016 global estimate was at most 21,000 mature individuals, most in India.",bn:"বিশ্বব্যাপী গৌর IUCN Red List-এ Vulnerable (১৯৮৬ সাল থেকে; বিস্তারের অংশবিশেষে তিন প্রজন্মে ৭০%-এর বেশি কমেছে বলে ধারণা) এবং CITES Appendix I-এ, সব বিস্তার-দেশে আইনত সুরক্ষিত। ২০১৬ সালের বৈশ্বিক হিসাব ছিল সর্বোচ্চ ২১,০০০ প্রাপ্তবয়স্ক, বেশিরভাগ ভারতে।",src:"IUCN Red List; CITES Appendix I listing"},
{en:"Size: head–body 250–330 cm, shoulder height 165–220 cm, weight roughly 650–1,000 kg in handbook figures (big bulls reported heavier). Both sexes carry pale horns with dark tips, and the lower legs look like white 'socks'.",bn:"আকার: মাথা–শরীর ২৫০–৩৩০ সেমি, কাঁধের উচ্চতা ১৬৫–২২০ সেমি, ওজন হ্যান্ডবুকের হিসাবে প্রায় ৬৫০–১,০০০ কেজি (বড় ষাঁড় আরও ভারী বলে জানা যায়)। দুই লিঙ্গেরই হালকা রঙের শিং, ডগা কালো, আর পায়ের নিচের অংশ সাদা 'মোজা'র মতো।",src:"Handbook of the Mammals of the World descriptive notes"},
{en:"Gaur are herbivores and generalists: grasses, sedges, bamboo, shrub and tree leaves, fruit and bark, shifting with the season. They need large, relatively undisturbed forest, hilly ground, water and plenty of forage.",bn:"গৌর তৃণভোজী ও সর্বভুক-ধাঁচের খাদক: ঘাস, নলখাগড়াজাতীয় উদ্ভিদ, বাঁশ, ঝোপ ও গাছের পাতা, ফল আর বাকল — ঋতু অনুযায়ী বদলায়। দরকার বড়, তুলনামূলক অবিঘ্নিত বন, পাহাড়ি জমি, পানি আর প্রচুর খাবার।",src:"Handbook food-and-feeding notes; IUCN habitat description"},
{en:"Breeding: gestation is about 275 days, usually one calf. The mother leaves the group to give birth and returns with the calf after a few days; calves nurse 7–12 months. Captive gaur have lived up to about 24–30 years.",bn:"প্রজনন: গর্ভধারণ প্রায় ২৭৫ দিন, সাধারণত একটি বাছুর। মা দল ছেড়ে বাচ্চা দেয়, কয়েক দিন পর বাছুর নিয়ে ফিরে আসে; বাছুর ৭–১২ মাস দুধ খায়। বন্দিদশায় গৌর প্রায় ২৪–৩০ বছর পর্যন্ত বেঁচেছে।",src:"Handbook breeding notes; zoo/encyclopedia life-history summaries"},
{en:"In Bangladesh, hunting gaur is prohibited, yet gaur have been reported hunted in the Sangu–Matamuhari reserve forest. Never approach a wild gaur — a bull can be dangerous — report sightings to the local Forest Department office instead.",bn:"বাংলাদেশে গৌর শিকার নিষিদ্ধ, তবু সাঙ্গু–মাতামুহুরী সংরক্ষিত বনে শিকারের খবর এসেছে। বন্য গৌরের কাছে কখনো যাবেন না — ষাঁড় বিপজ্জনক হতে পারে — বরং দেখলে স্থানীয় বন বিভাগের অফিসে জানান।",src:"Range reviews citing Sangu–Matamuhari reports; Bangladesh hunting prohibition"}];
const ANIMALS=[
{id:"gaur",kind:"wild",title:"Gaur",bn:"গৌর",sci:"Bos gaurus",note:"Largest wild cattle; dark brown-black coat, white 'socks', high shoulder ridge, pale horns with dark tips. Wild only — never kept as farm stock in Bangladesh."},
{id:"gayal",kind:"domestic",title:"Gayal / mithun",bn:"গয়াল / মিথুন",sci:"Bos frontalis",note:"The domesticated form of the gaur, kept semi-wild in hill country of north-east India, Myanmar and nearby areas. IUCN treats it as a separate species name. This is the animal the Bangla word গয়াল strictly names."},
{id:"cow",kind:"domestic",title:"Domestic cow",bn:"গৃহপালিত গরু",sci:"Bos taurus / Bos indicus",note:"Farm cattle, far smaller than a gaur (typically a few hundred kg), with a dewlap and, in zebu types, a hump. A 'huge cow' in a village is almost never a gaur."},
{id:"buffalo",kind:"domestic",title:"Water buffalo",bn:"মহিষ",sci:"Bubalus bubalis",note:"Grey-black, massive swept-back horns, loves water and mud. Often confused with gaur at a distance — buffalo horns curve back flat; gaur horns rise up and in."},
{id:"banteng",kind:"wild",title:"Banteng",bn:"বান্টেং",sci:"Bos javanicus",note:"A smaller wild cattle of Southeast Asia, chestnut with white rump patch and white legs. Not established as a Bangladesh resident — a comparison animal, not a local one."},
{id:"yak",kind:"wild",title:"Wild yak",bn:"বন্য ইয়াক",sci:"Bos mutus",note:"High-Himalaya wild cattle; some records rival the gaur in size. Lives far above Bangladesh's hills — included only for the 'largest' debate."}];
const TOPICS=[
{id:"bandarban",kind:"place",title:"Bandarban & the Hill Tracts",bn:"বান্দরবান ও পার্বত্য চট্টগ্রাম",note:"The district most often named for Bangladesh's few gaur records, from camera traps in remote forest."},
{id:"sangu",kind:"place",title:"Sangu–Matamuhari reserve forest",bn:"সাঙ্গু–মাতামুহুরী সংরক্ষিত বন",note:"Remote reserve forest where gaur presence and illegal hunting have both been reported."},
{id:"pablakhali",kind:"place",title:"Pablakhali Wildlife Sanctuary",bn:"পাবলাখালী বন্যপ্রাণী অভয়ারণ্য",note:"Hill Tracts sanctuary where no gaur had been seen since the early 1970s, per older surveys — a sign of how far the range has shrunk."},
{id:"border",kind:"place",title:"Cross-border wanderers",bn:"সীমান্ত পেরিয়ে আসা",note:"Older accounts say gaur from Mizoram and Tripura cross into Bangladesh — one reason IUCN lists the country as non-breeding rather than resident."},
{id:"hunting",kind:"threat",title:"Hunting",bn:"শিকার",note:"Prohibited in Bangladesh, still reported in remote reserve forest. Meat hunting can erase a tiny population fast."},
{id:"forest-loss",kind:"threat",title:"Forest loss & fragmentation",bn:"বন ধ্বংস ও খণ্ডিতকরণ",note:"Gaur need large, quiet forest tracts with water and forage. Cutting those into pieces isolates the few animals left."},
{id:"disease",kind:"threat",title:"Disease from livestock",bn:"গবাদিপশু থেকে রোগ",note:"Where wild cattle meet farm cattle at forest edges, diseases such as rinderpest historically and foot-and-mouth today are a real risk."},
{id:"cites",kind:"action",title:"CITES Appendix I",bn:"CITES Appendix I",note:"The strictest CITES list: commercial international trade is prohibited. Legally protected in all range states."},
{id:"camera",kind:"action",title:"Camera traps settle arguments",bn:"ক্যামেরা ট্র্যাপই প্রমাণ",note:"For an animal this rare in Bangladesh, a dated camera-trap photo is evidence; a story is not. That is how the Bandarban records were made."},
{id:"report",kind:"action",title:"Report, don't approach",bn:"জানান, কাছে যাবেন না",note:"If you ever see a possible gaur: keep distance, note place/date, photograph from far if safe, and inform the Forest Department."}];
const CATS=[{id:"gaur",name:"Gaur / গৌর"},{id:"gayal",name:"Gayal / গয়াল"},{id:"cow",name:"Cow / গরু"},{id:"buffalo",name:"Buffalo / মহিষ"}];
const CLUES=[
{q:"Dark giant, white socks, pale horns with black tips, deep forest, no owner",a:"gaur"},
{q:"Semi-wild hill cattle kept by villages in the north-east hills, gaur-like but smaller",a:"gayal"},
{q:"Dewlap, village shed, a few hundred kg, being milked",a:"cow"},
{q:"Grey-black, horns swept flat backwards, wallowing in a pond",a:"buffalo"},
{q:"High ridge from shoulders down the back, shoulder near 2 m, camera-trap photo in Bandarban forest",a:"gaur"},
{q:"Hump on the neck, rope through the nose, pulling a cart",a:"cow"}];
const QUIZ=[
{q:"The gaur's scientific name is…",qbn:"গৌরের বৈজ্ঞানিক নাম…",o:["Bos gaurus","Bubalus bubalis","Bos taurus"],obn:["Bos gaurus","Bubalus bubalis","Bos taurus"],a:0},
{q:"IUCN lists Bangladesh for gaur as…",qbn:"IUCN বাংলাদেশকে গৌরের জন্য রেখেছে…",o:["Resident & breeding","Extant, non-breeding","Never present"],obn:["আবাসিক ও প্রজননক্ষম","আছে, প্রজনন করে না","কখনো ছিল না"],a:1},
{q:"Global IUCN status of the gaur is…",qbn:"গৌরের বৈশ্বিক IUCN অবস্থা…",o:["Least Concern","Vulnerable","Extinct"],obn:["Least Concern","Vulnerable","Extinct"],a:1},
{q:"Which district is most named for BD gaur records?",qbn:"বাংলাদেশে গৌরের খবরে কোন জেলার নাম বেশি?",o:["Bandarban","Barisal","Rajshahi"],obn:["বান্দরবান","বরিশাল","রাজশাহী"],a:0},
{q:"A gaur pregnancy lasts about…",qbn:"গৌরের গর্ভধারণ প্রায়…",o:["103 days","275 days","18 months"],obn:["১০৩ দিন","২৭৫ দিন","১৮ মাস"],a:1},
{q:"The domesticated form of the gaur is called…",qbn:"গৌরের গৃহপালিত রূপের নাম…",o:["Gayal / mithun","Buffalo","Yak"],obn:["গয়াল / মিথুন","মহিষ","ইয়াক"],a:0},
{q:"Gaur lower legs look like…",qbn:"গৌরের পায়ের নিচের অংশ দেখতে…",o:["Black boots","White socks","Stripes"],obn:["কালো বুট","সাদা মোজা","ডোরা"],a:1},
{q:"CITES lists the gaur in…",qbn:"CITES গৌরকে রেখেছে…",o:["Appendix I","Appendix III","Not listed"],obn:["Appendix I","Appendix III","তালিকায় নেই"],a:0}];
function searchTopics(q,kind){q=(q||"").toLowerCase();return TOPICS.filter(e=>(!kind||kind==="all"||e.kind===kind)&&(!q||e.title.toLowerCase().includes(q)||e.note.toLowerCase().includes(q)||e.bn.includes(q)));}
function sizeClass(shoulderCm){const h=+shoulderCm;if(!isFinite(h)||h<80||h>260)return{error:"Shoulder height must be 80–260 cm."};
if(h<140)return{label:"Too small for an adult gaur",note:"Below the handbook adult range (165–220 cm). Likely domestic cattle, buffalo, or a young animal — size alone cannot identify species."};
if(h<165)return{label:"Small adult / large domestic range",note:"Under the typical adult gaur range. A small cow gaur is possible, but domestic cattle and buffalo overlap here — check horns, socks and shoulder ridge."};
if(h<=220)return{label:"Adult gaur range",note:"Inside the handbook shoulder range 165–220 cm. Combined with white socks and pale dark-tipped horns, this fits an adult gaur."};
return{label:"Above handbook range",note:"Taller than the handbook maximum of 220 cm — re-measure. Very large bulls are reported, but most 'record' sightings are measuring errors."};}
function validateLog(e,today){const errs=[];const t=today||new Date().toISOString().slice(0,10);
if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))errs.push("date YYYY-MM-DD required");
else if(e.date>t)errs.push("date cannot be in the future");
if(!e||!e.place||String(e.place).trim().length<2)errs.push("place required");
if(!e||!["sighting","tracks","dung","camera"].includes(e.kind))errs.push("kind must be sighting/tracks/dung/camera");
if(e&&e.count!==undefined&&e.count!==""&&(!Number.isInteger(+e.count)||+e.count<1||+e.count>50))errs.push("count must be 1-50");
return errs;}
function scoreQuiz(ans){let s=0;QUIZ.forEach((q,i)=>{if(ans[i]===q.a)s++;});return s;}
function toBnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
if(typeof module!=="undefined")module.exports={FACTS,ANIMALS,TOPICS,CATS,CLUES,QUIZ,searchTopics,sizeClass,validateLog,scoreQuiz,toBnDigits};
