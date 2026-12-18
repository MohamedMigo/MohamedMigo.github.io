const clamp=n=>Math.max(0,Math.min(255,Math.round(n)));
const random=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const WIDTH=600, HEIGHT=348;
const distSeg=(x,y,x0,y0,x1,y1)=>{const a=x1-x0,b=y1-y0,t=Math.max(0,Math.min(1,((x-x0)*a+(y-y0)*b)/(a*a+b*b)));return Math.hypot(x-x0-t*a,y-y0-t*b)};
const spot=(x,y,rx,ry,change)=>({box:{x:x-rx,y:y-ry,w:2*rx+1,h:2*ry+1},fn:(a,b)=>{const d=((a-x)/rx)**2+((b-y)/ry)**2;return d<1?change*(.65+.35*(1-d)):0;}});
const scratch=(x,y,X,Y,r,change)=>({box:{x:Math.min(x,X)-r,y:Math.min(y,Y)-r,w:Math.abs(X-x)+2*r+1,h:Math.abs(Y-y)+2*r+1},fn:(a,b)=>{const d=distSeg(a,b,x,y,X,Y);return d<r?change*(1-.37*d/r):0;}});
const edgeChip=(x,y,w,h)=>({box:{x,y,w,h},fn:(a,b)=>a>=x&&a<x+w&&b>=y&&b<y+h&&a-x+(b-y)*.65<w?-92:0});
const recipes=[
 ['mixed','Scratch + pit',[scratch(217,129,330,146,4,-87),spot(419,223,11,8,71)],0,2],
 ['scratch','Hairline scratch',[scratch(165,202,295,183,3,83)],0,2],
 ['pit','Surface pit',[spot(369,162,13,10,-83)],0,1.5],
 ['chip','Edge chip',[edgeChip(434,57,20,14)],0,1.5],
 ['faint','Faint smudge',[spot(362,218,31,17,-35)],0,2],
 ['clean','Clean part',[],0,2.3],
 ['lamp','Lighting drift',[],24,2],
 ['glare','Local glare (nuisance)',[],0,1.6,spot(208,189,27,17,53)],
];
const cache=new Map();
function pixels({seed,ds=[],drift=0,noise=1.5,nuisance}){
 const rand=random(seed), tex=random(4412),d=new Uint8ClampedArray(WIDTH*HEIGHT*4);
 const screws=[[122,105],[478,105],[122,249],[478,249]];
 for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
  const i=(y*WIDTH+x)*4, bx=Math.max(Math.abs(x-300)-222,0),by=Math.max(Math.abs(y-173)-99,0), q=Math.hypot(bx,by),inside=q<17;
  let gray=28+13*(1-y/HEIGHT)+3*Math.sin(x*.08)+3*Math.sin((x+y)*.015),tint=[-3,4,7];
  if(inside){gray=138+46*(1-y/HEIGHT)+13*Math.sin(x/WIDTH*Math.PI)+2.8*Math.sin(y*.82)+4.6*(tex()-.5);tint=[-6,1,7];
   if(q>13.3)gray+=16;else if(q>10.8)gray-=12;
   if(x>157&&x<443&&(y===116||y===236))gray-=11;
   if(x>157&&x<443&&(y===117||y===237))gray+=10;
   for(const [sx,sy] of screws){let r=Math.hypot(sx-x,sy-y);if(r<16&&r>13)gray+=17;if(r<13&&r>10)gray-=22;
    if(r<10){gray=52+r*3+(sx-x)*.6;if(Math.abs((x-sx)+(y-sy)*.66)<2.1)gray-=25;}
   }
   for(const d of ds)gray+=d.fn(x,y);if(nuisance)gray+=nuisance.fn(x,y);
  }
  const g=gray+drift+(rand()-.5)*noise*2;
  d[i]=clamp(g+tint[0]);d[i+1]=clamp(g+tint[1]);d[i+2]=clamp(g+tint[2]);d[i+3]=255;
 }
 return {width:WIDTH,height:HEIGHT,data:d};
}
export const caseList=recipes.map(([id,label])=>({id,label}));
export function loadCase(id){
 if(!cache.has(id)){const recipe=recipes.find(c=>c[0]===id);if(!recipe)throw Error('Unknown synthetic case');
 const [caseId,label,ds,drift,noise,nuisance]=recipe;
 cache.set(caseId,{id:caseId,label,reference:pixels({seed:364}),inspection:pixels({seed:735,ds,drift,noise,nuisance}),truth:ds.map(d=>d.box)});}
 return cache.get(id);
}
export const loadSuite=()=>caseList.map(c=>loadCase(c.id));
