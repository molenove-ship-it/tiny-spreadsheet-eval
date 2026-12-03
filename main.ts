import f from'node:fs';
const Q='#VALUE!',U='#NUM!',D='#DIV/0!',H='#N/A',W='#REF!',M='#NAME?';
const E=c=>({e:c}),K=v=>v&&typeof v=='object',fi=isFinite,Z=Date.UTC(1899,11,30),DF=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const RE=/^(\$?)([A-Z])(\$?)(\d+)$/,NM=/[\d.]+(e[+-]?\d+)?/yi,SM=/"((?:[^"]|"")*)"/y,WD=/\$?\w+(\$?\d+)?/y;
function N(v){if(typeof v!='string'){if(K(v))throw v;return+v;}let s=v.trim(),z=s.endsWith('%');if(z)s=s.slice(0,-1);if(!/^[+-]?[\d.e+-]+$/i.test(s))throw E(Q);let n=+s;if(n!==n)throw E(Q);return z?n/100:n;}
function T(v){return typeof v=='string'?v:v==null?'':typeof v=='number'?+(v.toPrecision(15))+'':v?'TRUE':'FALSE';}
function B(v){if(typeof v!='string')return!!v;let l=v.toLowerCase();if(l!='true'&&l!='false')throw E(Q);return l=='true';}
function C(a,b){if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);}
function O(o,a,b){if(a==null)a=DF(b);if(b==null)b=DF(a);let x=typeof a,y=typeof b,c=x==y?C(a,b):'nsb'.indexOf(x[0])-'nsb'.indexOf(y[0]);c=c<0?-1:c>0?1:0;return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
function P(s,o){let i=0;
const w=()=>{while(s[i]==' ')i++;};
function wd(){WD.lastIndex=i;let m=WD.exec(s);if(!m)return'';i+=m[0].length;return m[0].toUpperCase();}
function q(){w();let c=s[i],m;
NM.lastIndex=i;m=NM.exec(s);if(m){i+=m[0].length;return['n',+m[0]];}
if(c=='"'){SM.lastIndex=i;m=SM.exec(s);i+=m[0].length;return['s',m[1].replace(/""/g,'"')];}
if(c=='('){i++;let x=e(1);w();s[i]==')'&&i++;return['g',x];}
let t=wd();
let r=RE.exec(t);
if(r){let a=r[2].charCodeAt(0)-64,b=+r[4];w();if(s[i]==':'){i++;w();let n=RE.exec(wd()),c=n[2].charCodeAt(0)-64,d=+n[4];o.push(['R',a,b,c,d]);return['R',a,b,c,d];}o.push(b*32+a);return['r',a,b];}
if(t=='TRUE'||t=='FALSE')return['b',t=='TRUE'];
if((w(),s[i])=='('){i++;let a=[];while(s[i]!=')'){a.push(e(1));w();if(s[i]==',')i++;}i++;return['c',t,a];}
return['w',t];}
function y(){w();if('+-'.includes(s[i]))return['u',s[i++],y()];let x=q();while((w(),s[i])=='%'){i++;x=['p',x];}return x;}
function op(){w();let c=s[i],d=s[i+1];if(c=='<'||c=='>'){if(d=='='||c=='<'&&d=='>')return[c+d,1];return[c,1];}if(c=='=')return[c,1];let x='&+-*/^'.indexOf(c);return x<0?0:[c,+'233445'[x]];}
function e(m){let l=y();for(;;){let b=op();if(!b||b[1]<m)break;i+=b[0].length;l=['o',b[0],l,e(b[1]+1)];}return l;}
return e(1);}
function S(t){const c={},f=[],j={};
for(let l of t.split('\n')){if(!l)continue;let[r,x]=l.split('\t'),k=+r.slice(1)*32+r.charCodeAt(0)-64;
if(x[0]=='='){let o=[],n=P(x.slice(1),o);f.push([r,k,n,o]);c[k]={f:n};continue;}
c[k]=x[0]=="'"?x.slice(1):{'TRUE':true,'FALSE':false}[x]??(/^-?\d+(\.\d+)?$/.test(x)?Number(x):x);}
for(let z of f){let o=[];for(let x of z[3])o.push(...(typeof x=='number'?[x]:G(x)[0]));j[z[1]]=o.filter(k=>c[k]&&c[k].f);}
const q={};
for(let u in j){let s={[u]:1},v=[u];while(v[0]){let x=v.pop();for(let n of j[x])n==u?q[u]=1:s[n]||(s[n]=1,v.push(n));}}
const h={};
function g(k){if(k in h)return h[k];let z=c[k],v;if(z==null)v=null;else if(z.f){if(k in q)v=E('#CIRC!');else try{v=V(z.f)}catch(e){v=e.e?e:E(Q);}}else v=z;h[k]=v;return v;}
function G(n){if(n[0]=='r')n=['R',n[1],n[2],n[1],n[2]];if(n[0]!='R')return null;let a=Math.min(n[1],n[3]),b=Math.max(n[1],n[3]),d=Math.min(n[2],n[4]),e=Math.max(n[2],n[4]),o=[];for(let r=d;r<=e;r++)for(let x=a;x<=b;x++)o.push(r*32+x);return[o,b-a+1,e-d+1,a,d];}
function L(v,s,y){let b=-1;for(let i=0;i<s.length;i++){let x=g(s[i]);if(x==null||K(x)||typeof x!=typeof v)continue;let z=C(x,v);if(y==0){if(z==0)return i;}else{if(z*y>0)break;b=i;}}return b;}
function J(a,f){for(let n of a){let t=G(n);if(t){for(let z of t[0])f(g(z),1);}else f(V(n),0);}}
function LK(a){let v=V(a[0]),t=G(a[1]);if(v===null)throw E(H);if(!t)throw E(Q);return[v,t];}
function AC(a,l,h){if(a.length<l||a.length>h)throw E(Q);}
function p(n){return N(V(n));}
function w(n){return B(V(n));}
function I(n){return Math.trunc(p(n));}
function V(n){let k=n[0];
if('nsb'.includes(k))return n[1];
if(k=='w'||k=='R')throw E(k=='w'?M:Q);
if(k=='r'){let v=g(n[2]*32+n[1]);if(K(v))throw v;return v;}
if(k=='g')return V(n[1]);
if(k=='p'){let r=p(n[1])/100;if(!fi(r))throw E(U);return r;}
if(k=='u'){if(n[1]=='+')return V(n[2]);let r=-p(n[2]);if(!fi(r))throw E(U);return r;}
if(k=='o'){let o=n[1];
if(o=='&')return T(V(n[2]))+T(V(n[3]));
if('= <> < > <= >='.includes(o))return O(o,V(n[2]),V(n[3]));
let a=p(n[2]),b=p(n[3]),r;
if(o=='/'){if(b==0)throw E(D);r=a/b;}
else if(o=='^'){r=Math.pow(a,b);if(a==0&&b<=0)throw E(b==0?U:D);if(!fi(r))throw E(U);}
else r=o=='+'?a+b:o=='-'?a-b:a*b;
if(!fi(r))throw E(U);return r;}
return A(n[1],n[2]);}
function A(f,a){
if('SUM AVERAGE MIN MAX'.includes(f)){if(!a.length)throw E(Q);let s=[];
J(a,(v,k)=>{if(K(v))throw v;if(!k||typeof v=='number')s.push(N(v));});
if(f=='MIN'||f=='MAX'){if(!s.length)return 0;let r=Math[f=='MIN'?'min':'max'](...s);if(!fi(r))throw E(U);return r;}
if(f=='AVERAGE'&&!s.length)throw E(D);let r=0;for(let n of s)r+=n;if(!fi(r))throw E(U);return f=='SUM'?r:r/s.length;}
if(f=='COUNT'){if(!a.length)throw E(Q);let n=0;
for(let x of a){let t=G(x);
if(t)for(let z of t[0])typeof g(z)=='number'&&n++;
else{try{let v=V(x);if(v!=null){N(v);n++;}}catch{}}}
return n;}
if(f=='IF'){AC(a,2,3);let c=w(a[0]);return c?V(a[1]):a.length==3?V(a[2]):false;}
if(f=='VLOOKUP'){AC(a,3,4);let[v,t]=LK(a);let c=I(a[2]);let o=a.length==4?w(a[3]):true;if(c<1)throw E(Q);if(c>t[1])throw E(W);let s=G(['R',t[3],t[4],t[3],t[4]+t[2]-1]);let z=L(v,s[0],o?1:0);if(z<0)throw E(H);return V(['r',t[3]+c-1,t[4]+z]);}
if(f=='INDEX'){AC(a,2,3);let t=G(a[0]);if(!t)throw E(Q);let x=I(a[1]),r,n;
if(a.length==2){if(t[2]==1&&t[1]>1){r=1;n=x;}else{r=x;n=1;}}
else{r=x;n=I(a[2]);}
if(r<1||n<1)throw E(Q);if(r>t[2]||n>t[1])throw E(W);return V(['r',t[3]+n-1,t[4]+r-1]);}
if(f=='MATCH'){AC(a,2,3);let[v,t]=LK(a);let y=a.length==3?Math.sign(I(a[2])):1;if(t[1]>1&&t[2]>1)throw E(H);let z=L(v,t[0],y);if(z<0)throw E(H);return z+1;}
if(f=='CONCAT'){if(!a.length)throw E(Q);let s='';J(a,v=>{if(K(v))throw v;s+=T(v);});return s;}
if('LEFT RIGHT'.includes(f)){AC(a,1,2);let t=T(V(a[0]));let n=a.length==2?I(a[1]):1;if(n<0)throw E(Q);return f=='LEFT'?t.slice(0,n):t.slice(t.length-n);}
if(f=='LEN'){AC(a,1,1);return T(V(a[0])).length;}
if(f=='DATE'){AC(a,3,3);let y=I(a[0]),m=I(a[1]),d=I(a[2]);if(y<1900||y>9999)throw E(U);let s=(Date.UTC(y,m-1,d)-Z)/864e5;if(!(s>=61&&s<=2958465))throw E(U);return s;}
if('YEAR MONTH DAY'.includes(f)){AC(a,1,1);let v=Math.floor(p(a[0]));if(v<61||v>2958465)throw E(U);let d=new Date(Z+v*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
throw E(M);}
let o='';for(let z of f){let v=g(z[1]);o+=z[0]+'\t'+(v==null?'0':typeof v=='object'?v.e:typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n';}return o;}
const{MAKEFUN_INPUT_DIR:x='/input',MAKEFUN_OUTPUT_DIR:y='/output'}=process.env;
for(const d of f.readdirSync(x)){let p=x+'/'+d,q=y+'/'+d,o=S(f.readFileSync(p+'/workbook.txt')+'');f.mkdirSync(q,{recursive:true});f.writeFileSync(q+'/values.txt',o);}
