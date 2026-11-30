const {chromium}=require('playwright');
const [src,out,startStr,foot]=process.argv.slice(2);const start=+startStr;
const hf=s=>`<div style="font-family:Inter;font-size:7px;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between">${s}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+src,{waitUntil:'networkidle'});
await p.pdf({path:out+'.body.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,
headerTemplate:hf('<span>FEP / MANUEL DE RÉFÉRENCE</span><span>RELEASE 1.0 / NIVEAU 1</span>'),
footerTemplate:hf(`<span>${foot}</span><span style="visibility:hidden">0</span>`),
margin:{top:'18mm',bottom:'18mm',left:'18mm',right:'18mm'}});
// count pages
const {PDFDocument}=await (async()=>{try{return require('pdf-lib')}catch(e){return {}}})();
await b.close();})();
