const fs=require('fs');const katex=require('katex');
const [src,out]=process.argv.slice(2);
let s=fs.readFileSync(src,'utf8');
const macros={"\\Z":"\\mathbb{Z}","\\N":"\\mathbb{N}"};
s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,m)=>katex.renderToString(m,{displayMode:true,throwOnError:true,macros}));
s=s.replace(/\$([^\$]+?)\$/g,(_,m)=>katex.renderToString(m,{displayMode:false,throwOnError:true,macros}));
const css=fs.readFileSync(require.resolve('katex/dist/katex.min.css'),'utf8').replace(/url\(fonts\//g,'url(file://'+require('path').dirname(require.resolve('katex/dist/katex.min.css'))+'/fonts/');
s=s.replace('/*KATEXCSS*/',css);
fs.writeFileSync(out,s);
