import{g as ce}from"./_commonjsHelpers-CqkleIqs.js";var F={},Q,At;function ue(){return At||(At=1,Q=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Q}var X={},q={},St;function D(){if(St)return q;St=1;let r;const o=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return q.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17},q.getSymbolTotalCodewords=function(e){return o[e]},q.getBCHDigit=function(s){let e=0;for(;s!==0;)e++,s>>>=1;return e},q.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');r=e},q.isKanjiModeEnabled=function(){return typeof r<"u"},q.toSJIS=function(e){return r(e)},q}var W={},vt;function bt(){return vt||(vt=1,(function(r){r.L={bit:1},r.M={bit:0},r.Q={bit:3},r.H={bit:2};function o(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"l":case"low":return r.L;case"m":case"medium":return r.M;case"q":case"quartile":return r.Q;case"h":case"high":return r.H;default:throw new Error("Unknown EC Level: "+s)}}r.isValid=function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4},r.from=function(e,t){if(r.isValid(e))return e;try{return o(e)}catch{return t}}})(W)),W}var Z,kt;function le(){if(kt)return Z;kt=1;function r(){this.buffer=[],this.length=0}return r.prototype={get:function(o){const s=Math.floor(o/8);return(this.buffer[s]>>>7-o%8&1)===1},put:function(o,s){for(let e=0;e<s;e++)this.putBit((o>>>s-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(o){const s=Math.floor(this.length/8);this.buffer.length<=s&&this.buffer.push(0),o&&(this.buffer[s]|=128>>>this.length%8),this.length++}},Z=r,Z}var tt,Mt;function de(){if(Mt)return tt;Mt=1;function r(o){if(!o||o<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=o,this.data=new Uint8Array(o*o),this.reservedBit=new Uint8Array(o*o)}return r.prototype.set=function(o,s,e,t){const n=o*this.size+s;this.data[n]=e,t&&(this.reservedBit[n]=!0)},r.prototype.get=function(o,s){return this.data[o*this.size+s]},r.prototype.xor=function(o,s,e){this.data[o*this.size+s]^=e},r.prototype.isReserved=function(o,s){return this.reservedBit[o*this.size+s]},tt=r,tt}var et={},Rt;function fe(){return Rt||(Rt=1,(function(r){const o=D().getSymbolSize;r.getRowColCoords=function(e){if(e===1)return[];const t=Math.floor(e/7)+2,n=o(e),a=n===145?26:Math.ceil((n-13)/(2*t-2))*2,c=[n-7];for(let i=1;i<t-1;i++)c[i]=c[i-1]-a;return c.push(6),c.reverse()},r.getPositions=function(e){const t=[],n=r.getRowColCoords(e),a=n.length;for(let c=0;c<a;c++)for(let i=0;i<a;i++)c===0&&i===0||c===0&&i===a-1||c===a-1&&i===0||t.push([n[c],n[i]]);return t}})(et)),et}var nt={},Tt;function ge(){if(Tt)return nt;Tt=1;const r=D().getSymbolSize,o=7;return nt.getPositions=function(e){const t=r(e);return[[0,0],[t-o,0],[0,t-o]]},nt}var rt={},It;function he(){return It||(It=1,(function(r){r.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const o={N1:3,N2:3,N3:40,N4:10};r.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7},r.from=function(t){return r.isValid(t)?parseInt(t,10):void 0},r.getPenaltyN1=function(t){const n=t.size;let a=0,c=0,i=0,l=null,u=null;for(let d=0;d<n;d++){c=i=0,l=u=null;for(let h=0;h<n;h++){let f=t.get(d,h);f===l?c++:(c>=5&&(a+=o.N1+(c-5)),l=f,c=1),f=t.get(h,d),f===u?i++:(i>=5&&(a+=o.N1+(i-5)),u=f,i=1)}c>=5&&(a+=o.N1+(c-5)),i>=5&&(a+=o.N1+(i-5))}return a},r.getPenaltyN2=function(t){const n=t.size;let a=0;for(let c=0;c<n-1;c++)for(let i=0;i<n-1;i++){const l=t.get(c,i)+t.get(c,i+1)+t.get(c+1,i)+t.get(c+1,i+1);(l===4||l===0)&&a++}return a*o.N2},r.getPenaltyN3=function(t){const n=t.size;let a=0,c=0,i=0;for(let l=0;l<n;l++){c=i=0;for(let u=0;u<n;u++)c=c<<1&2047|t.get(l,u),u>=10&&(c===1488||c===93)&&a++,i=i<<1&2047|t.get(u,l),u>=10&&(i===1488||i===93)&&a++}return a*o.N3},r.getPenaltyN4=function(t){let n=0;const a=t.data.length;for(let i=0;i<a;i++)n+=t.data[i];return Math.abs(Math.ceil(n*100/a/5)-10)*o.N4};function s(e,t,n){switch(e){case r.Patterns.PATTERN000:return(t+n)%2===0;case r.Patterns.PATTERN001:return t%2===0;case r.Patterns.PATTERN010:return n%3===0;case r.Patterns.PATTERN011:return(t+n)%3===0;case r.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(n/3))%2===0;case r.Patterns.PATTERN101:return t*n%2+t*n%3===0;case r.Patterns.PATTERN110:return(t*n%2+t*n%3)%2===0;case r.Patterns.PATTERN111:return(t*n%3+(t+n)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}r.applyMask=function(t,n){const a=n.size;for(let c=0;c<a;c++)for(let i=0;i<a;i++)n.isReserved(i,c)||n.xor(i,c,s(t,i,c))},r.getBestMask=function(t,n){const a=Object.keys(r.Patterns).length;let c=0,i=1/0;for(let l=0;l<a;l++){n(l),r.applyMask(l,t);const u=r.getPenaltyN1(t)+r.getPenaltyN2(t)+r.getPenaltyN3(t)+r.getPenaltyN4(t);r.applyMask(l,t),u<i&&(i=u,c=l)}return c}})(rt)),rt}var K={},Pt;function ee(){if(Pt)return K;Pt=1;const r=bt(),o=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],s=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return K.getBlocksCount=function(t,n){switch(n){case r.L:return o[(t-1)*4+0];case r.M:return o[(t-1)*4+1];case r.Q:return o[(t-1)*4+2];case r.H:return o[(t-1)*4+3];default:return}},K.getTotalCodewordsCount=function(t,n){switch(n){case r.L:return s[(t-1)*4+0];case r.M:return s[(t-1)*4+1];case r.Q:return s[(t-1)*4+2];case r.H:return s[(t-1)*4+3];default:return}},K}var ot={},O={},xt;function pe(){if(xt)return O;xt=1;const r=new Uint8Array(512),o=new Uint8Array(256);return(function(){let e=1;for(let t=0;t<255;t++)r[t]=e,o[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)r[t]=r[t-255]})(),O.log=function(e){if(e<1)throw new Error("log("+e+")");return o[e]},O.exp=function(e){return r[e]},O.mul=function(e,t){return e===0||t===0?0:r[o[e]+o[t]]},O}var Nt;function me(){return Nt||(Nt=1,(function(r){const o=pe();r.mul=function(e,t){const n=new Uint8Array(e.length+t.length-1);for(let a=0;a<e.length;a++)for(let c=0;c<t.length;c++)n[a+c]^=o.mul(e[a],t[c]);return n},r.mod=function(e,t){let n=new Uint8Array(e);for(;n.length-t.length>=0;){const a=n[0];for(let i=0;i<t.length;i++)n[i]^=o.mul(t[i],a);let c=0;for(;c<n.length&&n[c]===0;)c++;n=n.slice(c)}return n},r.generateECPolynomial=function(e){let t=new Uint8Array([1]);for(let n=0;n<e;n++)t=r.mul(t,new Uint8Array([1,o.exp(n)]));return t}})(ot)),ot}var it,Lt;function ye(){if(Lt)return it;Lt=1;const r=me();function o(s){this.genPoly=void 0,this.degree=s,this.degree&&this.initialize(this.degree)}return o.prototype.initialize=function(e){this.degree=e,this.genPoly=r.generateECPolynomial(this.degree)},o.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(e.length+this.degree);t.set(e);const n=r.mod(t,this.genPoly),a=this.degree-n.length;if(a>0){const c=new Uint8Array(this.degree);return c.set(n,a),c}return n},it=o,it}var st={},at={},ct={},qt;function ne(){return qt||(qt=1,ct.isValid=function(o){return!isNaN(o)&&o>=1&&o<=40}),ct}var P={},Dt;function re(){if(Dt)return P;Dt=1;const r="[0-9]+",o="[A-Z $%*+\\-./:]+";let s="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";s=s.replace(/u/g,"\\u");const e="(?:(?![A-Z0-9 $%*+\\-./:]|"+s+`)(?:.|[\r
]))+`;P.KANJI=new RegExp(s,"g"),P.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),P.BYTE=new RegExp(e,"g"),P.NUMERIC=new RegExp(r,"g"),P.ALPHANUMERIC=new RegExp(o,"g");const t=new RegExp("^"+s+"$"),n=new RegExp("^"+r+"$"),a=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return P.testKanji=function(i){return t.test(i)},P.testNumeric=function(i){return n.test(i)},P.testAlphanumeric=function(i){return a.test(i)},P}var _t;function _(){return _t||(_t=1,(function(r){const o=ne(),s=re();r.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},r.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},r.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},r.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},r.MIXED={bit:-1},r.getCharCountIndicator=function(n,a){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!o.isValid(a))throw new Error("Invalid version: "+a);return a>=1&&a<10?n.ccBits[0]:a<27?n.ccBits[1]:n.ccBits[2]},r.getBestModeForData=function(n){return s.testNumeric(n)?r.NUMERIC:s.testAlphanumeric(n)?r.ALPHANUMERIC:s.testKanji(n)?r.KANJI:r.BYTE},r.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")},r.isValid=function(n){return n&&n.bit&&n.ccBits};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return r.NUMERIC;case"alphanumeric":return r.ALPHANUMERIC;case"kanji":return r.KANJI;case"byte":return r.BYTE;default:throw new Error("Unknown mode: "+t)}}r.from=function(n,a){if(r.isValid(n))return n;try{return e(n)}catch{return a}}})(at)),at}var Ut;function we(){return Ut||(Ut=1,(function(r){const o=D(),s=ee(),e=bt(),t=_(),n=ne(),a=7973,c=o.getBCHDigit(a);function i(h,f,k){for(let M=1;M<=40;M++)if(f<=r.getCapacity(M,k,h))return M}function l(h,f){return t.getCharCountIndicator(h,f)+4}function u(h,f){let k=0;return h.forEach(function(M){const I=l(M.mode,f);k+=I+M.getBitsLength()}),k}function d(h,f){for(let k=1;k<=40;k++)if(u(h,k)<=r.getCapacity(k,f,t.MIXED))return k}r.from=function(f,k){return n.isValid(f)?parseInt(f,10):k},r.getCapacity=function(f,k,M){if(!n.isValid(f))throw new Error("Invalid QR Code version");typeof M>"u"&&(M=t.BYTE);const I=o.getSymbolTotalCodewords(f),B=s.getTotalCodewordsCount(f,k),T=(I-B)*8;if(M===t.MIXED)return T;const A=T-l(M,f);switch(M){case t.NUMERIC:return Math.floor(A/10*3);case t.ALPHANUMERIC:return Math.floor(A/11*2);case t.KANJI:return Math.floor(A/13);case t.BYTE:default:return Math.floor(A/8)}},r.getBestVersionForData=function(f,k){let M;const I=e.from(k,e.M);if(Array.isArray(f)){if(f.length>1)return d(f,I);if(f.length===0)return 1;M=f[0]}else M=f;return i(M.mode,M.getLength(),I)},r.getEncodedBits=function(f){if(!n.isValid(f)||f<7)throw new Error("Invalid QR Code version");let k=f<<12;for(;o.getBCHDigit(k)-c>=0;)k^=a<<o.getBCHDigit(k)-c;return f<<12|k}})(st)),st}var ut={},Ft;function be(){if(Ft)return ut;Ft=1;const r=D(),o=1335,s=21522,e=r.getBCHDigit(o);return ut.getEncodedBits=function(n,a){const c=n.bit<<3|a;let i=c<<10;for(;r.getBCHDigit(i)-e>=0;)i^=o<<r.getBCHDigit(i)-e;return(c<<10|i)^s},ut}var lt={},dt,zt;function Ee(){if(zt)return dt;zt=1;const r=_();function o(s){this.mode=r.NUMERIC,this.data=s.toString()}return o.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},o.prototype.getLength=function(){return this.data.length},o.prototype.getBitsLength=function(){return o.getBitsLength(this.data.length)},o.prototype.write=function(e){let t,n,a;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),a=parseInt(n,10),e.put(a,10);const c=this.data.length-t;c>0&&(n=this.data.substr(t),a=parseInt(n,10),e.put(a,c*3+1))},dt=o,dt}var ft,Ot;function Ce(){if(Ot)return ft;Ot=1;const r=_(),o=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function s(e){this.mode=r.ALPHANUMERIC,this.data=e}return s.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)},s.prototype.getLength=function(){return this.data.length},s.prototype.getBitsLength=function(){return s.getBitsLength(this.data.length)},s.prototype.write=function(t){let n;for(n=0;n+2<=this.data.length;n+=2){let a=o.indexOf(this.data[n])*45;a+=o.indexOf(this.data[n+1]),t.put(a,11)}this.data.length%2&&t.put(o.indexOf(this.data[n]),6)},ft=s,ft}var gt,Ht;function Be(){if(Ht)return gt;Ht=1;const r=_();function o(s){this.mode=r.BYTE,typeof s=="string"?this.data=new TextEncoder().encode(s):this.data=new Uint8Array(s)}return o.getBitsLength=function(e){return e*8},o.prototype.getLength=function(){return this.data.length},o.prototype.getBitsLength=function(){return o.getBitsLength(this.data.length)},o.prototype.write=function(s){for(let e=0,t=this.data.length;e<t;e++)s.put(this.data[e],8)},gt=o,gt}var ht,Kt;function Ae(){if(Kt)return ht;Kt=1;const r=_(),o=D();function s(e){this.mode=r.KANJI,this.data=e}return s.getBitsLength=function(t){return t*13},s.prototype.getLength=function(){return this.data.length},s.prototype.getBitsLength=function(){return s.getBitsLength(this.data.length)},s.prototype.write=function(e){let t;for(t=0;t<this.data.length;t++){let n=o.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},ht=s,ht}var pt={exports:{}},Vt;function Se(){return Vt||(Vt=1,(function(r){var o={single_source_shortest_paths:function(s,e,t){var n={},a={};a[e]=0;var c=o.PriorityQueue.make();c.push(e,0);for(var i,l,u,d,h,f,k,M,I;!c.empty();){i=c.pop(),l=i.value,d=i.cost,h=s[l]||{};for(u in h)h.hasOwnProperty(u)&&(f=h[u],k=d+f,M=a[u],I=typeof a[u]>"u",(I||M>k)&&(a[u]=k,c.push(u,k),n[u]=l))}if(typeof t<"u"&&typeof a[t]>"u"){var B=["Could not find a path from ",e," to ",t,"."].join("");throw new Error(B)}return n},extract_shortest_path_from_predecessor_list:function(s,e){for(var t=[],n=e;n;)t.push(n),s[n],n=s[n];return t.reverse(),t},find_path:function(s,e,t){var n=o.single_source_shortest_paths(s,e,t);return o.extract_shortest_path_from_predecessor_list(n,t)},PriorityQueue:{make:function(s){var e=o.PriorityQueue,t={},n;s=s||{};for(n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t.queue=[],t.sorter=s.sorter||e.default_sorter,t},default_sorter:function(s,e){return s.cost-e.cost},push:function(s,e){var t={value:s,cost:e};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};r.exports=o})(pt)),pt.exports}var Jt;function ve(){return Jt||(Jt=1,(function(r){const o=_(),s=Ee(),e=Ce(),t=Be(),n=Ae(),a=re(),c=D(),i=Se();function l(B){return unescape(encodeURIComponent(B)).length}function u(B,T,A){const C=[];let S;for(;(S=B.exec(A))!==null;)C.push({data:S[0],index:S.index,mode:T,length:S[0].length});return C}function d(B){const T=u(a.NUMERIC,o.NUMERIC,B),A=u(a.ALPHANUMERIC,o.ALPHANUMERIC,B);let C,S;return c.isKanjiModeEnabled()?(C=u(a.BYTE,o.BYTE,B),S=u(a.KANJI,o.KANJI,B)):(C=u(a.BYTE_KANJI,o.BYTE,B),S=[]),T.concat(A,C,S).sort(function(m,y){return m.index-y.index}).map(function(m){return{data:m.data,mode:m.mode,length:m.length}})}function h(B,T){switch(T){case o.NUMERIC:return s.getBitsLength(B);case o.ALPHANUMERIC:return e.getBitsLength(B);case o.KANJI:return n.getBitsLength(B);case o.BYTE:return t.getBitsLength(B)}}function f(B){return B.reduce(function(T,A){const C=T.length-1>=0?T[T.length-1]:null;return C&&C.mode===A.mode?(T[T.length-1].data+=A.data,T):(T.push(A),T)},[])}function k(B){const T=[];for(let A=0;A<B.length;A++){const C=B[A];switch(C.mode){case o.NUMERIC:T.push([C,{data:C.data,mode:o.ALPHANUMERIC,length:C.length},{data:C.data,mode:o.BYTE,length:C.length}]);break;case o.ALPHANUMERIC:T.push([C,{data:C.data,mode:o.BYTE,length:C.length}]);break;case o.KANJI:T.push([C,{data:C.data,mode:o.BYTE,length:l(C.data)}]);break;case o.BYTE:T.push([{data:C.data,mode:o.BYTE,length:l(C.data)}])}}return T}function M(B,T){const A={},C={start:{}};let S=["start"];for(let g=0;g<B.length;g++){const m=B[g],y=[];for(let p=0;p<m.length;p++){const v=m[p],b=""+g+p;y.push(b),A[b]={node:v,lastCount:0},C[b]={};for(let w=0;w<S.length;w++){const E=S[w];A[E]&&A[E].node.mode===v.mode?(C[E][b]=h(A[E].lastCount+v.length,v.mode)-h(A[E].lastCount,v.mode),A[E].lastCount+=v.length):(A[E]&&(A[E].lastCount=v.length),C[E][b]=h(v.length,v.mode)+4+o.getCharCountIndicator(v.mode,T))}}S=y}for(let g=0;g<S.length;g++)C[S[g]].end=0;return{map:C,table:A}}function I(B,T){let A;const C=o.getBestModeForData(B);if(A=o.from(T,C),A!==o.BYTE&&A.bit<C.bit)throw new Error('"'+B+'" cannot be encoded with mode '+o.toString(A)+`.
 Suggested mode is: `+o.toString(C));switch(A===o.KANJI&&!c.isKanjiModeEnabled()&&(A=o.BYTE),A){case o.NUMERIC:return new s(B);case o.ALPHANUMERIC:return new e(B);case o.KANJI:return new n(B);case o.BYTE:return new t(B)}}r.fromArray=function(T){return T.reduce(function(A,C){return typeof C=="string"?A.push(I(C,null)):C.data&&A.push(I(C.data,C.mode)),A},[])},r.fromString=function(T,A){const C=d(T,c.isKanjiModeEnabled()),S=k(C),g=M(S,A),m=i.find_path(g.map,"start","end"),y=[];for(let p=1;p<m.length-1;p++)y.push(g.table[m[p]].node);return r.fromArray(f(y))},r.rawSplit=function(T){return r.fromArray(d(T,c.isKanjiModeEnabled()))}})(lt)),lt}var jt;function ke(){if(jt)return X;jt=1;const r=D(),o=bt(),s=le(),e=de(),t=fe(),n=ge(),a=he(),c=ee(),i=ye(),l=we(),u=be(),d=_(),h=ve();function f(g,m){const y=g.size,p=n.getPositions(m);for(let v=0;v<p.length;v++){const b=p[v][0],w=p[v][1];for(let E=-1;E<=7;E++)if(!(b+E<=-1||y<=b+E))for(let R=-1;R<=7;R++)w+R<=-1||y<=w+R||(E>=0&&E<=6&&(R===0||R===6)||R>=0&&R<=6&&(E===0||E===6)||E>=2&&E<=4&&R>=2&&R<=4?g.set(b+E,w+R,!0,!0):g.set(b+E,w+R,!1,!0))}}function k(g){const m=g.size;for(let y=8;y<m-8;y++){const p=y%2===0;g.set(y,6,p,!0),g.set(6,y,p,!0)}}function M(g,m){const y=t.getPositions(m);for(let p=0;p<y.length;p++){const v=y[p][0],b=y[p][1];for(let w=-2;w<=2;w++)for(let E=-2;E<=2;E++)w===-2||w===2||E===-2||E===2||w===0&&E===0?g.set(v+w,b+E,!0,!0):g.set(v+w,b+E,!1,!0)}}function I(g,m){const y=g.size,p=l.getEncodedBits(m);let v,b,w;for(let E=0;E<18;E++)v=Math.floor(E/3),b=E%3+y-8-3,w=(p>>E&1)===1,g.set(v,b,w,!0),g.set(b,v,w,!0)}function B(g,m,y){const p=g.size,v=u.getEncodedBits(m,y);let b,w;for(b=0;b<15;b++)w=(v>>b&1)===1,b<6?g.set(b,8,w,!0):b<8?g.set(b+1,8,w,!0):g.set(p-15+b,8,w,!0),b<8?g.set(8,p-b-1,w,!0):b<9?g.set(8,15-b-1+1,w,!0):g.set(8,15-b-1,w,!0);g.set(p-8,8,1,!0)}function T(g,m){const y=g.size;let p=-1,v=y-1,b=7,w=0;for(let E=y-1;E>0;E-=2)for(E===6&&E--;;){for(let R=0;R<2;R++)if(!g.isReserved(v,E-R)){let L=!1;w<m.length&&(L=(m[w]>>>b&1)===1),g.set(v,E-R,L),b--,b===-1&&(w++,b=7)}if(v+=p,v<0||y<=v){v-=p,p=-p;break}}}function A(g,m,y){const p=new s;y.forEach(function(R){p.put(R.mode.bit,4),p.put(R.getLength(),d.getCharCountIndicator(R.mode,g)),R.write(p)});const v=r.getSymbolTotalCodewords(g),b=c.getTotalCodewordsCount(g,m),w=(v-b)*8;for(p.getLengthInBits()+4<=w&&p.put(0,4);p.getLengthInBits()%8!==0;)p.putBit(0);const E=(w-p.getLengthInBits())/8;for(let R=0;R<E;R++)p.put(R%2?17:236,8);return C(p,g,m)}function C(g,m,y){const p=r.getSymbolTotalCodewords(m),v=c.getTotalCodewordsCount(m,y),b=p-v,w=c.getBlocksCount(m,y),E=p%w,R=w-E,L=Math.floor(p/w),z=Math.floor(b/w),ie=z+1,Et=L-z,se=new i(Et);let j=0;const H=new Array(w),Ct=new Array(w);let Y=0;const ae=new Uint8Array(g.buffer);for(let U=0;U<w;U++){const G=U<R?z:ie;H[U]=ae.slice(j,j+G),Ct[U]=se.encode(H[U]),j+=G,Y=Math.max(Y,G)}const $=new Uint8Array(p);let Bt=0,x,N;for(x=0;x<Y;x++)for(N=0;N<w;N++)x<H[N].length&&($[Bt++]=H[N][x]);for(x=0;x<Et;x++)for(N=0;N<w;N++)$[Bt++]=Ct[N][x];return $}function S(g,m,y,p){let v;if(Array.isArray(g))v=h.fromArray(g);else if(typeof g=="string"){let L=m;if(!L){const z=h.rawSplit(g);L=l.getBestVersionForData(z,y)}v=h.fromString(g,L||40)}else throw new Error("Invalid data");const b=l.getBestVersionForData(v,y);if(!b)throw new Error("The amount of data is too big to be stored in a QR Code");if(!m)m=b;else if(m<b)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+b+`.
