const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const base=process.env.BASE_URL||'http://127.0.0.1:8765';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:1450,height:1000},acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base);await page.getByText('420 valid rows',{exact:false}).waitFor();
 await page.screenshot({path:'docs/studio-desktop.png',fullPage:true});
 await page.selectOption('#region','Cairo');assert.notEqual(await page.locator('.tile strong').nth(1).textContent(),'420');
 await page.getByRole('button',{name:'Reset filters'}).click();assert.equal(await page.locator('.tile strong').nth(1).textContent(),'420');
 await page.getByRole('button',{name:'Data quality',exact:true}).click();assert.deepEqual(await page.locator('.tile strong').allTextContents(),['420','3','7','1']);
 const aud=page.waitForEvent('download');await page.getByRole('button',{name:'Export audit',exact:true}).click();let file=await aud;assert.equal(file.suggestedFilename(),'sales-audit.csv');assert.match(await fs.readFile(await file.path(),'utf8'),/duplicate/);
 await page.getByRole('button',{name:'Records',exact:true}).click();assert.equal(await page.locator('tbody tr').count(),12);await page.getByRole('button',{name:'Next',exact:true}).click();assert.match(await page.locator('.pager span').textContent(),/^2/);
 await page.locator('#upload').setInputFiles({name:'custom.csv',mimeType:'text/csv',buffer:Buffer.from('date,order_id,product,category,region,units,unit_price\n2026-01-01,A,<script>TEST</script>,Lighting,Cairo,2,12.50\n2026-01-01,A,<script>TEST</script>,Lighting,Cairo,2,12.50\n2026-02-30,B,X,Other,Giza,1,9')});
 await page.getByText('custom.csv',{exact:false}).waitFor();assert.equal(await page.locator('.tile strong').first().textContent(),'$25.00');
 await page.getByRole('button',{name:'Records',exact:true}).click();assert.equal(await page.locator('td').nth(2).textContent(),'<script>TEST</script>');
 const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Export clean CSV',exact:false}).click();file=await dl;assert.match(await fs.readFile(await file.path(),'utf8'),/2,12.5,25/);
 await page.getByRole('button',{name:'Load sample data'}).click();await page.getByRole('button',{name:'Language'}).click();assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
 await mobile.goto(base);await mobile.getByRole('button',{name:'Language'}).click();await mobile.screenshot({path:'docs/studio-mobile.png',fullPage:true});
 assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth===innerWidth));assert.deepEqual(errors,[]);
 console.log('PASS: browser demo, filters, audit, pagination, file import, literal text rendering, downloads, Arabic RTL, mobile width');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
