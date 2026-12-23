/* eslint-disable */
// @ts-nocheck: terse string builders ported as-is from the motion preview
// SVG markup strings for the hero stack, the project screens and the
// "How I work" diagram. Static, authored here, rendered with innerHTML.
import { DN, DE } from "./site-data"

/* isometric stack */
const C: Record<string,string[]>={sky:['#6fc2ff','#3f9fe0','#5bb3f0'],mint:['#b0fff4','#53dbc9','#86eedf'],peach:['#ffdcbd','#ff9538','#ffbb80']};
const W=170,T=36,CX=360,G=.035;
const P=(cy:number,a:number,b:number)=>[CX+(a-b)*W,cy-W/2+(a+b)*W/2];
const pts=(cy:number,a0:number,a1:number,b0:number,b1:number,dy=0)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(([a,b])=>{const [x,y]=P(cy,a,b);return `${x.toFixed(1)},${(y+dy).toFixed(1)}`}).join(' ');
const tiles=(cy:number,col:string,labels:string[],live?:any)=>[[0,0],[1,0],[0,1],[1,1]].map(([i,j],k)=>{const a0=i/2+G,a1=(i+1)/2-G,b0=j/2+G,b1=(j+1)/2-G;const [tx,ty]=P(cy,(a0+a1)/2,(b0+b1)/2);
 return `<g class="tile${live?' live':''}" style="--k:${k}"><polygon points="${pts(cy,a0,a1,b0,b1,6)}" fill="${C[col][1]}" stroke="#383838" stroke-width="1.5" stroke-linejoin="round"/><g class="lift"><polygon class="face" points="${pts(cy,a0,a1,b0,b1)}" fill="#fff" stroke="#383838" stroke-width="1.5" stroke-linejoin="round"/><text class="tlb" transform="matrix(0.894,-0.447,0.894,0.447,${tx.toFixed(1)},${ty.toFixed(1)})" text-anchor="middle" dy="5" font-size="14" fill="#383838" font-weight="600">${labels[k]}</text></g></g>`}).join('');
const slab=(cy:number,col:string,label:string,dl:number,labels:string[],live?:any)=>{const [top,left,right]=C[col];return `<g class="slab" style="--dl:${dl}s">
<polygon points="${CX-W},${cy} ${CX},${cy+W/2} ${CX},${cy+W/2+T} ${CX-W},${cy+T}" fill="${left}" stroke="#383838" stroke-width="2" stroke-linejoin="round"/>
<polygon points="${CX},${cy+W/2} ${CX+W},${cy} ${CX+W},${cy+T} ${CX},${cy+W/2+T}" fill="${right}" stroke="#383838" stroke-width="2" stroke-linejoin="round"/>
<polygon points="${CX-W},${cy} ${CX},${cy-W/2} ${CX+W},${cy} ${CX},${cy+W/2}" fill="${top}" stroke="#383838" stroke-width="2" stroke-linejoin="round"/>
${tiles(cy,col,labels,live)}
<text transform="matrix(0.894,-0.447,0,1,${CX+W/2},${cy+W/4+T/2})" text-anchor="middle" dy="5" font-size="14" fill="#383838" font-weight="600">${label}</text></g>`};
const chip=(x:number,y:number,t:string,dl:number,col:string)=>`<g class="chipg" style="--dl:${dl}s"><rect x="${x}" y="${y}" width="${t.length*8.6+26}" height="34" fill="${col}" stroke="#383838" stroke-width="2"/><text x="${x+13}" y="${y+22}" font-size="12.5" fill="#383838">${t}</text></g>`;
export const ISO_SVG=`<g id="wires"><path class="wire" d="M120 74 C 160 105 215 124 258 136"/><path class="wire" d="M490 86 C 488 108 482 126 470 140"/><path class="wire" d="M150 318 C 172 306 196 294 215 284"/><path class="wire" d="M510 456 C 506 446 498 434 490 426"/></g>
<g id="s3">${slab(370,'peach','Data + evals',.55,['RLHF','SFT','ChromaDB','Postgres'])}</g><g id="s2">${slab(270,'mint','Python backends',.4,['Flask','Node.js','Django','FastAPI'])}</g><g id="s1">${slab(170,'sky','LLM apps',.25,['Chatbot','OCR','RAG','Applyr'],1)}</g>
<g id="chips">${chip(0,40,'LangGraph · LangChain',1.1,'#fff')}${chip(410,52,'Hybrid RAG · rerank',1.25,'#fff')}${chip(0,318,'REST · SSE · JWT',1.4,'#fff')}${chip(444,456,'pytest · Docker',1.55,'#ffde00')}</g>`;

