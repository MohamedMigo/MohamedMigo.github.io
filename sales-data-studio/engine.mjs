export const fields=['date','order_id','product','category','region','units','unit_price'];
const aliases={date:['date','order_date','تاريخ','التاريخ'],order_id:['order_id','order','order_number','رقم الطلب'],product:['product','item','product_name','المنتج'],category:['category','segment','الفئة'],region:['region','city','market','المدينة','المنطقة'],units:['units','quantity','qty','الكمية'],unit_price:['unit_price','price','unit_cost','السعر']};
export function parseCSV(input){
 const s=input.replace(/^\uFEFF/,'');const head=s.split(/\r?\n/,1)[0];const sep=[',',';','\t'].sort((a,b)=>head.split(b).length-head.split(a).length)[0];
 const rows=[];let row=[],cell='',q=false,closed=false;
 for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++}else{q=false;closed=true}}else cell+=c;continue}
 if(c==='"'&&!cell&&!closed){q=true;continue}
 if(c===sep){row.push(cell);cell='';closed=false;continue}
 if(c==='\r'||c==='\n'){if(c==='\r'&&s[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell='';closed=false;continue}
 if(closed){if(c===' ')continue;throw new Error('Unexpected text after a quoted cell')}
 cell+=c}
 if(q)throw new Error('Unclosed quoted cell');
 if(cell||row.length){row.push(cell);if(row.some(v=>v.trim()))rows.push(row)}
 return rows;
}
const norm=s=>s.trim().toLowerCase().replace(/[ -]+/g,'_');
const canon=s=>s.trim().replace(/\s+/g,' ');
const dateValid=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
function numeric(s){const t=s.trim();return /^\+?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(t)?Number(t.replaceAll(',','')):NaN}
export function cleanCSV(input){
 const [header,...body]=parseCSV(input);if(!header)throw new Error('File is empty');
 const idx=fields.map(f=>header.findIndex(h=>aliases[f].some(a=>norm(h)===norm(a))));const missing=fields.filter((_,i)=>idx[i]<0);
 if(missing.length)throw new Error('Missing columns: '+missing.join(', '));
 const rows=[],issues=[],seen=new Set();let duplicates=0,rejected=0,normalized=0;
 body.forEach((raw,i)=>{
 const selected=idx.map(j=>raw[j]??'');const values=selected.map(canon);
 let [date,order_id,product,category,region,unit,price]=values;
 const units=numeric(unit),unit_price=numeric(price);
 function issue(code){issues.push({record:i+1,order_id,reason:code});}
 if(raw.length!==header.length){issue('columns');rejected++;return}
 if(!dateValid(date)){issue('date');rejected++;return}
 if(!order_id||!product||!category||!region){issue('missing');rejected++;return}
 if(!Number.isSafeInteger(units)||units<1||units>1e8||!Number.isFinite(unit_price)||unit_price>1e8){issue('number');rejected++;return}
 const key=JSON.stringify([date,order_id,product,category,region,units,unit_price]);
 if(seen.has(key)){issue('duplicate');duplicates++;return}
 seen.add(key);if(values.some((v,i)=>v!==selected[i])||String(units)!==unit||String(unit_price)!==price)normalized++;
 rows.push({date,order_id,product,category,region,units,unit_price,revenue:Math.round(units*unit_price*100)/100});
 });
 return {rows,issues,input:body.length,duplicates,rejected,normalized};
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
