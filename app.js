(function(){
var PHOTO="photo.jpg";var GH="https://github.com/MohamedMigo/";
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
 ["Codeius","🌦️","AI rainfall risk planner built for NASA Space Apps Challenge 2025, using NASA POWER, Open-Meteo and GIBS IMERG data."],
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
 "Languages":["Python","C++","Java","SQL","Bash"],
 "AI & Computer Vision":["PyTorch","TensorFlow","Scikit-learn","YOLO","OpenCV","CNNs","Hyperparameter tuning"],
 "Data Engineering & Analysis":["Apache Kafka","ETL pipelines","Pandas","NumPy","Feature engineering","Matplotlib","Seaborn"],
 "Software Engineering":["OOP","Data structures & algorithms","Git/GitHub","Linux","Java Swing","FastAPI"],
 "LLM & RAG":["RAG","Agentic RAG","CrewAI","Hybrid retrieval"]
};
var cvp=[
 ["Road Damage Detection & Assessment","Trained a YOLO model to find and classify cracks, potholes and other road surface defects in real time, with custom datasets and augmentation tuned for embedded inference speed.",["Python","YOLO","OpenCV"],"Road-Surface-Diagnostics-AI"],
 ["AI Clinical Decision Support System","Predictive diagnostic model on multi-feature clinical datasets.",["Python","Scikit-learn","TensorFlow"],null,"1st place, AMR Scientific Conference"],
 ["AI-Powered Exam Proctoring","Computer vision pipeline that detects suspicious behavior during exam sessions and flags events for a human proctor.",["Python","OpenCV","Deep Learning"],null],
 ["Kafka_Ecom: Real-Time Event Streaming","Distributed pipeline that ingests e-commerce transaction events with event-driven messaging, serialization and consumer worker pools feeding analytics storage.",["Apache Kafka","Python","ETL"],"Kafka_Ecom"],
 ["Smart Urban Traffic Simulation","Multi-intersection traffic flow with priority queues, binary trees and custom linked lists, plus preemption routing that gives emergency vehicles green waves.",["C++","Data structures","OOP"],null]
];
var tl=[
 ["AI & Data Engineering Trainee, DEPI","Nov 2025 to Jul 2026","Built ML pipelines covering data cleaning, automated feature engineering and cross-validation. Trained classification and regression models with Scikit-learn and TensorFlow, optimizing F1, precision and latency."],
 ["Digital Banking Operations Intern, Mint by EGBANK","1 month","Analyzed retail onboarding workflows and digital banking systems to find customer friction points and recommend improvements."],
 ["B.Eng. Artificial Intelligence, Galala University","Expected 2029","AI Engineering degree in progress."],
 ["Certifications and training","","AI Professional Diploma, 170 hours (Instant Software Solutions, 2026). Data Engineering Track (DEPI / MCIT, Nov 2025 to Jul 2026). Advanced Technology Program, 1 year (DECI / MCIT)."],
 ["Leadership","","Head of Operations, ICPC Galala University Community. Head of Event Day, TEDx Galala University, coordinating 30+ volunteers."],
 ["Honors and competitions","","1st place, AMR Scientific Conference poster session (Galala University). 2nd place, Rally Egypt Entrepreneurship Competition (nationwide). 3rd place, RiseUp Innovation Hackathon. 5th place, Smart Healthcare Hackathon (Benha). 7th place, CU AI Nexus."]
];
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
var cg=document.getElementById("cvproj");
cvp.forEach(function(p){var a=el(p[3]?"a":"div","card reveal");if(p[3]){a.href=GH+p[3];a.target="_blank";a.rel="noopener"}
 a.innerHTML='<div class="top"><div class="ico">'+ini(p[0])+'</div>'+(p[3]?'<span class="arrow">↗</span>':'')+'</div><h4>'+p[0]+'</h4><p>'+p[1]+'</p>'+(p[4]?'<div class="metric">★ '+p[4]+'</div>':'')+'<div class="tags">'+p[2].map(function(x){return"<span>"+x+"</span>"}).join("")+'</div>';cg.appendChild(a)});
var plats=[["Khamsat","خمسات","https://khamsat.com/user/eng_m_abuzied","AI and data gigs in Arabic and English.","جيجات ذكاء اصطناعي وبيانات بالعربي والإنجليزي."],["Mostaql","مستقل","https://mostaql.com/u/eng_m_abuzeid","Project-based work for Arabic-speaking clients.","مشروعات للعملاء الناطقين بالعربية."],["Freelancer","Freelancer","https://www.freelancer.com/u/MohamedAshraf812","AI Engineer and data science specialist.","مهندس ذكاء اصطناعي ومتخصص علوم بيانات."],["Fiverr","Fiverr","https://www.fiverr.com/eng_m_abuzied","Profile with AI and data services.","ملف شخصي بخدمات ذكاء اصطناعي وبيانات."]];
var pg=document.getElementById("plat");
plats.forEach(function(p){var x=el("a","card reveal");x.href=p[2];x.target="_blank";x.rel="noopener";
 x.innerHTML='<div class="top"><div class="ico">'+p[0].slice(0,2).toUpperCase()+'</div><span class="arrow">↗</span></div><h4 data-en="'+p[0]+'" data-ar="'+p[1]+'">'+p[0]+'</h4><p data-en="'+p[3]+'" data-ar="'+p[4]+'">'+p[3]+'</p><div class="mono">View profile</div>';pg.appendChild(x)});
var tlEl=document.getElementById("tl");
tl.forEach(function(t){tlEl.appendChild(el("li","reveal",'<span class="tdot"></span><h4>'+t[0]+'</h4>'+(t[1]?'<div class="when">'+t[1]+'</div>':'')+'<p>'+t[2]+'</p>'))});
var ph=document.getElementById("photo");if(ph&&PHOTO){ph.innerHTML='<img src="'+PHOTO+'" alt="Mohamed Ashraf">'}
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
cv_h:["Competition and training projects","مشروعات المسابقات والتدريب"],cv_sub:["From my CV.","من سيرتي الذاتية."],cta_cv:["Download CV","تحميل السيرة الذاتية"],
nav_hire:["Hire me","وظفني"],hire_h:["Find me on freelance platforms","هتلاقيني على منصات العمل الحر"],hire_sub:["Available for AI, machine learning and data projects. Pick the platform you prefer.","متاح لمشروعات الذكاء الاصطناعي وتعلم الآلة والبيانات. اختار المنصة اللي تناسبك."],
nav_about:["About","نبذة"],nav_projects:["Projects","المشروعات"],nav_skills:["Skills","المهارات"],nav_journey:["Journey","المسيرة"],nav_contact:["Contact","تواصل"],
eyebrow:["Open to internships and freelance work","متاح للتدريب والعمل الحر"],hi:["Hi, I'm","أهلاً، أنا"],
lead:["AI Engineering student at Galala University with data engineering training from DEPI. I build machine learning pipelines, computer vision systems and real-time streaming projects, and I have won several national competitions and hackathons.","طالب هندسة ذكاء اصطناعي في جامعة الجلالة وعندي تدريب هندسة بيانات من DEPI. بابني خطوط تعلم آلة وأنظمة رؤية حاسب ومشروعات بيانات لحظية، وكسبت مراكز في مسابقات وهاكاثونات وطنية."],
cta_work:["See my work","شوف شغلي"],st_repos:["public repositories","مستودع عام"],st_flag:["flagship projects with tests","مشروعات رئيسية باختبارات"],st_amr:["place, AMR Scientific Conference","مؤتمر AMR العلمي"],st_depi:["competition placements","مراكز في مسابقات"],
about_h:["Engineer who likes things that run end to end","مهندس بيحب الحاجات اللي بتشتغل من الأول للآخر"],
about_p1:["I study AI Engineering at Galala University and trained in data engineering through the Digital Egypt Pioneers Initiative (DEPI). My projects cover the full path: data in, a model or pipeline in the middle, and an API or CLI that someone can actually use.","بدرس هندسة الذكاء الاصطناعي في جامعة الجلالة وتدربت على هندسة البيانات في مبادرة بناة مصر الرقمية (DEPI). مشروعاتي بتغطي الطريق كله: بيانات، نموذج أو خط معالجة، وواجهة API أو سطر أوامر حد يقدر يستخدمها."],
about_p2:["I care about the unglamorous parts that make work trustworthy: validation, backtests against baselines, tests, and READMEs that say what is real and what is synthetic.","بهتم بالتفاصيل اللي بتخلي الشغل موثوق: فحص البيانات، اختبارات مقارنة بخطوط أساس، اختبارات الكود، وREADME بيوضح إيه الحقيقي وإيه الصناعي."],
f_edu:["B.Eng. in Artificial Intelligence, Galala University (expected 2029)","بكالوريوس هندسة الذكاء الاصطناعي، جامعة الجلالة (متوقع 2029)"],f_amr:["1st place, AMR Scientific Conference poster session","المركز الأول، جلسة البوسترات في مؤتمر AMR العلمي"],f_nasa:["AI & Data Engineering trainee at DEPI, Nov 2025 to Jul 2026","متدرب ذكاء اصطناعي وهندسة بيانات في DEPI، نوفمبر 2025 إلى يوليو 2026"],f_lang:["Based in Cairo, Egypt. Arabic and English","القاهرة، مصر. عربي وإنجليزي"],
proj_h:["Experience, training and honors","الخبرة والتدريب والتكريمات"],
c_h:["Let's build something useful","يلا نبني حاجة مفيدة"],c_p:["I am open to internships, part time roles and freelance AI and data projects. Email or WhatsApp is the fastest way to reach me.","متاح للتدريب والأدوار الجزئية ومشروعات الذكاء الاصطناعي والبيانات الحرة. أسرع طريقة للتواصل هي الإيميل أو واتساب."],
top:["Back to top ↑","للأعلى ↑"]};
var btn=document.getElementById("lang");
function setLang(l){lang=l;var i=l==="en"?0:1;document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(function(n){var v=T[n.dataset.i18n];if(v)n.textContent=v[i]});
 document.querySelectorAll("[data-en]").forEach(function(n){n.textContent=n.dataset[l]});
 btn.textContent=l==="en"?"عربي":"English";document.title=l==="en"?"Mohamed Ashraf | AI & Data Engineer":"محمد أشرف | مهندس ذكاء اصطناعي وبيانات";
 ri=0;ci=0;del=false;try{localStorage.setItem("lang",l)}catch(e){}}
btn.addEventListener("click",function(){setLang(lang==="en"?"ar":"en")});
try{if(localStorage.getItem("lang")==="ar")setLang("ar")}catch(e){}
})();