/* project screens: drawn, not real screenshots */
export const PICS: ((accent:string)=>string)[]=((): any=>{const K='#383838';
const R=(x,y,w,h,f='#fff',o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${K}" stroke-width="1.5" ${o}/>`;
const F=(x,y,w,h,f=K,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const G=(x,y,w,h=3)=>F(x,y,w,h,K,'opacity=".3"');
const X=(x,y,t,sz=8,o='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${K}" font-family="Martian Mono,monospace" ${o}>${t}</text>`;
const Ln=(x1,y1,x2,y2,o='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${K}" stroke-width="1.5" ${o}/>`;
const Ci=(x,y,r,f='#fff',o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="1.5" ${o}/>`;
const P=(d,o='')=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="1.5" ${o}/>`;
const win=(title,a,body)=>`<svg viewBox="0 0 320 130" aria-hidden="true" focusable="false">${R(10,10,300,140)}${F(11,11,298,17,a)}${Ln(10,28,310,28)}${R(17,16,6,6)}${R(27,16,6,6)}${R(37,16,6,6)}${X(52,23,title,7.5)}<g class="sb">${body}</g></svg>`;
return [
 a=>win('applyr / pipeline',a,['FOUND','MATCHED','APPROVE'].map((h,i)=>{const x=22+i*96;return X(x,44,h,7)+[0,1].map(j=>R(x,50+j*30,86,24)+G(x+6,57+j*30,50)+G(x+6,64+j*30,34)).join('')+(i==1?R(x+56,53,24,10,a)+X(x+59,61,'fit',6.5):'')+(i==2?R(x+6,84,40,12,'#ffde00')+X(x+9,93,'send?',6.5):'')}).join('')+P('M110 62 l8 0 m-3 -3 l3 3 l-3 3')+P('M206 62 l8 0 m-3 -3 l3 3 l-3 3')),
 a=>win('rag-search',a,R(22,36,276,18)+X(30,48,'how are refunds handled?',7.5)+F(178,40,1.5,10,K,'class="bl"')+[0,1,2].map(i=>G(22,64+i*16,150+(i%2)*40)+G(22,70+i*16,100)+R(240+(i?0:0),62+i*16,18,11,a)+X(244,70+i*16,'['+(i+1)+']',6.5)).join('')+X(22,120,'confidence',6.5)+R(80,114,120,7)+F(81,115,84,5,a)),
 a=>win('ocr / extract',a,R(24,36,88,100)+[0,1,2,3,4].map(i=>G(32,46+i*12,60-(i%3)*10)).join('')+R(28,40,72,14,'none',`stroke-dasharray="3 2" style="stroke:${a}"`)+R(28,76,56,14,'none',`stroke-dasharray="3 2" style="stroke:${a}"`)+P('M124 80 l22 0 m-5 -5 l5 5 l-5 5')+[['NAME','ok'],['DATE','ok'],['TOTAL','?']].map(([f,st],i)=>R(158,38+i*24,140,18)+X(164,50+i*24,f,7)+G(210,45+i*24,48)+R(274,41+i*24,18,12,st=='ok'?a:'#ffde00')+X(st=='ok'?278:281,50+i*24,st=='ok'?'✓':'?',7)).join('')),
 a=>win('slotzero / book',a,'MTWTFSS'.split('').map((d,i)=>X(30+i*39,44,d,7)).join('')+[0,1,2].map(r=>[0,1,2,3,4,5,6].map(c=>{const bk=(r*7+c)%3==1,me=r==1&&c==3;return R(22+c*39,50+r*24,33,18,me?'#ffde00':bk?a:'#fff')+(me?R(34+c*39,55+r*24,9,8,'#fff')+P(`M${36+c*39} ${55+r*24} v-3 a2.5 2.5 0 0 1 5 0 v3`):'')}).join('')).join('')),
 a=>win('taskerzzz / dashboard',a,R(18,34,58,96)+[0,1,2,3].map(i=>G(26,46+i*14,40)).join('')+R(206,34,94,14)+F(207,35,46,12,a)+X(212,44,'admin',6.5)+X(258,44,'tasker',6.5)+[['done','#b0fff4'],['overdue','#ffcbc8'],['doing','#ffde00'],['done','#b0fff4']].map(([t,c],i)=>R(86,54+i*18,214,14)+G(94,59+i*18,90)+R(244,56+i*18,50,10,c)+X(248,64+i*18,t,6)).join('')),
 a=>win('logic-looper',a,[0,1,2,3].map(r=>[0,1,2,3].map(c=>R(24+c*22,38+r*22,18,18,(r*4+c)%5==0?a:'#fff')).join('')).join('')+X(124,44,'streak',7)+Array.from({length:60},(_,i)=>{const c=i%12,r=Math.floor(i/12),v=((i*37)%10)/10;return F(124+c*14,50+r*14,11,11,a,`opacity="${(.15+v*.85).toFixed(2)}" stroke="${K}" stroke-width=".6"`)}).join('')),
 a=>win('segments',a,Ln(30,124,300,124)+Ln(30,124,30,36)+[[90,70,'#97d4ff'],[180,98,'#ffdcbd'],[245,56,'#ffcbc8']].map(([x,y,c],k)=>`<ellipse cx="${x}" cy="${y}" rx="34" ry="20" fill="none" stroke="${K}" stroke-dasharray="3 2"/>`+Array.from({length:7},(_,i)=>Ci(x+Math.cos(i*2.4+k)*20,y+Math.sin(i*2.4+k)*11,3.5,c)).join('')).join('')),
 a=>win('listings / price',a,R(22,36,130,92,'#f4efea')+P('M22 90 C60 70 90 110 152 80',`style="stroke:#97d4ff;stroke-width:5"`)+[[50,56],[96,66],[120,100],[70,104]].map(([x,y])=>P(`M${x} ${y} a6 6 0 1 1 0.1 0 M${x} ${y+6} l0 8`)+Ci(x,y,5,a)).join('')+Ln(170,124,300,124)+[40,62,30,76,52].map((h,i)=>R(178+i*24,124-h,16,h,i==3?'#ffde00':a)).join('')),
 a=>win('sensors',a,Ln(26,124,300,124)+Ln(26,124,26,36)+Ln(26,60,300,60,`stroke-dasharray="4 3"`)+X(240,55,'limit',6.5)+P('M26 104 C50 96 64 108 88 98 S130 90 150 92 S190 84 210 76 S240 66 252 56 S280 50 300 44',`style="stroke-width:2"`)+Ci(252,57,6,'#ffcbc8')+X(249,60,'!',7)),
 a=>win('hdfs → mapreduce',a,[0,1,2].map(i=>R(22,38+i*30,60,22,a)+X(30,52+i*30,'map',7)).join('')+R(128,66,62,24)+X(134,81,'shuffle',7)+[0,1].map(i=>R(234,48+i*40,64,22,'#ffdcbd')+X(240,62+i*40,'reduce',7)).join('')+[0,1,2].map(i=>P(`M82 ${49+i*30} L128 78`)).join('')+[0,1].map(i=>P(`M190 78 L234 ${59+i*40}`)).join('')),
 a=>win('sentiment',a,[['pos','#b0fff4'],['neg','#ffcbc8'],['neu','#ffffff']].map(([t,c],i)=>R(22+(i%2)*20,36+i*30,190,24)+G(30+(i%2)*20,43+i*30,120)+G(30+(i%2)*20,50+i*30,80)+R(178+(i%2)*20,41+i*30,28,13,c)+X(182+(i%2)*20,50+i*30,t,6.5)).join('')+R(240,40,58,84)+F(241,41,56,40,'#b0fff4')+F(241,81,56,24,'#ffcbc8')+F(241,105,56,18,'#f4efea')),
 a=>win('kpi dashboard',a,[0,1,2].map(i=>R(22+i*62,36,56,32)+G(28+i*62,44,30)+F(28+i*62,54,40,6,a)).join('')+`<circle cx="236" cy="66" r="24" fill="none" stroke="${a}" stroke-width="12" stroke-dasharray="90 61" transform="rotate(-90 236 66)"/><circle cx="236" cy="66" r="24" fill="none" stroke="#ffdcbd" stroke-width="12" stroke-dasharray="40 111" stroke-dashoffset="-90" transform="rotate(-90 236 66)"/>`+Ci(236,66,30,'none')+Ci(236,66,18,'none')+Ln(22,124,200,124)+[26,44,34,52,40,58].map((h,i)=>R(28+i*28,124-h,18,h,i==5?'#ffde00':'#fff')).join('')),
 a=>win('my-site / login',a,F(11,29,298,14,'#f4efea')+[0,1,2].map(i=>G(200+i*30,34,20)).join('')+G(20,34,30)+R(22,52,130,70,a)+G(30,64,90,5)+G(30,74,70)+R(30,96,50,14,'#fff')+R(176,52,122,72)+X(184,64,'login',7)+R(184,70,106,12)+R(184,88,106,12)+R(184,106,50,12,'#ffde00')),
 a=>win('attendance',a,R(30,48,70,44,a)+F(38,58,22,16,'#ffde00')+G(66,62,26)+G(66,70,18)+R(36,100,96,26)+F(80,108,14,10,K,'opacity=".5"')+P('M110 62 a12 12 0 0 1 0 20')+P('M118 56 a20 20 0 0 1 0 32')+[0,1,2,3].map(i=>R(160,38+i*22,138,18)+G(168,45+i*22,70)+R(278,41+i*22,12,12,i<3?'#b0fff4':'#fff')+(i<3?X(280,50+i*22,'✓',7):'')).join('')),
 a=>win('home app',a,R(40,32,70,98,'#fff')+[['light',1],['temp',0],['lock',1]].map(([t,on],i)=>X(48,52+i*24,t,7)+R(80,44+i*24,22,11,on?a:'#fff')+Ci(on?96:86,49.5+i*24,4,'#fff')).join('')+P('M170 92 L220 54 L270 92')+R(180,90,80,36)+R(212,104,16,22,'#ffdcbd')+Ci(250,66,8,'#ffde00')+P('M250 74 v6')+P('M126 80 h30 m-5 -5 l5 5 l-5 5'))]})();

/* how-I-work architecture diagram */
const dpath=([a,b]:[number,number])=>{const A=DN[a],B=DN[b];if(A.y===B.y)return `M${A.x+60} ${A.y} L${B.x-60} ${B.y}`;return `M${A.x} ${A.y+22} C${A.x} ${(A.y+B.y)/2} ${B.x} ${(A.y+B.y)/2} ${B.x} ${B.y-22}`};
export const DIAGRAM_SVG=DE.map(e=>`<path class="seg" d="${dpath(e)}"/>`).join('')+DE.map(e=>`<path class="fill" pathLength="1" d="${dpath(e)}"/>`).join('')+DN.map(n=>`<g class="nd"><rect x="${n.x-60}" y="${n.y-22}" width="120" height="44"/><text x="${n.x}" y="${n.y+5}" text-anchor="middle">${n.t}</text></g>`).join('');
