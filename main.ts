import fs from'node:fs';
const V={e:'#VALUE!'},N={e:'#NUM!'},D={e:'#DIV/0!'},R={e:'#REF!'},A={e:'#N/A'},G={e:'#NAME?'},C={e:'#CIRC!'};
const isE=v=>v&&typeof v=='object'&&v.e;
const NT=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const EP=-2209161600000;
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rf=m=>{const p=m[3].replace(/\$/g,'').split(':'),A=cr(p[0]),B=p[1]?cr(p[1]):A;return[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1]),p[1]?1:0];};
function tk(s){s=s.trim();const o=[];TR.lastIndex=0;while(TR.lastIndex<s.length){const m=TR.exec(s);if(!m)throw 0;o.push(m);}return o;}
const cv=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function mk(cells){
 const at=new Map();
 for(const w of cells){const f=w[2][0]=='=';at.set(w[1]*32+w[0],{f,t:f?tk(w[2].slice(1)):null,v:f?undefined:w[2]});}
 const fs=[...at.values()].filter(x=>x.f);
 for(const x of fs){const o=[];for(const m of x.t){if(m[3]===undefined)continue;const q=rf(m);for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=at.get(r*32+c);y&&y.f&&o.push(y);}}x.d=o;}
 let mk2=0;for(const v of fs){mk2++;const st=[...v.d];while(st.length){const w=st.pop();if(w===v){v.cc=1;break;}if(w.s===mk2)continue;w.s=mk2;st.push(...w.d);}}
 const fi=x=>isFinite(x)?x:N;
 const cl=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return cv(x.v);if(x.cc)return C;if(x.v===undefined){let v=dr(run(x.t));x.v=v===null?0:v;}return x.v;};
 const dr=v=>v&&v.s?cl(v.q[0],v.q[1]):v;
 const tn=v=>{v=dr(v);if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v.trim());if(!m)return V;return m[2]=='%'?+m[1]/100:+m[1];};
 const tt=v=>{v=dr(v);if(typeof v=='string')return v;if(v===null)return'';if(isE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(v===0?0:+v.toPrecision(15));};
 const tb=v=>{v=dr(v);if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;return V;};
 const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const bl=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
 const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x-y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
 const rq=v=>v&&v.q?v.q:null;
 const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cl(c,r));return o;};
 const ns=args=>{const o=[];for(const v of args){const q=rq(v);for(const x of q!==null?cs(q):[tn(v)]){if(isE(x))return x;typeof x=='number'&&o.push(x);}}return o;};
 const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){k++;if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(!t){if(!o)return k-1;}else if(t==1?o<=0:o>=0)f=k-1;else break;}return f;};
 const wn=v=>{const x=tn(v);return isE(x)?x:Math.trunc(x);};
 const sd=(a,l)=>{const t=tt(a[0]);if(isE(t))return t;const n=a.length==2?wn(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);};
 const pt=(a,k)=>{let n=tn(a[0]);if(isE(n))return n;if((n=Math.floor(n))<61||n>2958465)return N;const d=new Date(EP+n*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1);};
 const ag=(a,m)=>{const x=ns(a);if(isE(x))return x;if(m>1){let r=x[0]??0;for(const v of x)r=Math[m==2?'min':'max'](r,v);return r;}let s=0;for(const v of x)s+=v;return m?x.length?fi(s/x.length):D:fi(s);};
 const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
 const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
  COUNT:a=>{let n=0;for(const v of a){const q=rq(v);for(const x of q!==null?cs(q):[v])if(typeof x=='number'||(q===null&&(typeof x=='boolean'||(typeof x=='string'&&!isE(tn(x))))))n++;}return n;},
  IF:a=>{const c=tb(a[0]);if(isE(c))return c;if(c)return dr(a[1]);return a.length==3?dr(a[2]):false;},
  VLOOKUP:a=>{const v=dr(a[0]);if(isE(v))return v;if(v===null)return A;const q=rq(a[1]);if(q===null)return V;const col=wn(a[2]);if(isE(col))return col;const ap=a.length==4?tb(a[3]):true;if(isE(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return A;return cl(q[0]+col-1,q[1]+k);},
  INDEX:a=>{const q=rq(a[0]);if(q===null)return V;let row=wn(a[1]);if(isE(row))return row;let col=1;if(a.length==3){col=wn(a[2]);if(isE(col))return col;}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return cl(q[0]+col-1,q[1]+row-1);},
  MATCH:a=>{const v=dr(a[0]);if(isE(v))return v;if(v===null)return A;const q=rq(a[1]);if(q===null)return V;let t=a.length==3?wn(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
  CONCAT:a=>{let s='';for(const v of a){const q=rq(v);for(const x of q!==null?cs(q):[v]){const t=tt(x);if(isE(t))return t;s+=t;}}return s;},
  LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
  LEN:a=>{const t=tt(a[0]);return isE(t)?t:t.length;},
  DATE:a=>{const p=a.map(wn);if(p.some(isE))return p.find(isE);const y=p[0];if(y<1900||y>9999)return N;const s=(Date.UTC(y,p[1]-1,p[2])-EP)/864e5;if(s<61||s>2958465)return N;return s;},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
 const call=(n,a)=>{const r=AR[n];if(r&&(a.length<r[0]||a.length>r[1]))return V;return F[n]?F[n](a):G;};
 function bn(op,a,b){a=dr(a);b=dr(b);if(op=='&'){const s=tt(a),t=tt(b);return isE(s)?s:isE(t)?t:s+t;}if('+-*/^'.includes(op)){const x=tn(a),y=tn(b);if(isE(x))return x;if(isE(y))return y;if(op=='/')return y==0?D:fi(x/y);if(op!='^')return fi(op=='+'?x+y:op=='-'?x-y:x*y);const p=x**y;return x==0&&y==0?N:x==0&&y<0?D:p!=p?N:fi(p);}if(isE(a))return a;if(isE(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
 function run(t){let i=0;const isO=v=>t[i]&&t[i][5]===v;const lv={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};const e2=p=>{let a=un();while(t[i]&&lv[t[i][5]]>=p)a=bn(t[i][5],a,e2(lv[t[i++][5]]+1));return a;};const pr=()=>{const m=t[i++];if(!m)throw 0;if(m[1]!==undefined)return+m[1];if(m[2]!==undefined)return m[2].slice(1,-1).replace(/""/g,'"');if(m[3]!==undefined){const q=rf(m);return{e:V.e,q,s:q.pop()?0:1};}if(m[4]!==undefined){const w=m[4].toUpperCase();if(isO('(')){i++;const a=[];while(!isO(')')){a.push(e2(1));isO(',')&&i++;}i++;return call(w,a);}return({TRUE:true,FALSE:false})[w]??G;}if(m[5]=='('){const e=e2(1);return i++,e;}throw 0;};const un=()=>{let a;if(isO('-')||isO('+')){const o=t[i++][5];const v=un();a=o=='+'?dr(v):(a=tn(v),isE(a)?a:-a||0);}else a=pr();while(isO('%')){i++;a=tn(a),a=isE(a)?a:a/100;}return a;};const v=e2(1);if(t[i])throw 0;return v;}
 return cl;
}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v===0?0:v);
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){const cells=[];for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const p=line.split('\t');cells.push([p[0].charCodeAt(0)-64,+p[0].slice(1),p[1],p[0]]);}const sh=mk(cells);let out='';for(const cl of cells)if(cl[2][0]=='=')out+=cl[3]+'\t'+fm(sh(cl[0],cl[1]))+'\n';fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out);}
