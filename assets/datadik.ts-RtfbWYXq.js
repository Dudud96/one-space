import{g as ae}from"./_commonjsHelpers-CqkleIqs.js";var F={},G,Bt;function ce(){return Bt||(Bt=1,G=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),G}var Q={},q={},At;function D(){if(At)return q;At=1;let r;const o=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return q.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17},q.getSymbolTotalCodewords=function(e){return o[e]},q.getBCHDigit=function(s){let e=0;for(;s!==0;)e++,s>>>=1;return e},q.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');r=e},q.isKanjiModeEnabled=function(){return typeof r<"u"},q.toSJIS=function(e){return r(e)},q}var X={},St;function wt(){return St||(St=1,(function(r){r.L={bit:1},r.M={bit:0},r.Q={bit:3},r.H={bit:2};function o(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"l":case"low":return r.L;case"m":case"medium":return r.M;case"q":case"quartile":return r.Q;case"h":case"high":return r.H;default:throw new Error("Unknown EC Level: "+s)}}r.isValid=function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4},r.from=function(e,t){if(r.isValid(e))return e;try{return o(e)}catch{return t}}})(X)),X}var W,vt;function ue(){if(vt)return W;vt=1;function r(){this.buffer=[],this.length=0}return r.prototype={get:function(o){const s=Math.floor(o/8);return(this.buffer[s]>>>7-o%8&1)===1},put:function(o,s){for(let e=0;e<s;e++)this.putBit((o>>>s-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(o){const s=Math.floor(this.length/8);this.buffer.length<=s&&this.buffer.push(0),o&&(this.buffer[s]|=128>>>this.length%8),this.length++}},W=r,W}var Z,Mt;function le(){if(Mt)return Z;Mt=1;function r(o){if(!o||o<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=o,this.data=new Uint8Array(o*o),this.reservedBit=new Uint8Array(o*o)}return r.prototype.set=function(o,s,e,t){const n=o*this.size+s;this.data[n]=e,t&&(this.reservedBit[n]=!0)},r.prototype.get=function(o,s){return this.data[o*this.size+s]},r.prototype.xor=function(o,s,e){this.data[o*this.size+s]^=e},r.prototype.isReserved=function(o,s){return this.reservedBit[o*this.size+s]},Z=r,Z}var tt={},Rt;function de(){return Rt||(Rt=1,(function(r){const o=D().getSymbolSize;r.getRowColCoords=function(e){if(e===1)return[];const t=Math.floor(e/7)+2,n=o(e),a=n===145?26:Math.ceil((n-13)/(2*t-2))*2,c=[n-7];for(let i=1;i<t-1;i++)c[i]=c[i-1]-a;return c.push(6),c.reverse()},r.getPositions=function(e){const t=[],n=r.getRowColCoords(e),a=n.length;for(let c=0;c<a;c++)for(let i=0;i<a;i++)c===0&&i===0||c===0&&i===a-1||c===a-1&&i===0||t.push([n[c],n[i]]);return t}})(tt)),tt}var et={},Tt;function fe(){if(Tt)return et;Tt=1;const r=D().getSymbolSize,o=7;return et.getPositions=function(e){const t=r(e);return[[0,0],[t-o,0],[0,t-o]]},et}var nt={},kt;function ge(){return kt||(kt=1,(function(r){r.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const o={N1:3,N2:3,N3:40,N4:10};r.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7},r.from=function(t){return r.isValid(t)?parseInt(t,10):void 0},r.getPenaltyN1=function(t){const n=t.size;let a=0,c=0,i=0,l=null,u=null;for(let f=0;f<n;f++){c=i=0,l=u=null;for(let p=0;p<n;p++){let g=t.get(f,p);g===l?c++:(c>=5&&(a+=o.N1+(c-5)),l=g,c=1),g=t.get(p,f),g===u?i++:(i>=5&&(a+=o.N1+(i-5)),u=g,i=1)}c>=5&&(a+=o.N1+(c-5)),i>=5&&(a+=o.N1+(i-5))}return a},r.getPenaltyN2=function(t){const n=t.size;let a=0;for(let c=0;c<n-1;c++)for(let i=0;i<n-1;i++){const l=t.get(c,i)+t.get(c,i+1)+t.get(c+1,i)+t.get(c+1,i+1);(l===4||l===0)&&a++}return a*o.N2},r.getPenaltyN3=function(t){const n=t.size;let a=0,c=0,i=0;for(let l=0;l<n;l++){c=i=0;for(let u=0;u<n;u++)c=c<<1&2047|t.get(l,u),u>=10&&(c===1488||c===93)&&a++,i=i<<1&2047|t.get(u,l),u>=10&&(i===1488||i===93)&&a++}return a*o.N3},r.getPenaltyN4=function(t){let n=0;const a=t.data.length;for(let i=0;i<a;i++)n+=t.data[i];return Math.abs(Math.ceil(n*100/a/5)-10)*o.N4};function s(e,t,n){switch(e){case r.Patterns.PATTERN000:return(t+n)%2===0;case r.Patterns.PATTERN001:return t%2===0;case r.Patterns.PATTERN010:return n%3===0;case r.Patterns.PATTERN011:return(t+n)%3===0;case r.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(n/3))%2===0;case r.Patterns.PATTERN101:return t*n%2+t*n%3===0;case r.Patterns.PATTERN110:return(t*n%2+t*n%3)%2===0;case r.Patterns.PATTERN111:return(t*n%3+(t+n)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}r.applyMask=function(t,n){const a=n.size;for(let c=0;c<a;c++)for(let i=0;i<a;i++)n.isReserved(i,c)||n.xor(i,c,s(t,i,c))},r.getBestMask=function(t,n){const a=Object.keys(r.Patterns).length;let c=0,i=1/0;for(let l=0;l<a;l++){n(l),r.applyMask(l,t);const u=r.getPenaltyN1(t)+r.getPenaltyN2(t)+r.getPenaltyN3(t)+r.getPenaltyN4(t);r.applyMask(l,t),u<i&&(i=u,c=l)}return c}})(nt)),nt}var K={},xt;function te(){if(xt)return K;xt=1;const r=wt(),o=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],s=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return K.getBlocksCount=function(t,n){switch(n){case r.L:return o[(t-1)*4+0];case r.M:return o[(t-1)*4+1];case r.Q:return o[(t-1)*4+2];case r.H:return o[(t-1)*4+3];default:return}},K.getTotalCodewordsCount=function(t,n){switch(n){case r.L:return s[(t-1)*4+0];case r.M:return s[(t-1)*4+1];case r.Q:return s[(t-1)*4+2];case r.H:return s[(t-1)*4+3];default:return}},K}var rt={},O={},It;function he(){if(It)return O;It=1;const r=new Uint8Array(512),o=new Uint8Array(256);return(function(){let e=1;for(let t=0;t<255;t++)r[t]=e,o[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)r[t]=r[t-255]})(),O.log=function(e){if(e<1)throw new Error("log("+e+")");return o[e]},O.exp=function(e){return r[e]},O.mul=function(e,t){return e===0||t===0?0:r[o[e]+o[t]]},O}var Nt;function pe(){return Nt||(Nt=1,(function(r){const o=he();r.mul=function(e,t){const n=new Uint8Array(e.length+t.length-1);for(let a=0;a<e.length;a++)for(let c=0;c<t.length;c++)n[a+c]^=o.mul(e[a],t[c]);return n},r.mod=function(e,t){let n=new Uint8Array(e);for(;n.length-t.length>=0;){const a=n[0];for(let i=0;i<t.length;i++)n[i]^=o.mul(t[i],a);let c=0;for(;c<n.length&&n[c]===0;)c++;n=n.slice(c)}return n},r.generateECPolynomial=function(e){let t=new Uint8Array([1]);for(let n=0;n<e;n++)t=r.mul(t,new Uint8Array([1,o.exp(n)]));return t}})(rt)),rt}var ot,Pt;function me(){if(Pt)return ot;Pt=1;const r=pe();function o(s){this.genPoly=void 0,this.degree=s,this.degree&&this.initialize(this.degree)}return o.prototype.initialize=function(e){this.degree=e,this.genPoly=r.generateECPolynomial(this.degree)},o.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(e.length+this.degree);t.set(e);const n=r.mod(t,this.genPoly),a=this.degree-n.length;if(a>0){const c=new Uint8Array(this.degree);return c.set(n,a),c}return n},ot=o,ot}var it={},st={},at={},Lt;function ee(){return Lt||(Lt=1,at.isValid=function(o){return!isNaN(o)&&o>=1&&o<=40}),at}var I={},qt;function ne(){if(qt)return I;qt=1;const r="[0-9]+",o="[A-Z $%*+\\-./:]+";let s="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";s=s.replace(/u/g,"\\u");const e="(?:(?![A-Z0-9 $%*+\\-./:]|"+s+`)(?:.|[\r
]))+`;I.KANJI=new RegExp(s,"g"),I.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),I.BYTE=new RegExp(e,"g"),I.NUMERIC=new RegExp(r,"g"),I.ALPHANUMERIC=new RegExp(o,"g");const t=new RegExp("^"+s+"$"),n=new RegExp("^"+r+"$"),a=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return I.testKanji=function(i){return t.test(i)},I.testNumeric=function(i){return n.test(i)},I.testAlphanumeric=function(i){return a.test(i)},I}var Dt;function _(){return Dt||(Dt=1,(function(r){const o=ee(),s=ne();r.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},r.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},r.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},r.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},r.MIXED={bit:-1},r.getCharCountIndicator=function(n,a){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!o.isValid(a))throw new Error("Invalid version: "+a);return a>=1&&a<10?n.ccBits[0]:a<27?n.ccBits[1]:n.ccBits[2]},r.getBestModeForData=function(n){return s.testNumeric(n)?r.NUMERIC:s.testAlphanumeric(n)?r.ALPHANUMERIC:s.testKanji(n)?r.KANJI:r.BYTE},r.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")},r.isValid=function(n){return n&&n.bit&&n.ccBits};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return r.NUMERIC;case"alphanumeric":return r.ALPHANUMERIC;case"kanji":return r.KANJI;case"byte":return r.BYTE;default:throw new Error("Unknown mode: "+t)}}r.from=function(n,a){if(r.isValid(n))return n;try{return e(n)}catch{return a}}})(st)),st}var _t;function ye(){return _t||(_t=1,(function(r){const o=D(),s=te(),e=wt(),t=_(),n=ee(),a=7973,c=o.getBCHDigit(a);function i(p,g,v){for(let M=1;M<=40;M++)if(g<=r.getCapacity(M,v,p))return M}function l(p,g){return t.getCharCountIndicator(p,g)+4}function u(p,g){let v=0;return p.forEach(function(M){const k=l(M.mode,g);v+=k+M.getBitsLength()}),v}function f(p,g){for(let v=1;v<=40;v++)if(u(p,v)<=r.getCapacity(v,g,t.MIXED))return v}r.from=function(g,v){return n.isValid(g)?parseInt(g,10):v},r.getCapacity=function(g,v,M){if(!n.isValid(g))throw new Error("Invalid QR Code version");typeof M>"u"&&(M=t.BYTE);const k=o.getSymbolTotalCodewords(g),A=s.getTotalCodewordsCount(g,v),T=(k-A)*8;if(M===t.MIXED)return T;const S=T-l(M,g);switch(M){case t.NUMERIC:return Math.floor(S/10*3);case t.ALPHANUMERIC:return Math.floor(S/11*2);case t.KANJI:return Math.floor(S/13);case t.BYTE:default:return Math.floor(S/8)}},r.getBestVersionForData=function(g,v){let M;const k=e.from(v,e.M);if(Array.isArray(g)){if(g.length>1)return f(g,k);if(g.length===0)return 1;M=g[0]}else M=g;return i(M.mode,M.getLength(),k)},r.getEncodedBits=function(g){if(!n.isValid(g)||g<7)throw new Error("Invalid QR Code version");let v=g<<12;for(;o.getBCHDigit(v)-c>=0;)v^=a<<o.getBCHDigit(v)-c;return g<<12|v}})(it)),it}var ct={},Ut;function we(){if(Ut)return ct;Ut=1;const r=D(),o=1335,s=21522,e=r.getBCHDigit(o);return ct.getEncodedBits=function(n,a){const c=n.bit<<3|a;let i=c<<10;for(;r.getBCHDigit(i)-e>=0;)i^=o<<r.getBCHDigit(i)-e;return(c<<10|i)^s},ct}var ut={},lt,Ft;function be(){if(Ft)return lt;Ft=1;const r=_();function o(s){this.mode=r.NUMERIC,this.data=s.toString()}return o.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},o.prototype.getLength=function(){return this.data.length},o.prototype.getBitsLength=function(){return o.getBitsLength(this.data.length)},o.prototype.write=function(e){let t,n,a;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),a=parseInt(n,10),e.put(a,10);const c=this.data.length-t;c>0&&(n=this.data.substr(t),a=parseInt(n,10),e.put(a,c*3+1))},lt=o,lt}var dt,zt;function Ee(){if(zt)return dt;zt=1;const r=_(),o=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function s(e){this.mode=r.ALPHANUMERIC,this.data=e}return s.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)},s.prototype.getLength=function(){return this.data.length},s.prototype.getBitsLength=function(){return s.getBitsLength(this.data.length)},s.prototype.write=function(t){let n;for(n=0;n+2<=this.data.length;n+=2){let a=o.indexOf(this.data[n])*45;a+=o.indexOf(this.data[n+1]),t.put(a,11)}this.data.length%2&&t.put(o.indexOf(this.data[n]),6)},dt=s,dt}var ft,Ot;function Ce(){if(Ot)return ft;Ot=1;const r=_();function o(s){this.mode=r.BYTE,typeof s=="string"?this.data=new TextEncoder().encode(s):this.data=new Uint8Array(s)}return o.getBitsLength=function(e){return e*8},o.prototype.getLength=function(){return this.data.length},o.prototype.getBitsLength=function(){return o.getBitsLength(this.data.length)},o.prototype.write=function(s){for(let e=0,t=this.data.length;e<t;e++)s.put(this.data[e],8)},ft=o,ft}var gt,Ht;function Be(){if(Ht)return gt;Ht=1;const r=_(),o=D();function s(e){this.mode=r.KANJI,this.data=e}return s.getBitsLength=function(t){return t*13},s.prototype.getLength=function(){return this.data.length},s.prototype.getBitsLength=function(){return s.getBitsLength(this.data.length)},s.prototype.write=function(e){let t;for(t=0;t<this.data.length;t++){let n=o.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},gt=s,gt}var ht={exports:{}},Kt;function Ae(){return Kt||(Kt=1,(function(r){var o={single_source_shortest_paths:function(s,e,t){var n={},a={};a[e]=0;var c=o.PriorityQueue.make();c.push(e,0);for(var i,l,u,f,p,g,v,M,k;!c.empty();){i=c.pop(),l=i.value,f=i.cost,p=s[l]||{};for(u in p)p.hasOwnProperty(u)&&(g=p[u],v=f+g,M=a[u],k=typeof a[u]>"u",(k||M>v)&&(a[u]=v,c.push(u,v),n[u]=l))}if(typeof t<"u"&&typeof a[t]>"u"){var A=["Could not find a path from ",e," to ",t,"."].join("");throw new Error(A)}return n},extract_shortest_path_from_predecessor_list:function(s,e){for(var t=[],n=e;n;)t.push(n),s[n],n=s[n];return t.reverse(),t},find_path:function(s,e,t){var n=o.single_source_shortest_paths(s,e,t);return o.extract_shortest_path_from_predecessor_list(n,t)},PriorityQueue:{make:function(s){var e=o.PriorityQueue,t={},n;s=s||{};for(n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t.queue=[],t.sorter=s.sorter||e.default_sorter,t},default_sorter:function(s,e){return s.cost-e.cost},push:function(s,e){var t={value:s,cost:e};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};r.exports=o})(ht)),ht.exports}var Vt;function Se(){return Vt||(Vt=1,(function(r){const o=_(),s=be(),e=Ee(),t=Ce(),n=Be(),a=ne(),c=D(),i=Ae();function l(A){return unescape(encodeURIComponent(A)).length}function u(A,T,S){const d=[];let x;for(;(x=A.exec(S))!==null;)d.push({data:x[0],index:x.index,mode:T,length:x[0].length});return d}function f(A){const T=u(a.NUMERIC,o.NUMERIC,A),S=u(a.ALPHANUMERIC,o.ALPHANUMERIC,A);let d,x;return c.isKanjiModeEnabled()?(d=u(a.BYTE,o.BYTE,A),x=u(a.KANJI,o.KANJI,A)):(d=u(a.BYTE_KANJI,o.BYTE,A),x=[]),T.concat(S,d,x).sort(function(w,b){return w.index-b.index}).map(function(w){return{data:w.data,mode:w.mode,length:w.length}})}function p(A,T){switch(T){case o.NUMERIC:return s.getBitsLength(A);case o.ALPHANUMERIC:return e.getBitsLength(A);case o.KANJI:return n.getBitsLength(A);case o.BYTE:return t.getBitsLength(A)}}function g(A){return A.reduce(function(T,S){const d=T.length-1>=0?T[T.length-1]:null;return d&&d.mode===S.mode?(T[T.length-1].data+=S.data,T):(T.push(S),T)},[])}function v(A){const T=[];for(let S=0;S<A.length;S++){const d=A[S];switch(d.mode){case o.NUMERIC:T.push([d,{data:d.data,mode:o.ALPHANUMERIC,length:d.length},{data:d.data,mode:o.BYTE,length:d.length}]);break;case o.ALPHANUMERIC:T.push([d,{data:d.data,mode:o.BYTE,length:d.length}]);break;case o.KANJI:T.push([d,{data:d.data,mode:o.BYTE,length:l(d.data)}]);break;case o.BYTE:T.push([{data:d.data,mode:o.BYTE,length:l(d.data)}])}}return T}function M(A,T){const S={},d={start:{}};let x=["start"];for(let h=0;h<A.length;h++){const w=A[h],b=[];for(let m=0;m<w.length;m++){const B=w[m],y=""+h+m;b.push(y),S[y]={node:B,lastCount:0},d[y]={};for(let C=0;C<x.length;C++){const E=x[C];S[E]&&S[E].node.mode===B.mode?(d[E][y]=p(S[E].lastCount+B.length,B.mode)-p(S[E].lastCount,B.mode),S[E].lastCount+=B.length):(S[E]&&(S[E].lastCount=B.length),d[E][y]=p(B.length,B.mode)+4+o.getCharCountIndicator(B.mode,T))}}x=b}for(let h=0;h<x.length;h++)d[x[h]].end=0;return{map:d,table:S}}function k(A,T){let S;const d=o.getBestModeForData(A);if(S=o.from(T,d),S!==o.BYTE&&S.bit<d.bit)throw new Error('"'+A+'" cannot be encoded with mode '+o.toString(S)+`.
 Suggested mode is: `+o.toString(d));switch(S===o.KANJI&&!c.isKanjiModeEnabled()&&(S=o.BYTE),S){case o.NUMERIC:return new s(A);case o.ALPHANUMERIC:return new e(A);case o.KANJI:return new n(A);case o.BYTE:return new t(A)}}r.fromArray=function(T){return T.reduce(function(S,d){return typeof d=="string"?S.push(k(d,null)):d.data&&S.push(k(d.data,d.mode)),S},[])},r.fromString=function(T,S){const d=f(T,c.isKanjiModeEnabled()),x=v(d),h=M(x,S),w=i.find_path(h.map,"start","end"),b=[];for(let m=1;m<w.length-1;m++)b.push(h.table[w[m]].node);return r.fromArray(g(b))},r.rawSplit=function(T){return r.fromArray(f(T,c.isKanjiModeEnabled()))}})(ut)),ut}var Jt;function ve(){if(Jt)return Q;Jt=1;const r=D(),o=wt(),s=ue(),e=le(),t=de(),n=fe(),a=ge(),c=te(),i=me(),l=ye(),u=we(),f=_(),p=Se();function g(h,w){const b=h.size,m=n.getPositions(w);for(let B=0;B<m.length;B++){const y=m[B][0],C=m[B][1];for(let E=-1;E<=7;E++)if(!(y+E<=-1||b<=y+E))for(let R=-1;R<=7;R++)C+R<=-1||b<=C+R||(E>=0&&E<=6&&(R===0||R===6)||R>=0&&R<=6&&(E===0||E===6)||E>=2&&E<=4&&R>=2&&R<=4?h.set(y+E,C+R,!0,!0):h.set(y+E,C+R,!1,!0))}}function v(h){const w=h.size;for(let b=8;b<w-8;b++){const m=b%2===0;h.set(b,6,m,!0),h.set(6,b,m,!0)}}function M(h,w){const b=t.getPositions(w);for(let m=0;m<b.length;m++){const B=b[m][0],y=b[m][1];for(let C=-2;C<=2;C++)for(let E=-2;E<=2;E++)C===-2||C===2||E===-2||E===2||C===0&&E===0?h.set(B+C,y+E,!0,!0):h.set(B+C,y+E,!1,!0)}}function k(h,w){const b=h.size,m=l.getEncodedBits(w);let B,y,C;for(let E=0;E<18;E++)B=Math.floor(E/3),y=E%3+b-8-3,C=(m>>E&1)===1,h.set(B,y,C,!0),h.set(y,B,C,!0)}function A(h,w,b){const m=h.size,B=u.getEncodedBits(w,b);let y,C;for(y=0;y<15;y++)C=(B>>y&1)===1,y<6?h.set(y,8,C,!0):y<8?h.set(y+1,8,C,!0):h.set(m-15+y,8,C,!0),y<8?h.set(8,m-y-1,C,!0):y<9?h.set(8,15-y-1+1,C,!0):h.set(8,15-y-1,C,!0);h.set(m-8,8,1,!0)}function T(h,w){const b=h.size;let m=-1,B=b-1,y=7,C=0;for(let E=b-1;E>0;E-=2)for(E===6&&E--;;){for(let R=0;R<2;R++)if(!h.isReserved(B,E-R)){let L=!1;C<w.length&&(L=(w[C]>>>y&1)===1),h.set(B,E-R,L),y--,y===-1&&(C++,y=7)}if(B+=m,B<0||b<=B){B-=m,m=-m;break}}}function S(h,w,b){const m=new s;b.forEach(function(R){m.put(R.mode.bit,4),m.put(R.getLength(),f.getCharCountIndicator(R.mode,h)),R.write(m)});const B=r.getSymbolTotalCodewords(h),y=c.getTotalCodewordsCount(h,w),C=(B-y)*8;for(m.getLengthInBits()+4<=C&&m.put(0,4);m.getLengthInBits()%8!==0;)m.putBit(0);const E=(C-m.getLengthInBits())/8;for(let R=0;R<E;R++)m.put(R%2?17:236,8);return d(m,h,w)}function d(h,w,b){const m=r.getSymbolTotalCodewords(w),B=c.getTotalCodewordsCount(w,b),y=m-B,C=c.getBlocksCount(w,b),E=m%C,R=C-E,L=Math.floor(m/C),z=Math.floor(y/C),oe=z+1,bt=L-z,ie=new i(bt);let J=0;const H=new Array(C),Et=new Array(C);let j=0;const se=new Uint8Array(h.buffer);for(let U=0;U<C;U++){const $=U<R?z:oe;H[U]=se.slice(J,J+$),Et[U]=ie.encode(H[U]),J+=$,j=Math.max(j,$)}const Y=new Uint8Array(m);let Ct=0,N,P;for(N=0;N<j;N++)for(P=0;P<C;P++)N<H[P].length&&(Y[Ct++]=H[P][N]);for(N=0;N<bt;N++)for(P=0;P<C;P++)Y[Ct++]=Et[P][N];return Y}function x(h,w,b,m){let B;if(Array.isArray(h))B=p.fromArray(h);else if(typeof h=="string"){let L=w;if(!L){const z=p.rawSplit(h);L=l.getBestVersionForData(z,b)}B=p.fromString(h,L||40)}else throw new Error("Invalid data");const y=l.getBestVersionForData(B,b);if(!y)throw new Error("The amount of data is too big to be stored in a QR Code");if(!w)w=y;else if(w<y)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+y+`.
