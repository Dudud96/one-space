import{g as oe}from"./_commonjsHelpers-CqkleIqs.js";var F={},$,Ct;function ie(){return Ct||(Ct=1,$=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),$}var Q={},q={},Bt;function D(){if(Bt)return q;Bt=1;let r;const o=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return q.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17},q.getSymbolTotalCodewords=function(n){return o[n]},q.getBCHDigit=function(i){let n=0;for(;i!==0;)n++,i>>>=1;return n},q.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');r=n},q.isKanjiModeEnabled=function(){return typeof r<"u"},q.toSJIS=function(n){return r(n)},q}var G={},At;function yt(){return At||(At=1,(function(r){r.L={bit:1},r.M={bit:0},r.Q={bit:3},r.H={bit:2};function o(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return r.L;case"m":case"medium":return r.M;case"q":case"quartile":return r.Q;case"h":case"high":return r.H;default:throw new Error("Unknown EC Level: "+i)}}r.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},r.from=function(n,t){if(r.isValid(n))return n;try{return o(n)}catch{return t}}})(G)),G}var X,St;function se(){if(St)return X;St=1;function r(){this.buffer=[],this.length=0}return r.prototype={get:function(o){const i=Math.floor(o/8);return(this.buffer[i]>>>7-o%8&1)===1},put:function(o,i){for(let n=0;n<i;n++)this.putBit((o>>>i-n-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(o){const i=Math.floor(this.length/8);this.buffer.length<=i&&this.buffer.push(0),o&&(this.buffer[i]|=128>>>this.length%8),this.length++}},X=r,X}var W,Mt;function ae(){if(Mt)return W;Mt=1;function r(o){if(!o||o<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=o,this.data=new Uint8Array(o*o),this.reservedBit=new Uint8Array(o*o)}return r.prototype.set=function(o,i,n,t){const e=o*this.size+i;this.data[e]=n,t&&(this.reservedBit[e]=!0)},r.prototype.get=function(o,i){return this.data[o*this.size+i]},r.prototype.xor=function(o,i,n){this.data[o*this.size+i]^=n},r.prototype.isReserved=function(o,i){return this.reservedBit[o*this.size+i]},W=r,W}var Z={},Rt;function ce(){return Rt||(Rt=1,(function(r){const o=D().getSymbolSize;r.getRowColCoords=function(n){if(n===1)return[];const t=Math.floor(n/7)+2,e=o(n),s=e===145?26:Math.ceil((e-13)/(2*t-2))*2,c=[e-7];for(let a=1;a<t-1;a++)c[a]=c[a-1]-s;return c.push(6),c.reverse()},r.getPositions=function(n){const t=[],e=r.getRowColCoords(n),s=e.length;for(let c=0;c<s;c++)for(let a=0;a<s;a++)c===0&&a===0||c===0&&a===s-1||c===s-1&&a===0||t.push([e[c],e[a]]);return t}})(Z)),Z}var tt={},vt;function ue(){if(vt)return tt;vt=1;const r=D().getSymbolSize,o=7;return tt.getPositions=function(n){const t=r(n);return[[0,0],[t-o,0],[0,t-o]]},tt}var et={},Tt;function le(){return Tt||(Tt=1,(function(r){r.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const o={N1:3,N2:3,N3:40,N4:10};r.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7},r.from=function(t){return r.isValid(t)?parseInt(t,10):void 0},r.getPenaltyN1=function(t){const e=t.size;let s=0,c=0,a=0,l=null,u=null;for(let p=0;p<e;p++){c=a=0,l=u=null;for(let w=0;w<e;w++){let g=t.get(p,w);g===l?c++:(c>=5&&(s+=o.N1+(c-5)),l=g,c=1),g=t.get(w,p),g===u?a++:(a>=5&&(s+=o.N1+(a-5)),u=g,a=1)}c>=5&&(s+=o.N1+(c-5)),a>=5&&(s+=o.N1+(a-5))}return s},r.getPenaltyN2=function(t){const e=t.size;let s=0;for(let c=0;c<e-1;c++)for(let a=0;a<e-1;a++){const l=t.get(c,a)+t.get(c,a+1)+t.get(c+1,a)+t.get(c+1,a+1);(l===4||l===0)&&s++}return s*o.N2},r.getPenaltyN3=function(t){const e=t.size;let s=0,c=0,a=0;for(let l=0;l<e;l++){c=a=0;for(let u=0;u<e;u++)c=c<<1&2047|t.get(l,u),u>=10&&(c===1488||c===93)&&s++,a=a<<1&2047|t.get(u,l),u>=10&&(a===1488||a===93)&&s++}return s*o.N3},r.getPenaltyN4=function(t){let e=0;const s=t.data.length;for(let a=0;a<s;a++)e+=t.data[a];return Math.abs(Math.ceil(e*100/s/5)-10)*o.N4};function i(n,t,e){switch(n){case r.Patterns.PATTERN000:return(t+e)%2===0;case r.Patterns.PATTERN001:return t%2===0;case r.Patterns.PATTERN010:return e%3===0;case r.Patterns.PATTERN011:return(t+e)%3===0;case r.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case r.Patterns.PATTERN101:return t*e%2+t*e%3===0;case r.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case r.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}r.applyMask=function(t,e){const s=e.size;for(let c=0;c<s;c++)for(let a=0;a<s;a++)e.isReserved(a,c)||e.xor(a,c,i(t,a,c))},r.getBestMask=function(t,e){const s=Object.keys(r.Patterns).length;let c=0,a=1/0;for(let l=0;l<s;l++){e(l),r.applyMask(l,t);const u=r.getPenaltyN1(t)+r.getPenaltyN2(t)+r.getPenaltyN3(t)+r.getPenaltyN4(t);r.applyMask(l,t),u<a&&(a=u,c=l)}return c}})(et)),et}var K={},xt;function Xt(){if(xt)return K;xt=1;const r=yt(),o=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],i=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return K.getBlocksCount=function(t,e){switch(e){case r.L:return o[(t-1)*4+0];case r.M:return o[(t-1)*4+1];case r.Q:return o[(t-1)*4+2];case r.H:return o[(t-1)*4+3];default:return}},K.getTotalCodewordsCount=function(t,e){switch(e){case r.L:return i[(t-1)*4+0];case r.M:return i[(t-1)*4+1];case r.Q:return i[(t-1)*4+2];case r.H:return i[(t-1)*4+3];default:return}},K}var nt={},H={},Nt;function de(){if(Nt)return H;Nt=1;const r=new Uint8Array(512),o=new Uint8Array(256);return(function(){let n=1;for(let t=0;t<255;t++)r[t]=n,o[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)r[t]=r[t-255]})(),H.log=function(n){if(n<1)throw new Error("log("+n+")");return o[n]},H.exp=function(n){return r[n]},H.mul=function(n,t){return n===0||t===0?0:r[o[n]+o[t]]},H}var kt;function fe(){return kt||(kt=1,(function(r){const o=de();r.mul=function(n,t){const e=new Uint8Array(n.length+t.length-1);for(let s=0;s<n.length;s++)for(let c=0;c<t.length;c++)e[s+c]^=o.mul(n[s],t[c]);return e},r.mod=function(n,t){let e=new Uint8Array(n);for(;e.length-t.length>=0;){const s=e[0];for(let a=0;a<t.length;a++)e[a]^=o.mul(t[a],s);let c=0;for(;c<e.length&&e[c]===0;)c++;e=e.slice(c)}return e},r.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let e=0;e<n;e++)t=r.mul(t,new Uint8Array([1,o.exp(e)]));return t}})(nt)),nt}var rt,It;function ge(){if(It)return rt;It=1;const r=fe();function o(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}return o.prototype.initialize=function(n){this.degree=n,this.genPoly=r.generateECPolynomial(this.degree)},o.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(n.length+this.degree);t.set(n);const e=r.mod(t,this.genPoly),s=this.degree-e.length;if(s>0){const c=new Uint8Array(this.degree);return c.set(e,s),c}return e},rt=o,rt}var ot={},it={},st={},Pt;function Wt(){return Pt||(Pt=1,st.isValid=function(o){return!isNaN(o)&&o>=1&&o<=40}),st}var k={},Lt;function Zt(){if(Lt)return k;Lt=1;const r="[0-9]+",o="[A-Z $%*+\\-./:]+";let i="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";i=i.replace(/u/g,"\\u");const n="(?:(?![A-Z0-9 $%*+\\-./:]|"+i+`)(?:.|[\r
]))+`;k.KANJI=new RegExp(i,"g"),k.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),k.BYTE=new RegExp(n,"g"),k.NUMERIC=new RegExp(r,"g"),k.ALPHANUMERIC=new RegExp(o,"g");const t=new RegExp("^"+i+"$"),e=new RegExp("^"+r+"$"),s=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return k.testKanji=function(a){return t.test(a)},k.testNumeric=function(a){return e.test(a)},k.testAlphanumeric=function(a){return s.test(a)},k}var qt;function U(){return qt||(qt=1,(function(r){const o=Wt(),i=Zt();r.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},r.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},r.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},r.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},r.MIXED={bit:-1},r.getCharCountIndicator=function(e,s){if(!e.ccBits)throw new Error("Invalid mode: "+e);if(!o.isValid(s))throw new Error("Invalid version: "+s);return s>=1&&s<10?e.ccBits[0]:s<27?e.ccBits[1]:e.ccBits[2]},r.getBestModeForData=function(e){return i.testNumeric(e)?r.NUMERIC:i.testAlphanumeric(e)?r.ALPHANUMERIC:i.testKanji(e)?r.KANJI:r.BYTE},r.toString=function(e){if(e&&e.id)return e.id;throw new Error("Invalid mode")},r.isValid=function(e){return e&&e.bit&&e.ccBits};function n(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return r.NUMERIC;case"alphanumeric":return r.ALPHANUMERIC;case"kanji":return r.KANJI;case"byte":return r.BYTE;default:throw new Error("Unknown mode: "+t)}}r.from=function(e,s){if(r.isValid(e))return e;try{return n(e)}catch{return s}}})(it)),it}var Dt;function he(){return Dt||(Dt=1,(function(r){const o=D(),i=Xt(),n=yt(),t=U(),e=Wt(),s=7973,c=o.getBCHDigit(s);function a(w,g,M){for(let R=1;R<=40;R++)if(g<=r.getCapacity(R,M,w))return R}function l(w,g){return t.getCharCountIndicator(w,g)+4}function u(w,g){let M=0;return w.forEach(function(R){const x=l(R.mode,g);M+=x+R.getBitsLength()}),M}function p(w,g){for(let M=1;M<=40;M++)if(u(w,M)<=r.getCapacity(M,g,t.MIXED))return M}r.from=function(g,M){return e.isValid(g)?parseInt(g,10):M},r.getCapacity=function(g,M,R){if(!e.isValid(g))throw new Error("Invalid QR Code version");typeof R>"u"&&(R=t.BYTE);const x=o.getSymbolTotalCodewords(g),A=i.getTotalCodewordsCount(g,M),T=(x-A)*8;if(R===t.MIXED)return T;const S=T-l(R,g);switch(R){case t.NUMERIC:return Math.floor(S/10*3);case t.ALPHANUMERIC:return Math.floor(S/11*2);case t.KANJI:return Math.floor(S/13);case t.BYTE:default:return Math.floor(S/8)}},r.getBestVersionForData=function(g,M){let R;const x=n.from(M,n.M);if(Array.isArray(g)){if(g.length>1)return p(g,x);if(g.length===0)return 1;R=g[0]}else R=g;return a(R.mode,R.getLength(),x)},r.getEncodedBits=function(g){if(!e.isValid(g)||g<7)throw new Error("Invalid QR Code version");let M=g<<12;for(;o.getBCHDigit(M)-c>=0;)M^=s<<o.getBCHDigit(M)-c;return g<<12|M}})(ot)),ot}var at={},Ut;function pe(){if(Ut)return at;Ut=1;const r=D(),o=1335,i=21522,n=r.getBCHDigit(o);return at.getEncodedBits=function(e,s){const c=e.bit<<3|s;let a=c<<10;for(;r.getBCHDigit(a)-n>=0;)a^=o<<r.getBCHDigit(a)-n;return(c<<10|a)^i},at}var ct={},ut,_t;function me(){if(_t)return ut;_t=1;const r=U();function o(i){this.mode=r.NUMERIC,this.data=i.toString()}return o.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)},o.prototype.getLength=function(){return this.data.length},o.prototype.getBitsLength=function(){return o.getBitsLength(this.data.length)},o.prototype.write=function(n){let t,e,s;for(t=0;t+3<=this.data.length;t+=3)e=this.data.substr(t,3),s=parseInt(e,10),n.put(s,10);const c=this.data.length-t;c>0&&(e=this.data.substr(t),s=parseInt(e,10),n.put(s,c*3+1))},ut=o,ut}var lt,Ft;function ye(){if(Ft)return lt;Ft=1;const r=U(),o=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function i(n){this.mode=r.ALPHANUMERIC,this.data=n}return i.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let s=o.indexOf(this.data[e])*45;s+=o.indexOf(this.data[e+1]),t.put(s,11)}this.data.length%2&&t.put(o.indexOf(this.data[e]),6)},lt=i,lt}var dt,zt;function we(){if(zt)return dt;zt=1;const r=U();function o(i){this.mode=r.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}return o.getBitsLength=function(n){return n*8},o.prototype.getLength=function(){return this.data.length},o.prototype.getBitsLength=function(){return o.getBitsLength(this.data.length)},o.prototype.write=function(i){for(let n=0,t=this.data.length;n<t;n++)i.put(this.data[n],8)},dt=o,dt}var ft,Ht;function be(){if(Ht)return ft;Ht=1;const r=U(),o=D();function i(n){this.mode=r.KANJI,this.data=n}return i.getBitsLength=function(t){return t*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(n){let t;for(t=0;t<this.data.length;t++){let e=o.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),n.put(e,13)}},ft=i,ft}var gt={exports:{}},Ot;function Ee(){return Ot||(Ot=1,(function(r){var o={single_source_shortest_paths:function(i,n,t){var e={},s={};s[n]=0;var c=o.PriorityQueue.make();c.push(n,0);for(var a,l,u,p,w,g,M,R,x;!c.empty();){a=c.pop(),l=a.value,p=a.cost,w=i[l]||{};for(u in w)w.hasOwnProperty(u)&&(g=w[u],M=p+g,R=s[u],x=typeof s[u]>"u",(x||R>M)&&(s[u]=M,c.push(u,M),e[u]=l))}if(typeof t<"u"&&typeof s[t]>"u"){var A=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(A)}return e},extract_shortest_path_from_predecessor_list:function(i,n){for(var t=[],e=n;e;)t.push(e),i[e],e=i[e];return t.reverse(),t},find_path:function(i,n,t){var e=o.single_source_shortest_paths(i,n,t);return o.extract_shortest_path_from_predecessor_list(e,t)},PriorityQueue:{make:function(i){var n=o.PriorityQueue,t={},e;i=i||{};for(e in n)n.hasOwnProperty(e)&&(t[e]=n[e]);return t.queue=[],t.sorter=i.sorter||n.default_sorter,t},default_sorter:function(i,n){return i.cost-n.cost},push:function(i,n){var t={value:i,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};r.exports=o})(gt)),gt.exports}var Kt;function Ce(){return Kt||(Kt=1,(function(r){const o=U(),i=me(),n=ye(),t=we(),e=be(),s=Zt(),c=D(),a=Ee();function l(A){return unescape(encodeURIComponent(A)).length}function u(A,T,S){const d=[];let N;for(;(N=A.exec(S))!==null;)d.push({data:N[0],index:N.index,mode:T,length:N[0].length});return d}function p(A){const T=u(s.NUMERIC,o.NUMERIC,A),S=u(s.ALPHANUMERIC,o.ALPHANUMERIC,A);let d,N;return c.isKanjiModeEnabled()?(d=u(s.BYTE,o.BYTE,A),N=u(s.KANJI,o.KANJI,A)):(d=u(s.BYTE_KANJI,o.BYTE,A),N=[]),T.concat(S,d,N).sort(function(y,b){return y.index-b.index}).map(function(y){return{data:y.data,mode:y.mode,length:y.length}})}function w(A,T){switch(T){case o.NUMERIC:return i.getBitsLength(A);case o.ALPHANUMERIC:return n.getBitsLength(A);case o.KANJI:return e.getBitsLength(A);case o.BYTE:return t.getBitsLength(A)}}function g(A){return A.reduce(function(T,S){const d=T.length-1>=0?T[T.length-1]:null;return d&&d.mode===S.mode?(T[T.length-1].data+=S.data,T):(T.push(S),T)},[])}function M(A){const T=[];for(let S=0;S<A.length;S++){const d=A[S];switch(d.mode){case o.NUMERIC:T.push([d,{data:d.data,mode:o.ALPHANUMERIC,length:d.length},{data:d.data,mode:o.BYTE,length:d.length}]);break;case o.ALPHANUMERIC:T.push([d,{data:d.data,mode:o.BYTE,length:d.length}]);break;case o.KANJI:T.push([d,{data:d.data,mode:o.BYTE,length:l(d.data)}]);break;case o.BYTE:T.push([{data:d.data,mode:o.BYTE,length:l(d.data)}])}}return T}function R(A,T){const S={},d={start:{}};let N=["start"];for(let f=0;f<A.length;f++){const y=A[f],b=[];for(let h=0;h<y.length;h++){const B=y[h],m=""+f+h;b.push(m),S[m]={node:B,lastCount:0},d[m]={};for(let C=0;C<N.length;C++){const E=N[C];S[E]&&S[E].node.mode===B.mode?(d[E][m]=w(S[E].lastCount+B.length,B.mode)-w(S[E].lastCount,B.mode),S[E].lastCount+=B.length):(S[E]&&(S[E].lastCount=B.length),d[E][m]=w(B.length,B.mode)+4+o.getCharCountIndicator(B.mode,T))}}N=b}for(let f=0;f<N.length;f++)d[N[f]].end=0;return{map:d,table:S}}function x(A,T){let S;const d=o.getBestModeForData(A);if(S=o.from(T,d),S!==o.BYTE&&S.bit<d.bit)throw new Error('"'+A+'" cannot be encoded with mode '+o.toString(S)+`.
 Suggested mode is: `+o.toString(d));switch(S===o.KANJI&&!c.isKanjiModeEnabled()&&(S=o.BYTE),S){case o.NUMERIC:return new i(A);case o.ALPHANUMERIC:return new n(A);case o.KANJI:return new e(A);case o.BYTE:return new t(A)}}r.fromArray=function(T){return T.reduce(function(S,d){return typeof d=="string"?S.push(x(d,null)):d.data&&S.push(x(d.data,d.mode)),S},[])},r.fromString=function(T,S){const d=p(T,c.isKanjiModeEnabled()),N=M(d),f=R(N,S),y=a.find_path(f.map,"start","end"),b=[];for(let h=1;h<y.length-1;h++)b.push(f.table[y[h]].node);return r.fromArray(g(b))},r.rawSplit=function(T){return r.fromArray(p(T,c.isKanjiModeEnabled()))}})(ct)),ct}var Vt;function Be(){if(Vt)return Q;Vt=1;const r=D(),o=yt(),i=se(),n=ae(),t=ce(),e=ue(),s=le(),c=Xt(),a=ge(),l=he(),u=pe(),p=U(),w=Ce();function g(f,y){const b=f.size,h=e.getPositions(y);for(let B=0;B<h.length;B++){const m=h[B][0],C=h[B][1];for(let E=-1;E<=7;E++)if(!(m+E<=-1||b<=m+E))for(let v=-1;v<=7;v++)C+v<=-1||b<=C+v||(E>=0&&E<=6&&(v===0||v===6)||v>=0&&v<=6&&(E===0||E===6)||E>=2&&E<=4&&v>=2&&v<=4?f.set(m+E,C+v,!0,!0):f.set(m+E,C+v,!1,!0))}}function M(f){const y=f.size;for(let b=8;b<y-8;b++){const h=b%2===0;f.set(b,6,h,!0),f.set(6,b,h,!0)}}function R(f,y){const b=t.getPositions(y);for(let h=0;h<b.length;h++){const B=b[h][0],m=b[h][1];for(let C=-2;C<=2;C++)for(let E=-2;E<=2;E++)C===-2||C===2||E===-2||E===2||C===0&&E===0?f.set(B+C,m+E,!0,!0):f.set(B+C,m+E,!1,!0)}}function x(f,y){const b=f.size,h=l.getEncodedBits(y);let B,m,C;for(let E=0;E<18;E++)B=Math.floor(E/3),m=E%3+b-8-3,C=(h>>E&1)===1,f.set(B,m,C,!0),f.set(m,B,C,!0)}function A(f,y,b){const h=f.size,B=u.getEncodedBits(y,b);let m,C;for(m=0;m<15;m++)C=(B>>m&1)===1,m<6?f.set(m,8,C,!0):m<8?f.set(m+1,8,C,!0):f.set(h-15+m,8,C,!0),m<8?f.set(8,h-m-1,C,!0):m<9?f.set(8,15-m-1+1,C,!0):f.set(8,15-m-1,C,!0);f.set(h-8,8,1,!0)}function T(f,y){const b=f.size;let h=-1,B=b-1,m=7,C=0;for(let E=b-1;E>0;E-=2)for(E===6&&E--;;){for(let v=0;v<2;v++)if(!f.isReserved(B,E-v)){let L=!1;C<y.length&&(L=(y[C]>>>m&1)===1),f.set(B,E-v,L),m--,m===-1&&(C++,m=7)}if(B+=h,B<0||b<=B){B-=h,h=-h;break}}}function S(f,y,b){const h=new i;b.forEach(function(v){h.put(v.mode.bit,4),h.put(v.getLength(),p.getCharCountIndicator(v.mode,f)),v.write(h)});const B=r.getSymbolTotalCodewords(f),m=c.getTotalCodewordsCount(f,y),C=(B-m)*8;for(h.getLengthInBits()+4<=C&&h.put(0,4);h.getLengthInBits()%8!==0;)h.putBit(0);const E=(C-h.getLengthInBits())/8;for(let v=0;v<E;v++)h.put(v%2?17:236,8);return d(h,f,y)}function d(f,y,b){const h=r.getSymbolTotalCodewords(y),B=c.getTotalCodewordsCount(y,b),m=h-B,C=c.getBlocksCount(y,b),E=h%C,v=C-E,L=Math.floor(h/C),z=Math.floor(m/C),ee=z+1,wt=L-z,ne=new a(wt);let V=0;const O=new Array(C),bt=new Array(C);let J=0;const re=new Uint8Array(f.buffer);for(let _=0;_<C;_++){const Y=_<v?z:ee;O[_]=re.slice(V,V+Y),bt[_]=ne.encode(O[_]),V+=Y,J=Math.max(J,Y)}const j=new Uint8Array(h);let Et=0,I,P;for(I=0;I<J;I++)for(P=0;P<C;P++)I<O[P].length&&(j[Et++]=O[P][I]);for(I=0;I<wt;I++)for(P=0;P<C;P++)j[Et++]=bt[P][I];return j}function N(f,y,b,h){let B;if(Array.isArray(f))B=w.fromArray(f);else if(typeof f=="string"){let L=y;if(!L){const z=w.rawSplit(f);L=l.getBestVersionForData(z,b)}B=w.fromString(f,L||40)}else throw new Error("Invalid data");const m=l.getBestVersionForData(B,b);if(!m)throw new Error("The amount of data is too big to be stored in a QR Code");if(!y)y=m;else if(y<m)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+m+`.
