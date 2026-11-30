const {chromium}=require('playwright');
const [start,count,outp]=process.argv.slice(2);
const hf=s=>`<div style="font-family:Inter;font-size:7px;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between">${s}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.setContent('<html><body style="margin:0"></body></html>');
for(let i=0;i<+count;i++){await p.pdf({path:`${outp}${i}.pdf`,format:'A4',displayHeaderFooter:true,headerTemplate:'<span></span>',
footerTemplate:hf(`<span style="visibility:hidden">x</span><span>${+start+i}</span>`),margin:{top:'18mm',bottom:'18mm',left:'18mm',right:'18mm'},pageRanges:'1'});}
await b.close();})();
