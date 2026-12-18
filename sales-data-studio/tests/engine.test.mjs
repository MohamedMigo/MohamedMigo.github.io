import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanCSV,demoCSV,fields,group,parseCSV,revenue,toCSV} from '../engine.mjs';
const csv=lines=>'date,order_id,product,category,region,units,unit_price\n'+lines.join('\n');
test('quoted commas, newlines, escapes, BOM and CRLF survive parsing',()=>{
 const r=parseCSV('\uFEFFa,b\r\n"line1\nline2","oak, 24 "" wide"\r\n');
 assert.deepEqual(r,[['a','b'],['line1\nline2','oak, 24 " wide']]);
 assert.throws(()=>parseCSV('a,b\n"unterminated,2'),/Unclosed/);
 assert.throws(()=>parseCSV('a,b\n"closed"rogue,2'),/Unexpected/);
});
test('Arabic aliases, alternate delimiter and comma grouping',()=>{
 const r=cleanCSV('تاريخ;رقم الطلب;المنتج;الفئة;المنطقة;الكمية;السعر\n2026-03-01;١٢;مكتب;أثاث;القاهرة;2;1,000.20');
 assert.equal(r.rows[0].revenue,2000.4);
});
test('keeps distinct order lines and reports exact duplicates, invalid rows and normalization',()=>{
 const r=cleanCSV(csv(['2026-02-01,AA, Faucet ,Home,Cairo,02,12.50','2026-02-01,AA,Faucet,Home,Cairo,2,12.5','2026-02-01,AA,Button,Home,Cairo,2,0','2026-02-30,ZZ,X,Home,Cairo,1,9','2026-02-10,ZZ,,Home,Cairo,1,9','2026-02-10,ZZ,X,Home,Cairo,0,9','2026-02-10,ZZ,X,Home,Cairo,x,9','2026-02-10,ZZ,X,Home,Cairo,1,9,extra']));
 assert.deepEqual([r.input,r.rows.length,r.duplicates,r.rejected,r.normalized],[8,2,1,5,1]);
 assert.equal(revenue(r.rows),25);assert.deepEqual(group(r.rows,'month'),[{label:'2026-02',value:25}]);
 assert.throws(()=>cleanCSV('date,unknown\n2026-01-01,A'),/Missing columns/);
});
test('generated sample is repeatable, exports neutralize spreadsheet formulas',()=>{
 const r=cleanCSV(demoCSV());assert.equal(r.rows.length,420);assert.equal(r.duplicates,7);assert.equal(r.rejected,3);assert.equal(r.normalized,1);assert.equal(r.input,430);
 const one=toCSV([{product:'=HYPERLINK("x")',order_id:' @formula'}],['product','order_id']);assert.match(one,/"'=HYPERLINK/);assert.match(one,/' @formula/);
 assert.equal(parseCSV(toCSV(r.rows,[...fields,'revenue'])).length,421);
});
