import {readSheet} from './vendor/read-xlsx.mjs';

// Reject nonstandard and oversized archives before entering the workbook parser.
// The page also terminates workers that do not answer within its time budget.
function preflight(input){
 const d=new DataView(input);const u16=i=>d.getUint16(i,true),u32=i=>d.getUint32(i,true);const len=d.byteLength;
 if(len<22||u32(0)!==0x04034b50)throw Error('Invalid or unsupported Excel workbook');
 let end=len-22;
 while(end>=Math.max(0,len-65557)&&!(u32(end)===0x06054b50&&end+22+u16(end+20)===len))end--;
 if(end<0||end<Math.max(0,len-65557))throw Error('Invalid XLSX archive directory');
 const count=u16(end+10),span=u32(end+12),start=u32(end+16);
 if(u16(end+4)||u16(end+6)||u16(end+8)!==count||count<1||count>500||start+span>end)throw Error('Unsupported XLSX archive structure');
 let expanded=0,p=start;
 for(let i=0;i<count;i++){if(p+46>start+span||u32(p)!==0x02014b50)throw Error('Invalid XLSX archive entry');
  const flags=u16(p+8),method=u16(p+10),compressed=u32(p+20),size=u32(p+24);
  if(flags&1||![0,8].includes(method)||compressed>len||size>24*1024*1024)throw Error('Encrypted or oversized XLSX entry');
  expanded+=size;if(expanded>48*1024*1024)throw Error('Expanded XLSX archive exceeds 48 MB');
  p+=46+u16(p+28)+u16(p+30)+u16(p+32);
 }
}
self.onmessage=async ({data:buffer})=>{
 try{preflight(buffer);const table=await readSheet(buffer,1,{trim:false});
 if(table.length>100001||table.some(r=>r.length>220))throw Error('Excel sheet exceeds 100,000 data rows or 220 columns');
 self.postMessage({table});
 }catch(e){self.postMessage({error:e.message||'Unable to read Excel workbook'})}
};
