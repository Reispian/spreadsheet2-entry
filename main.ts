import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=e=>({e}),K=v=>v&&typeof v=='object'&&typeof v.e=='string',N=x=>Number.isFinite(x)?x:E('#NUM!'),K0=Date.UTC(1899,11,30);
let RF=[];
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a={t:'b',op:t[i++][5],a,b:n()};return a};
const p=()=>{const q=t[i++];
if(q[1])return{t:'l',v:+q[1]};
if(q[2])return{t:'l',v:q[2].slice(1,-1).replaceAll('""','"')};
if(q[3]){const[a,c]=q[3].replaceAll('$','').split(':').map(s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}));if(c){const r1=Math.min(a.r,c.r),r2=Math.max(a.r,c.r),c1=Math.min(a.c,c.c),c2=Math.max(a.c,c.c);for(let r=r1;r<=r2;r++)for(let cc=c1;cc<=c2;cc++)RF.push(r*32+cc);return{t:'g',c1,r1,c2,r2}}RF.push(a.r*32+a.c);return{t:'r',c:a.c,r:a.r}}
if(q[4]){const w=q[4].toUpperCase();
if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return{t:'f',name:w,args:a}}
return w==='TRUE'||w==='FALSE'?{t:'l',v:w==='TRUE'}:{t:'m'}}
const e=C();i++;return e};
const u=()=>{let a=o('-')||o('+')?{t:'n',op:t[i++][5],a:u()}:p();for(;o('%');i++)a={t:'p',a};return a};
const C=b(b(b(b(b(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return C()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function W(s){const M=new Map(),L=[];
for(const l of s.split('\n')){if(!l)continue;const y=l.indexOf('\t'),f=l.slice(0,y),v=l.slice(y+1),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};
if(v[0]==='='){x.a=P(v.slice(1));x.d=RF;RF=[];L.push(x)}else x.v=v[0]==="'"?v.slice(1):v==='TRUE'?!0:v==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
M.set(r*32+c,x)}
const A=[...M.values()].filter(x=>x.a),Y=new Set();
const cy=f=>{const S=new Set([f]),k=[];const pu=z=>{for(const key of z.d){const x=M.get(key);x&&x.a&&k.push(x)}};pu(f);while(k.length){const x=k.pop();if(x===f)return 1;if(!S.has(x)){S.add(x);pu(x)}}};
for(const f of A)if(cy(f))Y.add(f);
const g=(c,r)=>{const x=M.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?E('#CIRC!'):x.v===undefined?x.v=X(x.a)??0:x.v};
const nv=v=>typeof v=='number'?v:v===null?0:K(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):E('#VALUE!'))(NT.exec(v));
const tv=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const bv=v=>typeof v=='boolean'?v:K(v)?v:v===null?!1:typeof v=='number'?v!==0:(u=>u==='TRUE'?!0:u==='FALSE'?!1:E('#VALUE!'))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const Z=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){const u=a.toLowerCase(),p=b.toLowerCase();return u<p?-1:+(u>p)}return a-b};
const rc=n=>n.t==='g'?n:n.t==='r'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
const al=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of al(q)){if(K(v))return v;if(typeof v=='number')o.push(v)}else{const v=nv(X(n));if(K(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||rk(x)!==rk(v))continue;const o=Z(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const Ia=a=>{const v=nv(X(a));return K(v)?v:Math.trunc(v)};
const sd=(a,l)=>{const u=tv(X(a[0]));if(K(u))return u;const m=a.length===2?Ia(a[1]):1;if(K(m))return m;if(m<0)return E('#VALUE!');return l?u.slice(0,m):m===0?'':u.slice(-m)};
const pt=(a,k)=>{if(a.length!==1)return E('#VALUE!');let m=nv(X(a[0]));if(K(m))return m;if((m=Math.floor(m))<61||m>2958465)return E('#NUM!');const z=new Date(K0+m*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k]};
const sm=x=>x.reduce((s,v)=>s+v,0);
const ex=(a,h)=>{const x=ns(a);return K(x)?x:x.length?x.reduce((m,v)=>h?v>m?v:m:v<m?v:m):0};
const U={
SUM:a=>{const x=ns(a);return K(x)?x:N(sm(x))},
AVERAGE:a=>{const x=ns(a);return K(x)?x:x.length?N(sm(x)/x.length):E('#DIV/0!')},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let m=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))typeof v=='number'&&m++;else{const v=X(x);if(typeof v=='number')m++;else if(typeof v=='boolean'||typeof v=='string'&&!K(nv(v)))m++}}return m},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=bv(X(a[0]));if(K(c))return c;return c?X(a[1]):a.length===3?X(a[2]):!1},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=X(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const s=rc(a[1]);if(!s)return E('#VALUE!');const c=Ia(a[2]);if(K(c))return c;const p=a.length===4?bv(X(a[3])):!0;if(K(p))return p;if(c<1)return E('#VALUE!');if(c>s.c2-s.c1+1)return E('#REF!');const k=lk(v,al({c1:s.c1,r1:s.r1,c2:s.c1,r2:s.r2}),+p);return k<0?E('#N/A'):g(s.c1+c-1,s.r1+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const s=rc(a[0]);if(!s)return E('#VALUE!');let r=Ia(a[1]);if(K(r))return r;let c=1;if(a.length===3){c=Ia(a[2]);if(K(c))return c}else if(s.r1===s.r2&&s.c2>s.c1){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>s.r2-s.r1+1||c>s.c2-s.c1+1)return E('#REF!');return g(s.c1+c-1,s.r1+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=X(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const s=rc(a[1]);if(!s)return E('#VALUE!');let t=1;if(a.length===3){t=Ia(a[2]);if(K(t))return t;t=Math.sign(t)}if(s.r1!==s.r2&&s.c1!==s.c2)return E('#N/A');const k=lk(v,al(s),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[X(x)]){const u=tv(v);if(K(u))return u;s+=u}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return E('#VALUE!');const u=tv(X(a[0]));return K(u)?u:u.length},
DATE:a=>{if(a.length!==3)return E('#VALUE!');const p=[];for(const x of a){const v=Ia(x);if(K(v))return v;p.push(v)}const[y,m,dd]=p;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,m-1,dd)-K0)/864e5;return s<61||s>2958465||s!=s?E('#NUM!'):s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function X(n){switch(n.t){
case'l':return n.v;case'r':return g(n.c,n.r);case'g':return E('#VALUE!');case'm':return E('#NAME?');
case'n':case'p':{if(n.t==='n'&&n.op==='+')return X(n.a);const x=nv(X(n.a));return K(x)?x:n.t==='p'?x/100:-x||0}
case'f':{const f=U[n.name];return f?f(n.args):E('#NAME?')}
case'b':return B(n.op,X(n.a),X(n.b))}}
const B=(o,a,b)=>{if(o==='&'){const s=tv(a),u=tv(b);return K(s)?s:K(u)?u:s+u}
if('<=><>='.includes(o)){if(K(a))return a;if(K(b))return b;const z=Z(a,b);return o==='='?z===0:o==='<>'?z!==0:o==='<'?z<0:o==='>'?z>0:o==='<='?z<=0:z>=0}
const x=nv(a);if(K(x))return x;const y=nv(b);if(K(y))return y;
if(o==='/')return y===0?E('#DIV/0!'):N(x/y);
if(o==='^'){const p=x**y;return x===0&&y===0||Number.isNaN(p)?E('#NUM!'):x===0&&y<0?E('#DIV/0!'):N(p)}
return N(o==='+'?x+y:o==='-'?x-y:x*y)};
const fm=v=>K(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
return L.map(x=>`${x.f}\t${fm(g(x.c,x.r))}\n`).join('')}
for(const id of b(I).sort()){const p='/'+id;a(O+p,{recursive:!0});d(O+p+'/values.txt',W(c(I+p+'/workbook.txt','utf8')))}
