/** Read the declared dimensions first to avoid decoding oversized files. */
export function imageDimensions(buffer,type){
 const v=new DataView(buffer), n=v.byteLength;
 const string=(start,len)=>start+len<=n?String.fromCharCode(...new Uint8Array(buffer,start,len)):'';
 const dims=(w,h)=>w&&h?{w,h}:null;
 if(type==='image/png'&&n>=24&&v.getUint32(0)===0x89504e47&&v.getUint32(4)===0x0d0a1a0a&&string(12,4)==='IHDR'){
  return dims(v.getUint32(16),v.getUint32(20));
 }
 if(type==='image/jpeg'&&n>=4&&v.getUint16(0)===0xffd8){
  let i=2;const sof=new Set([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf]);
  while(i+3<n&&v.getUint8(i++)===0xff){while(i<n&&v.getUint8(i)===0xff)i++;if(i+2>=n)break;const m=v.getUint8(i++);
   if(m===0xd9||m===0xda)break;if(m===0x01||m===0xd8||(m>=0xd0&&m<=0xd7))continue;
   const len=v.getUint16(i);if(len<2||i+len>n)break;
   if(sof.has(m)&&len>=8)return dims(v.getUint16(i+5),v.getUint16(i+3));
   i+=len;
  }
 }
 if(type==='image/webp'&&n>=30&&string(0,4)==='RIFF'&&string(8,4)==='WEBP'){
  const fmt=string(12,4);
  if(fmt==='VP8X')return dims(1+v.getUint8(24)+(v.getUint8(25)<<8)+(v.getUint8(26)<<16),1+v.getUint8(27)+(v.getUint8(28)<<8)+(v.getUint8(29)<<16));
  if(fmt==='VP8L'&&v.getUint8(20)===0x2f){const raw=v.getUint32(21,true);return dims(1+(raw&0x3fff),1+((raw>>>14)&0x3fff))}
  if(fmt==='VP8 '&&v.getUint8(23)===0x9d&&v.getUint8(24)===1&&v.getUint8(25)===0x2a)return dims(v.getUint16(26,true)&0x3fff,v.getUint16(28,true)&0x3fff);
 }
 return null;
}
