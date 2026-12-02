import{g as ce}from"./_commonjsHelpers-CqkleIqs.js";var F={},Q,At;function ue(){return At||(At=1,Q=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Q}var X={},q={},St;function D(){if(St)return q;St=1;let o;const r=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return q.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17},q.getSymbolTotalCodewords=function(e){return r[e]},q.getBCHDigit=function(i){let e=0;for(;i!==0;)e++,i>>>=1;return e},q.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');o=e},q.isKanjiModeEnabled=function(){return typeof o<"u"},q.toSJIS=function(e){return o(e)},q}var W={},vt;function wt(){return vt||(vt=1,(function(o){o.L={bit:1},o.M={bit:0},o.Q={bit:3},o.H={bit:2};function r(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return o.L;case"m":case"medium":return o.M;case"q":case"quartile":return o.Q;case"h":case"high":return o.H;default:throw new Error("Unknown EC Level: "+i)}}o.isValid=function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4},o.from=function(e,t){if(o.isValid(e))return e;try{return r(e)}catch{return t}}})(W)),W}var Z,kt;function le(){if(kt)return Z;kt=1;function o(){this.buffer=[],this.length=0}return o.prototype={get:function(r){const i=Math.floor(r/8);return(this.buffer[i]>>>7-r%8&1)===1},put:function(r,i){for(let e=0;e<i;e++)this.putBit((r>>>i-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(r){const i=Math.floor(this.length/8);this.buffer.length<=i&&this.buffer.push(0),r&&(this.buffer[i]|=128>>>this.length%8),this.length++}},Z=o,Z}var tt,Mt;function de(){if(Mt)return tt;Mt=1;function o(r){if(!r||r<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=r,this.data=new Uint8Array(r*r),this.reservedBit=new Uint8Array(r*r)}return o.prototype.set=function(r,i,e,t){const n=r*this.size+i;this.data[n]=e,t&&(this.reservedBit[n]=!0)},o.prototype.get=function(r,i){return this.data[r*this.size+i]},o.prototype.xor=function(r,i,e){this.data[r*this.size+i]^=e},o.prototype.isReserved=function(r,i){return this.reservedBit[r*this.size+i]},tt=o,tt}var et={},Pt;function fe(){return Pt||(Pt=1,(function(o){const r=D().getSymbolSize;o.getRowColCoords=function(e){if(e===1)return[];const t=Math.floor(e/7)+2,n=r(e),a=n===145?26:Math.ceil((n-13)/(2*t-2))*2,c=[n-7];for(let s=1;s<t-1;s++)c[s]=c[s-1]-a;return c.push(6),c.reverse()},o.getPositions=function(e){const t=[],n=o.getRowColCoords(e),a=n.length;for(let c=0;c<a;c++)for(let s=0;s<a;s++)c===0&&s===0||c===0&&s===a-1||c===a-1&&s===0||t.push([n[c],n[s]]);return t}})(et)),et}var nt={},Tt;function ge(){if(Tt)return nt;Tt=1;const o=D().getSymbolSize,r=7;return nt.getPositions=function(e){const t=o(e);return[[0,0],[t-r,0],[0,t-r]]},nt}var rt={},Rt;function he(){return Rt||(Rt=1,(function(o){o.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const r={N1:3,N2:3,N3:40,N4:10};o.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7},o.from=function(t){return o.isValid(t)?parseInt(t,10):void 0},o.getPenaltyN1=function(t){const n=t.size;let a=0,c=0,s=0,l=null,u=null;for(let d=0;d<n;d++){c=s=0,l=u=null;for(let h=0;h<n;h++){let f=t.get(d,h);f===l?c++:(c>=5&&(a+=r.N1+(c-5)),l=f,c=1),f=t.get(h,d),f===u?s++:(s>=5&&(a+=r.N1+(s-5)),u=f,s=1)}c>=5&&(a+=r.N1+(c-5)),s>=5&&(a+=r.N1+(s-5))}return a},o.getPenaltyN2=function(t){const n=t.size;let a=0;for(let c=0;c<n-1;c++)for(let s=0;s<n-1;s++){const l=t.get(c,s)+t.get(c,s+1)+t.get(c+1,s)+t.get(c+1,s+1);(l===4||l===0)&&a++}return a*r.N2},o.getPenaltyN3=function(t){const n=t.size;let a=0,c=0,s=0;for(let l=0;l<n;l++){c=s=0;for(let u=0;u<n;u++)c=c<<1&2047|t.get(l,u),u>=10&&(c===1488||c===93)&&a++,s=s<<1&2047|t.get(u,l),u>=10&&(s===1488||s===93)&&a++}return a*r.N3},o.getPenaltyN4=function(t){let n=0;const a=t.data.length;for(let s=0;s<a;s++)n+=t.data[s];return Math.abs(Math.ceil(n*100/a/5)-10)*r.N4};function i(e,t,n){switch(e){case o.Patterns.PATTERN000:return(t+n)%2===0;case o.Patterns.PATTERN001:return t%2===0;case o.Patterns.PATTERN010:return n%3===0;case o.Patterns.PATTERN011:return(t+n)%3===0;case o.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(n/3))%2===0;case o.Patterns.PATTERN101:return t*n%2+t*n%3===0;case o.Patterns.PATTERN110:return(t*n%2+t*n%3)%2===0;case o.Patterns.PATTERN111:return(t*n%3+(t+n)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}o.applyMask=function(t,n){const a=n.size;for(let c=0;c<a;c++)for(let s=0;s<a;s++)n.isReserved(s,c)||n.xor(s,c,i(t,s,c))},o.getBestMask=function(t,n){const a=Object.keys(o.Patterns).length;let c=0,s=1/0;for(let l=0;l<a;l++){n(l),o.applyMask(l,t);const u=o.getPenaltyN1(t)+o.getPenaltyN2(t)+o.getPenaltyN3(t)+o.getPenaltyN4(t);o.applyMask(l,t),u<s&&(s=u,c=l)}return c}})(rt)),rt}var K={},It;function ee(){if(It)return K;It=1;const o=wt(),r=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],i=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return K.getBlocksCount=function(t,n){switch(n){case o.L:return r[(t-1)*4+0];case o.M:return r[(t-1)*4+1];case o.Q:return r[(t-1)*4+2];case o.H:return r[(t-1)*4+3];default:return}},K.getTotalCodewordsCount=function(t,n){switch(n){case o.L:return i[(t-1)*4+0];case o.M:return i[(t-1)*4+1];case o.Q:return i[(t-1)*4+2];case o.H:return i[(t-1)*4+3];default:return}},K}var ot={},H={},xt;function pe(){if(xt)return H;xt=1;const o=new Uint8Array(512),r=new Uint8Array(256);return(function(){let e=1;for(let t=0;t<255;t++)o[t]=e,r[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)o[t]=o[t-255]})(),H.log=function(e){if(e<1)throw new Error("log("+e+")");return r[e]},H.exp=function(e){return o[e]},H.mul=function(e,t){return e===0||t===0?0:o[r[e]+r[t]]},H}var Nt;function me(){return Nt||(Nt=1,(function(o){const r=pe();o.mul=function(e,t){const n=new Uint8Array(e.length+t.length-1);for(let a=0;a<e.length;a++)for(let c=0;c<t.length;c++)n[a+c]^=r.mul(e[a],t[c]);return n},o.mod=function(e,t){let n=new Uint8Array(e);for(;n.length-t.length>=0;){const a=n[0];for(let s=0;s<t.length;s++)n[s]^=r.mul(t[s],a);let c=0;for(;c<n.length&&n[c]===0;)c++;n=n.slice(c)}return n},o.generateECPolynomial=function(e){let t=new Uint8Array([1]);for(let n=0;n<e;n++)t=o.mul(t,new Uint8Array([1,r.exp(n)]));return t}})(ot)),ot}var it,Lt;function ye(){if(Lt)return it;Lt=1;const o=me();function r(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}return r.prototype.initialize=function(e){this.degree=e,this.genPoly=o.generateECPolynomial(this.degree)},r.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(e.length+this.degree);t.set(e);const n=o.mod(t,this.genPoly),a=this.degree-n.length;if(a>0){const c=new Uint8Array(this.degree);return c.set(n,a),c}return n},it=r,it}var st={},at={},ct={},qt;function ne(){return qt||(qt=1,ct.isValid=function(r){return!isNaN(r)&&r>=1&&r<=40}),ct}var I={},Dt;function re(){if(Dt)return I;Dt=1;const o="[0-9]+",r="[A-Z $%*+\\-./:]+";let i="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";i=i.replace(/u/g,"\\u");const e="(?:(?![A-Z0-9 $%*+\\-./:]|"+i+`)(?:.|[\r
]))+`;I.KANJI=new RegExp(i,"g"),I.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),I.BYTE=new RegExp(e,"g"),I.NUMERIC=new RegExp(o,"g"),I.ALPHANUMERIC=new RegExp(r,"g");const t=new RegExp("^"+i+"$"),n=new RegExp("^"+o+"$"),a=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return I.testKanji=function(s){return t.test(s)},I.testNumeric=function(s){return n.test(s)},I.testAlphanumeric=function(s){return a.test(s)},I}var _t;function _(){return _t||(_t=1,(function(o){const r=ne(),i=re();o.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},o.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},o.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},o.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},o.MIXED={bit:-1},o.getCharCountIndicator=function(n,a){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!r.isValid(a))throw new Error("Invalid version: "+a);return a>=1&&a<10?n.ccBits[0]:a<27?n.ccBits[1]:n.ccBits[2]},o.getBestModeForData=function(n){return i.testNumeric(n)?o.NUMERIC:i.testAlphanumeric(n)?o.ALPHANUMERIC:i.testKanji(n)?o.KANJI:o.BYTE},o.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")},o.isValid=function(n){return n&&n.bit&&n.ccBits};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return o.NUMERIC;case"alphanumeric":return o.ALPHANUMERIC;case"kanji":return o.KANJI;case"byte":return o.BYTE;default:throw new Error("Unknown mode: "+t)}}o.from=function(n,a){if(o.isValid(n))return n;try{return e(n)}catch{return a}}})(at)),at}var Ut;function be(){return Ut||(Ut=1,(function(o){const r=D(),i=ee(),e=wt(),t=_(),n=ne(),a=7973,c=r.getBCHDigit(a);function s(h,f,k){for(let M=1;M<=40;M++)if(f<=o.getCapacity(M,k,h))return M}function l(h,f){return t.getCharCountIndicator(h,f)+4}function u(h,f){let k=0;return h.forEach(function(M){const R=l(M.mode,f);k+=R+M.getBitsLength()}),k}function d(h,f){for(let k=1;k<=40;k++)if(u(h,k)<=o.getCapacity(k,f,t.MIXED))return k}o.from=function(f,k){return n.isValid(f)?parseInt(f,10):k},o.getCapacity=function(f,k,M){if(!n.isValid(f))throw new Error("Invalid QR Code version");typeof M>"u"&&(M=t.BYTE);const R=r.getSymbolTotalCodewords(f),B=i.getTotalCodewordsCount(f,k),T=(R-B)*8;if(M===t.MIXED)return T;const A=T-l(M,f);switch(M){case t.NUMERIC:return Math.floor(A/10*3);case t.ALPHANUMERIC:return Math.floor(A/11*2);case t.KANJI:return Math.floor(A/13);case t.BYTE:default:return Math.floor(A/8)}},o.getBestVersionForData=function(f,k){let M;const R=e.from(k,e.M);if(Array.isArray(f)){if(f.length>1)return d(f,R);if(f.length===0)return 1;M=f[0]}else M=f;return s(M.mode,M.getLength(),R)},o.getEncodedBits=function(f){if(!n.isValid(f)||f<7)throw new Error("Invalid QR Code version");let k=f<<12;for(;r.getBCHDigit(k)-c>=0;)k^=a<<r.getBCHDigit(k)-c;return f<<12|k}})(st)),st}var ut={},Ft;function we(){if(Ft)return ut;Ft=1;const o=D(),r=1335,i=21522,e=o.getBCHDigit(r);return ut.getEncodedBits=function(n,a){const c=n.bit<<3|a;let s=c<<10;for(;o.getBCHDigit(s)-e>=0;)s^=r<<o.getBCHDigit(s)-e;return(c<<10|s)^i},ut}var lt={},dt,zt;function Ee(){if(zt)return dt;zt=1;const o=_();function r(i){this.mode=o.NUMERIC,this.data=i.toString()}return r.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){let t,n,a;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),a=parseInt(n,10),e.put(a,10);const c=this.data.length-t;c>0&&(n=this.data.substr(t),a=parseInt(n,10),e.put(a,c*3+1))},dt=r,dt}var ft,Ht;function Ce(){if(Ht)return ft;Ht=1;const o=_(),r=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function i(e){this.mode=o.ALPHANUMERIC,this.data=e}return i.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(t){let n;for(n=0;n+2<=this.data.length;n+=2){let a=r.indexOf(this.data[n])*45;a+=r.indexOf(this.data[n+1]),t.put(a,11)}this.data.length%2&&t.put(r.indexOf(this.data[n]),6)},ft=i,ft}var gt,Ot;function Be(){if(Ot)return gt;Ot=1;const o=_();function r(i){this.mode=o.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}return r.getBitsLength=function(e){return e*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(i){for(let e=0,t=this.data.length;e<t;e++)i.put(this.data[e],8)},gt=r,gt}var ht,Kt;function Ae(){if(Kt)return ht;Kt=1;const o=_(),r=D();function i(e){this.mode=o.KANJI,this.data=e}return i.getBitsLength=function(t){return t*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t;for(t=0;t<this.data.length;t++){let n=r.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},ht=i,ht}var pt={exports:{}},Vt;function Se(){return Vt||(Vt=1,(function(o){var r={single_source_shortest_paths:function(i,e,t){var n={},a={};a[e]=0;var c=r.PriorityQueue.make();c.push(e,0);for(var s,l,u,d,h,f,k,M,R;!c.empty();){s=c.pop(),l=s.value,d=s.cost,h=i[l]||{};for(u in h)h.hasOwnProperty(u)&&(f=h[u],k=d+f,M=a[u],R=typeof a[u]>"u",(R||M>k)&&(a[u]=k,c.push(u,k),n[u]=l))}if(typeof t<"u"&&typeof a[t]>"u"){var B=["Could not find a path from ",e," to ",t,"."].join("");throw new Error(B)}return n},extract_shortest_path_from_predecessor_list:function(i,e){for(var t=[],n=e;n;)t.push(n),i[n],n=i[n];return t.reverse(),t},find_path:function(i,e,t){var n=r.single_source_shortest_paths(i,e,t);return r.extract_shortest_path_from_predecessor_list(n,t)},PriorityQueue:{make:function(i){var e=r.PriorityQueue,t={},n;i=i||{};for(n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t.queue=[],t.sorter=i.sorter||e.default_sorter,t},default_sorter:function(i,e){return i.cost-e.cost},push:function(i,e){var t={value:i,cost:e};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};o.exports=r})(pt)),pt.exports}var Jt;function ve(){return Jt||(Jt=1,(function(o){const r=_(),i=Ee(),e=Ce(),t=Be(),n=Ae(),a=re(),c=D(),s=Se();function l(B){return unescape(encodeURIComponent(B)).length}function u(B,T,A){const C=[];let S;for(;(S=B.exec(A))!==null;)C.push({data:S[0],index:S.index,mode:T,length:S[0].length});return C}function d(B){const T=u(a.NUMERIC,r.NUMERIC,B),A=u(a.ALPHANUMERIC,r.ALPHANUMERIC,B);let C,S;return c.isKanjiModeEnabled()?(C=u(a.BYTE,r.BYTE,B),S=u(a.KANJI,r.KANJI,B)):(C=u(a.BYTE_KANJI,r.BYTE,B),S=[]),T.concat(A,C,S).sort(function(m,y){return m.index-y.index}).map(function(m){return{data:m.data,mode:m.mode,length:m.length}})}function h(B,T){switch(T){case r.NUMERIC:return i.getBitsLength(B);case r.ALPHANUMERIC:return e.getBitsLength(B);case r.KANJI:return n.getBitsLength(B);case r.BYTE:return t.getBitsLength(B)}}function f(B){return B.reduce(function(T,A){const C=T.length-1>=0?T[T.length-1]:null;return C&&C.mode===A.mode?(T[T.length-1].data+=A.data,T):(T.push(A),T)},[])}function k(B){const T=[];for(let A=0;A<B.length;A++){const C=B[A];switch(C.mode){case r.NUMERIC:T.push([C,{data:C.data,mode:r.ALPHANUMERIC,length:C.length},{data:C.data,mode:r.BYTE,length:C.length}]);break;case r.ALPHANUMERIC:T.push([C,{data:C.data,mode:r.BYTE,length:C.length}]);break;case r.KANJI:T.push([C,{data:C.data,mode:r.BYTE,length:l(C.data)}]);break;case r.BYTE:T.push([{data:C.data,mode:r.BYTE,length:l(C.data)}])}}return T}function M(B,T){const A={},C={start:{}};let S=["start"];for(let g=0;g<B.length;g++){const m=B[g],y=[];for(let p=0;p<m.length;p++){const v=m[p],w=""+g+p;y.push(w),A[w]={node:v,lastCount:0},C[w]={};for(let b=0;b<S.length;b++){const E=S[b];A[E]&&A[E].node.mode===v.mode?(C[E][w]=h(A[E].lastCount+v.length,v.mode)-h(A[E].lastCount,v.mode),A[E].lastCount+=v.length):(A[E]&&(A[E].lastCount=v.length),C[E][w]=h(v.length,v.mode)+4+r.getCharCountIndicator(v.mode,T))}}S=y}for(let g=0;g<S.length;g++)C[S[g]].end=0;return{map:C,table:A}}function R(B,T){let A;const C=r.getBestModeForData(B);if(A=r.from(T,C),A!==r.BYTE&&A.bit<C.bit)throw new Error('"'+B+'" cannot be encoded with mode '+r.toString(A)+`.
 Suggested mode is: `+r.toString(C));switch(A===r.KANJI&&!c.isKanjiModeEnabled()&&(A=r.BYTE),A){case r.NUMERIC:return new i(B);case r.ALPHANUMERIC:return new e(B);case r.KANJI:return new n(B);case r.BYTE:return new t(B)}}o.fromArray=function(T){return T.reduce(function(A,C){return typeof C=="string"?A.push(R(C,null)):C.data&&A.push(R(C.data,C.mode)),A},[])},o.fromString=function(T,A){const C=d(T,c.isKanjiModeEnabled()),S=k(C),g=M(S,A),m=s.find_path(g.map,"start","end"),y=[];for(let p=1;p<m.length-1;p++)y.push(g.table[m[p]].node);return o.fromArray(f(y))},o.rawSplit=function(T){return o.fromArray(d(T,c.isKanjiModeEnabled()))}})(lt)),lt}var jt;function ke(){if(jt)return X;jt=1;const o=D(),r=wt(),i=le(),e=de(),t=fe(),n=ge(),a=he(),c=ee(),s=ye(),l=be(),u=we(),d=_(),h=ve();function f(g,m){const y=g.size,p=n.getPositions(m);for(let v=0;v<p.length;v++){const w=p[v][0],b=p[v][1];for(let E=-1;E<=7;E++)if(!(w+E<=-1||y<=w+E))for(let P=-1;P<=7;P++)b+P<=-1||y<=b+P||(E>=0&&E<=6&&(P===0||P===6)||P>=0&&P<=6&&(E===0||E===6)||E>=2&&E<=4&&P>=2&&P<=4?g.set(w+E,b+P,!0,!0):g.set(w+E,b+P,!1,!0))}}function k(g){const m=g.size;for(let y=8;y<m-8;y++){const p=y%2===0;g.set(y,6,p,!0),g.set(6,y,p,!0)}}function M(g,m){const y=t.getPositions(m);for(let p=0;p<y.length;p++){const v=y[p][0],w=y[p][1];for(let b=-2;b<=2;b++)for(let E=-2;E<=2;E++)b===-2||b===2||E===-2||E===2||b===0&&E===0?g.set(v+b,w+E,!0,!0):g.set(v+b,w+E,!1,!0)}}function R(g,m){const y=g.size,p=l.getEncodedBits(m);let v,w,b;for(let E=0;E<18;E++)v=Math.floor(E/3),w=E%3+y-8-3,b=(p>>E&1)===1,g.set(v,w,b,!0),g.set(w,v,b,!0)}function B(g,m,y){const p=g.size,v=u.getEncodedBits(m,y);let w,b;for(w=0;w<15;w++)b=(v>>w&1)===1,w<6?g.set(w,8,b,!0):w<8?g.set(w+1,8,b,!0):g.set(p-15+w,8,b,!0),w<8?g.set(8,p-w-1,b,!0):w<9?g.set(8,15-w-1+1,b,!0):g.set(8,15-w-1,b,!0);g.set(p-8,8,1,!0)}function T(g,m){const y=g.size;let p=-1,v=y-1,w=7,b=0;for(let E=y-1;E>0;E-=2)for(E===6&&E--;;){for(let P=0;P<2;P++)if(!g.isReserved(v,E-P)){let L=!1;b<m.length&&(L=(m[b]>>>w&1)===1),g.set(v,E-P,L),w--,w===-1&&(b++,w=7)}if(v+=p,v<0||y<=v){v-=p,p=-p;break}}}function A(g,m,y){const p=new i;y.forEach(function(P){p.put(P.mode.bit,4),p.put(P.getLength(),d.getCharCountIndicator(P.mode,g)),P.write(p)});const v=o.getSymbolTotalCodewords(g),w=c.getTotalCodewordsCount(g,m),b=(v-w)*8;for(p.getLengthInBits()+4<=b&&p.put(0,4);p.getLengthInBits()%8!==0;)p.putBit(0);const E=(b-p.getLengthInBits())/8;for(let P=0;P<E;P++)p.put(P%2?17:236,8);return C(p,g,m)}function C(g,m,y){const p=o.getSymbolTotalCodewords(m),v=c.getTotalCodewordsCount(m,y),w=p-v,b=c.getBlocksCount(m,y),E=p%b,P=b-E,L=Math.floor(p/b),z=Math.floor(w/b),ie=z+1,Et=L-z,se=new s(Et);let j=0;const O=new Array(b),Ct=new Array(b);let Y=0;const ae=new Uint8Array(g.buffer);for(let U=0;U<b;U++){const G=U<P?z:ie;O[U]=ae.slice(j,j+G),Ct[U]=se.encode(O[U]),j+=G,Y=Math.max(Y,G)}const $=new Uint8Array(p);let Bt=0,x,N;for(x=0;x<Y;x++)for(N=0;N<b;N++)x<O[N].length&&($[Bt++]=O[N][x]);for(x=0;x<Et;x++)for(N=0;N<b;N++)$[Bt++]=Ct[N][x];return $}function S(g,m,y,p){let v;if(Array.isArray(g))v=h.fromArray(g);else if(typeof g=="string"){let L=m;if(!L){const z=h.rawSplit(g);L=l.getBestVersionForData(z,y)}v=h.fromString(g,L||40)}else throw new Error("Invalid data");const w=l.getBestVersionForData(v,y);if(!w)throw new Error("The amount of data is too big to be stored in a QR Code");if(!m)m=w;else if(m<w)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+w+`.
