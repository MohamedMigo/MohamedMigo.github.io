import {inspect,evaluate,csvResults} from './engine.mjs';
import {caseList,loadCase,loadSuite} from './synthetic.mjs';
import {imageDimensions} from './image-header.mjs';
const $=id=>document.getElementById(id);let current=loadCase('mixed'),result,report,mode='overlay',timer;
const cfg=()=>({threshold:Number($('threshold').value),minArea:Number($('minArea').value),normalize:$('normalize').checked});
const settings=()=>{$('thresholdNum').textContent=$('threshold').value;$('areaNum').textContent=$('minArea').value+' px';};
const drawImage=(canvas,im)=>{canvas.width=im.width;canvas.height=im.height;const ctx=canvas.getContext('2d');ctx.putImageData(new ImageData(im.data,im.width,im.height),0,0);return ctx};
function drawOutput(canvas,kind,showTruth){
 const input=current.inspection,w=input.width,h=input.height,d=new Uint8ClampedArray(input.data);
 for(let i=0;i<w*h;i++){
  const p=i*4;
  if(kind==='difference'){
   const v= Math.min(255,Math.round(result.scores[i]*2.5));d[p]=Math.round(v*.48);d[p+1]=v;d[p+2]=Math.round(v*.83);
  }else if(kind==='overlay'&&result.kept[i]){d[p]=Math.round(d[p]*.37+157);d[p+1]=Math.round(d[p+1]*.37+76);d[p+2]=Math.round(d[p+2]*.37+39)}
 }
 const ctx=drawImage(canvas,{width:w,height:h,data:d});
 if(showTruth&&current.truth?.length){ctx.lineWidth=1.7;ctx.setLineDash([5,4]);ctx.strokeStyle='#8ef4bc';for(const r of current.truth)ctx.strokeRect(r.x-2,r.y-2,r.w+4,r.h+4);ctx.setLineDash([])}
 if(kind==='overlay'){
 ctx.lineWidth=1.6;ctx.font='bold 12px system-ui';result.regions.slice(0,80).forEach((r,i)=>{
  const bw=Math.max(12,r.w+8),bh=Math.max(12,r.h+8);const x=Math.max(1,r.x-4), y=Math.max(1,r.y-4);
  ctx.strokeStyle='#ffc181';ctx.strokeRect(x,y,Math.min(bw,w-x-1),Math.min(bh,h-y-1));
  const lab='#'+String(i+1).padStart(2,'0'),tw=ctx.measureText(lab).width+9,ly=Math.max(1,y-18);ctx.fillStyle='#ffc181';ctx.fillRect(x,ly,tw,16);ctx.fillStyle='#332617';ctx.fillText(lab,x+4,ly+12);
 });}
}
function renderMode(){
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 $('layerLabel').textContent={overlay:'DEFECT OVERLAY',difference:'DIFFERENCE MAP',inspection:'ORIGINAL IMAGE'}[mode];
 drawOutput($('inspCanvas'),mode,$('truth').checked);
}
function renderInspection(){
 settings();result=inspect(current.reference,current.inspection,cfg());drawImage($('refCanvas'),current.reference);renderMode();
 $('dimensions').textContent=current.inspection.width+' × '+current.inspection.height+' px analyzed';
 $('regionCount').textContent=result.regions.length.toLocaleString('en');
 $('changedCount').textContent=(100*result.changed/(result.width*result.height)).toFixed(2)+'%';
 const status=document.createElement('b');status.className=result.regions.length?'alert':'';status.textContent=result.regions.length?'● Review flagged regions':'● No change above threshold';
 const name=current.id==='custom'?'Imported pair (unlabeled)':current.label+' / synthetic';
 $('scanStatus').replaceChildren(status,document.createTextNode('   ·   '+name+(result.regions.length>80?'   ·   Showing the largest 80 boxes':'')));
}
function renderSuite(){
 report=evaluate(loadSuite(),cfg());$('hitCount').textContent=report.hits;$('missCount').textContent=report.missed;$('falseCount').textContent=report.falseAlarms;$('cleanCount').textContent=report.correctClean+' / '+report.cleanCases;
 $('caseRows').replaceChildren(...report.rows.map(r=>{const tr=document.createElement('tr'),td=document.createElement('td'),b=document.createElement('button');b.type='button';b.textContent=r.label;b.onclick=()=>selectCase(r.id);td.append(b);tr.append(td);for(const v of [r.expected,r.reported,r.hits,r.missed,r.falseAlarms]){const td=document.createElement('td');td.textContent=v;tr.append(td)}return tr}));
}
function refresh(){
 renderInspection();$('exportResults').disabled=true;clearTimeout(timer);timer=setTimeout(()=>{renderSuite();$('exportResults').disabled=false;},130);
}
function selectCase(id){if(!id)return;current=loadCase(id);$('demoCase').value=id;$('truthLabel').hidden=false;mode='overlay';renderInspection();}
function save(name,blob){if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1200)}
async function decode(file){
 if(!file)throw Error('Select both the reference image and inspection image.');
 if(file.size>8*1024*1024)throw Error('File is larger than 8 MB.');
 if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Choose a JPEG, PNG or WebP image.');
 const declared=imageDimensions(await file.arrayBuffer(),file.type);if(!declared)throw Error('That image could not be decoded.');
 if(declared.w*declared.h>32e6||Math.max(declared.w,declared.h)>16384)throw Error('Maximum image size is 32 megapixels and 16,384 pixels per edge.');
 let bitmap;try{bitmap=await createImageBitmap(file)}catch{throw Error('That image could not be decoded.')}
 try{
 const w=bitmap.width,h=bitmap.height;if(!w||!h||w*h>32e6||Math.max(w,h)>16384)throw Error('Maximum image size is 32 megapixels.');
 const scale=Math.min(1,900/Math.max(w,h)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#202020';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);const im=ctx.getImageData(0,0,canvas.width,canvas.height);return {width:im.width,height:im.height,data:im.data,originalWidth:w,originalHeight:h};
 }finally{bitmap.close()}
}
$('demoCase').replaceChildren(...caseList.map(c=>new Option(c.label,c.id)),new Option('Imported pair',''));
$('demoCase').lastElementChild.disabled=true;$('demoCase').onchange=e=>selectCase(e.target.value);
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;renderMode()});
for(const id of ['threshold','minArea','normalize'])$(id).addEventListener('input',refresh);
$('truth').onchange=renderMode;
$('loadCustom').onclick=()=>{$('importStatus').textContent='';$('importDialog').showModal()};
$('acceptPair').onclick=async()=>{const b=$('acceptPair');b.disabled=true;$('importStatus').textContent='Decoding images locally…';
 try{
  const reference=await decode($('fileRef').files[0]),inspection=await decode($('fileInspection').files[0]);
  if(reference.originalWidth!==inspection.originalWidth||reference.originalHeight!==inspection.originalHeight)throw Error('The two photos must have the same original pixel dimensions.');
  current={id:'custom',reference,inspection};$('demoCase').value='';$('truth').checked=false;$('truthLabel').hidden=true;mode='overlay';renderInspection();$('importDialog').close();
 }catch(e){$('importStatus').textContent=e.message}finally{b.disabled=false}
};
$('runSuite').onclick=()=>{clearTimeout(timer);renderSuite();$('exportResults').disabled=false;$('qaResults').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
$('exportOverlay').onclick=()=>{const c=document.createElement('canvas');drawOutput(c,'overlay',$('truth').checked);c.toBlob(b=>save('vision-qa-overlay.png',b),'image/png')};
$('exportResults').onclick=()=>{if(report)save('vision-qa-suite.csv',new Blob([csvResults(report)],{type:'text/csv;charset=utf-8'}));};
renderInspection();renderSuite();
