import {cleanCSV,demoCSV,fields,group,revenue,toCSV} from './engine.mjs';
const $=id=>document.getElementById(id);
const dictionaries={
 en:{workspace:'ANALYTICS WORKSPACE',private:'● Browser-local',overline:'DATA OPERATIONS / SALES INTELLIGENCE',headline:'From messy rows<br>to <em>clear decisions.</em>',intro:'Clean a sales file, see what changed, and explore the numbers. Your data stays in this browser.',upload:'Upload CSV',demo:'Load sample data',format:'CSV / TSV · up to 10 MB · no account needed',drop:'Drop a sales file here',dropDetail:'Column names are case-insensitive. Standard English and Arabic names are supported.',template:'Download CSV template ↗',overview:'Overview',quality:'Data quality',records:'Records',auditExport:'Export audit',csvExport:'Export clean CSV ↓',region:'Region',category:'Category',month:'Month',reset:'Reset filters',schema:'CSV schema & cleaning rules',schemaBody:'Expected columns: date, order_id, product, category, region, units, unit_price. Dates use YYYY-MM-DD. Each row is a sales line; repeated order IDs are allowed. Only exact duplicates after normalization are removed. Invalid rows appear in the audit and are excluded from totals. Currency is a display label, not a conversion.',foot:'Sales Data Studio · Portfolio prototype',foot2:'No uploads to a server · Synthetic demo data',all:'All',loaded:'Dataset ready',sample:'Synthetic sales demo',file:'Imported sales file',valid:'valid rows',excluded:'excluded',rev:'Revenue',orders:'Unique orders',units:'Units sold',aov:'Avg. order value',trend:'Revenue over time',monthly:'Revenue by calendar month',breakdown:'Revenue by category',best:'Top products',keep:'Accepted rows',reject:'Invalid rows',duplicate:'Duplicates removed',normalize:'Rows standardized',empty:'No rows for this selection.',clean:'Cleaned dataset',qualityLog:'Row audit',qualityNote:'Invalid and duplicate records are excluded from the clean CSV.',record:'Input record',order:'Order ID',reason:'Reason',date:'Date',product:'Product',price:'Unit price',previous:'Previous',next:'Next',noIssues:'No excluded records.',error:'File couldn’t be loaded',columns:'Unexpected column count',missing:'Required field is blank',number:'Invalid quantity or price',dup:'Exact duplicate',badDate:'Invalid calendar date',scope:'Filtered view',sampleTag:'Synthetic data',fileTag:'Local file'},
 ar:{workspace:'مساحة تحليل البيانات',private:'● على جهازك فقط',overline:'تنظيف البيانات وتحليل المبيعات',headline:'من جداول متفرقة<br>إلى <em>صورة واضحة.</em>',intro:'نظّف ملف المبيعات واعرف ما تغيّر واستكشف النتائج. بياناتك لا تغادر المتصفح.',upload:'ارفع ملف CSV',demo:'جرّب بيانات عيّنة',format:'CSV أو TSV · حتى ١٠ ميجابايت · بدون حساب',drop:'اسحب ملف المبيعات هنا',dropDetail:'يدعم أسماء الأعمدة القياسية بالعربية والإنجليزية.',template:'نزّل قالب CSV ↗',overview:'نظرة عامة',quality:'جودة البيانات',records:'السجلات',auditExport:'نزّل تقرير المراجعة',csvExport:'نزّل البيانات النظيفة ↓',region:'المنطقة',category:'الفئة',month:'الشهر',reset:'امسح الفلاتر',schema:'أعمدة الملف وقواعد التنظيف',schemaBody:'الأعمدة: date, order_id, product, category, region, units, unit_price. التاريخ بصيغة YYYY-MM-DD. كل صف بند مبيعات، وتكرار رقم الطلب مسموح. نحذف فقط الصفوف المتطابقة بعد التنسيق. الصفوف غير الصالحة تظهر في تقرير المراجعة ولا تُحسب ضمن النتائج. العملة للعرض ولا يتم التحويل.',foot:'Sales Data Studio · نموذج بورتفوليو',foot2:'لا تُرفع البيانات إلى خادم · العيّنة تجريبية',all:'الكل',loaded:'البيانات جاهزة',sample:'بيانات مبيعات تجريبية',file:'ملف مبيعات محلي',valid:'صف صالح',excluded:'مستبعد',rev:'الإيرادات',orders:'عدد الطلبات',units:'الوحدات المباعة',aov:'متوسط قيمة الطلب',trend:'الإيرادات على مدار الوقت',monthly:'إيرادات كل شهر',breakdown:'الإيرادات حسب الفئة',best:'أفضل المنتجات',keep:'صفوف مقبولة',reject:'صفوف غير صالحة',duplicate:'صفوف مكررة محذوفة',normalize:'صفوف جرى تنسيقها',empty:'لا توجد صفوف لهذه الفلاتر.',clean:'البيانات بعد التنظيف',qualityLog:'تقرير مراجعة الصفوف',qualityNote:'السجلات غير الصالحة والمكررة لا تُصدّر ضمن الملف النظيف.',record:'رقم السجل',order:'رقم الطلب',reason:'السبب',date:'التاريخ',product:'المنتج',price:'سعر الوحدة',previous:'السابق',next:'التالي',noIssues:'لم تُستبعد أي سجلات.',error:'تعذّر فتح الملف',columns:'عدد أعمدة غير مطابق',missing:'حقل مطلوب فارغ',number:'كمية أو سعر غير صالح',dup:'صف مطابق مكرر',badDate:'تاريخ غير صالح',scope:'بحسب الفلاتر',sampleTag:'بيانات تجريبية',fileTag:'ملف محلي'}
};
let lang='en',data,view='overview',currency='USD',page=0,source='sample',filename='',errorText='';
const t=k=>dictionaries[lang][k]??k;
const nfmt=(x,opts)=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-US',opts).format(x);
const money=n=>nfmt(n,{style:'currency',currency,maximumFractionDigits:2});
const compact=n=>nfmt(n,{notation:'compact',maximumFractionDigits:1});
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isoMonth=m=>new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en',{month:'short',year:'2-digit',timeZone:'UTC'}).format(new Date(m+'-01T00:00:00Z'));
const filterKeys=['region','category','month'];
function setFilters(preserve=false){
 for(const key of filterKeys){const select=$(key),old=preserve?select.value:'';const options=[...new Set(data.rows.map(r=>key==='month'?r.date.slice(0,7):r[key]))].sort();
 select.replaceChildren(new Option(t('all'),''),...options.map(k=>new Option(key==='month'?isoMonth(k):k,k)));
 if(options.includes(old))select.value=old;
 }
}
function localize(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('language').textContent=lang==='en'?'العربية':'English';document.querySelectorAll('[data-t]').forEach(el=>{const key=el.dataset.t;if(key==='headline')el.innerHTML=t(key);else el.textContent=t(key)});setFilters(true);render();}
const tile=(title,value,note)=>'<article class="card tile"><span>'+esc(t(title))+'</span><strong>'+esc(value)+'</strong><small>'+esc(note)+'</small></article>';
const textEmpty=()=>'<p class="empty">'+esc(t('empty'))+'</p>';
function trend(series){
 if(!series.length)return textEmpty();
 series.sort((a,b)=>a.label.localeCompare(b.label));
 const count=series.length,step=count<=8?1:Math.ceil(count/8),max=Math.max(1,...series.map(r=>r.value));const pts=series.map((v,i)=>[58+(count===1?252:i*504/(count-1)),141-113*v.value/max]);const line=pts.map(p=>p.join(',')).join(' ');const grid=[0,.25,.5,.75,1].map(v=>{const y=141-113*v;return '<line class="axis" x1="58" x2="562" y1="'+y+'" y2="'+y+'"></line><text x="49" y="'+(y+4)+'" text-anchor="end">'+esc(compact(max*v))+'</text>';}).join('');
 return '<svg class="svgchart" viewBox="0 0 600 177" role="img" aria-label="'+esc(t('monthly')+': '+series.map(v=>isoMonth(v.label)+' '+money(v.value)).join(', '))+'"><defs><linearGradient id="fillA" x2="0%" y2="100%"><stop class="chartstop"/><stop offset="100%" class="chartstop"/></linearGradient></defs>'+grid+(count>1?'<polygon fill="url(#fillA)" points="58,141 '+line+' 562,141"></polygon><polyline fill="none" stroke="#277f56" stroke-width="3" points="'+line+'"/>':'')+pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(count>30?2:4)+'" fill="#227754"><title>'+esc(isoMonth(series[i].label)+': '+money(series[i].value))+'</title></circle>'+(i%step===0?'<text x="'+x+'" y="166" text-anchor="middle">'+esc(isoMonth(series[i].label))+'</text>':'')).join('')+'</svg>';
}
const bars=items=>items.length?'<div class="bargroup">'+items.map(({label,value},_,a)=>'<div class="barline"><div><span>'+esc(label)+'</span><strong>'+esc(money(value))+'</strong></div><div class="track"><i style="width:'+Math.max(0,value/Math.max(1,a[0].value)*100)+'%"></i></div></div>').join('')+'</div>':textEmpty();
const table=(heads,rows)=>'<div class="tablewrap"><table><thead><tr>'+heads.map(x=>'<th scope="col">'+esc(t(x))+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const sortVal=a=>a.sort((x,y)=>y.value-x.value||x.label.localeCompare(y.label));
function render(){
 const matched=data.rows.filter(r=>filterKeys.every(k=>!$(k).value||$(k).value===(k==='month'?r.date.slice(0,7):r[k])));const $d=$('dashboard');
 $('notice').textContent=errorText?t('error')+': '+errorText:(source==='sample'?t('sample'):filename||t('file'))+'  •  '+nfmt(data.rows.length)+' '+t('valid')+'  •  '+nfmt(data.issues.length)+' '+t('excluded');$('notice').classList.toggle('error',Boolean(errorText));
 $('filters').hidden=view==='quality';$('filters').style.display=view==='quality'?'none':'';
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(view===b.dataset.view)));
 $('csvExport').disabled=!data.rows.length;$('auditExport').disabled=!data.issues.length;
 if(view==='overview'){
  const rev=revenue(matched),orders=new Set(matched.map(r=>r.order_id)).size,units=matched.reduce((s,r)=>s+r.units,0), note=t('scope');
  $d.innerHTML='<div class="tiles">'+tile('rev',money(rev),note)+tile('orders',nfmt(orders),note)+tile('units',nfmt(units),note)+tile('aov',money(orders?rev/orders:0),note)+'</div><div class="charts"><article class="card"><h2>'+t('trend')+'</h2><p>'+t('monthly')+'</p>'+trend(group(matched,'month'))+'</article><article class="card"><h2>'+t('breakdown')+'</h2>'+bars(sortVal(group(matched,'category')).slice(0,6))+'</article></div><article class="card"><h2>'+t('best')+'</h2>'+bars(sortVal(group(matched,'product')).slice(0,5))+'</article>';
 }else if(view==='quality'){
  const total=nfmt(data.input);const reasonMap={duplicate:'dup',date:'badDate'};
  $d.innerHTML='<div class="tiles">'+tile('keep',nfmt(data.rows.length),total)+tile('reject',nfmt(data.rejected),total)+tile('duplicate',nfmt(data.duplicates),total)+tile('normalize',nfmt(data.normalized),total)+'</div><article class="card"><h2>'+t('qualityLog')+'</h2><p>'+t('qualityNote')+'</p>'+(data.issues.length?table(['record','order','reason'],data.issues.slice(0,100).map(i=>[i.record,i.order_id,t(reasonMap[i.reason]??i.reason)])):'<p>'+t('noIssues')+'</p>')+'</article>';
 }else{
  const size=12,count=Math.max(1,Math.ceil(matched.length/size));page=Math.min(page,count-1);
  $d.innerHTML='<article class="card"><h2>'+t('clean')+'</h2><p>'+nfmt(matched.length)+' '+t('valid')+'</p>'+(matched.length?table(['date','order','product','category','region','units','price','rev'],matched.slice(page*size,(page+1)*size).map(r=>[r.date,r.order_id,r.product,r.category,r.region,nfmt(r.units),money(r.unit_price),money(r.revenue)])):textEmpty())+'<div class="pager"><button id="prev" class="btn secondary" '+(page?'':'disabled')+'>'+t('previous')+'</button><span>'+nfmt(page+1)+' / '+nfmt(count)+'</span><button id="next" class="btn secondary" '+(page+1<count?'':'disabled')+'>'+t('next')+'</button></div></article>';
  $('prev').onclick=()=>{if(page>0){page--;render();$('prev').focus()}};$('next').onclick=()=>{if(page+1<count){page++;render();$('next').focus()}};
 }
}
function load(input,kind,name=''){try{const next=cleanCSV(input);data=next;source=kind;filename=name;page=0;view='overview';errorText='';setFilters();render()}catch(e){errorText=e.message;render()}}
async function importFile(file){if(!file)return;if(file.size>10*1024*1024){errorText=lang==='ar'?'أكبر من ١٠ ميجابايت':'Maximum size is 10 MB';render();return}try{load(await file.text(),'file',file.name)}catch{errorText=lang==='ar'?'تعذرت القراءة':'Unable to read file';render()}}
function download(name,contents){const u=URL.createObjectURL(new Blob(['\uFEFF',contents],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
$('upload').onchange=e=>{importFile(e.target.files[0]);e.target.value=''};
$('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('drag')};
$('drop').ondragleave=()=>$('drop').classList.remove('drag');
$('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('drag');importFile(e.dataTransfer.files[0])};
$('demo').onclick=()=>load(demoCSV(),'sample');
$('language').onclick=()=>{lang=lang==='en'?'ar':'en';localize()};
$('currency').onchange=e=>{currency=e.target.value;render()};
$('template').onclick=()=>download('sales-template.csv','date,order_id,product,category,region,units,unit_price\r\n2026-01-04,S-101,Desk Lamp,Home,Cairo,2,45\r\n');
$('csvExport').onclick=()=>download('sales-cleaned.csv',toCSV(data.rows,[...fields,'revenue']));
$('auditExport').onclick=()=>download('sales-audit.csv',toCSV(data.issues,['record','order_id','reason']));
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;page=0;render()});
filterKeys.forEach(k=>$(k).onchange=()=>{page=0;render()});
$('reset').onclick=()=>{filterKeys.forEach(k=>$(k).value='');page=0;render()};
load(demoCSV(),'sample');