`);const b=A(m,y,v),E=o.getSymbolSize(m),P=new e(E);return f(P,m),k(P),M(P,m),B(P,y,0),m>=7&&R(P,m),T(P,b),isNaN(p)&&(p=a.getBestMask(P,B.bind(null,P,y))),a.applyMask(p,P),B(P,y,p),{modules:P,version:m,errorCorrectionLevel:y,maskPattern:p,segments:v}}return X.create=function(m,y){if(typeof m>"u"||m==="")throw new Error("No input text");let p=r.M,v,w;return typeof y<"u"&&(p=r.from(y.errorCorrectionLevel,r.M),v=l.from(y.version),w=a.from(y.maskPattern),y.toSJISFunc&&o.setToSJISFunction(y.toSJISFunc)),S(m,v,p,w)},X}var mt={},yt={},Yt;function oe(){return Yt||(Yt=1,(function(o){function r(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let e=i.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+i);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(n){return[n,n]}))),e.length===6&&e.push("F","F");const t=parseInt(e.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+e.slice(0,6).join("")}}o.getOptions=function(e){e||(e={}),e.color||(e.color={});const t=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,n=e.width&&e.width>=21?e.width:void 0,a=e.scale||4;return{width:n,scale:n?4:a,margin:t,color:{dark:r(e.color.dark||"#000000ff"),light:r(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}},o.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},o.getImageWidth=function(e,t){const n=o.getScale(e,t);return Math.floor((e+t.margin*2)*n)},o.qrToImageData=function(e,t,n){const a=t.modules.size,c=t.modules.data,s=o.getScale(a,n),l=Math.floor((a+n.margin*2)*s),u=n.margin*s,d=[n.color.light,n.color.dark];for(let h=0;h<l;h++)for(let f=0;f<l;f++){let k=(h*l+f)*4,M=n.color.light;if(h>=u&&f>=u&&h<l-u&&f<l-u){const R=Math.floor((h-u)/s),B=Math.floor((f-u)/s);M=d[c[R*a+B]?1:0]}e[k++]=M.r,e[k++]=M.g,e[k++]=M.b,e[k]=M.a}}})(yt)),yt}var $t;function Me(){return $t||($t=1,(function(o){const r=oe();function i(t,n,a){t.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=a,n.width=a,n.style.height=a+"px",n.style.width=a+"px"}function e(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}o.render=function(n,a,c){let s=c,l=a;typeof s>"u"&&(!a||!a.getContext)&&(s=a,a=void 0),a||(l=e()),s=r.getOptions(s);const u=r.getImageWidth(n.modules.size,s),d=l.getContext("2d"),h=d.createImageData(u,u);return r.qrToImageData(h.data,n,s),i(d,l,u),d.putImageData(h,0,0),l},o.renderToDataURL=function(n,a,c){let s=c;typeof s>"u"&&(!a||!a.getContext)&&(s=a,a=void 0),s||(s={});const l=o.render(n,a,s),u=s.type||"image/png",d=s.rendererOpts||{};return l.toDataURL(u,d.quality)}})(mt)),mt}var bt={},Gt;function Pe(){if(Gt)return bt;Gt=1;const o=oe();function r(t,n){const a=t.a/255,c=n+'="'+t.hex+'"';return a<1?c+" "+n+'-opacity="'+a.toFixed(2).slice(1)+'"':c}function i(t,n,a){let c=t+n;return typeof a<"u"&&(c+=" "+a),c}function e(t,n,a){let c="",s=0,l=!1,u=0;for(let d=0;d<t.length;d++){const h=Math.floor(d%n),f=Math.floor(d/n);!h&&!l&&(l=!0),t[d]?(u++,d>0&&h>0&&t[d-1]||(c+=l?i("M",h+a,.5+f+a):i("m",s,0),s=0,l=!1),h+1<n&&t[d+1]||(c+=i("h",u),u=0)):s++}return c}return bt.render=function(n,a,c){const s=o.getOptions(a),l=n.modules.size,u=n.modules.data,d=l+s.margin*2,h=s.color.light.a?"<path "+r(s.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",f="<path "+r(s.color.dark,"stroke")+' d="'+e(u,l,s.margin)+'"/>',k='viewBox="0 0 '+d+" "+d+'"',R='<svg xmlns="http://www.w3.org/2000/svg" '+(s.width?'width="'+s.width+'" height="'+s.width+'" ':"")+k+' shape-rendering="crispEdges">'+h+f+`</svg>
`;return typeof c=="function"&&c(null,R),R},bt}var Qt;function Te(){if(Qt)return F;Qt=1;const o=ue(),r=ke(),i=Me(),e=Pe();function t(n,a,c,s,l){const u=[].slice.call(arguments,1),d=u.length,h=typeof u[d-1]=="function";if(!h&&!o())throw new Error("Callback required as last argument");if(h){if(d<2)throw new Error("Too few arguments provided");d===2?(l=c,c=a,a=s=void 0):d===3&&(a.getContext&&typeof l>"u"?(l=s,s=void 0):(l=s,s=c,c=a,a=void 0))}else{if(d<1)throw new Error("Too few arguments provided");return d===1?(c=a,a=s=void 0):d===2&&!a.getContext&&(s=c,c=a,a=void 0),new Promise(function(f,k){try{const M=r.create(c,s);f(n(M,a,s))}catch(M){k(M)}})}try{const f=r.create(c,s);l(null,n(f,a,s))}catch(f){l(f)}}return F.create=r.create,F.toCanvas=t.bind(null,i.render),F.toDataURL=t.bind(null,i.renderToDataURL),F.toString=t.bind(null,function(n,a,c){return e.render(n,c)}),F}var Re=Te();const Ie=ce(Re);console.log("[ONE SPACE] Datadik 2FA Assistant active.");function J(o=!1){const r=document.getElementById("dlgPeran");if(!r)return!1;if(!o&&r.dataset.osUserClosed==="1")return!0;r.dataset.osCloseBound||(r.dataset.osCloseBound="1",r.querySelectorAll('.js-dialog-close, .dialog-close-button, [data-role="dialog-close"]').forEach(t=>{t.addEventListener("click",()=>{r.dataset.osUserClosed="1"})}));const i=window.getComputedStyle(r);return(r.style.visibility==="hidden"||i.visibility==="hidden"||r.style.display==="none"||i.display==="none"||r.hasAttribute("hidden")||o)&&(r.style.setProperty("visibility","visible","important"),(r.style.display==="none"||i.display==="none")&&r.style.setProperty("display","block","important"),r.style.setProperty("opacity","1","important"),r.style.setProperty("z-index","10000","important"),r.removeAttribute("hidden"),console.log("[ONE SPACE] #dlgPeran unhidden (visibility: visible !important).")),!0}function xe(o){const r="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",i=o.toUpperCase().replace(/=+$/,"").replace(/\s/g,"");let e=0,t=0;const n=[];for(const a of i){const c=r.indexOf(a);c!==-1&&(t=t<<5|c,e+=5,e>=8&&(e-=8,n.push(t>>e&255)))}return new Uint8Array(n)}async function Xt(o,r=6,i=30){const e=xe(o),t=Math.floor(Date.now()/1e3/i),n=new Uint8Array(8);let a=t;for(let d=7;d>=0;d--)n[d]=a&255,a=Math.floor(a/256);const c=await crypto.subtle.importKey("raw",e,{name:"HMAC",hash:{name:"SHA-1"}},!1,["sign"]),s=new Uint8Array(await crypto.subtle.sign("HMAC",c,n)),l=s[s.length-1]&15;return(((s[l]&127)<<24|(s[l+1]&255)<<16|(s[l+2]&255)<<8|s[l+3]&255)%Math.pow(10,r)).toString().padStart(r,"0")}function Ne(o=30){return o-Math.floor(Date.now()/1e3)%o}async function Le(o,r){const i=r.toUpperCase().replace(/\s/g,""),e=o?`${o} (Dapodik)`:"Dapodik Kemdikbud";typeof chrome<"u"&&chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["authenticator_accounts_v1"],t=>{const n=Array.isArray(t.authenticator_accounts_v1)?t.authenticator_accounts_v1:[];n.some(c=>c.secret.toUpperCase().replace(/\s/g,"")===i)||(n.push({id:Date.now().toString(36)+"-"+Math.random().toString(36).substring(2,8),name:e,issuer:"Dapodik",secret:i,algorithm:"SHA-1",digits:6,period:30,type:"TOTP"}),chrome.storage.local.set({authenticator_accounts_v1:n}),console.log("[ONE SPACE] Dapodik account saved to 2FA storage:",e))})}const qe="KRSWW3TPINSXEZDBOMXGG33N";let Wt=!1;async function V(o=!1){var l,u;if(Wt&&!o&&document.getElementById("onespace-datadik-container"))return;const r=document.documentElement.outerHTML,i=window.location.href;if(!(r.includes("verifikasi2fa")||i.includes("verifikasi2fa")||r.includes("Autentikasi Dua Langkah")||document.getElementById("dlgPeran")!==null||document.getElementById("totp_code")!==null||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i]')!==null||document.querySelector(".dialog-actions")!==null)&&!o)return;console.log("[ONE SPACE] 2FA screen detected on Datadik portal."),Wt=!0,J(o);let t=!1,n="",a="",c="";if(r.includes("verifikasi2fa")||i.includes("verifikasi2fa")){t=!0;try{const h=(r.includes("verifikasi2fa/")?r:i).split("verifikasi2fa/")[1];if(h){n=h.split("?")[0].split('"')[0].split("'")[0];const f=h.match(/a=([^"'&\s>]+)/);f&&(a=f[1])}}catch{}if(!a)if(r.includes("uri_extra"))try{a=((u=(l=r.split("let uri_extra")[1])==null?void 0:l.split("aid")[1])==null?void 0:u.split(/['"]/)[1])||"4031c604-124c-4057-8631-99e0152c4c70"}catch{a="4031c604-124c-4057-8631-99e0152c4c70"}else a="4031c604-124c-4057-8631-99e0152c4c70";if(a==="a279dc4c-00c0-4c01-867f-981bbaf28e88")try{const d=r.match(/let\s+uri_extra\s*=\s*['"]([^'"]+)['"]/);d&&(c=d[1])}catch{}}let s=null;if(n)try{const d=await fetch(`/pair2fa/${n}`,{credentials:"same-origin",headers:{Accept:"application/json, text/javascript, */*; q=0.01","X-Requested-With":"XMLHttpRequest"}});if(d.ok){const h=await d.text();try{s=JSON.parse(h)}catch{}}}catch(d){console.warn("[ONE SPACE] Failed fetching /pair2fa:",d)}if(!(s!=null&&s.paircode)){const d=(r.match(/skey\s*=\s*['"]([^'"]+)['"]/)||[])[1];d&&!d.includes("???")?s={uname:(s==null?void 0:s.uname)||"Dapodik",paircode:d}:s={uname:(s==null?void 0:s.uname)||"Dapodik",paircode:qe}}s&&s.paircode&&Le(s.uname,s.paircode),De(s,n,a,c,t)}async function De(o,r,i,e,t){var B,T,A,C;if(document.getElementById("onespace-datadik-container"))return;const n=document.createElement("div");n.id="onespace-datadik-container",document.body.appendChild(n);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);let c="";const s=(o==null?void 0:o.paircode)||"",l=(o==null?void 0:o.uname)||"Dapodik";if(s)try{const S=`otpauth://totp/${encodeURIComponent(l)}?secret=${encodeURIComponent(s)}&issuer=Dapodik`;c=await Ie.toDataURL(S,{width:180,margin:1,color:{dark:"#000000",light:"#ffffff"}})}catch(S){console.warn("[ONE SPACE] Error generating QR code:",S)}const u=document.createElement("div");u.className="os-modal-backdrop",u.style.display="none",u.innerHTML=`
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
          <span id="os-secret-text">${s||"Memuat..."}</span>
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
  `,document.body.appendChild(u);const d=()=>{u.style.display="flex"},h=()=>{u.style.display="none"};(B=u.querySelector("#os-close-btn"))==null||B.addEventListener("click",h),u.addEventListener("click",S=>{S.target===u&&h()}),(T=u.querySelector("#os-copy-secret"))==null||T.addEventListener("click",()=>{if(s){navigator.clipboard.writeText(s);const S=u.querySelector("#os-copy-secret");S&&(S.textContent="Tersalin!"),setTimeout(()=>{S&&(S.textContent="Salin")},2e3)}});const f=async()=>{if(s)try{const S=await Xt(s),g=Ne(),m=u.querySelector("#os-totp-code"),y=u.querySelector("#os-totp-timer");m&&(m.textContent=`${S.slice(0,3)} ${S.slice(3)}`),y&&(y.textContent=`(${g}s)`)}catch{}};setInterval(f,1e3),f();const k=async()=>{if(!s)return;const S=u.querySelector("#os-btn-submit-login");S&&(S.disabled=!0,S.innerHTML="<span>Sedang Masuk...</span>");try{const g=await Xt(s);if(t&&r){const p=new URLSearchParams;p.append("kdtfa",g);const w=await(await fetch(`/verifikasi2fa/${r}?a=${i}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-Requested-With":"XMLHttpRequest"},body:p.toString()})).text();let b;try{b=JSON.parse(w)}catch{b={}}if(b.redirect_uri){window.location.href=b.redirect_uri+e;return}}const m=document.getElementById("totp_code")||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i], input[name*="code" i]');m&&(m.value=g,m.dispatchEvent(new Event("input",{bubbles:!0})),m.dispatchEvent(new Event("change",{bubbles:!0})));const y=document.getElementsByClassName("btn btn-success mt-3 text-center")[0]||document.querySelector('button[type="submit"]');y&&y.click()}catch(g){console.error("[ONE SPACE] Error during auto-login:",g),S&&(S.disabled=!1,S.innerHTML="<span>Gagal Masuk. Coba Lagi</span>")}};(A=u.querySelector("#os-btn-submit-login"))==null||A.addEventListener("click",k),(C=u.querySelector("#os-btn-reveal-peran"))==null||C.addEventListener("click",()=>{J(!0),h()});const M=document.getElementsByClassName("dialog-actions")[0];if(M&&!document.getElementById("onespace-datadik-btn")){const S=document.createElement("button");S.id="onespace-datadik-btn",S.type="button",S.innerHTML=`
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Buka QR & Auto Login ONE SPACE</span>
    `,S.addEventListener("click",d),M.appendChild(S)}const R=document.createElement("button");R.id="onespace-floating-btn",R.type="button",R.innerHTML=`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
    <span>ONE SPACE: Auto Login Datadik</span>
  `,R.addEventListener("click",d),document.body.appendChild(R),document.getElementById("dlgPeran")||d()}typeof chrome<"u"&&chrome.runtime&&chrome.runtime.onMessage&&chrome.runtime.onMessage.addListener((o,r,i)=>(o==null?void 0:o.action)==="TRIGGER_DATADIK_2FA"?(V(!0).then(()=>{const e=J(!0);if(!e){const t=document.getElementById("onespace-floating-btn")||document.getElementById("onespace-datadik-btn");t&&t.click()}i({success:!0,message:e?"Dialog Peran Pengguna (#dlgPeran) ditampilkan!":"Datadik 2FA triggered"})}).catch(e=>{i({success:!1,error:e.message})}),!0):!1);let Zt=null;const te=new MutationObserver(()=>{J(),!document.getElementById("onespace-datadik-container")&&(clearTimeout(Zt),Zt=setTimeout(()=>{const o=document.documentElement.outerHTML;(o.includes("verifikasi2fa")||o.includes("Autentikasi Dua Langkah")||document.getElementById("dlgPeran")||document.querySelector(".dialog-actions")||document.getElementById("totp_code"))&&V()},400))});document.body?te.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style","hidden"]}):document.addEventListener("DOMContentLoaded",()=>{te.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style","hidden"]})});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>V()):V();
