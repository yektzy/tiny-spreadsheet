import fs from'node:fs'
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',D=p.MAKEFUN_OUTPUT_DIR??'/output',
E={D:{e:'#DIV/0!'},V:{e:'#VALUE!'},R:{e:'#REF!'},N:{e:'#NAME?'},A:{e:'#N/A'},U:{e:'#NUM!'},C:{e:'#CIRC!'}},
e=v=>typeof v?.e==='string',
Z=x=>isFinite(x)?x:E.U,
N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v==='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v);return m===null?E.V:m[2]==='%'?+m[1]/100:+m[1]},
M=n=>n===0?'0':String(+n.toPrecision(15)),
T=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):M(v),
B=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:E.V,
R=v=>typeof v==='number'?0:typeof v==='string'?1:2,
nz=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v,
O=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||R(x)!==R(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
W=v=>e(v)?v:Math.trunc(v),
X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
k=s=>{s=s.trim();const o=[];let a=0,m;while(a<s.length){X.lastIndex=a;if(!(m=X.exec(s)))throw 0;a=X.lastIndex;o.push(m)}return o},
gp=o=>+'544332111'['^*/+-&=<>'.indexOf(o[0])],
c=s=>[s.charCodeAt(0)-64,+s.slice(1)],
V=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+v,
L=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,
U=-2209161600000
const P=(s,x)=>{
  const t=k(s),refs=[];let i=0
  const op=v=>t[i]?.[5]===v,
  lv=m=>{let a=m<5?lv(m+1):un(),o;while((o=t[i]?.[5])!==undefined&&gp(o)===m){i++;a=['b',o,a,m<5?lv(m+1):un()]}return a},
  un=()=>{const x=t[i];let a;if(x?.[5]==='-'||x?.[5]==='+'){i++;a=x[5]==='-'?['n',un()]:un()}else a=pm();while(t[i]?.[5]==='%'){i++;a=['p',a]}return a}
  const pm=()=>{
    const x=t[i++]
    if(x===undefined)throw 0
    if(x[1]!==undefined)return['l',+x[1]]
    if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')]
    if(x[3]!==undefined){
      const[a,b]=x[3].replaceAll('$','').split(':')
      const p=c(a),q=b?c(b):p
      const rect={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])}
      refs.push(rect)
      return['g',rect,!b]
    }
    if(x[4]!==undefined){
      const y=x[4].toUpperCase()
      if(op('(')){
        i++;const a=[]
        if(!op(')'))for(;;){a.push(lv(1));if(!op(','))break;i++}
        if(!op(')'))throw 0;i++
        return['f',y,a]
      }
      if(y==='TRUE'||y==='FALSE')return['l',y==='TRUE']
      return['m',y]
    }
    if(x[5]==='('){const q=lv(1);if(!op(')'))throw 0;i++;return q}
    throw 0
  }
  const q=lv(1)
  if(t[i]!==undefined)throw 0
  x.ast=q;x.refs=refs
}
const w=text=>{
  const m={},o=[]
  for(const line of text.split('\n')){
    if(!line)continue
    const[ref,s]=line.split('\t'),[cc,rr]=c(ref),f=s[0]==='=',x={c:cc,r:rr,f,ref}
    if(f){P(s.slice(1),x);o.push(x)}else x.v=L(s)
    m[rr*32+cc]=x
  }
  const g=new Set(),cy=(r,y,s)=>{
    for(const q of y.refs)for(let a=q.r1;a<=q.r2;a++)for(let c=q.c1;c<=q.c2;){
      const z=m[a*32+c++]
      if(!z||!z.f)continue
      if(z===r)return 1
      if(!s.has(z)){s.add(z);if(cy(r,z,s))return 1}
    }
    return 0
  }
  for(const x of o)if(cy(x,x,new Set([x])))g.add(x)
  const v=(c,r)=>{const x=m[r*32+c];if(!x)return null;return x.f?g.has(x)?E.C:x.v??=z(x.ast)??0:x.v},
  r=n=>n[0]==='g'?n[1]:null,
  s=q=>{const o=[];for(let a=q.r1;a<=q.r2;a++)for(let c=q.c1;c<=q.c2;)o.push(v(c++,a));return o},
  S=x=>x.reduce((a,b)=>a+b,0),
  A=(a,f)=>{const o=[];for(const x of a){const q=r(x);if(q!==null){for(const j of s(q)){if(e(j))return j;if(typeof j==='number')o.push(j)}}else{const y=N(z(x));if(e(y))return y;o.push(y)}}return f(o)},
  h=(a,l)=>{const x=T(z(a[0]));if(e(x))return x;const y=a.length===2?W(N(z(a[1]))):1;if(e(y))return y;if(y<0)return E.V;return l?x.slice(0,y):x.slice(Math.max(0,x.length-y))},
  u=(a,k)=>{let y=N(z(a[0]));if(e(y))return y;y=W(y);if(y<61||y>2958465)return E.U;const d=new Date(U+y*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
  F={
    SUM:[0,99,a=>A(a,o=>Z(S(o)))],
    AVERAGE:[0,99,a=>A(a,o=>o.length?Z(S(o)/o.length):E.D)],
    MIN:[0,99,a=>A(a,o=>o.length?Math.min(...o):0)],
    MAX:[0,99,a=>A(a,o=>o.length?Math.max(...o):0)],
    COUNT:[0,99,a=>{let t=0;for(const x of a){const q=r(x);if(q!==null){for(const y of s(q))if(typeof y==='number')t++;continue}const y=z(x);if(y!==null&&!e(N(y)))t++}return t}],
    IF:[2,3,a=>{const l=B(z(a[0]));return e(l)?l:l?z(a[1]):a.length===3?z(a[2]):false}],
    VLOOKUP:[3,4,a=>{const y=z(a[0]);if(e(y))return y;if(y===null)return E.A;const q=r(a[1]);if(q===null)return E.V;const p=W(N(z(a[2])));if(e(p))return p;const l=a.length===4?B(z(a[3])):true;if(e(l))return l;if(p<1)return E.V;if(p>q.c2-q.c1+1)return E.R;const j=K(y,s({...q,c2:q.c1}),l?1:0);if(j<0)return E.A;return v(q.c1+p-1,q.r1+j)}],
    INDEX:[2,3,a=>{const q=r(a[0]);if(q===null)return E.V;let y=W(N(z(a[1])));if(e(y))return y;let p=a.length===3?W(N(z(a[2]))):1;if(e(p))return p;if(a.length===2&&q.r1===q.r2&&q.c2>q.c1){p=y;y=1}if(y<1||p<1)return E.V;if(y>q.r2-q.r1+1||p>q.c2-q.c1+1)return E.R;return v(q.c1+p-1,q.r1+y-1)}],
    MATCH:[2,3,a=>{const y=z(a[0]);if(e(y))return y;if(y===null)return E.A;const q=r(a[1]);if(q===null)return E.V;let t=a.length===3?W(N(z(a[2]))):1;if(e(t))return t;t=Math.sign(t);if(q.r1!==q.r2&&q.c1!==q.c2)return E.A;const j=K(y,s(q),t);return j<0?E.A:j+1}],
    CONCAT:[0,99,a=>{let t='';for(const x of a)for(const y of r(x)!==null?s(r(x)):[z(x)]){const w=T(y);if(e(w))return w;t+=w}return t}],
    LEFT:[1,2,a=>h(a,true)],
    RIGHT:[1,2,a=>h(a,false)],
    LEN:[1,1,a=>{const y=T(z(a[0]));return e(y)?y:y.length}],
    DATE:[3,3,a=>{const p=a.map(x=>W(N(z(x))));for(const y of p)if(e(y))return y;const[y,l,d]=p;if(y<1900||y>9999)return E.U;const s2=Math.round((Date.UTC(y,l-1,d)-U)/864e5);if(s2<61||s2>2958465)return E.U;return s2}],
    YEAR:[1,1,a=>u(a,0)],
    MONTH:[1,1,a=>u(a,1)],
    DAY:[1,1,a=>u(a,2)],
  },
  z=n=>{
    const k=n[0]
    if(k==='l')return n[1]
    if(k==='g')return n[2]?v(n[1].c1,n[1].r1):E.V
    if(k==='m')return E.N
    if(k==='n'){const x=N(z(n[1]));return e(x)?x:x===0?0:-x}
    if(k==='p'){const x=N(z(n[1]));return e(x)?x:x/100}
    if(k==='f'){const f=F[n[1]];if(f===undefined)return E.N;if(n[2].length<f[0]||n[2].length>f[1])return E.V;return f[2](n[2])}
    const a=z(n[2]),d=z(n[3]),op=n[1]
    if(gp(op)===1){if(e(a))return a;if(e(d))return d;const o=O(a,d);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
    if(op==='&'){const s=T(a),t=T(d);if(e(s))return s;if(e(t))return t;return s+t}
    const x=N(a),y=N(d);if(e(x))return x;if(e(y))return y
    if(op==='/')return y===0?E.D:Z(x/y)
    if(op==='^'){if(x===0)return y===0?E.U:y<0?E.D:0;const p=x**y;return p!==p?E.U:Z(p)}
    return Z(op==='+'?x+y:op==='-'?x-y:x*y)
  }
  return o.map(x=>x.ref+'\t'+V(v(x.c,x.r))+'\n').join('')
}
for(const id of fs.readdirSync(I)){
  fs.mkdirSync(D+'/'+id,{recursive:true})
  fs.writeFileSync(`${D}/${id}/values.txt`,w(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')))
}
