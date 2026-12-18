const limit=(n,min,max)=>Math.min(max,Math.max(min,n));
export function inspect(ref, sample, {threshold=31,minArea=18,normalize=true}={}){
 if(ref.width!==sample.width||ref.height!==sample.height)throw Error('Use registered images with the same dimensions.');
 const w=ref.width,h=ref.height,n=w*h,a=ref.data,b=sample.data;
 if(!Number.isInteger(n)||n<=0||a.length!==n*4||b.length!==n*4)throw Error('Unusable image pixels.');
 const offsets=[0,0,0],hist=Array.from({length:3},()=>new Uint32Array(511));
 if(normalize){for(let i=0;i<n;i+=4){for(let c=0;c<3;c++)hist[c][b[i*4+c]-a[i*4+c]+255]++;}
 for(let c=0;c<3;c++){let total=0;for(let j=0;j<511;j++){total+=hist[c][j];if(total>=Math.ceil(n/4)/2){offsets[c]=j-255;break}}}}
 const scores=new Uint8Array(n),mask=new Uint8Array(n),kept=new Uint8Array(n),stack=new Int32Array(n);
 for(let i=0;i<n;i++){let p=i*4;const red=Math.abs(b[p]-a[p]-offsets[0]),green=Math.abs(b[p+1]-a[p+1]-offsets[1]),blue=Math.abs(b[p+2]-a[p+2]-offsets[2]);scores[i]=Math.min(255,Math.round(.34*red+.48*green+.18*blue));if(scores[i]>=threshold)mask[i]=1;}
 const regions=[];let changed=0;
 for(let i=0;i<n;i++){if(mask[i]!==1)continue;let size=1;mask[i]=2;stack[0]=i;
  let xmin=w,ymin=h,xmax=0,ymax=0,peak=0,sum=0;
  for(let walk=0;walk<size;walk++){let p=stack[walk],x=p%w,y=Math.floor(p/w);
   xmin=Math.min(xmin,x);ymin=Math.min(ymin,y);xmax=Math.max(xmax,x);ymax=Math.max(ymax,y);peak=Math.max(peak,scores[p]);sum+=scores[p];
   for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){let np=yy*w+xx;if(mask[np]===1){mask[np]=2;stack[size++]=np;}}
  }
  if(size>=minArea){for(let j=0;j<size;j++)kept[stack[j]]=1;changed+=size;regions.push({x:xmin,y:ymin,w:xmax-xmin+1,h:ymax-ymin+1,pixels:size,peak,mean:Math.round(sum/size)});}
 }
 regions.sort((a,b)=>b.pixels-a.pixels);return {width:w,height:h,scores,kept,regions,changed,offsets};
}
export function iou(a,b){
 const iw=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),ih=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));const i=iw*ih;
 return i/(a.w*a.h+b.w*b.h-i||1);
}
export function evaluate(cases,settings,overlap=.25){
 let hits=0,missed=0,falseAlarms=0,correctClean=0;const rows=cases.map(c=>{
   const result=inspect(c.reference,c.inspection,settings), matched=new Set();let tp=0,fp=0;
   for(const p of result.regions){let win=-1,best=overlap;for(let i=0;i<c.truth.length;i++){const val=iou(p,c.truth[i]);if(!matched.has(i)&&val>=best){win=i;best=val}}
    if(win<0)fp++;else {matched.add(win);tp++}
   }
   const fn=c.truth.length-tp;hits+=tp;missed+=fn;falseAlarms+=fp;correctClean+=Number(c.truth.length===0&&result.regions.length===0);
   return {id:c.id,label:c.label,expected:c.truth.length,reported:result.regions.length,hits:tp,missed:fn,falseAlarms:fp};
 });
 return {hits,missed,falseAlarms,correctClean,cleanCases:cases.filter(c=>!c.truth.length).length,rows};
}
export const csvResults=data=>['case,expected,reported,matched,missed,false_alarms',...data.rows.map(r=>[r.id,r.expected,r.reported,r.hits,r.missed,r.falseAlarms].join(','))].join('\r\n')+'\r\n';
