const {chromium}=require('playwright');const assert=require('node:assert/strict');const fs=require('node:fs/promises');const path=require('node:path');
const base=process.env.BASE_URL||'http://127.0.0.1:8765';
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try {
const p=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true}),errors=[],requests=[];
p.on('pageerror',e=>errors.push(e.message));p.context().on('request',r=>requests.push(r.url()));
await p.goto(base);await p.getByText('Review flagged regions',{exact:false}).waitFor();
assert.equal(await p.locator('#regionCount').textContent(),'2');assert.equal(await p.locator('#hitCount').textContent(),'6');
await p.screenshot({path:'docs/vision-qa-desktop.png',fullPage:true});
await p.locator('#threshold').fill('65');await p.waitForFunction(()=>document.getElementById('missCount').textContent==='1');
assert.equal(await p.locator('#falseCount').textContent(),'0');
await p.getByRole('button',{name:'Difference',exact:true}).click();assert.equal(await p.locator('#layerLabel').textContent(),'DIFFERENCE MAP');
let wait=p.waitForEvent('download');await p.getByRole('button',{name:'Export cases CSV'}).click();let d=await wait;
assert.equal(d.suggestedFilename(),'vision-qa-suite.csv');assert.match(await fs.readFile(await d.path(),'utf8'),/faint,1,0,0,1,0/);
await p.locator('#demoCase').selectOption('clean');assert.equal(await p.locator('#regionCount').textContent(),'0');
await p.getByRole('button',{name:'Import image pair'}).click();
const fixture=name=>path.join(__dirname,'fixtures',name+'.png');
await p.locator('#fileRef').setInputFiles(fixture('reference'));await p.locator('#fileInspection').setInputFiles(fixture('mismatch'));
await p.getByRole('button',{name:'Analyze pair'}).click();await p.getByText('same original pixel dimensions',{exact:false}).waitFor();
await p.locator('#fileInspection').setInputFiles({name:'broken.png',mimeType:'image/png',buffer:Buffer.from('not png')});
await p.getByRole('button',{name:'Analyze pair'}).click();await p.getByText('could not be decoded',{exact:false}).waitFor();
const giant=await fs.readFile(fixture('inspection'));giant.writeUInt32BE(32768,16);giant.writeUInt32BE(32768,20);
await p.locator('#fileInspection').setInputFiles({name:'oversize.png',mimeType:'image/png',buffer:giant});
await p.getByRole('button',{name:'Analyze pair'}).click();await p.getByText('Maximum image size is 32 megapixels',{exact:false}).waitFor();
await p.locator('#fileInspection').setInputFiles(fixture('inspection'));await p.getByRole('button',{name:'Analyze pair'}).click();
await p.getByText('Imported pair (unlabeled)',{exact:false}).waitFor();assert.equal(await p.locator('#regionCount').textContent(),'1');
wait=p.waitForEvent('download');await p.getByRole('button',{name:'Download overlay PNG'}).click();d=await wait;assert.equal(d.suggestedFilename(),'vision-qa-overlay.png');const b=await fs.readFile(await d.path());assert.equal(b.readUInt32BE(16),180);assert.equal(b.readUInt32BE(20),120);
const mob=await browser.newPage({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
await mob.goto(base);await mob.getByText('Review flagged regions',{exact:false}).waitFor();assert.ok(await mob.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
await mob.screenshot({path:'docs/vision-qa-mobile.png',fullPage:true});assert.deepEqual(errors,[]);assert.deepEqual(requests.filter(x=>!x.startsWith(base+'/')&&!x.startsWith('blob:')),[]);
console.log('PASS: live threshold/false alarms, 3 views, two file imports (valid and mismatch), corrupt and oversize rejection, both exports, mobile, no remote requests');
} finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