`);const C=S(y,b,B),E=r.getSymbolSize(y),v=new n(E);return g(v,y),M(v),R(v,y),A(v,b,0),y>=7&&x(v,y),T(v,C),isNaN(h)&&(h=s.getBestMask(v,A.bind(null,v,b))),s.applyMask(h,v),A(v,b,h),{modules:v,version:y,errorCorrectionLevel:b,maskPattern:h,segments:B}}return Q.create=function(y,b){if(typeof y>"u"||y==="")throw new Error("No input text");let h=o.M,B,m;return typeof b<"u"&&(h=o.from(b.errorCorrectionLevel,o.M),B=l.from(b.version),m=s.from(b.maskPattern),b.toSJISFunc&&r.setToSJISFunction(b.toSJISFunc)),N(y,B,h,m)},Q}var ht={},pt={},Jt;function te(){return Jt||(Jt=1,(function(r){function o(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let n=i.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+i);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(e){return[e,e]}))),n.length===6&&n.push("F","F");const t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}r.getOptions=function(n){n||(n={}),n.color||(n.color={});const t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,e=n.width&&n.width>=21?n.width:void 0,s=n.scale||4;return{width:e,scale:e?4:s,margin:t,color:{dark:o(n.color.dark||"#000000ff"),light:o(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},r.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale},r.getImageWidth=function(n,t){const e=r.getScale(n,t);return Math.floor((n+t.margin*2)*e)},r.qrToImageData=function(n,t,e){const s=t.modules.size,c=t.modules.data,a=r.getScale(s,e),l=Math.floor((s+e.margin*2)*a),u=e.margin*a,p=[e.color.light,e.color.dark];for(let w=0;w<l;w++)for(let g=0;g<l;g++){let M=(w*l+g)*4,R=e.color.light;if(w>=u&&g>=u&&w<l-u&&g<l-u){const x=Math.floor((w-u)/a),A=Math.floor((g-u)/a);R=p[c[x*s+A]?1:0]}n[M++]=R.r,n[M++]=R.g,n[M++]=R.b,n[M]=R.a}}})(pt)),pt}var jt;function Ae(){return jt||(jt=1,(function(r){const o=te();function i(t,e,s){t.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=s,e.width=s,e.style.height=s+"px",e.style.width=s+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}r.render=function(e,s,c){let a=c,l=s;typeof a>"u"&&(!s||!s.getContext)&&(a=s,s=void 0),s||(l=n()),a=o.getOptions(a);const u=o.getImageWidth(e.modules.size,a),p=l.getContext("2d"),w=p.createImageData(u,u);return o.qrToImageData(w.data,e,a),i(p,l,u),p.putImageData(w,0,0),l},r.renderToDataURL=function(e,s,c){let a=c;typeof a>"u"&&(!s||!s.getContext)&&(a=s,s=void 0),a||(a={});const l=r.render(e,s,a),u=a.type||"image/png",p=a.rendererOpts||{};return l.toDataURL(u,p.quality)}})(ht)),ht}var mt={},Yt;function Se(){if(Yt)return mt;Yt=1;const r=te();function o(t,e){const s=t.a/255,c=e+'="'+t.hex+'"';return s<1?c+" "+e+'-opacity="'+s.toFixed(2).slice(1)+'"':c}function i(t,e,s){let c=t+e;return typeof s<"u"&&(c+=" "+s),c}function n(t,e,s){let c="",a=0,l=!1,u=0;for(let p=0;p<t.length;p++){const w=Math.floor(p%e),g=Math.floor(p/e);!w&&!l&&(l=!0),t[p]?(u++,p>0&&w>0&&t[p-1]||(c+=l?i("M",w+s,.5+g+s):i("m",a,0),a=0,l=!1),w+1<e&&t[p+1]||(c+=i("h",u),u=0)):a++}return c}return mt.render=function(e,s,c){const a=r.getOptions(s),l=e.modules.size,u=e.modules.data,p=l+a.margin*2,w=a.color.light.a?"<path "+o(a.color.light,"fill")+' d="M0 0h'+p+"v"+p+'H0z"/>':"",g="<path "+o(a.color.dark,"stroke")+' d="'+n(u,l,a.margin)+'"/>',M='viewBox="0 0 '+p+" "+p+'"',x='<svg xmlns="http://www.w3.org/2000/svg" '+(a.width?'width="'+a.width+'" height="'+a.width+'" ':"")+M+' shape-rendering="crispEdges">'+w+g+`</svg>
`;return typeof c=="function"&&c(null,x),x},mt}var $t;function Me(){if($t)return F;$t=1;const r=ie(),o=Be(),i=Ae(),n=Se();function t(e,s,c,a,l){const u=[].slice.call(arguments,1),p=u.length,w=typeof u[p-1]=="function";if(!w&&!r())throw new Error("Callback required as last argument");if(w){if(p<2)throw new Error("Too few arguments provided");p===2?(l=c,c=s,s=a=void 0):p===3&&(s.getContext&&typeof l>"u"?(l=a,a=void 0):(l=a,a=c,c=s,s=void 0))}else{if(p<1)throw new Error("Too few arguments provided");return p===1?(c=s,s=a=void 0):p===2&&!s.getContext&&(a=c,c=s,s=void 0),new Promise(function(g,M){try{const R=o.create(c,a);g(e(R,s,a))}catch(R){M(R)}})}try{const g=o.create(c,a);l(null,e(g,s,a))}catch(g){l(g)}}return F.create=o.create,F.toCanvas=t.bind(null,i.render),F.toDataURL=t.bind(null,i.renderToDataURL),F.toString=t.bind(null,function(e,s,c){return n.render(e,c)}),F}var Re=Me();const ve=oe(Re);console.log("[ONE SPACE] Datadik 2FA Assistant active.");function Te(r){const o="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",i=r.toUpperCase().replace(/=+$/,"").replace(/\s/g,"");let n=0,t=0;const e=[];for(const s of i){const c=o.indexOf(s);c!==-1&&(t=t<<5|c,n+=5,n>=8&&(n-=8,e.push(t>>n&255)))}return new Uint8Array(e)}async function Qt(r,o=6,i=30){const n=Te(r),t=Math.floor(Date.now()/1e3/i),e=new Uint8Array(8);let s=t;for(let p=7;p>=0;p--)e[p]=s&255,s=Math.floor(s/256);const c=await crypto.subtle.importKey("raw",n,{name:"HMAC",hash:{name:"SHA-1"}},!1,["sign"]),a=new Uint8Array(await crypto.subtle.sign("HMAC",c,e)),l=a[a.length-1]&15;return(((a[l]&127)<<24|(a[l+1]&255)<<16|(a[l+2]&255)<<8|a[l+3]&255)%Math.pow(10,o)).toString().padStart(o,"0")}function xe(r=30){return r-Math.floor(Date.now()/1e3)%r}async function Ne(r,o){const i=o.toUpperCase().replace(/\s/g,""),n=r?`${r} (Dapodik)`:"Dapodik Kemdikbud";typeof chrome<"u"&&chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["authenticator_accounts_v1"],t=>{const e=Array.isArray(t.authenticator_accounts_v1)?t.authenticator_accounts_v1:[];e.some(c=>c.secret.toUpperCase().replace(/\s/g,"")===i)||(e.push({id:Date.now().toString(36)+"-"+Math.random().toString(36).substring(2,8),name:n,issuer:"Dapodik",secret:i,algorithm:"SHA-1",digits:6,period:30,type:"TOTP"}),chrome.storage.local.set({authenticator_accounts_v1:e}),console.log("[ONE SPACE] Dapodik account saved to 2FA storage:",n))})}async function Gt(){var a,l;const r=document.documentElement.outerHTML,o=window.location.href;if(!(r.includes("verifikasi2fa")||o.includes("verifikasi2fa")||document.getElementById("totp_code")!==null))return;console.log("[ONE SPACE] 2FA screen detected on Datadik portal.");let n=!1,t="",e="",s="";if(r.includes("verifikasi2fa")){n=!0;try{const u=r.split("verifikasi2fa/")[1];if(u){t=u.split("?")[0];const p=u.match(/a=([^"'&\s>]+)/);p&&(e=p[1])}}catch{}if(!e)if(r.includes("uri_extra"))try{e=((l=(a=r.split("let uri_extra")[1])==null?void 0:a.split("aid")[1])==null?void 0:l.split(/['"]/)[1])||"4031c604-124c-4057-8631-99e0152c4c70"}catch{e="4031c604-124c-4057-8631-99e0152c4c70"}else e="4031c604-124c-4057-8631-99e0152c4c70";if(e==="a279dc4c-00c0-4c01-867f-981bbaf28e88")try{const u=r.match(/let\s+uri_extra\s*=\s*['"]([^'"]+)['"]/);u&&(s=u[1])}catch{}}let c=null;if(t)try{const u=await fetch(`/pair2fa/${t}`,{headers:{Accept:"application/json","X-Requested-With":"XMLHttpRequest"}});u.ok&&(c=await u.json())}catch(u){console.warn("[ONE SPACE] Failed fetching /pair2fa:",u)}c&&c.paircode&&Ne(c.uname,c.paircode),ke(c,t,e,s,n)}async function ke(r,o,i,n,t){var A,T,S;if(document.getElementById("onespace-datadik-container"))return;const e=document.createElement("div");e.id="onespace-datadik-container";const s=document.createElement("style");s.textContent=`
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
  `,document.head.appendChild(s);let c="";const a=(r==null?void 0:r.paircode)||"",l=(r==null?void 0:r.uname)||"Dapodik";if(a)try{const d=`otpauth://totp/${encodeURIComponent(l)}?secret=${encodeURIComponent(a)}&issuer=Dapodik`;c=await ve.toDataURL(d,{width:180,margin:1,color:{dark:"#000000",light:"#ffffff"}})}catch(d){console.warn("[ONE SPACE] Error generating QR code:",d)}const u=document.createElement("div");u.className="os-modal-backdrop",u.style.display="none",u.innerHTML=`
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
          <span id="os-secret-text">${a||"Memuat..."}</span>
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
  `,document.body.appendChild(u);const p=()=>{u.style.display="flex"},w=()=>{u.style.display="none"};(A=u.querySelector("#os-close-btn"))==null||A.addEventListener("click",w),u.addEventListener("click",d=>{d.target===u&&w()}),(T=u.querySelector("#os-copy-secret"))==null||T.addEventListener("click",()=>{if(a){navigator.clipboard.writeText(a);const d=u.querySelector("#os-copy-secret");d&&(d.textContent="Tersalin!"),setTimeout(()=>{d&&(d.textContent="Salin")},2e3)}});const g=async()=>{if(a)try{const d=await Qt(a),N=xe(),f=u.querySelector("#os-totp-code"),y=u.querySelector("#os-totp-timer");f&&(f.textContent=`${d.slice(0,3)} ${d.slice(3)}`),y&&(y.textContent=`(${N}s)`)}catch{}};setInterval(g,1e3),g();const M=async()=>{if(!a)return;const d=u.querySelector("#os-btn-submit-login");d&&(d.disabled=!0,d.innerHTML="<span>Sedang Masuk...</span>");try{const N=await Qt(a);if(t&&o){const b=new URLSearchParams;b.append("kdtfa",N);const B=await(await fetch(`/verifikasi2fa/${o}?a=${i}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-Requested-With":"XMLHttpRequest"},body:b.toString()})).text();let m;try{m=JSON.parse(B)}catch{m={}}if(m.redirect_uri){window.location.href=m.redirect_uri+n;return}}const f=document.getElementById("totp_code")||document.querySelector('input[name*="totp" i], input[name*="kdtfa" i], input[name*="code" i]');f&&(f.value=N,f.dispatchEvent(new Event("input",{bubbles:!0})),f.dispatchEvent(new Event("change",{bubbles:!0})));const y=document.getElementsByClassName("btn btn-success mt-3 text-center")[0]||document.querySelector('button[type="submit"]');y&&y.click()}catch(N){console.error("[ONE SPACE] Error during auto-login:",N),d&&(d.disabled=!1,d.innerHTML="<span>Gagal Masuk. Coba Lagi</span>")}};(S=u.querySelector("#os-btn-submit-login"))==null||S.addEventListener("click",M);const R=document.getElementsByClassName("dialog-actions")[0];if(R){const d=document.createElement("button");d.id="onespace-datadik-btn",d.type="button",d.innerHTML=`
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Buka QR & Auto Login ONE SPACE</span>
    `,d.addEventListener("click",p),R.appendChild(d)}const x=document.createElement("button");x.id="onespace-floating-btn",x.type="button",x.innerHTML=`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
    <span>ONE SPACE: Auto Login Datadik</span>
  `,x.addEventListener("click",p),document.body.appendChild(x),p()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Gt):Gt();