`);const C=S(w,b,B),E=r.getSymbolSize(w),R=new e(E);return g(R,w),v(R),M(R,w),A(R,b,0),w>=7&&k(R,w),T(R,C),isNaN(m)&&(m=a.getBestMask(R,A.bind(null,R,b))),a.applyMask(m,R),A(R,b,m),{modules:R,version:w,errorCorrectionLevel:b,maskPattern:m,segments:B}}return Q.create=function(w,b){if(typeof w>"u"||w==="")throw new Error("No input text");let m=o.M,B,y;return typeof b<"u"&&(m=o.from(b.errorCorrectionLevel,o.M),B=l.from(b.version),y=a.from(b.maskPattern),b.toSJISFunc&&r.setToSJISFunction(b.toSJISFunc)),x(w,B,m,y)},Q}var pt={},mt={},jt;function re(){return jt||(jt=1,(function(r){function o(s){if(typeof s=="number"&&(s=s.toString()),typeof s!="string")throw new Error("Color should be defined as hex string");let e=s.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+s);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(n){return[n,n]}))),e.length===6&&e.push("F","F");const t=parseInt(e.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+e.slice(0,6).join("")}}r.getOptions=function(e){e||(e={}),e.color||(e.color={});const t=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,n=e.width&&e.width>=21?e.width:void 0,a=e.scale||4;return{width:n,scale:n?4:a,margin:t,color:{dark:o(e.color.dark||"#000000ff"),light:o(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}},r.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},r.getImageWidth=function(e,t){const n=r.getScale(e,t);return Math.floor((e+t.margin*2)*n)},r.qrToImageData=function(e,t,n){const a=t.modules.size,c=t.modules.data,i=r.getScale(a,n),l=Math.floor((a+n.margin*2)*i),u=n.margin*i,f=[n.color.light,n.color.dark];for(let p=0;p<l;p++)for(let g=0;g<l;g++){let v=(p*l+g)*4,M=n.color.light;if(p>=u&&g>=u&&p<l-u&&g<l-u){const k=Math.floor((p-u)/i),A=Math.floor((g-u)/i);M=f[c[k*a+A]?1:0]}e[v++]=M.r,e[v++]=M.g,e[v++]=M.b,e[v]=M.a}}})(mt)),mt}var Yt;function Me(){return Yt||(Yt=1,(function(r){const o=re();function s(t,n,a){t.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=a,n.width=a,n.style.height=a+"px",n.style.width=a+"px"}function e(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}r.render=function(n,a,c){let i=c,l=a;typeof i>"u"&&(!a||!a.getContext)&&(i=a,a=void 0),a||(l=e()),i=o.getOptions(i);const u=o.getImageWidth(n.modules.size,i),f=l.getContext("2d"),p=f.createImageData(u,u);return o.qrToImageData(p.data,n,i),s(f,l,u),f.putImageData(p,0,0),l},r.renderToDataURL=function(n,a,c){let i=c;typeof i>"u"&&(!a||!a.getContext)&&(i=a,a=void 0),i||(i={});const l=r.render(n,a,i),u=i.type||"image/png",f=i.rendererOpts||{};return l.toDataURL(u,f.quality)}})(pt)),pt}var yt={},$t;function Re(){if($t)return yt;$t=1;const r=re();function o(t,n){const a=t.a/255,c=n+'="'+t.hex+'"';return a<1?c+" "+n+'-opacity="'+a.toFixed(2).slice(1)+'"':c}function s(t,n,a){let c=t+n;return typeof a<"u"&&(c+=" "+a),c}function e(t,n,a){let c="",i=0,l=!1,u=0;for(let f=0;f<t.length;f++){const p=Math.floor(f%n),g=Math.floor(f/n);!p&&!l&&(l=!0),t[f]?(u++,f>0&&p>0&&t[f-1]||(c+=l?s("M",p+a,.5+g+a):s("m",i,0),i=0,l=!1),p+1<n&&t[f+1]||(c+=s("h",u),u=0)):i++}return c}return yt.render=function(n,a,c){const i=r.getOptions(a),l=n.modules.size,u=n.modules.data,f=l+i.margin*2,p=i.color.light.a?"<path "+o(i.color.light,"fill")+' d="M0 0h'+f+"v"+f+'H0z"/>':"",g="<path "+o(i.color.dark,"stroke")+' d="'+e(u,l,i.margin)+'"/>',v='viewBox="0 0 '+f+" "+f+'"',k='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+v+' shape-rendering="crispEdges">'+p+g+`</svg>
`;return typeof c=="function"&&c(null,k),k},yt}var Gt;function Te(){if(Gt)return F;Gt=1;const r=ce(),o=ve(),s=Me(),e=Re();function t(n,a,c,i,l){const u=[].slice.call(arguments,1),f=u.length,p=typeof u[f-1]=="function";if(!p&&!r())throw new Error("Callback required as last argument");if(p){if(f<2)throw new Error("Too few arguments provided");f===2?(l=c,c=a,a=i=void 0):f===3&&(a.getContext&&typeof l>"u"?(l=i,i=void 0):(l=i,i=c,c=a,a=void 0))}else{if(f<1)throw new Error("Too few arguments provided");return f===1?(c=a,a=i=void 0):f===2&&!a.getContext&&(i=c,c=a,a=void 0),new Promise(function(g,v){try{const M=o.create(c,i);g(n(M,a,i))}catch(M){v(M)}})}try{const g=o.create(c,i);l(null,n(g,a,i))}catch(g){l(g)}}return F.create=o.create,F.toCanvas=t.bind(null,s.render),F.toDataURL=t.bind(null,s.renderToDataURL),F.toString=t.bind(null,function(n,a,c){return e.render(n,c)}),F}var ke=Te();const xe=ae(ke);console.log("[ONE SPACE] Datadik 2FA Assistant active.");function Ie(r){const o="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s=r.toUpperCase().replace(/=+$/,"").replace(/\s/g,"");let e=0,t=0;const n=[];for(const a of s){const c=o.indexOf(a);c!==-1&&(t=t<<5|c,e+=5,e>=8&&(e-=8,n.push(t>>e&255)))}return new Uint8Array(n)}async function Qt(r,o=6,s=30){const e=Ie(r),t=Math.floor(Date.now()/1e3/s),n=new Uint8Array(8);let a=t;for(let f=7;f>=0;f--)n[f]=a&255,a=Math.floor(a/256);const c=await crypto.subtle.importKey("raw",e,{name:"HMAC",hash:{name:"SHA-1"}},!1,["sign"]),i=new Uint8Array(await crypto.subtle.sign("HMAC",c,n)),l=i[i.length-1]&15;return(((i[l]&127)<<24|(i[l+1]&255)<<16|(i[l+2]&255)<<8|i[l+3]&255)%Math.pow(10,o)).toString().padStart(o,"0")}function Ne(r=30){return r-Math.floor(Date.now()/1e3)%r}async function Pe(r,o){const s=o.toUpperCase().replace(/\s/g,""),e=r?`${r} (Dapodik)`:"Dapodik Kemdikbud";typeof chrome<"u"&&chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["authenticator_accounts_v1"],t=>{const n=Array.isArray(t.authenticator_accounts_v1)?t.authenticator_accounts_v1:[];n.some(c=>c.secret.toUpperCase().replace(/\s/g,"")===s)||(n.push({id:Date.now().toString(36)+"-"+Math.random().toString(36).substring(2,8),name:e,issuer:"Dapodik",secret:s,algorithm:"SHA-1",digits:6,period:30,type:"TOTP"}),chrome.storage.local.set({authenticator_accounts_v1:n}),console.log("[ONE SPACE] Dapodik account saved to 2FA storage:",e))})}const Le="KRSWW3TPINSXEZDBOMXGG33N";let Xt=!1;async function V(r=!1){var l,u;if(Xt&&!r&&document.getElementById("onespace-datadik-container"))return;const o=document.documentElement.outerHTML,s=window.location.href;if(!(o.includes("verifikasi2fa")||s.includes("verifikasi2fa")||document.getElementById("totp_code")!==null||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i]')!==null||document.querySelector(".dialog-actions")!==null)&&!r)return;console.log("[ONE SPACE] 2FA screen detected on Datadik portal."),Xt=!0;let t=!1,n="",a="",c="";if(o.includes("verifikasi2fa")||s.includes("verifikasi2fa")){t=!0;try{const p=(o.includes("verifikasi2fa/")?o:s).split("verifikasi2fa/")[1];if(p){n=p.split("?")[0].split('"')[0].split("'")[0];const g=p.match(/a=([^"'&\s>]+)/);g&&(a=g[1])}}catch{}if(!a)if(o.includes("uri_extra"))try{a=((u=(l=o.split("let uri_extra")[1])==null?void 0:l.split("aid")[1])==null?void 0:u.split(/['"]/)[1])||"4031c604-124c-4057-8631-99e0152c4c70"}catch{a="4031c604-124c-4057-8631-99e0152c4c70"}else a="4031c604-124c-4057-8631-99e0152c4c70";if(a==="a279dc4c-00c0-4c01-867f-981bbaf28e88")try{const f=o.match(/let\s+uri_extra\s*=\s*['"]([^'"]+)['"]/);f&&(c=f[1])}catch{}}let i=null;if(n)try{const f=await fetch(`/pair2fa/${n}`,{credentials:"same-origin",headers:{Accept:"application/json, text/javascript, */*; q=0.01","X-Requested-With":"XMLHttpRequest"}});if(f.ok){const p=await f.text();try{i=JSON.parse(p)}catch{}}}catch(f){console.warn("[ONE SPACE] Failed fetching /pair2fa:",f)}if(!(i!=null&&i.paircode)){const f=(o.match(/skey\s*=\s*['"]([^'"]+)['"]/)||[])[1];f&&!f.includes("???")?i={uname:(i==null?void 0:i.uname)||"Dapodik",paircode:f}:i={uname:(i==null?void 0:i.uname)||"Dapodik",paircode:Le}}i&&i.paircode&&Pe(i.uname,i.paircode),qe(i,n,a,c,t)}async function qe(r,o,s,e,t){var A,T,S;if(document.getElementById("onespace-datadik-container"))return;const n=document.createElement("div");n.id="onespace-datadik-container";const a=document.createElement("style");a.textContent=`
    #onespace-datadik-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);
      color: #ffffff !important;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
      transition: all 0.2s ease;
      font-family: inherit;
      text-decoration: none;
      margin: 6px 0;
    }
    #onespace-datadik-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(2, 132, 199, 0.5);
      background: linear-gradient(135deg, #0369a1 0%, #4f46e5 100%);
    }
    #onespace-floating-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999999;
      display: flex;
      align-items: center;
      gap: 10px;
      background: #0f1117;
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.4);
      border-radius: 50px;
      padding: 10px 18px;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
      cursor: pointer;
      transition: all 0.25s ease;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    #onespace-floating-btn:hover {
      transform: scale(1.04);
      border-color: #38bdf8;
      box-shadow: 0 12px 30px rgba(56, 189, 248, 0.3);
    }
    .os-modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 17, 23, 0.75);
      backdrop-filter: blur(8px);
      z-index: 1000000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .os-modal-card {
      background: #181b26;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      width: 100%;
      max-width: 420px;
      color: #f1f5f9;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
      overflow: hidden;
      animation: osFadeIn 0.25s ease-out;
    }
    @keyframes osFadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .os-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background: #11131a;
    }
    .os-modal-header h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ffffff;
    }
    .os-modal-close {
      background: transparent;
      border: none;
      color: #94a3b8;
      font-size: 20px;
      cursor: pointer;
      line-height: 1;
      padding: 4px;
    }
    .os-modal-close:hover { color: #ffffff; }
    .os-modal-body {
      padding: 20px;
      text-align: center;
    }
    .os-qr-box {
      background: #ffffff;
      padding: 14px;
      border-radius: 12px;
      display: inline-block;
      margin: 10px auto 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .os-qr-img {
      display: block;
      width: 170px;
      height: 170px;
    }
    .os-secret-box {
      background: #0f1117;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 8px 12px;
      margin: 10px 0 16px;
      font-family: monospace;
      font-size: 13px;
      letter-spacing: 1px;
      color: #38bdf8;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .os-totp-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(56, 189, 248, 0.15);
      color: #38bdf8;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .os-btn-login {
      width: 100%;
      background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 12px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 4px 14px rgba(2, 132, 199, 0.4);
      transition: all 0.2s;
    }
    .os-btn-login:hover {
      background: linear-gradient(135deg, #0369a1 0%, #4f46e5 100%);
      transform: translateY(-1px);
    }
    .os-badge-saved {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #10b981;
      margin-bottom: 12px;
    }
  `,document.head.appendChild(a);let c="";const i=(r==null?void 0:r.paircode)||"",l=(r==null?void 0:r.uname)||"Dapodik";if(i)try{const d=`otpauth://totp/${encodeURIComponent(l)}?secret=${encodeURIComponent(i)}&issuer=Dapodik`;c=await xe.toDataURL(d,{width:180,margin:1,color:{dark:"#000000",light:"#ffffff"}})}catch(d){console.warn("[ONE SPACE] Error generating QR code:",d)}const u=document.createElement("div");u.className="os-modal-backdrop",u.style.display="none",u.innerHTML=`
    <div class="os-modal-card">
      <div class="os-modal-header">
        <h3>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
          </svg>
          ONE SPACE — Dapodik 2FA
        </h3>
        <button class="os-modal-close" id="os-close-btn">&times;</button>
      </div>
      <div class="os-modal-body">
        <div class="os-badge-saved">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
          Akun otomatis tersimpan di ONE SPACE
        </div>

        ${c?`
          <div class="os-qr-box">
            <img src="${c}" alt="QR Code Dapodik" class="os-qr-img" />
          </div>
        `:""}

        <div style="font-size: 13px; color: #94a3b8; text-align: left; margin-bottom: 4px;">Secret Key (Base32):</div>
        <div class="os-secret-box">
          <span id="os-secret-text">${i||"Memuat..."}</span>
          <button id="os-copy-secret" style="background:none;border:none;color:#38bdf8;cursor:pointer;font-size:11px;">Salin</button>
        </div>

        <div class="os-totp-badge" id="os-totp-container">
          <span>Kode 2FA:</span>
          <strong id="os-totp-code" style="font-size: 16px; letter-spacing: 2px;">------</strong>
          <span id="os-totp-timer" style="font-size: 11px; opacity: 0.8;">(30s)</span>
        </div>

        <button class="os-btn-login" id="os-btn-submit-login">
          <span>⚡ Lanjut Masuk Otomatis</span>
        </button>
      </div>
    </div>
  `,document.body.appendChild(u);const f=()=>{u.style.display="flex"},p=()=>{u.style.display="none"};(A=u.querySelector("#os-close-btn"))==null||A.addEventListener("click",p),u.addEventListener("click",d=>{d.target===u&&p()}),(T=u.querySelector("#os-copy-secret"))==null||T.addEventListener("click",()=>{if(i){navigator.clipboard.writeText(i);const d=u.querySelector("#os-copy-secret");d&&(d.textContent="Tersalin!"),setTimeout(()=>{d&&(d.textContent="Salin")},2e3)}});const g=async()=>{if(i)try{const d=await Qt(i),x=Ne(),h=u.querySelector("#os-totp-code"),w=u.querySelector("#os-totp-timer");h&&(h.textContent=`${d.slice(0,3)} ${d.slice(3)}`),w&&(w.textContent=`(${x}s)`)}catch{}};setInterval(g,1e3),g();const v=async()=>{if(!i)return;const d=u.querySelector("#os-btn-submit-login");d&&(d.disabled=!0,d.innerHTML="<span>Sedang Masuk...</span>");try{const x=await Qt(i);if(t&&o){const b=new URLSearchParams;b.append("kdtfa",x);const B=await(await fetch(`/verifikasi2fa/${o}?a=${s}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-Requested-With":"XMLHttpRequest"},body:b.toString()})).text();let y;try{y=JSON.parse(B)}catch{y={}}if(y.redirect_uri){window.location.href=y.redirect_uri+e;return}}const h=document.getElementById("totp_code")||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i], input[name*="code" i]');h&&(h.value=x,h.dispatchEvent(new Event("input",{bubbles:!0})),h.dispatchEvent(new Event("change",{bubbles:!0})));const w=document.getElementsByClassName("btn btn-success mt-3 text-center")[0]||document.querySelector('button[type="submit"]');w&&w.click()}catch(x){console.error("[ONE SPACE] Error during auto-login:",x),d&&(d.disabled=!1,d.innerHTML="<span>Gagal Masuk. Coba Lagi</span>")}};(S=u.querySelector("#os-btn-submit-login"))==null||S.addEventListener("click",v);const M=document.getElementsByClassName("dialog-actions")[0];if(M){const d=document.createElement("button");d.id="onespace-datadik-btn",d.type="button",d.innerHTML=`
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Buka QR & Auto Login ONE SPACE</span>
    `,d.addEventListener("click",f),M.appendChild(d)}const k=document.createElement("button");k.id="onespace-floating-btn",k.type="button",k.innerHTML=`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
    <span>ONE SPACE: Auto Login Datadik</span>
  `,k.addEventListener("click",f),document.body.appendChild(k),f()}typeof chrome<"u"&&chrome.runtime&&chrome.runtime.onMessage&&chrome.runtime.onMessage.addListener((r,o,s)=>(r==null?void 0:r.action)==="TRIGGER_DATADIK_2FA"?(V(!0).then(()=>{const e=document.getElementById("onespace-floating-btn")||document.getElementById("onespace-datadik-btn");e&&e.click(),s({success:!0,message:"Datadik 2FA triggered"})}).catch(e=>{s({success:!1,error:e.message})}),!0):!1);let Wt=null;const Zt=new MutationObserver(()=>{document.getElementById("onespace-datadik-container")||(clearTimeout(Wt),Wt=setTimeout(()=>{(document.documentElement.outerHTML.includes("verifikasi2fa")||document.querySelector(".dialog-actions")||document.getElementById("totp_code"))&&V()},400))});document.body?Zt.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{Zt.observe(document.body,{childList:!0,subtree:!0})});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>V()):V();
