export const fields=['date','order_id','product','category','region','units','unit_price'];
const aliases={date:['date','order_date','تاريخ','التاريخ'],order_id:['order_id','order','order_number','رقم الطلب'],product:['product','item','product_name','المنتج'],category:['category','segment','الفئة'],region:['region','city','market','المدينة','المنطقة'],units:['units','quantity','qty','الكمية'],unit_price:['unit_price','price','unit_cost','السعر']};
export function parseCSV(input){
 const s=input.replace(/^\uFEFF/,'');const head=s.split(/\r?\n/,1)[0];const sep=[',',';','\t'].sort((a,b)=>head.split(b).length-head.split(a).length)[0];
 const rows=[],positions=[];let row=[],cell='',q=false,closed=false,record=1;
 const store=()=>{row.push(cell);if(row.some(v=>v.trim())){rows.push(row);positions.push(record)}record++;row=[];cell='';closed=false};
 for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++}else{q=false;closed=true}}else cell+=c;continue}
 if(c==='"'&&!cell&&!closed){q=true;continue}
 if(c===sep){row.push(cell);cell='';closed=false;continue}
 if(c==='\r'||c==='\n'){if(c==='\r'&&s[i+1]==='\n')i++;store();continue}
 if(closed){if(c===' ')continue;throw new Error('Unexpected text after a quoted cell')}
 cell+=c}
 if(q)throw new Error('Unclosed quoted cell');
 if(cell||row.length)store();
 Object.defineProperty(rows,'positions',{value:positions});
 return rows;
}
const norm=s=>s.trim().toLowerCase().replace(/[ -]+/g,'_');
const canon=s=>s.trim().replace(/\s+/g,' ');
const dateValid=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const latin=s=>s.replace(/[٠-٩۰-۹]/g,d=>String((d.codePointAt(0)&15))).replaceAll('٫','.').replaceAll('٬',',');
function numeric(s){const t=latin(s.trim());return /^\+?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(t)?Number(t.replaceAll(',','')):NaN}
function cleanTable(table,source,seen){
 const headerIndex=table.findIndex(r=>r.some(v=>String(v??'').trim()));if(headerIndex<0)throw new Error('File has no non-empty records');
 const header=table[headerIndex];const missing=[],ambiguous=[];
 const idx=fields.map(f=>{const found=header.map((h,j)=>aliases[f].some(a=>norm(String(h??''))===norm(a))?j:-1).filter(j=>j>=0);if(!found.length)missing.push(f);if(found.length>1)ambiguous.push(f);return found[0]});
 if(missing.length)throw new Error('Missing columns: '+missing.join(', '));
 if(ambiguous.length)throw new Error('Ambiguous columns: '+ambiguous.join(', '));
 if(table.length-headerIndex-1>100000)throw new Error('File exceeds 100,000 rows');
 const rows=[],issues=[];let duplicates=0,rejected=0,normalized=0,input=0;
 for(let i=headerIndex+1;i<table.length;i++){
 const raw=table[i];if(!raw.some(v=>String(v??'').trim()))continue;input++;
 const selected=idx.map(j=>{const v=raw[j];return v instanceof Date&&!Number.isNaN(Number(v))?v.toISOString().slice(0,10):String(v??'')});const values=selected.map(canon);
 let [date,order_id,product,category,region,unit,price]=values;date=latin(date);
 const units=numeric(unit),unit_price=numeric(price),source_record=table.positions?.[i]??i+1;
 function issue(reason){issues.push({record:source_record,source_file:source,order_id,reason,detail:''});}
 if(table.positions?raw.length!==header.length:raw.slice(header.length).some(v=>String(v??'').trim())){issue('columns');rejected++;continue}
 if(!dateValid(date)){issue('date');rejected++;continue}
 if(!order_id||!product||!category||!region){issue('missing');rejected++;continue}
 if(!Number.isSafeInteger(units)||units<1||units>1e8||!Number.isFinite(unit_price)||unit_price>1e8||units*unit_price>1e7){issue('number');rejected++;continue}
 const key=JSON.stringify([date,order_id,product,category,region,units,unit_price]);
 if(seen.has(key)){issue('duplicate');duplicates++;continue}
 seen.add(key);if(values.some((v,i)=>v!==selected[i])||String(units)!==unit||String(unit_price)!==price||date!==values[0])normalized++;
 rows.push({date,order_id,product,category,region,units,unit_price,revenue:Math.round((units*unit_price)*(1+Number.EPSILON)*100)/100,source_file:source,source_record});
 }
 if(!input)throw new Error('No data rows after the header');
 return {rows,issues,input,duplicates,rejected,normalized,fileIssues:0};
}
export function cleanCSV(input,source='sample.csv'){return cleanTable(parseCSV(input),source,new Set())}
export function cleanBatch(files){
 const found=new Set(),out={rows:[],issues:[],files:[],input:0,duplicates:0,rejected:0,normalized:0,fileIssues:0};
 for(const f of files){
 const source_file=f.name;
 try{if(f.error)throw new Error(f.error);
 const part=cleanTable(f.table??parseCSV(f.text),source_file,found);
 for(const k of ['input','duplicates','rejected','normalized'])out[k]+=part[k];
 for(const r of part.rows)out.rows.push(r);
 for(const r of part.issues)out.issues.push(r);
 out.files.push({source_file,input:part.input,kept:part.rows.length,excluded:part.issues.length,status:'processed'});
 }catch(e){out.fileIssues++;out.issues.push({record:'',source_file,order_id:'',reason:'file',detail:e.message});out.files.push({source_file,input:0,kept:0,excluded:0,status:'skipped'});}
 }
 return out;
}
const cell=x=>{let v=String(x??'');if(typeof x==='string'&&/^[\s\u200B]*[=+@-]/.test(v))v="'"+v;return /[",\r\n]/.test(v)?'"'+v.replaceAll('"','""')+'"':v};
export const toCSV=(rows,keys)=>[keys.join(','),...rows.map(r=>keys.map(k=>cell(r[k])).join(','))].join('\r\n')+'\r\n';
export const revenue=(rows)=>rows.reduce((sum,r)=>sum+Math.round(r.revenue*100),0)/100;
export function group(rows,key){const m=new Map();for(const r of rows){let k=key==='month'?r.date.slice(0,7):r[key];m.set(k,(m.get(k)||0)+Math.round(r.revenue*100))}return [...m].map(([label,v])=>({label,value:v/100}))}
export function demoCSV(){
 const products=[['Studio Lamp','Home',42],['Ceramic Set','Home',56],['Trail Bag','Travel',72],['Cabin Case','Travel',98],['Desk Dock','Tech',89],['Keypad Pro','Tech',108],['Daily Tote','Lifestyle',33],['Steel Bottle','Lifestyle',29]];
 const markets=['Cairo','Alexandria','Giza','Mansoura'];let seed=9410;const ran=()=>((seed=(seed*16807)%2147483647)/2147483647);const records=[];
 for(let i=0;i<420;i++){const m=Math.floor(i/70),p=products[Math.floor(ran()*products.length)];records.push({date:'2026-'+String(m+1).padStart(2,'0')+'-'+String(1+Math.floor(ran()*27)).padStart(2,'0'),order_id:'SD-'+(14001+i),product:p[0],category:p[1],region:markets[Math.floor(ran()*4)],units:1+Math.floor(ran()*(5+2*m)),unit_price:p[2]})}
 records[4].product='  Studio  Lamp ';records.push(...records.slice(12,19),{...records[2],order_id:'SD-ERR-1',date:'2026-02-30'},{...records[8],order_id:'SD-ERR-2',units:'?'},{...records[23],order_id:'SD-ERR-3',product:''});
 return toCSV(records,fields);
}
