(function(){
var GH="https://github.com/MohamedMigo/";
var flagship=[
 {n:"docuquery",c:"llm",i:"📚",d:"RAG question answering over your own documents with hybrid BM25 + TF-IDF retrieval, source citations, a CLI and a FastAPI service.",t:["Python","RAG","FastAPI"]},
 {n:"agent-kit",c:"llm",i:"🤖",d:"Minimal, safe tool-using AI agent loop (ReAct style) with pluggable LLM backends and tests.",t:["Python","Agents","Tests"]},
 {n:"churn-mlops",c:"ml",i:"📉",d:"End-to-end churn pipeline: model comparison, saved artifact and a validated FastAPI prediction service.",t:["scikit-learn","FastAPI","MLOps"],m:"AUC 0.77 (synthetic data)"},
 {n:"forecast-lab",c:"ml",i:"📈",d:"Demand forecasting with rolling-origin backtests, evaluated against naive baselines it has to beat.",t:["Python","Time series","Backtesting"],m:"Beats baselines (synthetic data)"},
 {n:"vision-digits",c:"nlp",i:"👁️",d:"Handwritten digit recognition with gradient features and augmentation. SVM vs MLP, plus a prediction CLI.",t:["Computer Vision","SVM","MLP"],m:"98.9% accuracy"},
 {n:"text-insights",c:"nlp",i:"💬",d:"NLP on 20 Newsgroups: topic classifier, word-level explanations and LSA semantic search.",t:["NLP","TF-IDF","LSA"],m:"F1 0.85"},
 {n:"etl-quality",c:"data",i:"🧹",d:"ETL pipeline that validates records, quarantines bad rows and loads idempotently into SQLite.",t:["ETL","Data quality","SQLite"],m:"Synthetic data"},
 {n:"stream-anomaly",c:"data",i:"⚡",d:"Stream processing in pure Python: event-time windows, watermarks and EWMA anomaly detection.",t:["Streaming","Watermarks","Anomaly detection"],m:"Synthetic data"}
];
var more=[
 ["Codeius","🌦️","AI rainfall risk planner for NASA Space Apps 2025, using NASA POWER, Open-Meteo and GIBS IMERG data."],
 ["Agentic_RAG_System","🧠","Agentic RAG system."],
 ["Corrective_RAG_System","🛠️","Corrective RAG system."],
 ["Course_QnA_RAG_System","🎓","Course Q&A with RAG."],
 ["Procurement_Assistant_CrewAI","🧾","Procurement assistant built with CrewAI."],
 ["Face_Generation_WGAN_GP","🎭","Face generation with a WGAN-GP."],
 ["Emotion_Classification_Project","😊","Emotion classification."],
 ["NER_Transformer_Project","🏷️","Named entity recognition with transformers."],
 ["Complaint_Classification_NLP","📨","Complaint classification with NLP."],
 ["Road-Surface-Diagnostics-AI","🛣️","Road surface diagnostics with AI."],
 ["Oral-Disease-Diagnostic","🦷","Oral disease diagnostic model."],
 ["Retail_Analytics_System","🛒","Retail analytics system."],
 ["Airbnb-European-Prices-DWH","🏠","Data warehouse for European Airbnb prices."],
 ["Kafka_Ecom","📡","E-commerce event streaming with Kafka."],
 ["CSE233-MiniOS-TM","💾","Mini operating system project in C."]
];
var skills={
 "Languages":["Python","SQL","C"],
 "ML & Deep Learning":["scikit-learn","Deep learning","Transformers","GANs","Computer Vision","NLP"],
 "LLM & RAG":["RAG","Agentic RAG","CrewAI","Hybrid retrieval"],
 "Data Engineering":["ETL","Kafka","Data warehousing","Data quality","Streaming"],
 "Serving & Quality":["FastAPI","REST APIs","Testing","CLI tools","Git & GitHub"]
};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function ini(n){var w=n.split(/[-_]/).filter(Boolean);return (w.length>1?w[0][0]+w[1][0]:n.slice(0,2)).toUpperCase()}
var fg=document.getElementById("flagship");
flagship.forEach(function(p){
 var a=el("a","card reveal");a.href=GH+p.n;a.target="_blank";a.rel="noopener";a.dataset.c=p.c;
 a.innerHTML='<div class="top"><div class="ico">'+ini(p.n)+'</div><span class="arrow">↗</span></div><h4>'+p.n+'</h4><p>'+p.d+'</p>'+(p.m?'<div class="metric">'+p.m+'</div>':'')+'<div class="tags">'+p.t.map(function(x){return"<span>"+x+"</span>"}).join("")+'</div>';
 fg.appendChild(a)});
var mg=document.getElementById("more");
more.forEach(function(p){
 var a=el("a","card sm reveal");a.href=GH+p[0];a.target="_blank";a.rel="noopener";
 a.innerHTML='<div class="top"><div class="ico">'+ini(p[0])+'</div><span class="arrow">↗</span></div><h4>'+p[0].replace(/[-_]/g," ")+'</h4><p>'+p[2]+'</p>';
 mg.appendChild(a)});
var sg=document.getElementById("skillgrid");
Object.keys(skills).forEach(function(k){sg.appendChild(el("div","sk","<h4>"+k+"</h4><div>"+skills[k].map(function(s){return"<span>"+s+"</span>"}).join("")+"</div>"))});
document.getElementById("yr").textContent=new Date().getFullYear();
document.querySelectorAll(".card").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")})});
document.getElementById("filters").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;
 document.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
 var f=b.dataset.f;fg.querySelectorAll(".card").forEach(function(c){c.classList.toggle("hide",f!=="all"&&c.dataset.c!==f)})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll(".reveal").forEach(function(r){io.observe(r)});
document.querySelectorAll("[data-count]").forEach(function(n){var to=+n.dataset.count,s=null;
 function step(t){if(!s)s=t;var p=Math.min((t-s)/1400,1);n.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(p>=1?"+":"");if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step)});
var bar=document.getElementById("progress"),links=[].slice.call(document.querySelectorAll(".nav nav a")),secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
function onScroll(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
 var y=h.scrollTop+140;secs.forEach(function(s,i){links[i].classList.toggle("act",s.offsetTop<=y&&s.offsetTop+s.offsetHeight>y)})}
addEventListener("scroll",onScroll,{passive:true});onScroll();
/* typed role */
var roles={en:["AI Engineer in training","RAG & LLM systems","Machine Learning pipelines","Data Engineering"],ar:["مهندس ذكاء اصطناعي","أنظمة RAG ونماذج اللغة","خطوط تعلم الآلة","هندسة البيانات"]};
var lang="en",ri=0,ci=0,del=false,tEl=document.getElementById("typed");
function type(){var w=roles[lang][ri%roles[lang].length];ci+=del?-1:1;tEl.textContent=w.slice(0,ci);var d=del?35:75;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ri++;d=350}setTimeout(type,d)}
type();
/* network canvas */
var cv=document.getElementById("net"),cx=cv.getContext("2d"),pts=[],W,H,mouse={x:-999,y:-999};
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;var n=Math.min(70,Math.floor(W*H/22000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
size();addEventListener("resize",size);addEventListener("pointermove",function(e){mouse.x=e.clientX;mouse.y=e.clientY});
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)(function draw(){cx.clearRect(0,0,W,H);
 for(var i=0;i<pts.length;i++){var p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  cx.fillStyle="rgba(34,211,238,.8)";cx.beginPath();cx.arc(p.x,p.y,1.6,0,6.3);cx.fill();
  for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<19000){cx.strokeStyle="rgba(129,140,248,"+(.22*(1-d/19000))+")";cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}
  var mx=p.x-mouse.x,my=p.y-mouse.y,md=mx*mx+my*my;if(md<30000){cx.strokeStyle="rgba(244,114,182,"+(.35*(1-md/30000))+")";cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(mouse.x,mouse.y);cx.stroke()}}
 requestAnimationFrame(draw)})();
/* i18n */
var T={
nav_about:["About","نبذة"],nav_projects:["Projects","المشروعات"],nav_skills:["Skills","المهارات"],nav_journey:["Journey","المسيرة"],nav_contact:["Contact","تواصل"],
eyebrow:["Open to internships and freelance work","متاح للتدريب والعمل الحر"],hi:["Hi, I'm","أهلاً، أنا"],
lead:["AI student at Galala University and data engineering trainee. I build retrieval systems, machine learning pipelines and streaming data projects, and I ship them with tests and clear READMEs.","طالب ذكاء اصطناعي في جامعة الجلالة ومتدرب في مسار هندسة البيانات. بابني أنظمة استرجاع وخطوط تعلم آلة ومشروعات بيانات لحظية، وبسلمها باختبارات وREADME واضح."],
cta_work:["See my work","شوف شغلي"],st_repos:["public repositories","مستودع عام"],st_flag:["flagship projects with tests","مشروعات رئيسية باختبارات"],st_amr:["place, AMR conference","مؤتمر AMR"],st_depi:["data engineering track","مسار هندسة البيانات"],
about_h:["Engineer who likes things that run end to end","مهندس بيحب الحاجات اللي بتشتغل من الأول للآخر"],
about_p1:["I am a third year Artificial Intelligence student at Galala University, training on the DEPI data engineering track. My projects cover the full path: data in, model or pipeline in the middle, and an API or CLI that someone can actually use.","أنا طالب في سنة تالتة ذكاء اصطناعي في جامعة الجلالة، وبتدرب في مسار هندسة البيانات في DEPI. مشروعاتي بتغطي الطريق كله: بيانات داخلة، نموذج أو خط معالجة في النص، وواجهة API أو سطر أوامر حد يقدر يستخدمها فعلا."],
about_p2:["I care about the unglamorous parts that make work trustworthy: validation, backtests against baselines, tests, and READMEs that say what is real and what is synthetic.","بهتم بالتفاصيل اللي بتخلي الشغل موثوق: فحص البيانات، اختبارات مقارنة بخطوط أساس، اختبارات الكود، وREADME بيوضح إيه الحقيقي وإيه الصناعي."],
f_edu:["B.Sc. in progress, Artificial Intelligence, Galala University","بكالوريوس جاري، ذكاء اصطناعي، جامعة الجلالة"],f_amr:["First place at the AMR conference","المركز الأول في مؤتمر AMR"],f_nasa:["Built Codeius for NASA Space Apps Challenge 2025","بنيت Codeius لمسابقة NASA Space Apps 2025"],f_lang:["Arabic and English","عربي وإنجليزي"],
proj_h:["Flagship projects","المشروعات الرئيسية"],proj_sub:["Each one has a README, tests and a way to run it. Synthetic data is labeled as synthetic.","كل مشروع ليه README واختبارات وطريقة تشغيل. البيانات الصناعية متوضحة إنها صناعية."],f_all:["All","الكل"],
more_h:["More on GitHub","كمان على GitHub"],more_sub:["Course work, competitions and experiments.","مشروعات دراسة ومسابقات وتجارب."],
skills_h:["What I work with","بشتغل بإيه"],skills_sub:["Tools I have used in the projects above.","أدوات استخدمتها في المشروعات اللي فوق."],
j_h:["Education and milestones","التعليم والمحطات"],
j1_t:["Artificial Intelligence, Galala University","ذكاء اصطناعي، جامعة الجلالة"],j1_p:["Third year student. Coursework in machine learning, NLP, deep learning and systems, including an operating system project written in C.","طالب في سنة تالتة. مواد في تعلم الآلة وNLP والتعلم العميق والأنظمة، منها مشروع نظام تشغيل بلغة C."],
j2_t:["DEPI trainee, data engineering track","متدرب DEPI، مسار هندسة البيانات"],j2_p:["Training on data warehousing, pipelines and streaming. Projects include a Kafka e-commerce stream and an Airbnb prices warehouse.","تدريب على مخازن البيانات وخطوط المعالجة والبيانات اللحظية. من مشروعاتي بث بيانات تجارة إلكترونية بـ Kafka ومخزن بيانات أسعار Airbnb."],
j3_t:["First place, AMR conference","المركز الأول، مؤتمر AMR"],j3_p:["Won first place at the AMR conference.","فزت بالمركز الأول في مؤتمر AMR."],
j4_t:["NASA Space Apps Challenge 2025","NASA Space Apps Challenge 2025"],j4_p:["Built Codeius, a rainfall risk planner that combines NASA POWER, Open-Meteo and GIBS IMERG satellite data with an ensemble model.","بنيت Codeius، مخطط لمخاطر المطر بيجمع بيانات NASA POWER وOpen-Meteo وصور GIBS IMERG مع نموذج مجمّع."],
c_h:["Let's build something useful","يلا نبني حاجة مفيدة"],c_p:["I am open to internships, part time roles and freelance AI and data projects. The fastest way to reach me is LinkedIn or a GitHub message.","متاح للتدريب والأدوار الجزئية ومشروعات الذكاء الاصطناعي والبيانات الحرة. أسرع طريقة للتواصل معايا هي LinkedIn أو رسالة على GitHub."],
top:["Back to top ↑","للأعلى ↑"]};
var btn=document.getElementById("lang");
function setLang(l){lang=l;var i=l==="en"?0:1;document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(function(n){var v=T[n.dataset.i18n];if(v)n.textContent=v[i]});
 btn.textContent=l==="en"?"عربي":"English";document.title=l==="en"?"Mohamed Ashraf | AI & Data Engineer":"محمد أشرف | مهندس ذكاء اصطناعي وبيانات";
 ri=0;ci=0;del=false;try{localStorage.setItem("lang",l)}catch(e){}}
btn.addEventListener("click",function(){setLang(lang==="en"?"ar":"en")});
try{if(localStorage.getItem("lang")==="ar")setLang("ar")}catch(e){}
})();