`);const w=A(m,y,v),E=r.getSymbolSize(m),R=new e(E);return f(R,m),k(R),M(R,m),B(R,y,0),m>=7&&I(R,m),T(R,w),isNaN(p)&&(p=a.getBestMask(R,B.bind(null,R,y))),a.applyMask(p,R),B(R,y,p),{modules:R,version:m,errorCorrectionLevel:y,maskPattern:p,segments:v}}return X.create=function(m,y){if(typeof m>"u"||m==="")throw new Error("No input text");let p=o.M,v,b;return typeof y<"u"&&(p=o.from(y.errorCorrectionLevel,o.M),v=l.from(y.version),b=a.from(y.maskPattern),y.toSJISFunc&&r.setToSJISFunction(y.toSJISFunc)),S(m,v,p,b)},X}var mt={},yt={},Yt;function oe(){return Yt||(Yt=1,(function(r){function o(s){if(typeof s=="number"&&(s=s.toString()),typeof s!="string")throw new Error("Color should be defined as hex string");let e=s.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+s);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(n){return[n,n]}))),e.length===6&&e.push("F","F");const t=parseInt(e.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+e.slice(0,6).join("")}}r.getOptions=function(e){e||(e={}),e.color||(e.color={});const t=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,n=e.width&&e.width>=21?e.width:void 0,a=e.scale||4;return{width:n,scale:n?4:a,margin:t,color:{dark:o(e.color.dark||"#000000ff"),light:o(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}},r.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},r.getImageWidth=function(e,t){const n=r.getScale(e,t);return Math.floor((e+t.margin*2)*n)},r.qrToImageData=function(e,t,n){const a=t.modules.size,c=t.modules.data,i=r.getScale(a,n),l=Math.floor((a+n.margin*2)*i),u=n.margin*i,d=[n.color.light,n.color.dark];for(let h=0;h<l;h++)for(let f=0;f<l;f++){let k=(h*l+f)*4,M=n.color.light;if(h>=u&&f>=u&&h<l-u&&f<l-u){const I=Math.floor((h-u)/i),B=Math.floor((f-u)/i);M=d[c[I*a+B]?1:0]}e[k++]=M.r,e[k++]=M.g,e[k++]=M.b,e[k]=M.a}}})(yt)),yt}var $t;function Me(){return $t||($t=1,(function(r){const o=oe();function s(t,n,a){t.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=a,n.width=a,n.style.height=a+"px",n.style.width=a+"px"}function e(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}r.render=function(n,a,c){let i=c,l=a;typeof i>"u"&&(!a||!a.getContext)&&(i=a,a=void 0),a||(l=e()),i=o.getOptions(i);const u=o.getImageWidth(n.modules.size,i),d=l.getContext("2d"),h=d.createImageData(u,u);return o.qrToImageData(h.data,n,i),s(d,l,u),d.putImageData(h,0,0),l},r.renderToDataURL=function(n,a,c){let i=c;typeof i>"u"&&(!a||!a.getContext)&&(i=a,a=void 0),i||(i={});const l=r.render(n,a,i),u=i.type||"image/png",d=i.rendererOpts||{};return l.toDataURL(u,d.quality)}})(mt)),mt}var wt={},Gt;function Re(){if(Gt)return wt;Gt=1;const r=oe();function o(t,n){const a=t.a/255,c=n+'="'+t.hex+'"';return a<1?c+" "+n+'-opacity="'+a.toFixed(2).slice(1)+'"':c}function s(t,n,a){let c=t+n;return typeof a<"u"&&(c+=" "+a),c}function e(t,n,a){let c="",i=0,l=!1,u=0;for(let d=0;d<t.length;d++){const h=Math.floor(d%n),f=Math.floor(d/n);!h&&!l&&(l=!0),t[d]?(u++,d>0&&h>0&&t[d-1]||(c+=l?s("M",h+a,.5+f+a):s("m",i,0),i=0,l=!1),h+1<n&&t[d+1]||(c+=s("h",u),u=0)):i++}return c}return wt.render=function(n,a,c){const i=r.getOptions(a),l=n.modules.size,u=n.modules.data,d=l+i.margin*2,h=i.color.light.a?"<path "+o(i.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",f="<path "+o(i.color.dark,"stroke")+' d="'+e(u,l,i.margin)+'"/>',k='viewBox="0 0 '+d+" "+d+'"',I='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+k+' shape-rendering="crispEdges">'+h+f+`</svg>
`;return typeof c=="function"&&c(null,I),I},wt}var Qt;function Te(){if(Qt)return F;Qt=1;const r=ue(),o=ke(),s=Me(),e=Re();function t(n,a,c,i,l){const u=[].slice.call(arguments,1),d=u.length,h=typeof u[d-1]=="function";if(!h&&!r())throw new Error("Callback required as last argument");if(h){if(d<2)throw new Error("Too few arguments provided");d===2?(l=c,c=a,a=i=void 0):d===3&&(a.getContext&&typeof l>"u"?(l=i,i=void 0):(l=i,i=c,c=a,a=void 0))}else{if(d<1)throw new Error("Too few arguments provided");return d===1?(c=a,a=i=void 0):d===2&&!a.getContext&&(i=c,c=a,a=void 0),new Promise(function(f,k){try{const M=o.create(c,i);f(n(M,a,i))}catch(M){k(M)}})}try{const f=o.create(c,i);l(null,n(f,a,i))}catch(f){l(f)}}return F.create=o.create,F.toCanvas=t.bind(null,s.render),F.toDataURL=t.bind(null,s.renderToDataURL),F.toString=t.bind(null,function(n,a,c){return e.render(n,c)}),F}var Ie=Te();const Pe=ce(Ie);console.log("[ONE SPACE] Datadik 2FA Assistant active.");function J(r=!1){const o=document.getElementById("dlgPeran");return o?(!r&&o.dataset.osRevealed==="1"||(o.style.visibility="visible",o.style.display==="none"&&(o.style.display="block"),o.removeAttribute("hidden"),o.dataset.osRevealed="1",console.log("[ONE SPACE] #dlgPeran unhidden (visibility: visible).")),!0):!1}function xe(r){const o="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s=r.toUpperCase().replace(/=+$/,"").replace(/\s/g,"");let e=0,t=0;const n=[];for(const a of s){const c=o.indexOf(a);c!==-1&&(t=t<<5|c,e+=5,e>=8&&(e-=8,n.push(t>>e&255)))}return new Uint8Array(n)}async function Xt(r,o=6,s=30){const e=xe(r),t=Math.floor(Date.now()/1e3/s),n=new Uint8Array(8);let a=t;for(let d=7;d>=0;d--)n[d]=a&255,a=Math.floor(a/256);const c=await crypto.subtle.importKey("raw",e,{name:"HMAC",hash:{name:"SHA-1"}},!1,["sign"]),i=new Uint8Array(await crypto.subtle.sign("HMAC",c,n)),l=i[i.length-1]&15;return(((i[l]&127)<<24|(i[l+1]&255)<<16|(i[l+2]&255)<<8|i[l+3]&255)%Math.pow(10,o)).toString().padStart(o,"0")}function Ne(r=30){return r-Math.floor(Date.now()/1e3)%r}async function Le(r,o){const s=o.toUpperCase().replace(/\s/g,""),e=r?`${r} (Dapodik)`:"Dapodik Kemdikbud";typeof chrome<"u"&&chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["authenticator_accounts_v1"],t=>{const n=Array.isArray(t.authenticator_accounts_v1)?t.authenticator_accounts_v1:[];n.some(c=>c.secret.toUpperCase().replace(/\s/g,"")===s)||(n.push({id:Date.now().toString(36)+"-"+Math.random().toString(36).substring(2,8),name:e,issuer:"Dapodik",secret:s,algorithm:"SHA-1",digits:6,period:30,type:"TOTP"}),chrome.storage.local.set({authenticator_accounts_v1:n}),console.log("[ONE SPACE] Dapodik account saved to 2FA storage:",e))})}const qe="KRSWW3TPINSXEZDBOMXGG33N";let Wt=!1;async function V(r=!1){var l,u;if(Wt&&!r&&document.getElementById("onespace-datadik-container"))return;const o=document.documentElement.outerHTML,s=window.location.href;if(!(o.includes("verifikasi2fa")||s.includes("verifikasi2fa")||o.includes("Autentikasi Dua Langkah")||document.getElementById("dlgPeran")!==null||document.getElementById("totp_code")!==null||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i]')!==null||document.querySelector(".dialog-actions")!==null)&&!r)return;console.log("[ONE SPACE] 2FA screen detected on Datadik portal."),Wt=!0,J(r);let t=!1,n="",a="",c="";if(o.includes("verifikasi2fa")||s.includes("verifikasi2fa")){t=!0;try{const h=(o.includes("verifikasi2fa/")?o:s).split("verifikasi2fa/")[1];if(h){n=h.split("?")[0].split('"')[0].split("'")[0];const f=h.match(/a=([^"'&\s>]+)/);f&&(a=f[1])}}catch{}if(!a)if(o.includes("uri_extra"))try{a=((u=(l=o.split("let uri_extra")[1])==null?void 0:l.split("aid")[1])==null?void 0:u.split(/['"]/)[1])||"4031c604-124c-4057-8631-99e0152c4c70"}catch{a="4031c604-124c-4057-8631-99e0152c4c70"}else a="4031c604-124c-4057-8631-99e0152c4c70";if(a==="a279dc4c-00c0-4c01-867f-981bbaf28e88")try{const d=o.match(/let\s+uri_extra\s*=\s*['"]([^'"]+)['"]/);d&&(c=d[1])}catch{}}let i=null;if(n)try{const d=await fetch(`/pair2fa/${n}`,{credentials:"same-origin",headers:{Accept:"application/json, text/javascript, */*; q=0.01","X-Requested-With":"XMLHttpRequest"}});if(d.ok){const h=await d.text();try{i=JSON.parse(h)}catch{}}}catch(d){console.warn("[ONE SPACE] Failed fetching /pair2fa:",d)}if(!(i!=null&&i.paircode)){const d=(o.match(/skey\s*=\s*['"]([^'"]+)['"]/)||[])[1];d&&!d.includes("???")?i={uname:(i==null?void 0:i.uname)||"Dapodik",paircode:d}:i={uname:(i==null?void 0:i.uname)||"Dapodik",paircode:qe}}i&&i.paircode&&Le(i.uname,i.paircode),De(i,n,a,c,t)}async function De(r,o,s,e,t){var B,T,A,C;if(document.getElementById("onespace-datadik-container"))return;const n=document.createElement("div");n.id="onespace-datadik-container";const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);let c="";const i=(r==null?void 0:r.paircode)||"",l=(r==null?void 0:r.uname)||"Dapodik";if(i)try{const S=`otpauth://totp/${encodeURIComponent(l)}?secret=${encodeURIComponent(i)}&issuer=Dapodik`;c=await Pe.toDataURL(S,{width:180,margin:1,color:{dark:"#000000",light:"#ffffff"}})}catch(S){console.warn("[ONE SPACE] Error generating QR code:",S)}const u=document.createElement("div");u.className="os-modal-backdrop",u.style.display="none",u.innerHTML=`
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
        ${document.getElementById("dlgPeran")?`
          <button class="os-btn-login" id="os-btn-reveal-peran" style="margin-top: 8px; background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%);">
            <span>👁️ Tampilkan Peran Pengguna (#dlgPeran)</span>
          </button>
        `:""}
      </div>
    </div>
  `,document.body.appendChild(u);const d=()=>{u.style.display="flex"},h=()=>{u.style.display="none"};(B=u.querySelector("#os-close-btn"))==null||B.addEventListener("click",h),u.addEventListener("click",S=>{S.target===u&&h()}),(T=u.querySelector("#os-copy-secret"))==null||T.addEventListener("click",()=>{if(i){navigator.clipboard.writeText(i);const S=u.querySelector("#os-copy-secret");S&&(S.textContent="Tersalin!"),setTimeout(()=>{S&&(S.textContent="Salin")},2e3)}});const f=async()=>{if(i)try{const S=await Xt(i),g=Ne(),m=u.querySelector("#os-totp-code"),y=u.querySelector("#os-totp-timer");m&&(m.textContent=`${S.slice(0,3)} ${S.slice(3)}`),y&&(y.textContent=`(${g}s)`)}catch{}};setInterval(f,1e3),f();const k=async()=>{if(!i)return;const S=u.querySelector("#os-btn-submit-login");S&&(S.disabled=!0,S.innerHTML="<span>Sedang Masuk...</span>");try{const g=await Xt(i);if(t&&o){const p=new URLSearchParams;p.append("kdtfa",g);const b=await(await fetch(`/verifikasi2fa/${o}?a=${s}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-Requested-With":"XMLHttpRequest"},body:p.toString()})).text();let w;try{w=JSON.parse(b)}catch{w={}}if(w.redirect_uri){window.location.href=w.redirect_uri+e;return}}const m=document.getElementById("totp_code")||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i], input[name*="code" i]');m&&(m.value=g,m.dispatchEvent(new Event("input",{bubbles:!0})),m.dispatchEvent(new Event("change",{bubbles:!0})));const y=document.getElementsByClassName("btn btn-success mt-3 text-center")[0]||document.querySelector('button[type="submit"]');y&&y.click()}catch(g){console.error("[ONE SPACE] Error during auto-login:",g),S&&(S.disabled=!1,S.innerHTML="<span>Gagal Masuk. Coba Lagi</span>")}};(A=u.querySelector("#os-btn-submit-login"))==null||A.addEventListener("click",k),(C=u.querySelector("#os-btn-reveal-peran"))==null||C.addEventListener("click",()=>{J(!0),h()});const M=document.getElementsByClassName("dialog-actions")[0];if(M){const S=document.createElement("button");S.id="onespace-datadik-btn",S.type="button",S.innerHTML=`
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Buka QR & Auto Login ONE SPACE</span>
    `,S.addEventListener("click",d),M.appendChild(S)}const I=document.createElement("button");I.id="onespace-floating-btn",I.type="button",I.innerHTML=`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
    <span>ONE SPACE: Auto Login Datadik</span>
  `,I.addEventListener("click",d),document.body.appendChild(I),document.getElementById("dlgPeran")||d()}typeof chrome<"u"&&chrome.runtime&&chrome.runtime.onMessage&&chrome.runtime.onMessage.addListener((r,o,s)=>(r==null?void 0:r.action)==="TRIGGER_DATADIK_2FA"?(V(!0).then(()=>{const e=J(!0);if(!e){const t=document.getElementById("onespace-floating-btn")||document.getElementById("onespace-datadik-btn");t&&t.click()}s({success:!0,message:e?"Dialog Peran Pengguna (#dlgPeran) ditampilkan!":"Datadik 2FA triggered"})}).catch(e=>{s({success:!1,error:e.message})}),!0):!1);let Zt=null;const te=new MutationObserver(()=>{J(),!document.getElementById("onespace-datadik-container")&&(clearTimeout(Zt),Zt=setTimeout(()=>{const r=document.documentElement.outerHTML;(r.includes("verifikasi2fa")||r.includes("Autentikasi Dua Langkah")||document.getElementById("dlgPeran")||document.querySelector(".dialog-actions")||document.getElementById("totp_code"))&&V()},400))});document.body?te.observe(document.body,{childList:!0,subtree:!0}):document.addEventListener("DOMContentLoaded",()=>{te.observe(document.body,{childList:!0,subtree:!0})});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>V()):V();
