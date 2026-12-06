"use strict";
// Editorial P0 only. Incrementally append a chapter to the pinned 44-page PDF.
// Standard PDF fonts; original bytes and page objects are preserved unchanged.
function requireThat(ok,msg){if(!ok)throw Error(msg);}
const W=595.28,H=841.89,X=53,RIGHT=W-X,LEADING=18.0;
const romanWidths=[250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541];
function width(s,size){return [...s].reduce((n,c)=>{const a=c.normalize('NFD')[0].charCodeAt(0);return n+(a>=32&&a<=126?romanWidths[a-32]:(c==='—'?1000:c==='–'?500:700));},0)*size/1000;}
function escapePdf(s){const special={'—':151,'–':150,'’':146,'‘':145,'“':147,'”':148,'œ':156,'Œ':140,'…':133};return [...s].map(c=>{const n=special[c]??c.charCodeAt(0);requireThat(n>=32&&n<=255,'Unsupported PDF glyph '+c);if(n>126||n===40||n===41||n===92)return '\\'+n.toString(8).padStart(3,'0');return c;}).join('');}
function draw(s,x,y,size,font='R',color='0.14 0.18 0.23'){return `${color} rg BT /${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdf(s)}) Tj ET\n`;}
function wrap(s,size,max){const lines=[];let line='';for(const w of s.split(/\s+/)){requireThat(width(w,size)<=max,'Unbreakable word: '+w);const next=line?line+' '+w:w;if(width(next,size)>max){lines.push(line);line=w;}else line=next;}if(line)lines.push(line);return lines;}
function layout(source,offset=44){
 const sections=source.trim().split(/^## /m);const title=sections.shift().trim().replace(/^# /,'');requireThat(sections.length===5&&title.startsWith('Reconstruction'),'Unexpected source structure');
 const pages=[];let stream='',y=0;
 function finish(){if(stream)pages.push(stream);stream='';}
 function start(label,first=false){finish();const page=offset+pages.length+1;stream='0.16 0.32 0.43 RG 0.8 w 53 790 m 542.28 790 l S\n';stream+=draw('FEP 6.0  /  RELEASE 1.0  /  NIVEAU 1',X,804,9,'B','0.16 0.32 0.43');stream+=draw('Chapitre 22 — Consolidation P0',X,36,9,'B','0.16 0.32 0.43');stream+=draw(String(page),RIGHT-18,36,10,'B','0.16 0.32 0.43');y=766;if(first){stream+=draw('Reconstruction d\'un parenthésage',X,y,22,'B','0.10 0.24 0.34');y-=27;stream+=draw('par interrogations de phase',X,y,22,'B','0.10 0.24 0.34');y-=38;}requireThat(label.length<=65,'Section title too long');stream+=draw(label,X,y,15,'B','0.10 0.24 0.34');y-=25;}
 for(let i=0;i<sections.length;i++){
  const [heading,...rest]=sections[i].split('\n');start(heading.trim(),i===0);
  for(const para of rest.join('\n').trim().split(/\n\s*\n/)){
   const lines=wrap(para.replace(/\s+/g,' ').trim(),13,RIGHT-X-3);
   if(y-lines.length*LEADING<62)start(heading.trim()+' (suite)');
   requireThat(y-lines.length*LEADING>=62,'Paragraph exceeds page');
   for(const line of lines){stream+=draw(line,X,y,13);y-=LEADING;}
   y-=9.5;
  }
 }
 finish();return pages;
}
function font(name){return `<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding >>`;}
function makeObjects(pages,first,parent){const objects=new Map();const fonts=[first,first+1],kids=[];objects.set(fonts[0],font('Times-Roman'));objects.set(fonts[1],font('Helvetica-Bold'));let n=first+2;for(const stream of pages){const p=n++,s=n++;kids.push(p);objects.set(p,`<< /Type /Page /Parent ${parent} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /R ${fonts[0]} 0 R /B ${fonts[1]} 0 R >> >> /Contents ${s} 0 R >>`);objects.set(s,`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);}return {objects,kids,next:n};}
function serialize(prefix,objects,root,info,prev){let pdf=prefix;const offsets=new Map();for(const [id,obj] of [...objects].sort((a,b)=>a[0]-b[0])){offsets.set(id,pdf.length);pdf+=`${id} 0 obj\n${obj}\nendobj\n`;}
 const start=pdf.length,ids=[...offsets.keys()];pdf+='xref\n';if(prev===null)pdf+='0 1\n0000000000 65535 f \n';for(let i=0;i<ids.length;){let j=i+1;while(j<ids.length&&ids[j]===ids[j-1]+1)j++;pdf+=`${ids[i]} ${j-i}\n`;for(let k=i;k<j;k++)pdf+=`${String(offsets.get(ids[k])).padStart(10,'0')} 00000 n \n`;i=j;}
 pdf+=`trailer\n<< /Size ${Math.max(...ids)+1} /Root ${root} 0 R${info?` /Info ${info} 0 R`:''}${prev===null?'':` /Prev ${prev}`} >>\nstartxref\n${start}\n%%EOF\n`;return pdf;}
function standalone(source,offset=44){const pages=layout(source,offset),{objects,kids}=makeObjects(pages,3,2);objects.set(1,'<< /Type /Catalog /Pages 2 0 R >>');objects.set(2,`<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(n=>`${n} 0 R`).join(' ')}] >>`);return serialize('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n',objects,1,null,null);}
function appendChapter(base,source){
 requireThat(base.length===2140980&&base.startsWith('%PDF-1.4'),'Unrecognized cumulative base');
 const tail=base.match(/trailer\s*<<\s*\/Size (\d+)\s*\/Root (\d+) 0 R\s*\/Info (\d+) 0 R\s*>>\s*startxref\s*(\d+)\s*%%EOF\s*$/);requireThat(tail&&Number(tail[1])===987&&Number(tail[2])===3&&Number(tail[3])===1,'Unrecognized trailer');const prev=Number(tail[4]);
 const xref=base.slice(prev).split('\n');requireThat(xref[0]==='xref'&&xref[1]==='0 987','Unrecognized xref');
 function obj(id){const row=xref[id+2];requireThat(/^\d{10} 00000 n/.test(row),'Missing base object '+id);const pos=Number(row.slice(0,10));requireThat(base.startsWith(`${id} 0 obj\n`,pos),'Bad xref offset');const start=pos+`${id} 0 obj\n`.length;return base.slice(start,base.indexOf('\nendobj',start));}
 const catalog=obj(3),root=obj(2),outline=obj(614),last=obj(986);requireThat(catalog.includes('/Pages 2 0 R')&&catalog.includes('/Outlines 614 0 R')&&root.includes('/Count 44')&&outline.includes('/Last 986 0 R')&&!last.includes('/Next'),'Unexpected document structure');
 const oldKids=root.match(/\/Kids \[([^\]]+)\]/)[1].trim();requireThat((oldKids.match(/\d+ 0 R/g)||[]).length===44,'Base page count');
 const pages=layout(source,44),{objects,kids,next}=makeObjects(pages,987,2);const bookmark=next;
 objects.set(2,`<< /Type /Pages /Count ${44+kids.length} /Kids [ ${oldKids} ${kids.map(n=>`${n} 0 R`).join(' ')} ] >>`);
 objects.set(614,outline.replace('/Last 986 0 R',`/Last ${bookmark} 0 R`).replace('/Count 11','/Count 12'));
 objects.set(986,last.replace(/>>\s*$/,`/Next ${bookmark} 0 R\n>>`));
 objects.set(bookmark,`<< /Title (${escapePdf("Chapitre 22 — Reconstruction d'un parenthésage")}) /Parent 614 0 R /Prev 986 0 R /Dest [${kids[0]} 0 R /Fit] >>`);
 const pdf=serialize(base,objects,3,1,prev);requireThat(pdf.startsWith(base),'Original bytes changed');return {pdf,basePages:44,appendedPages:pages.length,retainedBytes:base.length};
}
if(typeof module!=='undefined')module.exports={layout,standalone,appendChapter};
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module){const fs=require('fs');const [mode,source,base,out]=process.argv.slice(2);if(mode==='preview'){fs.writeFileSync(base,standalone(fs.readFileSync(source,'utf8')),'latin1');}else if(mode==='append'){const r=appendChapter(fs.readFileSync(base,'latin1'),fs.readFileSync(source,'utf8'));fs.writeFileSync(out,r.pdf,'latin1');console.log(JSON.stringify({basePages:r.basePages,appendedPages:r.appendedPages,retainedBytes:r.retainedBytes}));}else throw Error('usage: preview SOURCE OUTPUT | append SOURCE BASE OUTPUT');}
