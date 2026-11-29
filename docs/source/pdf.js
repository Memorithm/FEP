const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'});
await p.pdf({path:process.argv[3],format:'A4',printBackground:true,displayHeaderFooter:true,
headerTemplate:'<div style="font-family:Inter;font-size:7px;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>FEP / MANUEL DE RÉFÉRENCE</span><span>ÉDITION 6.0</span></div>',
footerTemplate:'<div style="font-family:Inter;font-size:7px;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>ZEKRITI TAREK • 29 novembre 2026</span><span class="pageNumber"></span></div>',
margin:{top:'18mm',bottom:'18mm',left:'18mm',right:'18mm'}});await b.close();})();
