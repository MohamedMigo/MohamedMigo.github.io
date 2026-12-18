import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {inspect,evaluate,iou,csvResults} from '../engine.mjs';import {loadCase,loadSuite} from '../synthetic.mjs';import {imageDimensions} from '../image-header.mjs';
test('the synthetic suite is deterministic and has a meaningful working-point tradeoff',()=>{
 const ds=loadSuite(),low=evaluate(ds,{threshold:31,minArea:18}),high=evaluate(ds,{threshold:65,minArea:18});
 assert.deepEqual([low.hits,low.missed,low.falseAlarms,low.correctClean,low.cleanCases],[6,0,1,2,3]);
 assert.deepEqual([high.hits,high.missed,high.falseAlarms,high.correctClean],[5,1,0,3]);
 assert.deepEqual(evaluate(ds,{threshold:31,minArea:18}),low);assert.match(csvResults(low),/^case,expected,reported/);
});
test('lighting compensation removes global drift without claiming alignment',()=>{
 const c=loadCase('lamp'),yes=inspect(c.reference,c.inspection,{threshold:18,normalize:true}),no=inspect(c.reference,c.inspection,{threshold:18,normalize:false});
 assert.deepEqual(yes.offsets,[24,24,24]);assert.equal(yes.regions.length,0);assert.equal(no.regions[0].pixels,600*348);
});
test('detects a known change and can filter small areas',()=>{
 const q=(w,h)=>{const data=new Uint8ClampedArray(w*h*4);for(let i=3;i<data.length;i+=4)data[i]=255;return {width:w,height:h,data}};
 const a=q(10,10),b=q(10,10);for(let y=2;y<5;y++)for(let x=3;x<7;x++)b.data.fill(90,(y*10+x)*4,(y*10+x)*4+3);
 const r=inspect(a,b,{threshold:40,minArea:3});assert.equal(r.changed,12);assert.deepEqual(r.regions,[{x:3,y:2,w:4,h:3,pixels:12,peak:90,mean:90}]);assert.equal(iou(r.regions[0],{x:3,y:2,w:4,h:3}),1);assert.equal(inspect(a,b,{threshold:40,minArea:13}).changed,0);
 assert.throws(()=>inspect(a,q(8,12)),/same dimensions/);
});
test('preflight reads the declared PNG size and rejects unreadable headers',()=>{
 const bb=fs.readFileSync(new URL('./fixtures/reference.png',import.meta.url));const a=Uint8Array.from(bb).buffer;assert.deepEqual(imageDimensions(a,'image/png'),{w:180,h:120});
 assert.equal(imageDimensions(a,'image/jpeg'),null);assert.equal(imageDimensions(new ArrayBuffer(12),'image/png'),null);
});
