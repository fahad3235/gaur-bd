"use strict";
let lang=localStorage.getItem("gaur-lang")||"en",tab=0;
const TABS=[["Guide","গাইড"],["Compare","তুলনা"],["Places & threats","জায়গা ও হুমকি"],["ID game","চেনার খেলা"],["Size check","আকার যাচাই"],["Sighting log","দেখার খাতা"],["Quiz","কুইজ"]];
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderTabs(){$("tabs").innerHTML=TABS.map((t,i)=>`<button type="button" role="tab" aria-selected="${i===tab}" data-i="${i}">${lang==="bn"?t[1]:t[0]}</button>`).join("");
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.i;render();});}
function render(){renderTabs();$("lang").textContent=lang==="bn"?"English":"বাংলা";
$("sub").textContent=lang==="bn"?"পৃথিবীর সবচেয়ে বড় বন্য গরুজাতীয় প্রাণী — আর বাংলাদেশে এর উপস্থিতি সত্যিই অনিশ্চিত। অফলাইন, দ্বিভাষিক, সূত্র-চিহ্নিত।":"The largest wild cattle on Earth — and a genuinely uncertain presence in Bangladesh. Offline, bilingual, source-labelled.";
[guide,compare,topics,idGame,size,log,quiz][tab]();}
function guide(){$("main").innerHTML=`<div class="warn"><strong>${lang==="bn"?"সতর্ক পাঠ:":"Read honestly:"}</strong> ${lang==="bn"?"বাংলাদেশে গৌর আছে কিনা, থাকলে কত — নিশ্চিত জানা নেই। নিচের কার্ডগুলো যা জানা আর যা জানা নেই, আলাদা করে বলে।":"Whether gaur still live in Bangladesh, and how many, is not settled. The cards below separate what is known from what is not."}</div><div class="grid">`+
FACTS.map(f=>`<article class="card"><p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">Source: ${esc(f.src)}</p></article>`).join("")+"</div>";}
function compare(){$("main").innerHTML=`<div class="grid">`+ANIMALS.map(a=>`<article class="card"><span class="tag">${a.kind}</span><h3>${esc(a.title)} · ${esc(a.bn)}</h3><p><em>${esc(a.sci)}</em></p><p>${esc(a.note)}</p></article>`).join("")+"</div>";}
function topics(){$("main").innerHTML=`<label>${lang==="bn"?"খুঁজুন":"Search"}<input id="q" type="search" placeholder="Bandarban / বান্দরবান"></label>
<label>${lang==="bn"?"ধরন":"Kind"}<select id="kind"><option value="all">All</option><option value="place">Place</option><option value="threat">Threat</option><option value="action">Action</option></select></label>
<div class="grid" id="list" style="margin-top:14px"></div>`;
const draw=()=>{const r=searchTopics($("q").value,$("kind").value);
$("list").innerHTML=r.length?r.map(t=>`<article class="card"><span class="tag">${t.kind}</span><h3>${esc(t.title)} · ${esc(t.bn)}</h3><p>${esc(t.note)}</p></article>`).join(""):`<p>${lang==="bn"?"কিছু পাওয়া যায়নি।":"Nothing found — try another word."}</p>`;};
$("q").oninput=draw;$("kind").onchange=draw;draw();}
function idGame(){let i=0,score=0,done=false;
const draw=()=>{if(done){$("main").innerHTML=`<div class="out"><h3>${lang==="bn"?"ফলাফল":"Score"}: ${score}/${CLUES.length}</h3><button id="again" type="button">${lang==="bn"?"আবার":"Play again"}</button></div>`;$("again").onclick=()=>{i=0;score=0;done=false;draw();};return;}
$("main").innerHTML=`<div class="card"><p class="src">${i+1}/${CLUES.length}</p><h3>${esc(CLUES[i].q)}</h3><div class="grid">${CATS.map(c=>`<button type="button" data-id="${c.id}">${esc(c.name)}</button>`).join("")}</div><p id="fb" aria-live="polite"></p></div>`;
document.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{const ok=b.dataset.id===CLUES[i].a;if(ok)score++;
$("fb").textContent=ok?(lang==="bn"?"ঠিক!":"Correct!"):(lang==="bn"?"ভুল — সঠিক: ":"Not quite — answer: ")+CATS.find(c=>c.id===CLUES[i].a).name;
setTimeout(()=>{i++;if(i>=CLUES.length)done=true;draw();},900);});};draw();}
function size(){$("main").innerHTML=`<div class="card"><h3>${lang==="bn"?"কাঁধের উচ্চতা দিয়ে আকার যাচাই":"Shoulder-height size check"}</h3>
<label>${lang==="bn"?"কাঁধের উচ্চতা (সেমি)":"Shoulder height (cm)"}<input id="h" type="number" value="190" min="80" max="260"></label>
<button id="go" type="button">${lang==="bn"?"যাচাই করুন":"Check"}</button><div class="out" id="out" aria-live="polite"></div>
<p class="src">Handbook adult range 165–220 cm. Size alone never identifies a species.</p></div>`;
const run=()=>{const r=sizeClass($("h").value);$("out").innerHTML=r.error?`<span class="err">${esc(r.error)}</span>`:`<strong>${esc(r.label)}</strong><p>${esc(r.note)}</p>`;};
$("go").onclick=run;run();}
function log(){const KEY="gaur-log";let items=[];try{items=JSON.parse(localStorage.getItem(KEY)||"[]");}catch(e){items=[];}
$("main").innerHTML=`<div class="card"><h3>${lang==="bn"?"আপনার দেখার খাতা (শুধু এই ব্রাউজারে)":"Your sighting log (this browser only)"}</h3>
<label>Date<input id="d" type="date"></label><label>Place<input id="p" type="text" placeholder="Bandarban forest edge"></label>
<label>Kind<select id="k"><option value="sighting">Sighting</option><option value="tracks">Tracks</option><option value="dung">Dung</option><option value="camera">Camera trap</option></select></label>
<label>Count<input id="n" type="number" min="1" max="50" value="1"></label>
<p class="err" id="e" aria-live="polite"></p><button id="add" type="button">Add</button>
<div id="items" style="margin-top:14px"></div>
<p class="src">A log entry is your note, not proof. Real records need a dated photo and the Forest Department.</p></div>`;
const draw=()=>{$("items").innerHTML=items.length?items.map((x,i)=>`<p>${esc(x.date)} · ${esc(x.place)} · ${esc(x.kind)} · ×${esc(x.count)} <button type="button" data-del="${i}">Delete</button></p>`).join(""):`<p>${lang==="bn"?"খাতা খালি।":"Log is empty."}</p>`;
document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{items.splice(+b.dataset.del,1);localStorage.setItem(KEY,JSON.stringify(items));draw();});};
$("add").onclick=()=>{const e={date:$("d").value,place:$("p").value.trim(),kind:$("k").value,count:$("n").value};
const errs=validateLog(e);if(errs.length){$("e").textContent=errs.join("; ");return;}
$("e").textContent="";items.unshift(e);localStorage.setItem(KEY,JSON.stringify(items));draw();};draw();}
function quiz(){$("main").innerHTML=QUIZ.map((q,i)=>`<fieldset><legend>${i+1}. ${esc(lang==="bn"?q.qbn:q.q)}</legend>${(lang==="bn"?q.obn:q.o).map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}</fieldset>`).join("")+
`<button id="score" type="button">${lang==="bn"?"ফলাফল দেখুন":"See score"}</button><div class="out" id="out" aria-live="polite"></div>`;
$("score").onclick=()=>{const ans=QUIZ.map((_,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1;});
$("out").textContent=(lang==="bn"?"স্কোর: ":"Score: ")+scoreQuiz(ans)+"/"+QUIZ.length;};}
$("lang").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("gaur-lang",lang);render();};
render();
