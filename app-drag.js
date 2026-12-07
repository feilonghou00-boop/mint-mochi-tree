var m2=Object.defineProperty;var g2=(t,e)=>()=>(t&&(e=t(t=0)),e);var x2=(t,e)=>{for(var n in e)m2(t,n,{get:e[n],enumerable:!0})};var $_={};x2($_,{DrawingUtils:()=>zn,FaceDetector:()=>gi,FaceLandmarker:()=>Gt,FilesetResolver:()=>Gs,GestureRecognizer:()=>Qn,HandLandmarker:()=>ei,HolisticLandmarker:()=>Bt,ImageClassifier:()=>xi,ImageEmbedder:()=>ti,ImageSegmenter:()=>Vn,ImageSegmenterResult:()=>Cu,InteractiveSegmenter:()=>Xi,InteractiveSegmenterResult:()=>Ru,MPImage:()=>xn,MPMask:()=>nn,ObjectDetector:()=>_i,PoseLandmarker:()=>ni,TaskRunner:()=>Eu,VisionTaskRunner:()=>ii});function Bc(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=qa,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Vs(){throw Error("Invalid UTF8")}function Wg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}function jx(t){if(yS)t=(_S||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}function Qx(t){qa.setTimeout((()=>{throw t}),0)}function qg(){var t=qa.navigator;return t&&(t=t.userAgent)?t:""}function Iu(t){return Iu[" "](t),t}function bS(t){let e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);let i=new Uint8Array(n),r=0;return(function(s,a){function o(l){for(;c<s.length;){let h=s.charAt(c++),u=Pc[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}t1();let c=0;for(;;){let l=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&l===-1)break;a(l<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,(function(s){i[r++]=s})),r!==n?i.subarray(0,r):i}function t1(){if(!Pc){Pc={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));e1[n]=i;for(let r=0;r<i.length;r++){let s=i[r];Pc[s]===void 0&&(Pc[s]=r)}}}}function wS(t){return SS[t]||""}function i1(t){if(!n1)return bS(t);t=Zg.test(t)?t.replace(Zg,wS):t,t=atob(t);let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function vp(t){return MS&&t!=null&&t instanceof Uint8Array}function $s(){return TS||=new dr(null,Ya)}function bp(t){r1(Ya);var e=t.g;return(e=e==null||vp(e)?e:typeof e=="string"?i1(e):null)==null?e:t.g=e}function r1(t){if(t!==Ya)throw Error("illegal external caller")}function s1(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function tp(t){return s1(t=Error(t),"warning"),t}function Za(t,e){if(t!=null){var n=AS??={},i=n[t]||0;i>=e||(n[t]=i+1,s1(t=Error(),"incident"),Qx(t))}}function so(){return typeof BigInt=="function"}function fr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}function Wc(t,e){ao||Fe in t||o1(t,a1),t[Fe]|=e}function fn(t,e){ao||Fe in t||o1(t,a1),t[Fe]=e}function Xc(t){return Wc(t,34),t}function kc(t){return Wc(t,8192),t}function bi(t,e){return e===void 0?t.h!==Ks&&!!(2&(0|t.v[Fe])):!!(2&e)&&t.h!==Ks}function Mp(t,e){if(t!=null){if(typeof t=="string")t=t?new dr(t,Ya):$s();else if(t.constructor!==dr)if(vp(t))t=t.length?new dr(new Uint8Array(t),Ya):$s();else{if(!e)throw Error();t=void 0}}return t}function c1(t,e,n){let i=128&e?0:-1,r=t.length;var s;(s=!!r)&&(s=(s=t[r-1])!=null&&typeof s=="object"&&s.constructor===Object);let a=r+(s?-1:0);for(e=128&e?1:0;e<a;e++)n(e-i,t[e]);if(s){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}function oo(t){return 128&t?l1:void 0}function Pu(t){return t.Na=!0,t}function vi(t){var e=t;if(jg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(LS(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Lu?BigInt(t):t=DS(t)?t?"1":"0":jg(t)?t.trim()||"0":String(t)}function Qg(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}function ex(t){let e=t>>>0;Ht=e,rn=(t-e)/4294967296>>>0}function Ka(t){if(t<0){ex(-t);let[e,n]=Ap(Ht,rn);Ht=e>>>0,rn=n>>>0}else ex(t)}function Sp(t){let e=kS||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+t,!0),rn=0,Ht=e.getUint32(0,!0)}function rp(t,e){let n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:zc(t,e)}function zS(t,e){return vi(so()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):zc(t,e))}function wp(t,e){let n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=rp(t,e))=="number"?n?-t:t:n?"-"+t:t}function h1(t,e){return so()?vi(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):vi(Tp(t,e))}function zc(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else so()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+tx(n)+tx(t));return n}function tx(t){return t=String(t),"0000000".slice(t.length)+t}function Tp(t,e){if(2147483648&e)if(so())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{let[n,i]=Ap(t,e);t="-"+zc(n,i)}else t=zc(t,e);return t}function Du(t){if(t.length<16)Ka(Number(t));else if(so())t=BigInt(t),Ht=Number(t&BigInt(4294967295))>>>0,rn=Number(t>>BigInt(32)&BigInt(4294967295));else{let e=+(t[0]==="-");rn=Ht=0;let n=t.length;for(let i=e,r=(n-e)%6+e;r<=n;i=r,r+=6){let s=Number(t.slice(i,r));rn*=1e6,Ht=1e6*Ht+s,Ht>=4294967296&&(rn+=Math.trunc(Ht/4294967296),rn>>>=0,Ht>>>=0)}if(e){let[i,r]=Ap(Ht,rn);Ht=i,rn=r}}}function Ap(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function qi(t){return Array.prototype.slice.call(t)}function Lc(t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function ur(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Vc(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function u1(t){return t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0}function Yc(t){switch(typeof t){case"bigint":return!0;case"number":return Uu(t);case"string":return HS.test(t);default:return!1}}function co(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Uu(t)?0|t:void 0}function d1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Uu(t)?t>>>0:void 0}function f1(t){let e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(Du(t),Tp(Ht,rn))}function Ep(t){return t=ja(t),js(t)||(Ka(t),t=wp(Ht,rn)),t}function p1(t){var e=ja(Number(t));return js(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),f1(t))}function m1(t){var e=ja(Number(t));return js(e)?vi(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),so()?vi(qc(64,BigInt(t))):vi(f1(t)))}function g1(t){return js(t)?t=vi(Ep(t)):(t=ja(t),js(t)?t=String(t):(Ka(t),t=Tp(Ht,rn)),t=vi(t)),t}function WS(t){return t==null?t:typeof t=="bigint"?(ip(t)?t=Number(t):(t=qc(64,t),t=ip(t)?Number(t):String(t)),t):Yc(t)?typeof t=="number"?Ep(t):p1(t):void 0}function vu(t){let e=typeof t;return t==null?t:e==="bigint"?vi(qc(64,t)):Yc(t)?e==="string"?m1(t):g1(t):void 0}function x1(t){if(typeof t!="string")throw Error();return t}function Zc(t){if(t!=null&&typeof t!="string")throw Error();return t}function Tn(t){return t==null||typeof t=="string"?t:void 0}function Cp(t,e,n,i){return t!=null&&t[Ja]===$a?t:Array.isArray(t)?((i=(n=0|t[Fe])|32&i|2&i)!==n&&fn(t,i),new e(t)):(n?2&i?((t=e[Jg])||(Xc((t=new e).v),t=e[Jg]=t),e=t):e=new e:e=void 0,e)}function XS(t,e,n){if(e)e:{if(!Yc(e=t))throw tp("int64");switch(typeof e){case"string":e=m1(e);break e;case"bigint":e=vi(qc(64,e));break e;default:e=g1(e)}}else e=vu(t);return(t=e)==null?n?GS:void 0:t}function nx(t){return t}function qf(t){if(2&t.J)throw Error("Cannot mutate an immutable Map")}function JS(t,e,n,i,r,s){return t=Cp(t,i,n,s),r&&(t=Ip(t)),t}function $S(t){return[t,this.get(t)]}function ix(){return KS||=new Ur(Xc([]),void 0,void 0,void 0,qS)}function Nu(t){return yi?t[yi]:void 0}function bu(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}function QS(t,e){e<100||Za(RS,1)}function Fu(t,e,n,i){let r=i!==void 0;i=!!i;var s,a=yi;!r&&ao&&a&&(s=t[a])&&bu(s,QS),a=[];var o=t.length;let c;s=4294967295;let l=!1,h=!!(64&e),u=h?128&e?0:-1:void 0;1&e||(c=o&&t[o-1],c!=null&&typeof c=="object"&&c.constructor===Object?s=--o:c=void 0,!h||128&e||r||(l=!0,s=s-u+u)),e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(h&&d>=s){let m=d-u;(e??={})[m]=f}else a[d]=f}if(c)for(let f in c){if((o=c[f])==null||(o=n(o,i))==null)continue;let m;d=+f,h&&!Number.isNaN(d)&&(m=d+u)<s?a[m]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[s]=e),r&&yi&&(t=Nu(t))&&t instanceof sp&&(a[yi]=(function(f){let m=new sp;return bu(f,((x,g,p)=>{m[g]=qi(p)})),m.da=f.da,m})(t)),a}function ew(t){return t[0]=Gc(t[0]),t[1]=Gc(t[1]),t}function Gc(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return ip(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Fe];return t.length===0&&1&e?void 0:Fu(t,e,Gc)}if(t!=null&&t[Ja]===$a)return _1(t);if(t instanceof dr){if((e=t.g)==null)t="";else if(typeof e=="string")t=e;else{if(n1){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),t1(),n=e1[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let l=0,h=0;for(;l<e.length-2;l+=3){var s=e[l],a=e[l+1],o=e[l+2],c=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=c+s+a+o}switch(c=0,o=r,e.length-l){case 2:o=n[(15&(c=e[l+1]))<<2]||r;case 1:e=e[l],i[h]=n[e>>2]+n[(3&e)<<4|c>>4]+o+r}e=i.join("")}t=t.g=e}return t}return t instanceof Ur?t=t.size!==0?t.V(ew):void 0:void 0}return t}function _1(t){return Fu(t=t.v,0|t[Fe],Gc)}function Xs(t,e){return y1(t,e[0],e[1])}function y1(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Fe],Xg&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(Xg)throw Error("carr");Za(IS,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&fn(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let c=n[a];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in c)(s=+o)<a&&(n[s+e]=c[o],delete c[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return fn(t,64|r|i),t}function iw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Fe];return t.length===0&&1&n?void 0:rx(t,n,e)}if(t!=null&&t[Ja]===$a)return sx(t);if(t instanceof Ur){if(2&(e=t.J))return t;if(!t.size)return;if(n=Xc(t.V()),t.K)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:r!=null&&r[Ja]===$a?sx(r):Array.isArray(r)?rx(r,0|r[Fe],!!(32&e)):void 0,i[1]=r}return n}return t instanceof dr?t:void 0}function rx(t,e,n){return 2&e||(!n||4096&e||16&e?t=lo(t,e,!1,n&&!(16&e)):(Wc(t,34),4&e&&Object.freeze(t))),t}function Rp(t,e,n){return t=new t.constructor(e),n&&(t.h=Ks),t.m=Ks,t}function sx(t){let e=t.v,n=0|e[Fe];return bi(t,n)?t:Pp(t,e,n)?Rp(t,e):lo(e,n)}function lo(t,e,n,i){return i??=!!(34&e),t=Fu(t,e,iw,i),i=32,n&&(i|=2),fn(t,e=16769217&e|i),t}function Ip(t){let e=t.v,n=0|e[Fe];return bi(t,n)?Pp(t,e,n)?Rp(t,e,!0):new t.constructor(lo(e,n,!1)):t}function ho(t){if(t.h!==Ks)return!1;var e=t.v;return Wc(e=lo(e,0|e[Fe]),2048),t.v=e,t.h=void 0,t.m=void 0,!0}function uo(t){if(!ho(t)&&bi(t,0|t.v[Fe]))throw Error()}function ea(t,e){e===void 0&&(e=0|t[Fe]),32&e&&!(4096&e)&&fn(t,4096|e)}function Pp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(fn(e,2|n),t.h=Ks,!0)}function kt(t,e,n,i,r){if((e=Nr(t.v,e,n,r))!==null||i&&t.m!==Ks)return e}function Nr(t,e,n,i){if(e===-1)return null;let r=e+(n?0:-1),s=t.length-1,a,o;if(!(s<1+(n?0:-1))){if(r>=s)if(a=t[s],a!=null&&typeof a=="object"&&a.constructor===Object)n=a[e],o=!0;else{if(r!==s)return;n=a}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function Lt(t,e,n,i){uo(t),un(t=t.v,0|t[Fe],e,n,i)}function un(t,e,n,i,r){let s=n+(r?0:-1);var a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Fe])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function Hs(){return PS===void 0?2:4}function Ws(t,e,n,i,r){let s=t.v,a=0|s[Fe];i=bi(t,a)?1:i,r=!!r||i===3,i===2&&ho(t)&&(s=t.v,a=0|s[Fe]);let o=(t=Lp(s,e))===Qs?7:0|t[Fe],c=Dp(o,a);var l=!(4&c);if(l){4&c&&(t=qi(t),o=0,c=Ys(c,a),a=un(s,a,e,t));let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&(4|c),c=n&=-1025,c&=-4097}return c!==o&&(fn(t,c),2&c&&Object.freeze(t)),v1(t,c,s,a,e,i,l,r)}function v1(t,e,n,i,r,s,a,o){let c=e;return s===1||s===4&&(2&e||!(16&e)&&32&i)?qs(e)||((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==c&&fn(t,e),Object.freeze(t)):(s===2&&qs(e)&&(t=qi(t),c=0,e=Ys(e,i),i=un(n,i,r,t)),qs(e)||(o||(e|=16),e!==c&&fn(t,e))),2&e||!(4096&e||16&e)||ea(n,i),t}function Lp(t,e,n){return t=Nr(t,e,n),Array.isArray(t)?t:Qs}function Dp(t,e){return 2&e&&(t|=2),1|t}function qs(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function b1(t){return Mp(t,!0)}function M1(t){t=qi(t);for(let e=0;e<t.length;e++){let n=t[e]=qi(t[e]);Array.isArray(n[1])&&(n[1]=Xc(n[1]))}return kc(t)}function cs(t,e,n,i){uo(t),un(t=t.v,0|t[Fe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function fo(t,e,n){if(2&e)throw Error();let i=oo(e),r=Lp(t,n,i),s=r===Qs?7:0|r[Fe],a=Dp(s,e);return(2&a||qs(a)||16&a)&&(a===s||qs(a)||fn(r,a),r=qi(r),s=0,a=Ys(a,e),un(t,e,n,r,i)),a&=-13,a!==s&&fn(r,a),r}function Yf(t,e){var n=p_;return Np(Up(t=t.v),t,void 0,n)===e?e:-1}function Up(t){if(ao)return t[Cc]??(t[Cc]=new Map);if(Cc in t)return t[Cc];let e=new Map;return Object.defineProperty(t,Cc,{value:e}),e}function S1(t,e,n,i,r){let s=Up(t),a=Np(s,t,e,n,r);return a!==i&&(a&&(e=un(t,e,a,void 0,r)),s.set(n,i)),e}function Np(t,e,n,i,r){let s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];Nr(e,o,r)!=null&&(s!==0&&(n=un(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function Fp(t,e,n){let i=0|t[Fe],r=oo(i),s=Nr(t,n,r),a;if(s!=null&&s[Ja]===$a){if(!bi(s))return ho(s),s.v;a=s.v}else Array.isArray(s)&&(a=s);if(a){let o=0|a[Fe];2&o&&(a=lo(a,o))}return a=Xs(a,e),a!==s&&un(t,i,n,a,r),a}function w1(t,e,n,i,r){let s=!1;if((i=Nr(t,i,r,(a=>{let o=Cp(a,n,!1,e);return s=o!==a&&o!=null,o})))!=null)return s&&!bi(i)&&ea(t,e),i}function St(t,e,n,i){let r=t.v,s=0|r[Fe];if((e=w1(r,s,e,n,i))==null)return e;if(s=0|r[Fe],!bi(t,s)){let a=Ip(e);a!==e&&(ho(t)&&(r=t.v,s=0|r[Fe]),s=un(r,s,n,e=a,i),ea(r,s))}return e}function T1(t,e,n,i,r,s,a,o){var c=bi(t,n);s=c?1:s,a=!!a||s===3,c=o&&!c,(s===2||c)&&ho(t)&&(n=0|(e=t.v)[Fe]);var l=(t=Lp(e,r))===Qs?7:0|t[Fe],h=Dp(l,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let m=!f,x=!0,g=0,p=0;for(;g<u.length;g++){let A=Cp(u[g],i,!1,d);if(A instanceof i){if(!f){let b=bi(A);m&&=!b,x&&=b}u[p++]=A}}p<g&&(u.length=p),h|=4,h=x?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==l&&(fn(t,h),2&h&&Object.freeze(t)),c&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(qs(h)&&(t=qi(t),h=Ys(h,n),n=un(e,n,r,t)),i=t,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=Ip(u))&&(i[l]=h);c|=8,fn(t,h=c=i.length?4096|c:-4097&c)}return v1(t,h,e,n,r,s,o,a)}function Fr(t,e,n){let i=t.v;return T1(t,i,0|i[Fe],e,n,Hs(),!1,!0)}function A1(t){return t==null&&(t=void 0),t}function Je(t,e,n,i,r){return Lt(t,n,i=A1(i),r),i&&!bi(i)&&ea(t.v),t}function Nc(t,e,n,i){e:{var r=i=A1(i);uo(t);let s=t.v,a=0|s[Fe];if(r==null){let o=Up(s);if(Np(o,s,a,n)!==e)break e;o.set(n,0)}else a=S1(s,a,n,e);un(s,a,e,r)}i&&!bi(i)&&ea(t.v)}function Ys(t,e){return-273&(2&e?2|t:-3&t)}function Op(t,e,n,i){var r=i;uo(t),t=T1(t,i=t.v,0|i[Fe],n,e,2,!0),r=r??new n,t.push(r),e=n=t===Qs?7:0|t[Fe],(r=bi(r))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&fn(t,n),r||ea(i)}function Di(t,e,n){return co(kt(t,e,void 0,n))}function E1(t){return(yp?kt(t,2,void 0,void 0,vu):vu(kt(t,2)))??rw}function Jt(t,e){return kt(t,e,void 0,void 0,ur)??0}function Or(t,e,n){if(n!=null){if(typeof n!="number"||!Uu(n))throw tp("int32");n|=0}Lt(t,e,n)}function Ge(t,e,n){Lt(t,e,Lc(n))}function Mi(t,e,n){cs(t,e,Zc(n),"")}function Mu(t,e,n){{uo(t);let a=t.v,o=0|a[Fe];if(n==null)un(a,o,e);else{var i=t=n===Qs?7:0|n[Fe],r=qs(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=qi(n),i=0,t=Ys(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??(yp?1024:0),r=0;r<n.length;r++){let c=n[r],l=x1(c);Object.is(c,l)||(s&&(n=qi(n),i=0,t=Ys(t,o),s=!1),n[r]=l)}t!==i&&(s&&(n=qi(n),t=Ys(t,o)),fn(n,t)),un(a,o,e,n)}}}function Ou(t,e,n){uo(t),Ws(t,e,Tn,2,!0).push(x1(n))}function Bp(t,e){if(typeof t=="string")return new Va(i1(t),e);if(Array.isArray(t))return new Va(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Va(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Va(t,!1);if(t.constructor===dr)return e=bp(t)||new Uint8Array(0),new Va(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Va(t,!1);throw Error()}function Qa(t,e){let n,i=0,r=0,s=0,a=t.h,o=t.g;do n=a[o++],i|=(127&n)<<s,s+=7;while(s<32&&128&n);if(s>32)for(r|=(127&n)>>4,s=3;s<32&&128&n;s+=7)n=a[o++],r|=(127&n)<<s;if(Zs(t,o),!(128&n))return e(i>>>0,r>>>0);throw Error()}function kp(t){let e=0,n=t.g,i=n+10,r=t.h;for(;n<i;){let s=r[n++];if(e|=s,(128&s)==0)return Zs(t,n),!!(127&e)}throw Error()}function hs(t){let e=t.h,n=t.g,i=e[n++],r=127&i;if(128&i&&(i=e[n++],r|=(127&i)<<7,128&i&&(i=e[n++],r|=(127&i)<<14,128&i&&(i=e[n++],r|=(127&i)<<21,128&i&&(i=e[n++],r|=i<<28,128&i&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return Zs(t,n),r}function Br(t){return hs(t)>>>0}function Su(t){var e=t.h;let n=t.g;var i=e[n],r=e[n+1];let s=e[n+2];return e=e[n+3],Zs(t,t.g+4),t=2*((r=(i<<0|r<<8|s<<16|e<<24)>>>0)>>31)+1,i=r>>>23&255,r&=8388607,i==255?r?NaN:t*(1/0):i==0?1401298464324817e-60*t*r:t*Math.pow(2,i-150)*(r+8388608)}function sw(t){return hs(t)}function Zs(t,e){if(t.g=e,e>t.l)throw Error()}function C1(t,e){if(e<0)throw Error();let n=t.g;if((e=n+e)>t.l)throw Error();return t.g=e,n}function R1(t,e){if(e==0)return $s();var n=C1(t,e);return t.Y&&t.j?n=t.h.subarray(n,n+e):(t=t.h,n=n===(e=n+e)?new Uint8Array(0):BS?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?$s():new dr(n,Ya)}function I1(t,e,n,i){if(wu.length){let r=wu.pop();return r.o(i),r.g.init(t,e,n,i),r}return new aw(t,e,n,i)}function P1(t){t.g.clear(),t.l=-1,t.h=-1,wu.length<100&&wu.push(t)}function L1(t){var e=t.g;if(e.g==e.l)return!1;t.m=t.g.g;var n=Br(t.g);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.h=n,!0}function mu(t){switch(t.h){case 0:t.h!=0?mu(t):kp(t.g);break;case 1:Zs(t=t.g,t.g+8);break;case 2:if(t.h!=2)mu(t);else{var e=Br(t.g);Zs(t=t.g,t.g+e)}break;case 5:Zs(t=t.g,t.g+4);break;case 3:for(e=t.l;;){if(!L1(t))throw Error();if(t.h==4){if(t.l!=e)throw Error();break}mu(t)}break;default:throw Error()}}function Jc(t,e,n){let i=t.g.l;var r=Br(t.g);let s=(r=t.g.g+r)-i;if(s<=0&&(t.g.l=r,n(e,t,void 0,void 0,void 0),s=r-t.g.g),s)throw Error();return t.g.g=r,t.g.l=i,e}function zp(t){var e=Br(t.g),n=C1(t=t.g,e);if(t=t.h,xS){var i,r=t;(i=Xf)||(i=Xf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(uu===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),uu=!0}catch{uu=!1}}throw!uu&&(Xf=void 0),o}}else{e=(s=n)+e,n=[];let o,c=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?Vs():(o=t[s++],a<194||(192&o)!=128?(s--,Vs()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?Vs():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,Vs()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?Vs():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,Vs()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Vs(),n.length>=8192&&(c=Wg(c,n),n.length=0)}s=Wg(c,n)}return s}function D1(t){let e=Br(t.g);return R1(t.g,e)}function Bu(t,e,n){var i=Br(t.g);for(i=t.g.g+i;t.g.g<i;)n.push(e(t.g))}function ox(t){return t?/^\d+$/.test(t)?(Du(t),new ap(Ht,rn)):null:ow||=new ap(0,0)}function cx(t){return t?/^-?\d+$/.test(t)?(Du(t),new op(Ht,rn)):null:cw||=new op(0,0)}function Wa(t,e,n){for(;n>0||e>127;)t.g.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.g.push(e)}function po(t,e){for(;e>127;)t.g.push(127&e|128),e>>>=7;t.g.push(e)}function ku(t,e){if(e>=0)po(t,e);else{for(let n=0;n<9;n++)t.g.push(127&e|128),e>>=7;t.g.push(1)}}function Vp(t){var e=Ht;t.g.push(e>>>0&255),t.g.push(e>>>8&255),t.g.push(e>>>16&255),t.g.push(e>>>24&255)}function eo(t,e){e.length!==0&&(t.l.push(e),t.h+=e.length)}function Ui(t,e,n){po(t.g,8*e+n)}function Gp(t,e){return Ui(t,e,2),e=t.g.end(),eo(t,e),e.push(t.h),e}function Hp(t,e){var n=e.pop();for(n=t.h+t.g.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.h++;e.push(n),t.h++}function zu(t,e,n){Ui(t,e,2),po(t.g,n.length),eo(t,t.g.end()),eo(t,n)}function Tu(t,e,n,i){n!=null&&(e=Gp(t,e),i(n,t),Hp(t,e))}function pr(){let t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}function mr(t,e,n){var i=t.v;yi&&yi in i&&(i=i[yi])&&delete i[e.g],e.h?e.j(t,e.h,e.g,n,e.l):e.j(t,e.g,n,e.l)}function Gu(t,e){return new mo(t,e,Wp)}function k1(t,e,n,i,r){Tu(t,n,H1(e,i),r)}function ta(t,e,n,i){var r=i[t];if(r)return r;(r={}).qa=i,r.T=(function(u){switch(typeof u){case"boolean":return tw||=[0,void 0,!0];case"number":return u>0?void 0:u===0?nw||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1];let a=1;s&&s.constructor===Object&&(r.ba=s,typeof(s=i[++a])=="function"&&(r.ma=!0,z1??=s,V1??=i[a+1],s=i[a+=2]));let o={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var c=0;c<s.length;c++)o[s[c]]=s;s=i[++a]}for(c=1;s!==void 0;){let u;typeof s=="number"&&(c+=s,s=i[++a]);var l=void 0;if(s instanceof mo?u=s:(u=hw,a--),u?.l){s=i[++a],l=i;var h=a;typeof s=="function"&&(s=s(),l[h]=s),l=s}for(h=c+1,typeof(s=i[++a])=="number"&&s<0&&(h-=s,s=i[++a]);c<h;c++){let d=o[c];l?n(r,c,u,l,d):e(r,c,u,d)}}return i[t]=r}function G1(t){return Array.isArray(t)?t[0]instanceof mo?t:[uw,t]:[t,void 0]}function H1(t,e){return t instanceof Oe?t.v:Array.isArray(t)?Xs(t,e):void 0}function Yp(t,e,n,i){let r=n.g;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function Zp(t,e,n,i,r){let s=n.g,a,o;t[e]=(c,l,h)=>s(c,l,h,o||=ta(Wu,Yp,Zp,i).T,a||=Jp(i),r)}function Jp(t){let e=t[cp];if(e!=null)return e;let n=ta(Wu,Yp,Zp,t);return e=n.ma?(i,r)=>z1(i,r,n):(i,r)=>{for(;L1(r)&&r.h!=4;){var s=r.l,a=n[s];if(a==null){var o=n.ba;o&&(o=o[s])&&(o=fw(o))!=null&&(a=n[s]=o)}if(a==null||!a(r,i,s)){if(a=(o=r).m,mu(o),o.ha)var c=void 0;else c=o.g.g-a,o.g.g=a,c=R1(o.g,c);a=void 0,o=i,c&&((a=o[yi]??(o[yi]=new sp))[s]??(a[s]=[])).push(c)}}return(i=Nu(i))&&(i.da=n.qa[hx]),!0},t[cp]=e,t[hx]=dw.bind(t),e}function dw(t,e,n,i){var r=this[Wu];let s=this[cp],a=Xs(void 0,r.T),o=Nu(t);if(o){var c=!1,l=r.ba;if(l){if(r=(h,u,d)=>{if(d.length!==0)if(l[u])for(let f of d){h=I1(f);try{c=!0,s(a,h)}finally{P1(h)}}else i?.(t,u,d)},e==null)bu(o,r);else if(o!=null){let h=o[e];h&&r(o,e,h)}if(c){let h=0|t[Fe];if(2&h&&2048&h&&!n?.Ka)throw Error();let u=oo(h),d=(f,m)=>{if(Nr(t,f,u)!=null){if(n?.Qa===1)return;throw Error()}m!=null&&(h=un(t,h,f,m,u)),delete o[f]};e==null?c1(a,0|a[Fe],((f,m)=>{d(f,m)})):d(e,Nr(a,e,u))}}}}function fw(t){let e=(t=G1(t))[0].g;if(t=t[1]){let n=Jp(t),i=ta(Wu,Yp,Zp,t).T;return(r,s,a)=>e(r,s,a,i,n)}return e}function Xu(t,e,n){t[e]=n.h}function qu(t,e,n,i){let r,s,a=n.h;t[e]=(o,c,l)=>a(o,c,l,s||=ta(Hu,Xu,qu,i).T,r||=W1(i))}function W1(t){let e=t[lx];if(!e){let n=ta(Hu,Xu,qu,t);e=(i,r)=>X1(i,r,n),t[lx]=e}return e}function X1(t,e,n){c1(t,0|t[Fe],((i,r)=>{if(r!=null){var s=(function(a,o){var c=a[o];if(c)return c;if((c=a.ba)&&(c=c[o])){var l=(c=G1(c))[0].h;if(c=c[1]){let h=W1(c),u=ta(Hu,Xu,qu,c).T;c=a.ma?V1(u,h):(d,f,m)=>l(d,f,m,u,h)}else c=l;return a[o]=c}})(n,i);s?s(e,r,i):i<500||Za(np,3)}})),(t=Nu(t))&&bu(t,((i,r,s)=>{for(eo(e,e.g.end()),i=0;i<s.length;i++)eo(e,bp(s[i])||new Uint8Array(0))}))}function go(t,e){if(Array.isArray(e)){var n=0|e[Fe];if(4&n)return e;for(var i=0,r=0;i<e.length;i++){let s=t(e[i]);s!=null&&(e[r++]=s)}return r<i&&(e.length=r),(t=-1537&(5|n))!==n&&fn(e,t),2&t&&Object.freeze(e),e}}function Hn(t,e,n){return new mo(t,e,n)}function xo(t,e,n){return new mo(t,e,n)}function vn(t,e,n){un(t,0|t[Fe],e,n,oo(0|t[Fe]))}function q1(t,e,n){(e=ur(e))!=null&&(Ui(t,n,5),t=t.g,Sp(e),Vp(t))}function Y1(t,e,n){if(e=(function(i){if(i==null)return i;let r=typeof i;if(r==="bigint")return String(qc(64,i));if(Yc(i)){if(r==="string")return p1(i);if(r==="number")return Ep(i)}})(e),e!=null&&(typeof e=="string"&&cx(e),e!=null))switch(Ui(t,n,0),typeof e){case"number":t=t.g,Ka(e),Wa(t,Ht,rn);break;case"bigint":n=BigInt.asUintN(64,e),n=new op(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Wa(t.g,n.h,n.g);break;default:n=cx(e),Wa(t.g,n.h,n.g)}}function Z1(t,e,n){(e=co(e))!=null&&e!=null&&(Ui(t,n,0),ku(t.g,e))}function J1(t,e,n){(e=u1(e))!=null&&(Ui(t,n,0),t.g.g.push(e?1:0))}function $1(t,e,n){(e=Tn(e))!=null&&zu(t,n,jx(e))}function K1(t,e,n,i,r){Tu(t,n,H1(e,i),r)}function j1(t,e,n){(e=e==null||typeof e=="string"||e instanceof dr?e:void 0)!=null&&zu(t,n,Bp(e,!0).buffer)}function Q1(t,e,n){return(t.h===5||t.h===2)&&(e=fo(e,0|e[Fe],n),t.h==2?Bu(t,Su,e):e.push(Su(t.g)),!0)}function gr(t,e){return new lp(t,e)}function fs(t,e){return(n,i)=>{{let s={ea:!0};i&&Object.assign(s,i),n=I1(n,void 0,void 0,s);try{let a=new t,o=a.v;Jp(e)(o,n);var r=a}finally{P1(n)}}return r}}function Yu(t){return function(){let e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let a=this.g;return this.g=[],a}}}};X1(this.v,e,ta(Hu,Xu,qu,t)),eo(e,e.g.end());let n=new Uint8Array(e.h),i=e.l,r=i.length,s=0;for(let a=0;a<r;a++){let o=i[a];n.set(o,s),s+=o.length}return e.l=[n],n}}function px(t){var e;return Jf===void 0&&(Jf=(function(){let n=null;if(!fx)return n;try{let i=r=>r;n=fx.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Jf)?e.createScriptURL(t):t,new class{constructor(n){this.g=n}toString(){return this.g+""}}(t)}function bw(t,...e){if(e.length===0)return px(t[0]);let n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return px(n)}function zt(t,e){Ou(t,3,e)}function mt(t,e){Ou(t,4,e)}function Ni(t,e){Op(t,1,ri,e)}function Wt(t,e){Ou(t,10,e)}function Et(t,e){Ou(t,15,e)}function fp(t,e){return e=e?e.clone():new Kp,t.displayNamesLocale!==void 0?Lt(e,1,Zc(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Lt(e,1),t.maxResults!==void 0?Or(e,2,t.maxResults):"maxResults"in t&&Lt(e,2),t.scoreThreshold!==void 0?Ge(e,3,t.scoreThreshold):"scoreThreshold"in t&&Lt(e,3),t.categoryAllowlist!==void 0?Mu(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Lt(e,4),t.categoryDenylist!==void 0?Mu(e,5,t.categoryDenylist):"categoryDenylist"in t&&Lt(e,5),e}function N_(t){let e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function r0(t,e=-1,n=""){return{categories:t.map((i=>({index:Di(i,1)??0??-1,score:Jt(i,2)??0,categoryName:Tn(kt(i,3))??""??"",displayName:Tn(kt(i,4))??""??""}))),headIndex:e,headName:n}}function Zw(t){let e={classifications:Fr(t,Rw,1).map((n=>r0(St(n,c_,4)?.g()??[],Di(n,2)??0,Tn(kt(n,3))??"")))};return(function(n){return WS(yp?kt(n,2,void 0,void 0,vu):kt(n,2))})(t)!=null&&(e.timestampMs=N_(E1(t))),e}function F_(t){var e=Ws(t,3,ur,Hs()),n=Ws(t,2,co,Hs()),i=Ws(t,1,Tn,Hs()),r=Ws(t,9,Tn,Hs());let s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=St(t,$f,4)?.l())&&(s.boundingBox={originX:Di(e,1,as)??0,originY:Di(e,2,as)??0,width:Di(e,3,as)??0,height:Di(e,4,as)??0,angle:0}),St(t,$f,4)?.g().length)for(let a of St(t,$f,4).g())s.keypoints.push({x:kt(a,1,void 0,as,ur)??0,y:kt(a,2,void 0,as,ur)??0,score:kt(a,4,void 0,as,ur)??0,label:Tn(kt(a,3,void 0,as))??""});return s}function $u(t){let e=[];for(let n of Fr(t,d_,1))e.push({x:Jt(n,1)??0,y:Jt(n,2)??0,z:Jt(n,3)??0,visibility:Jt(n,4)??0});return e}function Oc(t){let e=[];for(let n of Fr(t,u_,1))e.push({x:Jt(n,1)??0,y:Jt(n,2)??0,z:Jt(n,3)??0,visibility:Jt(n,4)??0});return e}function Tx(t){return Array.from(t,(e=>e>127?e-256:e))}function Ax(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);let n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}async function O_(){if(du===void 0)try{await WebAssembly.instantiate(Jw),du=!0}catch{du=!1}return du}async function Rc(t,e=bw``){let n=await O_()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`}}function B_(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function Ex(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise(((n,i)=>{e.addEventListener("load",(()=>{n()}),!1),e.addEventListener("error",(r=>{i(r)}),!1),document.body.appendChild(e)}))}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;await self.import(t.toString())}}function k_(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Be(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.i.stringToNewUTF8(e)),t.i._free(e)}function Cx(t,e,n){if(!t.i.canvas)throw Error("No OpenGL canvas configured.");if(n?t.i._bindTextureToStream(n):t.i._bindTextureToCanvas(),!(n=t.i.canvas.getContext("webgl2")||t.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,r]=k_(e);return!t.l||i===t.i.canvas.width&&r===t.i.canvas.height||(t.i.canvas.width=i,t.i.canvas.height=r),[i,r]}function Rx(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.i.stringToNewUTF8(e[r]);e=t.i._malloc(4*i.length),t.i.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.i._free(r);t.i._free(e)}function lr(t,e,n){t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=n}function os(t,e,n){let i=[];t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}async function $w(t,e,n,i){return t=await(async(r,s,a,o,c)=>{if(s&&await Ex(s),!self.ModuleFactory||a&&(await Ex(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((s=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new r(c,o)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),await t.o(i),t}function jf(t,e){let n=St(t.baseOptions,Au,1)||new Au;typeof e=="string"?(Lt(n,2,Zc(e)),Lt(n,1)):e instanceof Uint8Array&&(Lt(n,1,Mp(e,!1)),Lt(n,2)),Je(t.baseOptions,0,1,n)}function Ix(t){try{let e=t.H.length;if(e===1)throw Error(t.H[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.H.map((n=>n.message)).join(", "))}finally{t.H=[]}}function Ie(t,e){t.C=Math.max(t.C,e)}function Ku(t,e){t.B=new ri,Mi(t.B,2,"PassThroughCalculator"),zt(t.B,"free_memory"),mt(t.B,"free_memory_unused_out"),Wt(e,"free_memory"),Ni(e,t.B)}function to(t,e){zt(t.B,e),mt(t.B,e+"_unused_out")}function ju(t){t.g.addBoolToStream(!0,"free_memory",t.C)}function Gn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}function Px(t,e,n){let i=t.g;if(n=Gn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.h,n),n}function Lx(t,e){let n=t.g,i=Gn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let r=Gn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.O),n.vertexAttribPointer(t.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let s=Gn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new pp(n,i,r,s)}function s0(t,e){if(t.g){if(e!==t.g)throw Error("Cannot change GL context once initialized")}else t.g=e}function jc(t,e,n,i){return s0(t,e),t.h||(t.m(),t.D()),n?(t.u||(t.u=Lx(t,!0)),n=t.u):(t.A||(t.A=Lx(t,!1)),n=t.A),e.useProgram(t.h),n.bind(),t.l(),t=i(),n.g.bindVertexArray(null),t}function ds(t,e,n){return s0(t,e),t=Gn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Qu(t,e,n){s0(t,e),t.B||(t.B=Gn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function a0(t){t.g?.bindFramebuffer(t.g.FRAMEBUFFER,null)}function Dr(t,e){switch(e){case 0:return t.g.find((n=>n instanceof Uint8Array));case 1:return t.g.find((n=>n instanceof Float32Array));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function mp(t){var e=Dr(t,1);if(!e){if(e=Dr(t,0))e=new Float32Array(e).map((i=>i/255));else{e=new Float32Array(t.width*t.height);let i=no(t);var n=o0(t);if(Qu(n,i,z_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.g.push(e)}return e}function z_(t){let e=Dr(t,2);if(!e){let n=no(t);e=G_(t);let i=mp(t),r=V_(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),gp(t)}return e}function no(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Gn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function V_(t){if(t=no(t),!fu)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))fu=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");fu=t.R16F}return fu}function o0(t){return t.l||(t.l=new _o),t.l}function G_(t){let e=no(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=Dr(t,2);return n||(n=ds(o0(t),e,t.m?e.LINEAR:e.NEAREST),t.g.push(n),t.j=!0),e.bindTexture(e.TEXTURE_2D,n),n}function gp(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}function Qf(t){return{...Qw,fillColor:(t=t||{}).color,...t}}function Lr(t,e){return t instanceof Function?t(e):t}function Ux(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Ic(t){if(!t.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.l}function Hc(t){if(!t.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.j}function Nx(t,e,n){if(e.R())n(e.N());else{let i=e.ka()?e.ia():e.ja();t.m=t.m??new _o;let r=Hc(t);n((t=new nn([i],e.m,!1,r.canvas,t.m,e.width,e.height)).N()),t.close()}}function Fx(t,e,n,i){let r=(function(o){return o.g||(o.g=new Kw),o.g})(t),s=Hc(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;jc(r,s,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.C),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.I&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[g,p]of f){f=g;let A=p;var x=m.next();if(x.done)return!1;let[b,w]=x.value;if(x=w,f!==b||A[0]!==x[0]||A[1]!==x[1]||A[2]!==x[2]||A[3]!==x[3])return!1}return!!m.next().done})(c.I,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.I=u;let f=Array(1024).fill(0);u.forEach(((m,x)=>{if(m.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=m[0],f[4*x+1]=m[1],f[4*x+2]=m[2],f[4*x+3]=m[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(r,e,a,i),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4);let o=r.g;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)}))}function Ox(t,e,n,i){let r=Hc(t),s=(function(c){return c.h||(c.h=new jw),c.h})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;jc(s,r,!0,(()=>{var c=s.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,e),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,s.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,s.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),r.bindTexture(r.TEXTURE_2D,null),(c=s.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}function hr(t,e){switch(e){case 0:return t.g.find((n=>n instanceof ImageData));case 1:return t.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function H_(t){var e=hr(t,0);if(!e){e=io(t);let n=ed(t),i=new Uint8Array(t.width*t.height*4);Qu(n,e,xu(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),a0(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.g.push(e)}return e}function xu(t){let e=hr(t,2);if(!e){let n=io(t);e=_u(t);let i=hr(t,1)||H_(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Dc(t)}return e}function io(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Gn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function ed(t){return t.l||(t.l=new _o),t.l}function _u(t){let e=io(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=hr(t,2);return n||(n=ds(ed(t),e),t.g.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Dc(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}function Bx(t){let e=io(t);return jc(ed(t),e,!0,(()=>(function(n,i){let r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();let s=r.width,a=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=a,n})(t,(()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))))}function Yi(...t){return t.map((([e,n])=>({start:e,end:n})))}async function _t(t,e,n){return(async function(i,r,s,a){return $w(i,r,s,a)})(t,n.canvas??(B_()?void 0:document.createElement("canvas")),e,n)}function W_(t,e,n,i){if(t.U){let s=new f_;if(n?.regionOfInterest){if(!t.oa)throw Error("This task doesn't support region-of-interest.");var r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ge(s,1,(r.left+r.right)/2),Ge(s,2,(r.top+r.bottom)/2),Ge(s,4,r.right-r.left),Ge(s,3,r.bottom-r.top)}else Ge(s,1,.5),Ge(s,2,.5),Ge(s,4,1),Ge(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ge(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[a,o]=k_(e);n=Jt(s,3)*o/a,r=Jt(s,4)*a/o,Ge(s,4,n),Ge(s,3,r)}}t.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",t.U,i)}t.g.pa(e,t.X,i??performance.now()),t.finishProcessing()}function Ji(t,e,n){if(t.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");W_(t,e,n,t.C+1)}function xr(t,e,n,i){if(!t.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");W_(t,e,n,i)}function ro(t,e,n,i){var r=e.data;let s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new nn([r],n,!1,t.g.i.canvas,t.P,s,e),i?t.clone():t}function Vx(t){t.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Gx(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Hx(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function Wx(t,e=!0){let n=[];for(let r of t){var i=Zu(r);t=[];for(let s of i.g())i=e&&Di(s,1)!=null?Di(s,1)??0:-1,t.push({score:Jt(s,2)??0,index:i,categoryName:Tn(kt(s,3))??""??"",displayName:Tn(kt(s,4))??""??""});n.push(t)}return n}function Xx(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}function qx(t){t.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Yx(t){try{if(!t.D)return t.h;t.D(t.h)}finally{ju(t)}}function pu(t,e){t=Kc(t),e.push($u(t))}function tT(t){let e=(function(n){return Fr(n,ri,1)})(t.ca()).filter((n=>(Tn(kt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(St(e[0],wi,7)?.j()?.g()??new Map).forEach(((n,i)=>{t.u[Number(i)]=Tn(kt(n,1))??""}))}function Zx(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Jx(t){try{let e=new Cu(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.j)return e;t.j(e)}finally{ju(t)}}function $x(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Kx(t){try{let e=new xp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{ju(t)}}var qa,uu,Xf,xS,_S,yS,ep,vS,Xg,_p,yp,Yg,e1,Pc,MS,n1,Zg,SS,Ya,dr,TS,AS,ao,ES,Jg,Cc,yi,CS,RS,np,IS,Ja,$g,a1,o1,Fe,Qs,Kg,$a,Ks,yu,PS,l1,LS,jg,DS,Lu,ip,US,NS,FS,OS,BS,kS,Ht,rn,qc,VS,js,Uu,ja,GS,HS,qS,YS,Uc,ZS,Ur,KS,sp,jS,tw,nw,rw,as,Va,ax,aw,wu,ap,ow,op,cw,Wp,U1,Xp,qp,N1,F1,lw,Vu,O1,B1,Oe,mo,hw,uw,Hu,Wu,cp,lx,hx,z1,V1,pw,mw,sn,gw,$p,xw,us,Zf,_w,yn,$c,Ha,$t,Js,Dn,ls,Ut,_n,Zt,e_,yw,vw,Si,lp,ux,dx,Jf,fx,t_,Mw,n_,i_,r_,mx,s_,a_,wi,dn,gx,ri,Fc,xx,_x,Ti,o_,Sw,ww,c_,l_,Zu,Tw,Aw,$f,h_,u_,Xa,d_,Kc,Ew,Cw,f_,Rw,Iw,yx,Pw,Lw,p_,Dw,Kp,m_,vx,Uw,bx,gu,Au,qt,g_,an,Ju,jp,Nw,Fw,x_,__,hp,Ow,Ga,y_,Bw,v_,Qp,e0,b_,Mx,M_,t0,S_,kw,zw,Vw,w_,T_,A_,n0,up,E_,Gw,C_,Hw,R_,Sx,I_,Ww,i0,P_,Kf,wx,Xw,L_,dp,D_,qw,U_,Yw,du,Jw,Gs,Eu,pp,_o,Kw,jw,fu,nn,Dx,Qw,zn,xn,kx,eT,zx,Zi,ii,gi,c0,l0,h0,X_,u0,d0,q_,f0,Y_,Z_,Gt,p0,Qn,ei,J_,Bt,xi,ti,Cu,Vn,Ru,Xi,_i,xp,ni,K_=g2(()=>{qa=typeof self<"u"?self:{};xS=typeof TextDecoder<"u",yS=typeof TextEncoder<"u";vS=Bc(610401301,!1),Xg=Bc(748402147,!0),_p=Bc(824648567,!0),yp=Bc(824656860,Bc(1,!0));Yg=qa.navigator;ep=Yg&&Yg.userAgentData||null,Iu[" "]=function(){};e1={},Pc=null;MS=typeof Uint8Array<"u",n1=!(!(vS&&ep&&ep.brands.length>0)&&(qg().indexOf("Trident")!=-1||qg().indexOf("MSIE")!=-1))&&typeof btoa=="function",Zg=/[-_.]/g,SS={"-":"+",_:"/",".":"="};Ya={};dr=class{h(){return new Uint8Array(bp(this)||0)}constructor(t,e){if(r1(e),this.g=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};ao=typeof Symbol=="function"&&typeof Symbol()=="symbol";ES=fr("jas",void 0,!0),Jg=fr(void 0,"0di"),Cc=fr(void 0,"1oa"),yi=fr(void 0,Symbol()),CS=fr(void 0,"0ub"),RS=fr(void 0,"0ubs"),np=fr(void 0,"0ubsb"),IS=fr(void 0,"0actk"),Ja=fr("m_m","Pa",!0),$g=fr(),a1={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},o1=Object.defineProperties,Fe=ao?ES:"Ga",Kg=[];fn(Kg,7),Qs=Object.freeze(Kg);$a={};Ks={};yu=class{constructor(e,n,i){this.g=e,this.h=n,this.l=i}next(){let e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}},PS=Object.freeze({});l1={};LS=Pu((t=>typeof t=="number")),jg=Pu((t=>typeof t=="string")),DS=Pu((t=>typeof t=="boolean")),Lu=typeof qa.BigInt=="function"&&typeof qa.BigInt(0)=="bigint";ip=Pu((t=>Lu?t>=NS&&t<=OS:t[0]==="-"?Qg(t,US):Qg(t,FS))),US=Number.MIN_SAFE_INTEGER.toString(),NS=Lu?BigInt(Number.MIN_SAFE_INTEGER):void 0,FS=Number.MAX_SAFE_INTEGER.toString(),OS=Lu?BigInt(Number.MAX_SAFE_INTEGER):void 0;BS=typeof Uint8Array.prototype.slice=="function",Ht=0,rn=0;qc=typeof BigInt=="function"?BigInt.asIntN:void 0,VS=typeof BigInt=="function"?BigInt.asUintN:void 0,js=Number.isSafeInteger,Uu=Number.isFinite,ja=Math.trunc,GS=vi(0);HS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;qS={},YS=(function(){try{return Iu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Uc=class{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,n){return this.g.set(e,n),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,n){return this.g.forEach(e,n)}[Symbol.iterator](){return this.entries()}},ZS=YS?(Object.setPrototypeOf(Uc.prototype,Map.prototype),Object.defineProperties(Uc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Uc):class extends Map{constructor(){super()}};Ur=class extends ZS{constructor(t,e,n=nx,i=nx){super(),this.J=0|t[Fe],this.K=e,this.S=n,this.fa=this.K?JS:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(t){return kc(Array.from(super.entries(),t))}clear(){qf(this),super.clear()}delete(t){return qf(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new yu(t,$S,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new yu(t,Ur.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.K?super.forEach(((n,i,r)=>{t.call(e,r.get(i),i,r)})):super.forEach(t,e)}set(t,e){return qf(this),(t=this.S(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.fa(e,!0,!0,this.K,!1,this.J))}Ma(t){let e=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(e,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);let e=super.get(t);if(e!==void 0){var n=this.K;return n?((n=this.fa(e,!1,!0,n,this.ra,this.J))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};Ur.prototype.toJSON=void 0;sp=class{},jS={Ka:!0};rw=vi(0),as={};Va=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.g=e}};ax=[];aw=class{constructor(t,e,n,i){if(ax.length){let r=ax.pop();r.init(t,e,n,i),t=r}else t=new class{constructor(r,s,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(r,s,a,o)}init(r,s,a,{Y:o=!1,ea:c=!1}={}){this.Y=o,this.ea=c,r&&(r=Bp(r,this.ea),this.h=r.buffer,this.j=r.g,this.m=s||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(t,e,n,i);this.g=t,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:t=!1}={}){this.ha=t}},wu=[];ap=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};op=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};Wp=pr(),U1=pr(),Xp=pr(),qp=pr(),N1=pr(),F1=pr(),lw=pr(),Vu=pr(),O1=pr(),B1=pr();Oe=class{constructor(t,e){this.v=y1(t,e,void 0,2048)}toJSON(){return _1(this)}j(){var t=Ww,e=this.v,n=t.g,i=yi;if(ao&&i&&e[i]?.[n]!=null&&Za(CS,3),e=t.g,$g&&yi&&$g===void 0&&(i=(n=this.v)[yi])&&(i=i.da))try{i(n,e,jS)}catch(r){Qx(r)}return t.h?t.m(this,t.h,t.g,t.l):t.m(this,t.g,t.defaultValue,t.l)}clone(){let t=this.v,e=0|t[Fe];return Pp(this,t,e)?Rp(this,t,!0):new this.constructor(lo(t,e,!1))}};Oe.prototype[Ja]=$a,Oe.prototype.toString=function(){return this.v.toString()};mo=class{constructor(t,e,n){this.g=t,this.h=e,t=Wp,this.l=!!t&&n===t||!1}};hw=Gu((function(t,e,n,i,r){return t.h===2&&(Jc(t,Fp(e,i,n),r),!0)}),k1),uw=Gu((function(t,e,n,i,r){return t.h===2&&(Jc(t,Fp(e,i,n),r),!0)}),k1),Hu=Symbol(),Wu=Symbol(),cp=Symbol(),lx=Symbol(),hx=Symbol();pw=vi(0);mw=Gu((function(t,e,n,i,r){if(t.h!==2)return!1;if(t=qi(t=Jc(t,Xs([void 0,void 0],i),r)),r=oo(i=0|e[Fe]),2&i)throw Error();let s=Nr(e,n,r);if(s instanceof Ur)(2&s.J)!=0?(s=s.V(),s.push(t),un(e,i,n,s,r)):s.Ma(t);else if(Array.isArray(s)){var a=0|s[Fe];8192&a||fn(s,a|=8192),2&a&&(s=M1(s),un(e,i,n,s,r)),s.push(t)}else un(e,i,n,kc([t]),r);return!0}),(function(t,e,n,i,r){if(e instanceof Ur)e.forEach(((s,a)=>{Tu(t,n,Xs([a,s],i),r)}));else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&Tu(t,n,Xs(a,i),r)}kc(e)}}));sn=Hn((function(t,e,n){return t.h===5&&(vn(e,n,Su(t.g)),!0)}),q1,Vu),gw=xo(Q1,(function(t,e,n){if((e=go(ur,e))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Ui(i,r,5),i=i.g,Sp(s),Vp(i))}}),Vu),$p=xo(Q1,(function(t,e,n){if((e=go(ur,e))!=null&&e.length){Ui(t,n,2),po(t.g,4*e.length);for(let i=0;i<e.length;i++)n=t.g,Sp(e[i]),Vp(n)}}),Vu),xw=Hn((function(t,e,n){return t.h===5&&(vn(e,n,(t=Su(t.g))===0?void 0:t),!0)}),q1,Vu),us=Hn((function(t,e,n){return _p?(t.h!==0?t=!1:(vn(e,n,Qa(t.g,h1)),t=!0),t):t.h===0&&(vn(e,n,Qa(t.g,wp)),!0)}),Y1,F1),Zf=Hn((function(t,e,n){return _p?(t.h!==0?e=!1:(vn(e,n,(t=Qa(t.g,h1))===pw?void 0:t),e=!0),e):t.h===0&&(vn(e,n,(t=Qa(t.g,wp))===0?void 0:t),!0)}),Y1,F1),_w=Hn((function(t,e,n){return _p?(t.h!==0?t=!1:(vn(e,n,Qa(t.g,zS)),t=!0),t):t.h===0&&(vn(e,n,Qa(t.g,rp)),!0)}),(function(t,e,n){if(e=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return String(VS(64,i));if(Yc(i)){if(r==="string")return r=ja(Number(i)),js(r)&&r>=0?i=String(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),(r=i[0]!=="-"&&((r=i.length)<20||r===20&&i<="18446744073709551615"))||(Du(i),i=zc(Ht,rn))),i;if(r==="number")return(i=ja(i))>=0&&js(i)||(Ka(i),i=rp(Ht,rn)),i}})(e),e!=null&&(typeof e=="string"&&ox(e),e!=null))switch(Ui(t,n,0),typeof e){case"number":t=t.g,Ka(e),Wa(t,Ht,rn);break;case"bigint":n=BigInt.asUintN(64,e),n=new ap(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Wa(t.g,n.h,n.g);break;default:n=ox(e),Wa(t.g,n.h,n.g)}}),lw),yn=Hn((function(t,e,n){return t.h===0&&(vn(e,n,hs(t.g)),!0)}),Z1,qp),$c=xo((function(t,e,n){return(t.h===0||t.h===2)&&(e=fo(e,0|e[Fe],n),t.h==2?Bu(t,hs,e):e.push(hs(t.g)),!0)}),(function(t,e,n){if((e=go(co,e))!=null&&e.length){n=Gp(t,n);for(let i=0;i<e.length;i++)ku(t.g,e[i]);Hp(t,n)}}),qp),Ha=Hn((function(t,e,n){return t.h===0&&(vn(e,n,(t=hs(t.g))===0?void 0:t),!0)}),Z1,qp),$t=Hn((function(t,e,n){return t.h===0&&(vn(e,n,kp(t.g)),!0)}),J1,U1),Js=Hn((function(t,e,n){return t.h===0&&(vn(e,n,(t=kp(t.g))===!1?void 0:t),!0)}),J1,U1),Dn=xo((function(t,e,n){return t.h===2&&(t=zp(t),fo(e,0|e[Fe],n).push(t),!0)}),(function(t,e,n){if((e=go(Tn,e))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&zu(i,r,jx(s))}}),Xp),ls=Hn((function(t,e,n){return t.h===2&&(vn(e,n,(t=zp(t))===""?void 0:t),!0)}),$1,Xp),Ut=Hn((function(t,e,n){return t.h===2&&(vn(e,n,zp(t)),!0)}),$1,Xp),_n=(function(t,e,n=Wp){return new mo(t,e,n)})((function(t,e,n,i,r){return t.h===2&&(i=Xs(void 0,i),fo(e,0|e[Fe],n).push(i),Jc(t,i,r),!0)}),(function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)K1(t,e[s],n,i,r);1&(t=0|e[Fe])||fn(e,1|t)}})),Zt=Gu((function(t,e,n,i,r,s){if(t.h!==2)return!1;let a=0|e[Fe];return S1(e,a,s,n,oo(a)),Jc(t,e=Fp(e,i,n),r),!0}),K1),e_=Hn((function(t,e,n){return t.h===2&&(vn(e,n,D1(t)),!0)}),j1,O1),yw=xo((function(t,e,n){return(t.h===0||t.h===2)&&(e=fo(e,0|e[Fe],n),t.h==2?Bu(t,Br,e):e.push(Br(t.g)),!0)}),(function(t,e,n){if((e=go(d1,e))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Ui(i,r,0),po(i.g,s))}}),N1),vw=Hn((function(t,e,n){return t.h===0&&(vn(e,n,(t=Br(t.g))===0?void 0:t),!0)}),(function(t,e,n){(e=d1(e))!=null&&e!=null&&(Ui(t,n,0),po(t.g,e))}),N1),Si=Hn((function(t,e,n){return t.h===0&&(vn(e,n,hs(t.g)),!0)}),(function(t,e,n){(e=co(e))!=null&&(e=parseInt(e,10),Ui(t,n,0),ku(t.g,e))}),B1),lp=class{constructor(e,n){var i=wi;this.g=e,this.h=n,this.m=St,this.j=Je,this.defaultValue=void 0,this.l=i.Oa!=null?l1:void 0}register(){Iu(this)}};ux=class extends Oe{constructor(t){super(t)}},dx=[0,ls,Hn((function(t,e,n){return t.h===2&&(vn(e,n,(t=D1(t))===$s()?void 0:t),!0)}),(function(t,e,n){if(e!=null){if(e instanceof Oe){let i=e.Ra;return void(i?(e=i(e),e!=null&&zu(t,n,Bp(e,!0).buffer)):Za(np,3))}if(Array.isArray(e))return void Za(np,3)}j1(t,e,n)}),O1)],fx=globalThis.trustedTypes;t_=[0,yn,Si,$t,-1,$c,Si,-1,$t],Mw=class extends Oe{constructor(t){super(t)}},n_=[0,$t,Ut,$t,Si,-1,xo((function(t,e,n){return(t.h===0||t.h===2)&&(e=fo(e,0|e[Fe],n),t.h==2?Bu(t,sw,e):e.push(hs(t.g)),!0)}),(function(t,e,n){if((e=go(co,e))!=null&&e.length){n=Gp(t,n);for(let i=0;i<e.length;i++)ku(t.g,e[i]);Hp(t,n)}}),B1),Ut,-1,[0,$t,-1],Si,$t,-1],i_=[0,3,$t,-1,2,[0,yn],[0,Si,$t],[0,Ut,-1],[0]],r_=[0,Ut,-2],mx=class extends Oe{constructor(t){super(t)}},s_=[0],a_=[0,yn,$t,1,$t,-4],wi=class extends Oe{constructor(t){super(t,2)}},dn={};dn[336783863]=[0,Ut,$t,-1,yn,[0,[1,2,3,4,5,6,7,8,9],Zt,s_,Zt,n_,Zt,r_,Zt,a_,Zt,t_,Zt,[0,Ut,-2],Zt,[0,Ut,Si],Zt,i_,Zt,[0,Si,-1,$t]],[0,Ut],$t,[0,[1,3],[2,4],Zt,[0,$c],-1,Zt,[0,Dn],-1,_n,[0,Ut,-1]],Ut];gx=[0,Zf,-1,Js,-3,Zf,$c,ls,Ha,Zf,-1,Js,Ha,Js,-2,ls];ri=class extends Oe{constructor(t){super(t,500)}o(t){return Je(this,0,7,t)}},Fc=[-1,{}],xx=[0,Ut,1,Fc],_x=[0,Ut,Dn,Fc];Ti=class extends Oe{constructor(t){super(t,500)}o(t){return Je(this,0,1001,t)}},o_=[-500,_n,[-500,ls,-1,Dn,-3,[-2,dn,$t],_n,dx,Ha,-1,xx,_x,_n,[0,ls,Js],ls,gx,Ha,Dn,987,Dn],4,_n,[-500,Ut,-1,[-1,{}],998,Ut],_n,[-500,Ut,Dn,-1,[-2,{},$t],997,Dn,-1],Ha,_n,[-500,Ut,Dn,Fc,998,Dn],Dn,Ha,xx,_x,_n,[0,ls,-1,Fc],Dn,-2,gx,ls,-1,Js,[0,Js,vw],978,Fc,_n,dx];Ti.prototype.g=Yu(o_);Sw=fs(Ti,o_),ww=class extends Oe{constructor(t){super(t)}},c_=class extends Oe{constructor(t){super(t)}g(){return Fr(this,ww,1)}},l_=[0,_n,[0,yn,sn,Ut,-1]],Zu=fs(c_,l_),Tw=class extends Oe{constructor(t){super(t)}},Aw=class extends Oe{constructor(t){super(t)}},$f=class extends Oe{constructor(t){super(t)}l(){return St(this,Tw,2)}g(){return Fr(this,Aw,5)}},h_=fs(class extends Oe{constructor(t){super(t)}},[0,Dn,$c,$p,[0,Si,[0,yn,-3],[0,sn,-3],[0,yn,-1,[0,_n,[0,yn,-2]]],_n,[0,sn,-1,Ut,sn]],Ut,-1,us,_n,[0,yn,sn],Dn,us]),u_=class extends Oe{constructor(t){super(t)}},Xa=fs(class extends Oe{constructor(t){super(t)}},[0,_n,[0,sn,-4]]),d_=class extends Oe{constructor(t){super(t)}},Kc=fs(class extends Oe{constructor(t){super(t)}},[0,_n,[0,sn,-4]]),Ew=class extends Oe{constructor(t){super(t)}},Cw=[0,yn,-1,$p,Si],f_=class extends Oe{constructor(t){super(t)}};f_.prototype.g=Yu([0,sn,-4,us]);Rw=class extends Oe{constructor(t){super(t)}},Iw=fs(class extends Oe{constructor(t){super(t)}},[0,_n,[0,1,yn,Ut,l_],us]),yx=class extends Oe{constructor(t){super(t)}},Pw=class extends Oe{constructor(t){super(t)}na(){let t=kt(this,1,void 0,void 0,b1);return t??$s()}},Lw=class extends Oe{constructor(t){super(t)}},p_=[1,2],Dw=fs(class extends Oe{constructor(t){super(t)}},[0,_n,[0,p_,Zt,[0,$p],Zt,[0,e_],yn,Ut],us]),Kp=class extends Oe{constructor(t){super(t)}},m_=[0,Ut,yn,sn,Dn,-1],vx=class extends Oe{constructor(t){super(t)}},Uw=[0,$t,-1],bx=class extends Oe{constructor(t){super(t)}},gu=[1,2,3,4,5,6],Au=class extends Oe{constructor(t){super(t)}g(){return kt(this,1,void 0,void 0,b1)!=null}l(){return Tn(kt(this,2))!=null}},qt=class extends Oe{constructor(t){super(t)}g(){return u1(kt(this,2))??!1}},g_=[0,e_,Ut,[0,yn,us,-1],[0,_w,us]],an=[0,g_,$t,[0,gu,Zt,a_,Zt,n_,Zt,t_,Zt,s_,Zt,r_,Zt,i_],Si],Ju=class extends Oe{constructor(t){super(t)}},jp=[0,an,sn,-1,yn],Nw=gr(502141897,Ju);dn[502141897]=jp;Fw=fs(class extends Oe{constructor(t){super(t)}},[0,[0,Si,-1,gw,yw],Cw]),x_=class extends Oe{constructor(t){super(t)}},__=class extends Oe{constructor(t){super(t)}},hp=[0,an,sn,[0,an],$t],Ow=gr(508968150,__);dn[508968150]=[0,an,jp,hp,sn,[0,[0,g_]]],dn[508968149]=hp;Ga=class extends Oe{constructor(t){super(t)}l(){return St(this,Kp,2)}g(){Lt(this,2)}},y_=[0,an,m_];dn[478825465]=y_;Bw=class extends Oe{constructor(t){super(t)}},v_=class extends Oe{constructor(t){super(t)}},Qp=class extends Oe{constructor(t){super(t)}},e0=class extends Oe{constructor(t){super(t)}},b_=class extends Oe{constructor(t){super(t)}},Mx=[0,an,[0,an],y_,-1],M_=[0,an,sn,yn],t0=[0,an,sn],S_=[0,an,M_,t0,sn],kw=gr(479097054,b_);dn[479097054]=[0,an,S_,Mx],dn[463370452]=Mx,dn[464864288]=M_;zw=gr(462713202,e0);dn[462713202]=S_,dn[474472470]=t0;Vw=class extends Oe{constructor(t){super(t)}},w_=class extends Oe{constructor(t){super(t)}},T_=class extends Oe{constructor(t){super(t)}},A_=class extends Oe{constructor(t){super(t)}},n0=[0,an,sn,-1,yn],up=[0,an,sn,$t];A_.prototype.g=Yu([0,an,t0,[0,an],jp,hp,n0,up]);E_=class extends Oe{constructor(t){super(t)}},Gw=gr(456383383,E_);dn[456383383]=[0,an,m_];C_=class extends Oe{constructor(t){super(t)}},Hw=gr(476348187,C_);dn[476348187]=[0,an,Uw];R_=class extends Oe{constructor(t){super(t)}},Sx=class extends Oe{constructor(t){super(t)}},I_=[0,Si,-1],Ww=gr(458105876,class extends Oe{constructor(t){super(t)}g(){let t;var e=this.v;let n=0|e[Fe];return t=bi(this,n),e=(function(i,r,s,a){var o=Sx;!a&&ho(i)&&(s=0|(r=i.v)[Fe]);var c=Nr(r,2);if(i=!1,c==null){if(a)return ix();c=[]}else if(c.constructor===Ur){if(!(2&c.J)||a)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Fe])):c=[];if(a){if(!c.length)return ix();i||(i=!0,Xc(c))}else i&&(i=!1,kc(c),c=M1(c));return!i&&32&s&&Wc(c,32),s=un(r,s,2,a=new Ur(c,o,XS,void 0)),i||ea(r,s),a})(this,e,n,t),!t&&Sx&&(e.ra=!0),e}});dn[458105876]=[0,I_,mw,[!0,us,[0,Ut,-1,Dn]],[0,$c,$t,Si]];i0=class extends Oe{constructor(t){super(t)}},P_=gr(458105758,i0);dn[458105758]=[0,an,Ut,I_];Kf=class extends Oe{constructor(t){super(t)}},wx=[0,xw,-1,Js],Xw=class extends Oe{constructor(t){super(t)}},L_=class extends Oe{constructor(t){super(t)}},dp=[1,2];L_.prototype.g=Yu([0,dp,Zt,wx,Zt,[0,_n,wx]]);D_=class extends Oe{constructor(t){super(t)}},qw=gr(443442058,D_);dn[443442058]=[0,an,Ut,yn,sn,Dn,-1,$t,sn],dn[514774813]=n0;U_=class extends Oe{constructor(t){super(t)}},Yw=gr(516587230,U_);dn[516587230]=[0,an,n0,up,sn],dn[518928384]=up;Jw=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Gs=class{};Gs.forVisionTasks=function(t){return Rc("vision",t)},Gs.forTextTasks=function(t){return Rc("text",t)},Gs.forGenAiExperimentalTasks=function(t){return Rc("genai_experimental",t)},Gs.forGenAiTasks=function(t){return Rc("genai",t)},Gs.forAudioTasks=function(t){return Rc("audio",t)},Gs.isSimdSupported=function(){return O_()};Eu=class{constructor(t){this.g=t,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(t,e=!0){if(e){let n=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(St(this.baseOptions,Au,1)?.g()||St(this.baseOptions,Au,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,r){let s=St(i.baseOptions,bx,3);if(!s){var a=s=new bx,o=new mx;Nc(a,4,gu,o)}"delegate"in r&&(r.delegate==="GPU"?(r=s,a=new Mw,Nc(r,2,gu,a)):(r=s,a=new mx,Nc(r,4,gu,a))),Je(i.baseOptions,0,3,s)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),jf(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)jf(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let r=[];for(var s=0;;){let{done:a,value:o}=await i.read();if(a)break;r.push(o),s+=o.length}if(r.length===0)return new Uint8Array(0);if(r.length===1)return r[0];i=new Uint8Array(s),s=0;for(let a of r)i.set(a,s),s+=a.length;return i})(n.modelAssetBuffer).then((i=>{jf(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let t;if(this.g.ca((e=>{t=Sw(e)})),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(t,e),this.B=void 0,Ix(this)}finishProcessing(){this.g.finishProcessing(),Ix(this)}close(){this.B=void 0,this.g.closeGraph()}};Eu.prototype.close=Eu.prototype.close;pp=class{constructor(e,n,i,r){this.g=e,this.h=n,this.m=i,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};_o=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let t=this.g;if(this.h=Gn(t.createProgram(),"Failed to create WebGL program"),this.X=Px(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=Px(this,this.H(),t.FRAGMENT_SHADER),t.linkProgram(this.h),!t.getProgramParameter(this.h,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.h)}`);this.O=t.getAttribLocation(this.h,"aVertex"),this.L=t.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let t=this.g;t.deleteProgram(this.h),t.deleteShader(this.X),t.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},Kw=class extends _o{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let t=this.g;t.activeTexture(t.TEXTURE1),this.C=ds(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.j=ds(this,t,t.NEAREST)}m(){super.m();let t=this.g;this.P=Gn(t.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Gn(t.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Gn(t.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let t=this.g;t.uniform1i(this.M,0),t.uniform1i(this.P,1),t.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},jw=class extends _o{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let t=this.g;t.activeTexture(t.TEXTURE1),this.j=ds(this,t),t.activeTexture(t.TEXTURE2),this.C=ds(this,t)}m(){super.m();let t=this.g;this.M=Gn(t.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Gn(t.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Gn(t.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let t=this.g;t.uniform1i(this.I,0),t.uniform1i(this.M,1),t.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};nn=class{constructor(t,e,n,i,r,s,a){this.g=t,this.m=e,this.j=n,this.canvas=i,this.l=r,this.width=s,this.height=a,this.j&&--Dx===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Dr(this,0)}ka(){return!!Dr(this,1)}R(){return!!Dr(this,2)}ja(){return(e=Dr(t=this,0))||(e=mp(t),e=new Uint8Array(e.map((n=>Math.round(255*n)))),t.g.push(e)),e;var t,e}ia(){return mp(this)}N(){return z_(this)}clone(){let t=[];for(let e of this.g){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=no(this),r=o0(this);i.activeTexture(i.TEXTURE1),n=ds(r,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=V_(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Qu(r,i,n),jc(r,i,!1,(()=>{G_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),gp(this)})),a0(r),gp(this)}}t.push(n)}return new nn(t,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&no(this).deleteTexture(Dr(this,2)),Dx=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.N,nn.prototype.getAsFloat32Array=nn.prototype.ia,nn.prototype.getAsUint8Array=nn.prototype.ja,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasFloat32Array=nn.prototype.ka,nn.prototype.hasUint8Array=nn.prototype.Fa;Dx=250,Qw={color:"white",lineWidth:4,radius:6};zn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.l=t,this.j=e):this.j=t}ya(t,e){if(t){var n=Ic(this);e=Qf(e),n.save();var i=n.canvas,r=0;for(let s of t)n.fillStyle=Lr(e.fillColor,{index:r,from:s}),n.strokeStyle=Lr(e.color,{index:r,from:s}),n.lineWidth=Lr(e.lineWidth,{index:r,from:s}),(t=new Path2D).arc(s.x*i.width,s.y*i.height,Lr(e.radius,{index:r,from:s}),0,2*Math.PI),n.fill(t),n.stroke(t),++r;n.restore()}}xa(t,e,n){if(t&&e){var i=Ic(this);n=Qf(n),i.save();var r=i.canvas,s=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=Lr(n.color,{index:s,from:e,to:o}),i.lineWidth=Lr(n.lineWidth,{index:s,from:e,to:o}),i.moveTo(e.x*r.width,e.y*r.height),i.lineTo(o.x*r.width,o.y*r.height)),++s,i.stroke()}i.restore()}}ua(t,e){let n=Ic(this);e=Qf(e),n.save(),n.beginPath(),n.lineWidth=Lr(e.lineWidth,{}),n.strokeStyle=Lr(e.color,{}),n.fillStyle=Lr(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}va(t,e,n=[0,0,0,255]){this.l?(function(i,r,s,a){let o=Hc(i);Nx(i,r,(c=>{Fx(i,c,s,a),(c=Ic(i)).drawImage(o.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,t,n,e):Fx(this,t.N(),n,e)}wa(t,e,n){this.l?(function(i,r,s,a){let o=Hc(i);Nx(i,r,(c=>{Ox(i,c,s,a),(c=Ic(i)).drawImage(o.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,t,e,n):Ox(this,t.N(),e,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};zn.prototype.close=zn.prototype.close,zn.prototype.drawConfidenceMask=zn.prototype.wa,zn.prototype.drawCategoryMask=zn.prototype.va,zn.prototype.drawBoundingBox=zn.prototype.ua,zn.prototype.drawConnectors=zn.prototype.xa,zn.prototype.drawLandmarks=zn.prototype.ya,zn.lerp=function(t,e,n,i,r){return Ux(i*(1-(t-e)/(n-e))+r*(1-(n-t)/(n-e)),i,r)},zn.clamp=Ux;xn=class{constructor(t,e,n,i,r,s,a){this.g=t,this.j=e,this.m=n,this.canvas=i,this.l=r,this.width=s,this.height=a,(this.j||this.m)&&--kx===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!hr(this,0)}la(){return!!hr(this,1)}R(){return!!hr(this,2)}Ca(){return H_(this)}Ba(){var t=hr(this,1);return t||(xu(this),_u(this),t=Bx(this),Dc(this),this.g.push(t),this.j=!0),t}N(){return xu(this)}clone(){let t=[];for(let e of this.g){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=io(this),r=ed(this);i.activeTexture(i.TEXTURE1),n=ds(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Qu(r,i,n),jc(r,i,!1,(()=>{_u(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Dc(this)})),a0(r),Dc(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);xu(this),_u(this),n=Bx(this),Dc(this)}t.push(n)}return new xn(t,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&hr(this,1).close(),this.m&&io(this).deleteTexture(hr(this,2)),kx=-1}};xn.prototype.close=xn.prototype.close,xn.prototype.clone=xn.prototype.clone,xn.prototype.getAsWebGLTexture=xn.prototype.N,xn.prototype.getAsImageBitmap=xn.prototype.Ba,xn.prototype.getAsImageData=xn.prototype.Ca,xn.prototype.hasWebGLTexture=xn.prototype.R,xn.prototype.hasImageBitmap=xn.prototype.la,xn.prototype.hasImageData=xn.prototype.Ea;kx=250;eT=(function(t){return class extends t{Ja(){this.i._registerModelResourcesGraphService()}}})((zx=class{constructor(t,e){this.l=!0,this.i=t,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:B_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(t){let e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){let n=t.length,i=this.i._malloc(n);this.i.HEAPU8.set(t,i),e?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(t,e,n,i,r){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Be(this,i||"input_audio",(s=>{Be(this,r=r||"audio_header",(a=>{this.i._configureAudio(s,a,t,e??0,n)}))}))}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.i._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.i.gpuOriginForWebTexturesIsBottomLeft=t}ca(t){lr(this,"__graph_config__",(e=>{t(e)})),Be(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(t){this.i.errorListener=t}attachEmptyPacketListener(t,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){let s=4*t.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(t,this.g/4),Be(this,i,(a=>{this.i._addAudioToInputStream(this.g,e,n,a,r)}))}addGpuBufferToStream(t,e,n){Be(this,e,(i=>{let[r,s]=Cx(this,t,i);this.i._addBoundTextureToStream(i,r,s,n)}))}addBoolToStream(t,e,n){Be(this,e,(i=>{this.i._addBoolToInputStream(t,i,n)}))}addDoubleToStream(t,e,n){Be(this,e,(i=>{this.i._addDoubleToInputStream(t,i,n)}))}addFloatToStream(t,e,n){Be(this,e,(i=>{this.i._addFloatToInputStream(t,i,n)}))}addIntToStream(t,e,n){Be(this,e,(i=>{this.i._addIntToInputStream(t,i,n)}))}addUintToStream(t,e,n){Be(this,e,(i=>{this.i._addUintToInputStream(t,i,n)}))}addStringToStream(t,e,n){Be(this,e,(i=>{Be(this,t,(r=>{this.i._addStringToInputStream(r,i,n)}))}))}addStringRecordToStream(t,e,n){Be(this,e,(i=>{Rx(this,Object.keys(t),(r=>{Rx(this,Object.values(t),(s=>{this.i._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)}))}))}))}addProtoToStream(t,e,n,i){Be(this,n,(r=>{Be(this,e,(s=>{let a=this.i._malloc(t.length);this.i.HEAPU8.set(t,a),this.i._addProtoToInputStream(a,t.length,s,r,i),this.i._free(a)}))}))}addEmptyPacketToStream(t,e){Be(this,t,(n=>{this.i._addEmptyPacketToInputStream(n,e)}))}addBoolVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.i._addBoolVectorEntry(r,s);this.i._addBoolVectorToInputStream(r,i,n)}))}addDoubleVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.i._addDoubleVectorEntry(r,s);this.i._addDoubleVectorToInputStream(r,i,n)}))}addFloatVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.i._addFloatVectorEntry(r,s);this.i._addFloatVectorToInputStream(r,i,n)}))}addIntVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.i._addIntVectorEntry(r,s);this.i._addIntVectorToInputStream(r,i,n)}))}addUintVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.i._addUintVectorEntry(r,s);this.i._addUintVectorToInputStream(r,i,n)}))}addStringVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Be(this,s,(a=>{this.i._addStringVectorEntry(r,a)}));this.i._addStringVectorToInputStream(r,i,n)}))}addBoolToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addBoolToInputSidePacket(t,n)}))}addDoubleToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addDoubleToInputSidePacket(t,n)}))}addFloatToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addFloatToInputSidePacket(t,n)}))}addIntToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addIntToInputSidePacket(t,n)}))}addUintToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addUintToInputSidePacket(t,n)}))}addStringToInputSidePacket(t,e){Be(this,e,(n=>{Be(this,t,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(t,e,n){Be(this,n,(i=>{Be(this,e,(r=>{let s=this.i._malloc(t.length);this.i.HEAPU8.set(t,s),this.i._addProtoToInputSidePacket(s,t.length,r,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.i._addBoolVectorEntry(i,r);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.i._addDoubleVectorEntry(i,r);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.i._addFloatVectorEntry(i,r);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.i._addIntVectorEntry(i,r);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.i._addUintVectorEntry(i,r);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Be(this,r,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(t,e){lr(this,t,e),Be(this,t,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(t,e){lr(this,t,e),Be(this,t,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(t,e){lr(this,t,e),Be(this,t,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(t,e){lr(this,t,e),Be(this,t,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(t,e){lr(this,t,e),Be(this,t,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(t,e){lr(this,t,e),Be(this,t,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(t,e,n){lr(this,t,e),Be(this,t,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(t,e,n){os(this,t,e),Be(this,t,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(t,e,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),lr(this,t,((i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)})),Be(this,t,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends zx{get ga(){return this.i}pa(t,e,n){Be(this,e,(i=>{let[r,s]=Cx(this,t,i);this.ga._addBoundTextureAsImageToStream(i,r,s,n)}))}Z(t,e){lr(this,t,e),Be(this,t,(n=>{this.ga._attachImageListener(n)}))}aa(t,e){os(this,t,e),Be(this,t,(n=>{this.ga._attachImageVectorListener(n)}))}})),Zi=class extends eT{};ii=class extends Eu{constructor(t,e,n,i){super(t),this.g=t,this.X=e,this.U=n,this.oa=i,this.P=new _o}l(t,e=!0){if("runningMode"in t&&Lt(this.baseOptions,2,Vc(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e)}close(){this.P.close(),super.close()}};ii.prototype.close=ii.prototype.close;gi=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect_in",!1),this.j={detections:[]},Je(t=this.h=new Ju,0,1,e=new qt),Ge(this.h,2,.5),Ge(this.h,3,.3)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"minDetectionConfidence"in t&&Ge(this.h,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ge(this.h,3,t.minSuppressionThreshold??.3),this.l(t)}F(t,e){return this.j={detections:[]},Ji(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},xr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect_in"),Et(t,"detections");let e=new wi;mr(e,Nw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect_in"),mt(n,"DETECTIONS:detections"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(let s of i)i=h_(s),this.j.detections.push(F_(i));Ie(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};gi.prototype.detectForVideo=gi.prototype.G,gi.prototype.detect=gi.prototype.F,gi.prototype.setOptions=gi.prototype.o,gi.createFromModelPath=async function(t,e){return _t(gi,t,{baseOptions:{modelAssetPath:e}})},gi.createFromModelBuffer=function(t,e){return _t(gi,t,{baseOptions:{modelAssetBuffer:e}})},gi.createFromOptions=function(t,e){return _t(gi,t,e)};c0=Yi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),l0=Yi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),h0=Yi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),X_=Yi([474,475],[475,476],[476,477],[477,474]),u0=Yi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),d0=Yi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),q_=Yi([469,470],[470,471],[471,472],[472,469]),f0=Yi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Y_=[...c0,...l0,...h0,...u0,...d0,...f0],Z_=Yi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Gt=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Je(t=this.h=new __,0,1,e=new qt),this.A=new x_,Je(this.h,0,3,this.A),this.u=new Ju,Je(this.h,0,2,this.u),Or(this.u,4,1),Ge(this.u,2,.5),Ge(this.A,2,.5),Ge(this.h,4,.5)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"numFaces"in t&&Or(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ge(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.h,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ge(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,e){return Vx(this),Ji(this,t,e),this.j}G(t,e,n){return Vx(this),xr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),Et(t,"face_landmarks");let e=new wi;mr(e,Ow,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"NORM_LANDMARKS:face_landmarks"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("face_landmarks",((i,r)=>{for(let s of i)i=Kc(s),this.j.faceLandmarks.push($u(i));Ie(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Ie(this,i)})),this.outputFaceBlendshapes&&(Et(t,"blendshapes"),mt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=Zu(s),this.j.faceBlendshapes.push(r0(i.g()??[]));Ie(this,r)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Ie(this,i)}))),this.outputFacialTransformationMatrixes&&(Et(t,"face_geometry"),mt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=St(i=Fw(s),Ew,2))&&this.j.facialTransformationMatrixes.push({rows:Di(i,1)??0??0,columns:Di(i,2)??0??0,data:Ws(i,3,ur,Hs()).slice()??[]});Ie(this,r)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Ie(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Gt.prototype.detectForVideo=Gt.prototype.G,Gt.prototype.detect=Gt.prototype.F,Gt.prototype.setOptions=Gt.prototype.o,Gt.createFromModelPath=function(t,e){return _t(Gt,t,{baseOptions:{modelAssetPath:e}})},Gt.createFromModelBuffer=function(t,e){return _t(Gt,t,{baseOptions:{modelAssetBuffer:e}})},Gt.createFromOptions=function(t,e){return _t(Gt,t,e)},Gt.FACE_LANDMARKS_LIPS=c0,Gt.FACE_LANDMARKS_LEFT_EYE=l0,Gt.FACE_LANDMARKS_LEFT_EYEBROW=h0,Gt.FACE_LANDMARKS_LEFT_IRIS=X_,Gt.FACE_LANDMARKS_RIGHT_EYE=u0,Gt.FACE_LANDMARKS_RIGHT_EYEBROW=d0,Gt.FACE_LANDMARKS_RIGHT_IRIS=q_,Gt.FACE_LANDMARKS_FACE_OVAL=f0,Gt.FACE_LANDMARKS_CONTOURS=Y_,Gt.FACE_LANDMARKS_TESSELATION=Z_;p0=Yi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Qn=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Je(t=this.j=new b_,0,1,e=new qt),this.u=new e0,Je(this.j,0,2,this.u),this.D=new Qp,Je(this.u,0,3,this.D),this.A=new v_,Je(this.u,0,2,this.A),this.h=new Bw,Je(this.j,0,3,this.h),Ge(this.A,2,.5),Ge(this.u,4,.5),Ge(this.D,2,.5)}get baseOptions(){return St(this.j,qt,1)}set baseOptions(t){Je(this.j,0,1,t)}o(t){if(Or(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ge(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.u,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ge(this.D,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ga,n=e,i=fp(t.cannedGesturesClassifierOptions,St(this.h,Ga,3)?.l());Je(n,0,2,i),Je(this.h,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&St(this.h,Ga,3)?.g();return t.customGesturesClassifierOptions?(Je(n=e=new Ga,0,2,i=fp(t.customGesturesClassifierOptions,St(this.h,Ga,4)?.l())),Je(this.h,0,4,e)):t.customGesturesClassifierOptions===void 0&&St(this.h,Ga,4)?.g(),this.l(t)}Ha(t,e){return Gx(this),Ji(this,t,e),Hx(this)}Ia(t,e,n){return Gx(this),xr(this,t,n,e),Hx(this)}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),Et(t,"hand_gestures"),Et(t,"hand_landmarks"),Et(t,"world_hand_landmarks"),Et(t,"handedness");let e=new wi;mr(e,kw,this.j);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"HAND_GESTURES:hand_gestures"),mt(n,"LANDMARKS:hand_landmarks"),mt(n,"WORLD_LANDMARKS:world_hand_landmarks"),mt(n,"HANDEDNESS:handedness"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(let s of i){i=Kc(s);let a=[];for(let o of Fr(i,d_,1))a.push({x:Jt(o,1)??0,y:Jt(o,2)??0,z:Jt(o,3)??0,visibility:Jt(o,4)??0});this.landmarks.push(a)}Ie(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ie(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(let s of i){i=Xa(s);let a=[];for(let o of Fr(i,u_,1))a.push({x:Jt(o,1)??0,y:Jt(o,2)??0,z:Jt(o,3)??0,visibility:Jt(o,4)??0});this.worldLandmarks.push(a)}Ie(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ie(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,r)=>{this.gestures.push(...Wx(i,!1)),Ie(this,r)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Ie(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{this.handedness.push(...Wx(i)),Ie(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Qn.prototype.recognizeForVideo=Qn.prototype.Ia,Qn.prototype.recognize=Qn.prototype.Ha,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=function(t,e){return _t(Qn,t,{baseOptions:{modelAssetPath:e}})},Qn.createFromModelBuffer=function(t,e){return _t(Qn,t,{baseOptions:{modelAssetBuffer:e}})},Qn.createFromOptions=function(t,e){return _t(Qn,t,e)},Qn.HAND_CONNECTIONS=p0;ei=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Je(t=this.h=new e0,0,1,e=new qt),this.u=new Qp,Je(this.h,0,3,this.u),this.j=new v_,Je(this.h,0,2,this.j),Or(this.j,3,1),Ge(this.j,2,.5),Ge(this.u,2,.5),Ge(this.h,4,.5)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"numHands"in t&&Or(this.j,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ge(this.j,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.h,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ge(this.u,2,t.minHandPresenceConfidence??.5),this.l(t)}F(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ji(this,t,e),Xx(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],xr(this,t,n,e),Xx(this)}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),Et(t,"hand_landmarks"),Et(t,"world_hand_landmarks"),Et(t,"handedness");let e=new wi;mr(e,zw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"LANDMARKS:hand_landmarks"),mt(n,"WORLD_LANDMARKS:world_hand_landmarks"),mt(n,"HANDEDNESS:handedness"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(let s of i)i=Kc(s),this.landmarks.push($u(i));Ie(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ie(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(let s of i)i=Xa(s),this.worldLandmarks.push(Oc(i));Ie(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ie(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{var s=this.handedness,a=s.push;let o=[];for(let c of i){i=Zu(c);let l=[];for(let h of i.g())l.push({score:Jt(h,2)??0,index:Di(h,1)??0??-1,categoryName:Tn(kt(h,3))??""??"",displayName:Tn(kt(h,4))??""??""});o.push(l)}a.call(s,...o),Ie(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ei.prototype.detectForVideo=ei.prototype.G,ei.prototype.detect=ei.prototype.F,ei.prototype.setOptions=ei.prototype.o,ei.createFromModelPath=function(t,e){return _t(ei,t,{baseOptions:{modelAssetPath:e}})},ei.createFromModelBuffer=function(t,e){return _t(ei,t,{baseOptions:{modelAssetBuffer:e}})},ei.createFromOptions=function(t,e){return _t(ei,t,e)},ei.HAND_CONNECTIONS=p0;J_=Yi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Bt=class extends ii{constructor(t,e){super(new Zi(t,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Je(t=this.j=new A_,0,1,e=new qt),this.I=new Qp,Je(this.j,0,2,this.I),this.W=new Vw,Je(this.j,0,3,this.W),this.u=new Ju,Je(this.j,0,4,this.u),this.O=new x_,Je(this.j,0,5,this.O),this.A=new w_,Je(this.j,0,6,this.A),this.M=new T_,Je(this.j,0,7,this.M),Ge(this.u,2,.5),Ge(this.u,3,.3),Ge(this.O,2,.5),Ge(this.A,2,.5),Ge(this.A,3,.3),Ge(this.M,2,.5),Ge(this.I,2,.5)}get baseOptions(){return St(this.j,qt,1)}set baseOptions(t){Je(this.j,0,1,t)}o(t){return"minFaceDetectionConfidence"in t&&Ge(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ge(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ge(this.O,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ge(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ge(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ge(this.M,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ge(this.I,2,t.minHandLandmarksConfidence??.5),this.l(t)}F(t,e,n){let i=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:n,qx(this),Ji(this,t,i),Yx(this)}G(t,e,n,i){let r=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,qx(this),xr(this,t,r,e),Yx(this)}m(){var t=new Ti;Wt(t,"input_frames_image"),Et(t,"pose_landmarks"),Et(t,"pose_world_landmarks"),Et(t,"face_landmarks"),Et(t,"left_hand_landmarks"),Et(t,"left_hand_world_landmarks"),Et(t,"right_hand_landmarks"),Et(t,"right_hand_world_landmarks");let e=new wi,n=new ux;Mi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))Lt(r,2,Fu(s,0,Gc));else{if(!(typeof s=="string"||s instanceof dr||vp(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");cs(r,2,Mp(s,!1),$s())}})(n,this.j.g());let i=new ri;Mi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Op(i,8,ux,n),zt(i,"IMAGE:input_frames_image"),mt(i,"POSE_LANDMARKS:pose_landmarks"),mt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),mt(i,"FACE_LANDMARKS:face_landmarks"),mt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),mt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),mt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),mt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(e),Ni(t,i),Ku(this,t),this.g.attachProtoListener("pose_landmarks",((r,s)=>{pu(r,this.h.poseLandmarks),Ie(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(r=>{Ie(this,r)})),this.g.attachProtoListener("pose_world_landmarks",((r,s)=>{var a=this.h.poseWorldLandmarks;r=Xa(r),a.push(Oc(r)),Ie(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(r=>{Ie(this,r)})),this.outputPoseSegmentationMasks&&(mt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),to(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((r,s)=>{this.h.poseSegmentationMasks=[ro(this,r,!0,!this.D)],Ie(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(r=>{this.h.poseSegmentationMasks=[],Ie(this,r)}))),this.g.attachProtoListener("face_landmarks",((r,s)=>{pu(r,this.h.faceLandmarks),Ie(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{Ie(this,r)})),this.outputFaceBlendshapes&&(Et(t,"extra_blendshapes"),mt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((r,s)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(r=Zu(r),a.push(r0(r.g()??[]))),Ie(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(r=>{Ie(this,r)}))),this.g.attachProtoListener("left_hand_landmarks",((r,s)=>{pu(r,this.h.leftHandLandmarks),Ie(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(r=>{Ie(this,r)})),this.g.attachProtoListener("left_hand_world_landmarks",((r,s)=>{var a=this.h.leftHandWorldLandmarks;r=Xa(r),a.push(Oc(r)),Ie(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(r=>{Ie(this,r)})),this.g.attachProtoListener("right_hand_landmarks",((r,s)=>{pu(r,this.h.rightHandLandmarks),Ie(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(r=>{Ie(this,r)})),this.g.attachProtoListener("right_hand_world_landmarks",((r,s)=>{var a=this.h.rightHandWorldLandmarks;r=Xa(r),a.push(Oc(r)),Ie(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(r=>{Ie(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Bt.prototype.detectForVideo=Bt.prototype.G,Bt.prototype.detect=Bt.prototype.F,Bt.prototype.setOptions=Bt.prototype.o,Bt.createFromModelPath=function(t,e){return _t(Bt,t,{baseOptions:{modelAssetPath:e}})},Bt.createFromModelBuffer=function(t,e){return _t(Bt,t,{baseOptions:{modelAssetBuffer:e}})},Bt.createFromOptions=function(t,e){return _t(Bt,t,e)},Bt.HAND_CONNECTIONS=p0,Bt.POSE_CONNECTIONS=J_,Bt.FACE_LANDMARKS_LIPS=c0,Bt.FACE_LANDMARKS_LEFT_EYE=l0,Bt.FACE_LANDMARKS_LEFT_EYEBROW=h0,Bt.FACE_LANDMARKS_LEFT_IRIS=X_,Bt.FACE_LANDMARKS_RIGHT_EYE=u0,Bt.FACE_LANDMARKS_RIGHT_EYEBROW=d0,Bt.FACE_LANDMARKS_RIGHT_IRIS=q_,Bt.FACE_LANDMARKS_FACE_OVAL=f0,Bt.FACE_LANDMARKS_CONTOURS=Y_,Bt.FACE_LANDMARKS_TESSELATION=Z_;xi=class extends ii{constructor(t,e){super(new Zi(t,e),"input_image","norm_rect",!0),this.j={classifications:[]},Je(t=this.h=new E_,0,1,e=new qt)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return Je(this.h,0,2,fp(t,St(this.h,Kp,2))),this.l(t)}sa(t,e){return this.j={classifications:[]},Ji(this,t,e),this.j}ta(t,e,n){return this.j={classifications:[]},xr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"input_image"),Wt(t,"norm_rect"),Et(t,"classifications");let e=new wi;mr(e,Gw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),zt(n,"IMAGE:input_image"),zt(n,"NORM_RECT:norm_rect"),mt(n,"CLASSIFICATIONS:classifications"),n.o(e),Ni(t,n),this.g.attachProtoListener("classifications",((i,r)=>{this.j=Zw(Iw(i)),Ie(this,r)})),this.g.attachEmptyPacketListener("classifications",(i=>{Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};xi.prototype.classifyForVideo=xi.prototype.ta,xi.prototype.classify=xi.prototype.sa,xi.prototype.setOptions=xi.prototype.o,xi.createFromModelPath=function(t,e){return _t(xi,t,{baseOptions:{modelAssetPath:e}})},xi.createFromModelBuffer=function(t,e){return _t(xi,t,{baseOptions:{modelAssetBuffer:e}})},xi.createFromOptions=function(t,e){return _t(xi,t,e)};ti=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect",!0),this.h=new C_,this.embeddings={embeddings:[]},Je(t=this.h,0,1,e=new qt)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){var e=this.h,n=St(this.h,vx,2);return n=n?n.clone():new vx,t.l2Normalize!==void 0?Lt(n,1,Vc(t.l2Normalize)):"l2Normalize"in t&&Lt(n,1),t.quantize!==void 0?Lt(n,2,Vc(t.quantize)):"quantize"in t&&Lt(n,2),Je(e,0,2,n),this.l(t)}za(t,e){return Ji(this,t,e),this.embeddings}Aa(t,e,n){return xr(this,t,n,e),this.embeddings}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),Et(t,"embeddings_out");let e=new wi;mr(e,Hw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"EMBEDDINGS:embeddings_out"),n.o(e),Ni(t,n),this.g.attachProtoListener("embeddings_out",((i,r)=>{i=Dw(i),this.embeddings=(function(s){return{embeddings:Fr(s,Lw,1).map((a=>{let o={headIndex:Di(a,3)??0??-1,headName:Tn(kt(a,4))??""??""};var c=a.v;return w1(c,0|c[Fe],yx,Yf(a,1))!==void 0?(a=Ws(a=St(a,yx,Yf(a,1),void 0),1,ur,Hs()),o.floatEmbedding=a.slice()):(c=new Uint8Array(0),o.quantizedEmbedding=St(a,Pw,Yf(a,2),void 0)?.na()?.h()??c),o})),timestampMs:N_(E1(s))}})(i),Ie(this,r)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ti.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=Ax(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=Ax(Tx(t.quantizedEmbedding),Tx(e.quantizedEmbedding))}return t},ti.prototype.embedForVideo=ti.prototype.Aa,ti.prototype.embed=ti.prototype.za,ti.prototype.setOptions=ti.prototype.o,ti.createFromModelPath=function(t,e){return _t(ti,t,{baseOptions:{modelAssetPath:e}})},ti.createFromModelBuffer=function(t,e){return _t(ti,t,{baseOptions:{modelAssetBuffer:e}})},ti.createFromOptions=function(t,e){return _t(ti,t,e)};Cu=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};Cu.prototype.close=Cu.prototype.close;Vn=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new i0,this.A=new R_,Je(this.h,0,3,this.A),Je(t=this.h,0,1,e=new qt)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Lt(this.h,2,Zc(t.displayNamesLocale)):"displayNamesLocale"in t&&Lt(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}L(){tT(this)}segment(t,e,n){let i=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:n,Zx(this),Ji(this,t,i),Jx(this)}La(t,e,n,i){let r=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Zx(this),xr(this,t,r,e),Jx(this)}Da(){return this.u}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect");let e=new wi;mr(e,P_,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),n.o(e),Ni(t,n),Ku(this,t),this.outputConfidenceMasks&&(Et(t,"confidence_masks"),mt(n,"CONFIDENCE_MASKS:confidence_masks"),to(this,"confidence_masks"),this.g.aa("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>ro(this,s,!0,!this.j))),Ie(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ie(this,i)}))),this.outputCategoryMask&&(Et(t,"category_mask"),mt(n,"CATEGORY_MASK:category_mask"),to(this,"category_mask"),this.g.Z("category_mask",((i,r)=>{this.categoryMask=ro(this,i,!1,!this.j),Ie(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ie(this,i)}))),Et(t,"quality_scores"),mt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Ie(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Vn.prototype.getLabels=Vn.prototype.Da,Vn.prototype.segmentForVideo=Vn.prototype.La,Vn.prototype.segment=Vn.prototype.segment,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(t,e){return _t(Vn,t,{baseOptions:{modelAssetPath:e}})},Vn.createFromModelBuffer=function(t,e){return _t(Vn,t,{baseOptions:{modelAssetBuffer:e}})},Vn.createFromOptions=function(t,e){return _t(Vn,t,e)};Ru=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};Ru.prototype.close=Ru.prototype.close;Xi=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new i0,this.u=new R_,Je(this.h,0,3,this.u),Je(t=this.h,0,1,e=new qt)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,i){let r=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new L_,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var s=new Kf;cs(s,3,Vc(!0),!1),cs(s,1,Lc(e.keypoint.x),0),cs(s,2,Lc(e.keypoint.y),0),Nc(i,1,dp,s)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new Xw;for(s of e.scribble)cs(e=new Kf,3,Vc(!0),!1),cs(e,1,Lc(s.x),0),cs(e,2,Lc(s.y),0),Op(o,1,Kf,e);Nc(i,2,dp,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Ji(this,t,r);e:{try{let o=new Ru(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break e}this.j(o)}finally{ju(this)}a=void 0}return a}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"roi_in"),Wt(t,"norm_rect_in");let e=new wi;mr(e,P_,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),zt(n,"IMAGE:image_in"),zt(n,"ROI:roi_in"),zt(n,"NORM_RECT:norm_rect_in"),n.o(e),Ni(t,n),Ku(this,t),this.outputConfidenceMasks&&(Et(t,"confidence_masks"),mt(n,"CONFIDENCE_MASKS:confidence_masks"),to(this,"confidence_masks"),this.g.aa("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>ro(this,s,!0,!this.j))),Ie(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ie(this,i)}))),this.outputCategoryMask&&(Et(t,"category_mask"),mt(n,"CATEGORY_MASK:category_mask"),to(this,"category_mask"),this.g.Z("category_mask",((i,r)=>{this.categoryMask=ro(this,i,!1,!this.j),Ie(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ie(this,i)}))),Et(t,"quality_scores"),mt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Ie(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Xi.prototype.segment=Xi.prototype.segment,Xi.prototype.setOptions=Xi.prototype.o,Xi.createFromModelPath=function(t,e){return _t(Xi,t,{baseOptions:{modelAssetPath:e}})},Xi.createFromModelBuffer=function(t,e){return _t(Xi,t,{baseOptions:{modelAssetBuffer:e}})},Xi.createFromOptions=function(t,e){return _t(Xi,t,e)};_i=class extends ii{constructor(t,e){super(new Zi(t,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Je(t=this.h=new D_,0,1,e=new qt)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Lt(this.h,2,Zc(t.displayNamesLocale)):"displayNamesLocale"in t&&Lt(this.h,2),t.maxResults!==void 0?Or(this.h,3,t.maxResults):"maxResults"in t&&Lt(this.h,3),t.scoreThreshold!==void 0?Ge(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&Lt(this.h,4),t.categoryAllowlist!==void 0?Mu(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&Lt(this.h,5),t.categoryDenylist!==void 0?Mu(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&Lt(this.h,6),this.l(t)}F(t,e){return this.j={detections:[]},Ji(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},xr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"input_frame_gpu"),Wt(t,"norm_rect"),Et(t,"detections");let e=new wi;mr(e,qw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),zt(n,"IMAGE:input_frame_gpu"),zt(n,"NORM_RECT:norm_rect"),mt(n,"DETECTIONS:detections"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(let s of i)i=h_(s),this.j.detections.push(F_(i));Ie(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Ie(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};_i.prototype.detectForVideo=_i.prototype.G,_i.prototype.detect=_i.prototype.F,_i.prototype.setOptions=_i.prototype.o,_i.createFromModelPath=async function(t,e){return _t(_i,t,{baseOptions:{modelAssetPath:e}})},_i.createFromModelBuffer=function(t,e){return _t(_i,t,{baseOptions:{modelAssetBuffer:e}})},_i.createFromOptions=function(t,e){return _t(_i,t,e)};xp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((t=>{t.close()}))}};xp.prototype.close=xp.prototype.close;ni=class extends ii{constructor(t,e){super(new Zi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Je(t=this.h=new U_,0,1,e=new qt),this.A=new T_,Je(this.h,0,3,this.A),this.j=new w_,Je(this.h,0,2,this.j),Or(this.j,4,1),Ge(this.j,2,.5),Ge(this.A,2,.5),Ge(this.h,4,.5)}get baseOptions(){return St(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"numPoses"in t&&Or(this.j,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ge(this.j,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.h,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ge(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}F(t,e,n){let i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,$x(this),Ji(this,t,i),Kx(this)}G(t,e,n,i){let r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,$x(this),xr(this,t,r,e),Kx(this)}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),Et(t,"normalized_landmarks"),Et(t,"world_landmarks"),Et(t,"segmentation_masks");let e=new wi;mr(e,Yw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"NORM_LANDMARKS:normalized_landmarks"),mt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(e),Ni(t,n),Ku(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((i,r)=>{this.landmarks=[];for(let s of i)i=Kc(s),this.landmarks.push($u(i));Ie(this,r)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Ie(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,r)=>{this.worldLandmarks=[];for(let s of i)i=Xa(s),this.worldLandmarks.push(Oc(i));Ie(this,r)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Ie(this,i)})),this.outputSegmentationMasks&&(mt(n,"SEGMENTATION_MASK:segmentation_masks"),to(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,r)=>{this.segmentationMasks=i.map((s=>ro(this,s,!0,!this.u))),Ie(this,r)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Ie(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ni.prototype.detectForVideo=ni.prototype.G,ni.prototype.detect=ni.prototype.F,ni.prototype.setOptions=ni.prototype.o,ni.createFromModelPath=function(t,e){return _t(ni,t,{baseOptions:{modelAssetPath:e}})},ni.createFromModelBuffer=function(t,e){return _t(ni,t,{baseOptions:{modelAssetBuffer:e}})},ni.createFromOptions=function(t,e){return _t(ni,t,e)},ni.POSE_CONNECTIONS=J_});var cm=0,jd=1,lm=2;var Qd=1,hm=2,sr=3,zi=0,Bn=1,pi=2,ar=0,Ss=1,Ds=2,ef=3,tf=4,um=5,Zr=100,dm=101,fm=102,pm=103,mm=104,gm=200,xm=201,_m=202,ym=203,Ll=204,Dl=205,vm=206,bm=207,Mm=208,Sm=209,wm=210,Tm=211,Am=212,Em=213,Cm=214,lh=0,hh=1,uh=2,ws=3,dh=4,fh=5,ph=6,mh=7,nf=0,Rm=1,Im=2,Cr=0,Pm=1,Lm=2,Dm=3,gh=4,Um=5,Nm=6,Fm=7;var rf=300,Us=301,Ns=302,xh=303,_h=304,pc=306,Ul=1e3,tr=1001,Nl=1002,Zn=1003,Om=1004;var mc=1005;var li=1006,yh=1007;var ns=1008;var Hi=1009,sf=1010,af=1011,Ua=1012,vh=1013,is=1014,Wi=1015,Rr=1016,bh=1017,Mh=1018,Na=1020,of=35902,cf=35899,lf=1021,hf=1022,Ii=1023,va=1026,Fa=1027,Sh=1028,wh=1029,Th=1030,Ah=1031;var Eh=1033,gc=33776,xc=33777,_c=33778,yc=33779,Ch=35840,Rh=35841,Ih=35842,Ph=35843,Lh=36196,Dh=37492,Uh=37496,Nh=37808,Fh=37809,Oh=37810,Bh=37811,kh=37812,zh=37813,Vh=37814,Gh=37815,Hh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,Zh=37821,Jh=36492,$h=36494,Kh=36495,jh=36283,Qh=36284,eu=36285,tu=36286;var No=2300,Fl=2301,Pl=2302,kd=2400,zd=2401,Vd=2402;var Bm=3200,km=3201;var uf=0,zm=1,Ir="",wn="srgb",Ts="srgb-linear",Fo="linear",Pt="srgb";var bs=7680;var Gd=519,Vm=512,Gm=513,Hm=514,df=515,Wm=516,Xm=517,qm=518,Ym=519,Hd=35044,ff=35048;var pf="300 es",ki=2e3,Oo=2001;function mf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Bo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Zm(){let t=Bo("canvas");return t.style.display="block",t}var I0={},ba=null;function gf(...t){let e="THREE."+t.shift();ba?ba("log",e,...t):console.log(e,...t)}function je(...t){let e="THREE."+t.shift();ba?ba("warn",e,...t):console.warn(e,...t)}function ct(...t){let e="THREE."+t.shift();ba?ba("error",e,...t):console.error(e,...t)}function Ma(...t){let e=t.join(" ");e in I0||(I0[e]=!0,je(...t))}function Jm(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var Tr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hd=Math.PI/180,Ol=180/Math.PI;function Oa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[t&255]+Rn[t>>8&255]+Rn[t>>16&255]+Rn[t>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[n&63|128]+Rn[n>>8&255]+"-"+Rn[n>>16&255]+Rn[n>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function _2(t,e){return(t%e+e)%e}function ud(t,e,n){return(1-n)*t+n*e}function So(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Yn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var pe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ar=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(o<=0){e[n+0]=c,e[n+1]=l,e[n+2]=h,e[n+3]=u;return}if(o>=1){e[n+0]=d,e[n+1]=f,e[n+2]=m,e[n+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let A=Math.acos(g),b=Math.sin(A);p=Math.sin(p*A)/b,o=Math.sin(o*A)/b,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+x*o;let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[n]=c,e[n+1]=l,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[n]=o*m+h*u+c*f-l*d,e[n+1]=c*m+h*d+l*u-o*f,e[n+2]=l*m+h*f+o*d-c*u,e[n+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),f=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,n=Math.sin(n*l)/h,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(P0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(P0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dd=new N,P0=new Ar,it=class t{constructor(e,n,i,r,s,a,o,c,l){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],A=r[1],b=r[4],w=r[7],P=r[2],_=r[5],S=r[8];return s[0]=a*x+o*A+c*P,s[3]=a*g+o*b+c*_,s[6]=a*p+o*w+c*S,s[1]=l*x+h*A+u*P,s[4]=l*g+h*b+u*_,s[7]=l*p+h*w+u*S,s[2]=d*x+f*A+m*P,s[5]=d*g+f*b+m*_,s[8]=d*p+f*w+m*S,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return n*a*h-n*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,m=n*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*n-r*c)*x,e[5]=(r*s-o*n)*x,e[6]=f*x,e[7]=(i*c-l*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(fd.makeScale(e,n)),this}rotate(e){return this.premultiply(fd.makeRotation(-e)),this}translate(e,n){return this.premultiply(fd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fd=new it,L0=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D0=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y2(){let t={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(r.r=ya(r.r),r.g=ya(r.g),r.b=ya(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?Fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ma("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ma("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ts]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}var gt=y2();function wr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ya(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var aa,Bl=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{aa===void 0&&(aa=Bo("canvas")),aa.width=e.width,aa.height=e.height;let r=aa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=aa}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Bo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(wr(n[i]/255)*255):n[i]=wr(n[i]);return{data:n,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v2=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(pd(r[a].image)):s.push(pd(r[a]))}else s=pd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function pd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Bl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var b2=0,md=new N,On=class t extends Tr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=tr,r=tr,s=li,a=ns,o=Ii,c=Hi,l=t.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=Oa(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ul:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ul:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=rf;On.DEFAULT_ANISOTROPY=1;var bt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(l+1)/2,w=(f+1)/2,P=(p+1)/2,_=(h+d)/4,S=(u+x)/4,R=(m+g)/4;return b>w&&b>P?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=_/i,s=S/i):w>P?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=_/r,s=R/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=S/s,r=R/s),this.set(i,r,s,n),this}let A=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Tr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new bt(0,0,e,n),this.scissorTest=!1,this.viewport=new bt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new On(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Sa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends kl{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ko=class extends On{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends On{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Fi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Fi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Fi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(s,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),al.subVectors(this.max,wo),oa.subVectors(e.a,wo),ca.subVectors(e.b,wo),la.subVectors(e.c,wo),Vr.subVectors(ca,oa),Gr.subVectors(la,ca),xs.subVectors(oa,la);let n=[0,-Vr.z,Vr.y,0,-Gr.z,Gr.y,0,-xs.z,xs.y,Vr.z,0,-Vr.x,Gr.z,0,-Gr.x,xs.z,0,-xs.x,-Vr.y,Vr.x,0,-Gr.y,Gr.x,0,-xs.y,xs.x,0];return!gd(n,oa,ca,la,al)||(n=[1,0,0,0,1,0,0,0,1],!gd(n,oa,ca,la,al))?!1:(ol.crossVectors(Vr,Gr),n=[ol.x,ol.y,ol.z],gd(n,oa,ca,la,al))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yr=[new N,new N,new N,new N,new N,new N,new N,new N],Fi=new N,sl=new nr,oa=new N,ca=new N,la=new N,Vr=new N,Gr=new N,xs=new N,wo=new N,al=new N,ol=new N,_s=new N;function gd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){_s.fromArray(t,s);let o=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),c=e.dot(_s),l=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var M2=new nr,To=new N,xd=new N,Ri=class{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):M2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let n=To.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(To,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(xd)),this.expandByPoint(To.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vr=new N,_d=new N,cl=new N,Hr=new N,yd=new N,ll=new N,vd=new N,As=class{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=vr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,n),vr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){_d.copy(e).add(n).multiplyScalar(.5),cl.copy(n).sub(e).normalize(),Hr.copy(this.origin).sub(_d);let s=e.distanceTo(n)*.5,a=-this.direction.dot(cl),o=Hr.dot(this.direction),c=-Hr.dot(cl),l=Hr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_d).addScaledVector(cl,d),f}intersectSphere(e,n){vr.subVectors(e.center,this.origin);let i=vr.dot(this.direction),r=vr.dot(vr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,n,i,r,s){yd.subVectors(n,e),ll.subVectors(i,e),vd.crossVectors(yd,ll);let a=this.direction.dot(vd),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hr.subVectors(this.origin,e);let c=o*this.direction.dot(ll.crossVectors(Hr,ll));if(c<0)return null;let l=o*this.direction.dot(yd.cross(Hr));if(l<0||c+l>a)return null;let h=-o*Hr.dot(vd);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class t{constructor(e,n,i,r,s,a,o,c,l,h,u,d,f,m,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,h,u,d,f,m,x,g)}set(e,n,i,r,s,a,o,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),s=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=f+m*l,n[5]=d-x*l,n[9]=-o*c,n[2]=x-d*l,n[6]=m+f*l,n[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;n[0]=d+x*o,n[4]=m*o-f,n[8]=a*l,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-m,n[6]=x+d*o,n[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;n[0]=d-x*o,n[4]=-a*u,n[8]=m+f*o,n[1]=f+m*o,n[5]=a*h,n[9]=x-d*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;n[0]=c*h,n[4]=m*l-f,n[8]=d*l+x,n[1]=c*u,n[5]=x*l+d,n[9]=f*l-m,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;n[0]=c*h,n[4]=x-d*u,n[8]=m*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-l*h,n[6]=f*u+m,n[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+x,n[5]=a*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=o*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S2,e,w2)}lookAt(e,n,i){let r=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Wr.crossVectors(i,oi),Wr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Wr.crossVectors(i,oi)),Wr.normalize(),hl.crossVectors(oi,Wr),r[0]=Wr.x,r[4]=hl.x,r[8]=oi.x,r[1]=Wr.y,r[5]=hl.y,r[9]=oi.y,r[2]=Wr.z,r[6]=hl.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],A=i[3],b=i[7],w=i[11],P=i[15],_=r[0],S=r[4],R=r[8],y=r[12],v=r[1],I=r[5],L=r[9],V=r[13],D=r[2],O=r[6],B=r[10],J=r[14],H=r[3],Q=r[7],ce=r[11],Se=r[15];return s[0]=a*_+o*v+c*D+l*H,s[4]=a*S+o*I+c*O+l*Q,s[8]=a*R+o*L+c*B+l*ce,s[12]=a*y+o*V+c*J+l*Se,s[1]=h*_+u*v+d*D+f*H,s[5]=h*S+u*I+d*O+f*Q,s[9]=h*R+u*L+d*B+f*ce,s[13]=h*y+u*V+d*J+f*Se,s[2]=m*_+x*v+g*D+p*H,s[6]=m*S+x*I+g*O+p*Q,s[10]=m*R+x*L+g*B+p*ce,s[14]=m*y+x*V+g*J+p*Se,s[3]=A*_+b*v+w*D+P*H,s[7]=A*S+b*I+w*O+P*Q,s[11]=A*R+b*L+w*B+P*ce,s[15]=A*y+b*V+w*J+P*Se,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*f-i*c*f)+x*(+n*c*f-n*l*d+s*a*d-r*a*f+r*l*h-s*c*h)+g*(+n*l*u-n*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-r*o*h-n*c*u+n*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],A=u*g*l-x*d*l+x*c*f-o*g*f-u*c*p+o*d*p,b=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,w=h*x*l-m*u*l+m*o*f-a*x*f-h*o*p+a*u*p,P=m*u*c-h*x*c-m*o*d+a*x*d+h*o*g-a*u*g,_=n*A+i*b+r*w+s*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=A*S,e[1]=(x*d*s-u*g*s-x*r*f+i*g*f+u*r*p-i*d*p)*S,e[2]=(o*g*s-x*c*s+x*r*l-i*g*l-o*r*p+i*c*p)*S,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*f-i*c*f)*S,e[4]=b*S,e[5]=(h*g*s-m*d*s+m*r*f-n*g*f-h*r*p+n*d*p)*S,e[6]=(m*c*s-a*g*s-m*r*l+n*g*l+a*r*p-n*c*p)*S,e[7]=(a*d*s-h*c*s+h*r*l-n*d*l-a*r*f+n*c*f)*S,e[8]=w*S,e[9]=(m*u*s-h*x*s-m*i*f+n*x*f+h*i*p-n*u*p)*S,e[10]=(a*x*s-m*o*s+m*i*l-n*x*l-a*i*p+n*o*p)*S,e[11]=(h*o*s-a*u*s-h*i*l+n*u*l+a*i*f-n*o*f)*S,e[12]=P*S,e[13]=(h*x*r-m*u*r+m*i*d-n*x*d-h*i*g+n*u*g)*S,e[14]=(m*o*r-a*x*r-m*i*c+n*x*c+a*i*g-n*o*g)*S,e[15]=(a*u*r-h*o*r+h*i*c-n*u*c-a*i*d+n*o*d)*S,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,m=s*u,x=a*h,g=a*u,p=o*u,A=c*l,b=c*h,w=c*u,P=i.x,_=i.y,S=i.z;return r[0]=(1-(x+p))*P,r[1]=(f+w)*P,r[2]=(m-b)*P,r[3]=0,r[4]=(f-w)*_,r[5]=(1-(d+p))*_,r[6]=(g+A)*_,r[7]=0,r[8]=(m+b)*S,r[9]=(g-A)*S,r[10]=(1-(d+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=ha.set(r[0],r[1],r[2]).length(),a=ha.set(r[4],r[5],r[6]).length(),o=ha.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Oi.copy(this);let l=1/s,h=1/a,u=1/o;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,n.setFromRotationMatrix(Oi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=ki,c=!1){let l=this.elements,h=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(o===ki)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Oo)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=ki,c=!1){let l=this.elements,h=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),m,x;if(c)m=1/(a-s),x=a/(a-s);else if(o===ki)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Oo)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ha=new N,Oi=new Mt,S2=new N(0,0,0),w2=new N(1,1,1),Wr=new N,hl=new N,oi=new N,U0=new Mt,N0=new Ar,Vi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return N0.setFromEuler(this),this.setFromQuaternion(N0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T2=0,F0=new N,ua=new Ar,br=new Mt,ul=new N,Ao=new N,A2=new N,E2=new Ar,O0=new N(1,0,0),B0=new N(0,1,0),k0=new N(0,0,1),z0={type:"added"},C2={type:"removed"},da={type:"childadded",child:null},bd={type:"childremoved",child:null},tn=class t extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new N,n=new Vi,i=new Ar,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new it}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ua.setFromAxisAngle(e,n),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,n){return ua.setFromAxisAngle(e,n),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(O0,e)}rotateY(e){return this.rotateOnAxis(B0,e)}rotateZ(e){return this.rotateOnAxis(k0,e)}translateOnAxis(e,n){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(O0,e)}translateY(e){return this.translateOnAxis(B0,e)}translateZ(e){return this.translateOnAxis(k0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ul.copy(e):ul.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Ao,ul,this.up):br.lookAt(ul,Ao,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(br),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z0),da.child=e,this.dispatchEvent(da),da.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(C2),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z0),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,A2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,E2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};tn.DEFAULT_UP=new N(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=new N,Mr=new N,Md=new N,Sr=new N,fa=new N,pa=new N,V0=new N,Sd=new N,wd=new N,Td=new N,Ad=new bt,Ed=new bt,Cd=new bt,Yr=class t{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Bi.subVectors(e,n),r.cross(Bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Bi.subVectors(r,n),Mr.subVectors(i,n),Md.subVectors(e,n);let a=Bi.dot(Bi),o=Bi.dot(Mr),c=Bi.dot(Md),l=Mr.dot(Mr),h=Mr.dot(Md),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,Sr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Sr.x),c.addScaledVector(a,Sr.y),c.addScaledVector(o,Sr.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ad.setScalar(0),Ed.setScalar(0),Cd.setScalar(0),Ad.fromBufferAttribute(e,n),Ed.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ad,s.x),a.addScaledVector(Ed,s.y),a.addScaledVector(Cd,s.z),a}static isFrontFacing(e,n,i,r){return Bi.subVectors(i,n),Mr.subVectors(e,n),Bi.cross(Mr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Bi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;fa.subVectors(r,i),pa.subVectors(s,i),Sd.subVectors(e,i);let c=fa.dot(Sd),l=pa.dot(Sd);if(c<=0&&l<=0)return n.copy(i);wd.subVectors(e,r);let h=fa.dot(wd),u=pa.dot(wd);if(h>=0&&u<=h)return n.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),n.copy(i).addScaledVector(fa,a);Td.subVectors(e,s);let f=fa.dot(Td),m=pa.dot(Td);if(m>=0&&f<=m)return n.copy(s);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),n.copy(i).addScaledVector(pa,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return V0.subVectors(s,r),o=(u-h)/(u-h+(f-m)),n.copy(r).addScaledVector(V0,o);let p=1/(g+x+d);return a=x*p,o=d*p,n.copy(i).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Rd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ve=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=gt.workingColorSpace){return this.r=e,this.g=n,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=gt.workingColorSpace){if(e=_2(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Rd(a,s,e+1/3),this.g=Rd(a,s,e),this.b=Rd(a,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,n=wn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){let i=$m[e.toLowerCase()];return i!==void 0?this.setHex(i,n):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return gt.workingToColorSpace(In.copy(this),e),Math.round(lt(In.r*255,0,255))*65536+Math.round(lt(In.g*255,0,255))*256+Math.round(lt(In.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=gt.workingColorSpace){gt.workingToColorSpace(In.copy(this),n);let i=In.r,r=In.g,s=In.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,n=gt.workingColorSpace){return gt.workingToColorSpace(In.copy(this),n),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=wn){gt.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,r=In.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Xr),this.setHSL(Xr.h+e,Xr.s+n,Xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Xr),e.getHSL(dl);let i=ud(Xr.h,dl.h,n),r=ud(Xr.s,dl.s,n),s=ud(Xr.l,dl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ve;Ve.NAMES=$m;var R2=0,ir=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=Oa(),this.name="",this.type="Material",this.blending=Ss,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){je(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Dl&&(i.blendDst=this.blendDst),this.blendEquation!==Zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new N,fl=new pe,I2=0,Yt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I2++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)fl.fromBufferAttribute(this,n),fl.applyMatrix3(e),this.setXY(n,fl.x,fl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(e),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(e),this.setXYZ(n,en.x,en.y,en.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=So(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=So(n,this.array)),n}setX(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=So(n,this.array)),n}setY(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=So(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=So(n,this.array)),n}setW(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Yn(n,this.array),i=Yn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array),s=Yn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hd&&(e.usage=this.usage),e}};var zo=class extends Yt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Vo=class extends Yt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var st=class extends Yt{constructor(e,n,i){super(new Float32Array(e),n,i)}},P2=0,Ei=new Mt,Id=new tn,ma=new N,ci=new nr,Eo=new nr,gn=new N,At=class t extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Vo:zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,n,i){return Ei.makeTranslation(e,n,i),this.applyMatrix4(Ei),this}scale(e,n,i){return Ei.makeScale(e,n,i),this.applyMatrix4(Ei),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(ci.min,Eo.min),ci.expandByPoint(gn),gn.addVectors(ci.max,Eo.max),ci.expandByPoint(gn)):(ci.expandByPoint(Eo.min),ci.expandByPoint(Eo.max))}ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gn));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)gn.fromBufferAttribute(o,l),c&&(ma.fromBufferAttribute(e,l),gn.add(ma)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new N,c[R]=new N;let l=new N,h=new N,u=new N,d=new pe,f=new pe,m=new pe,x=new N,g=new N;function p(R,y,v){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,y),m.fromBufferAttribute(s,v),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[R].add(x),o[y].add(x),o[v].add(x),c[R].add(g),c[y].add(g),c[v].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let R=0,y=A.length;R<y;++R){let v=A[R],I=v.start,L=v.count;for(let V=I,D=I+L;V<D;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new N,w=new N,P=new N,_=new N;function S(R){P.fromBufferAttribute(r,R),_.copy(P);let y=o[R];b.copy(y),b.sub(P.multiplyScalar(P.dot(y))).normalize(),w.crossVectors(_,y);let I=w.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,y=A.length;R<y;++R){let v=A[R],I=v.start,L=v.count;for(let V=I,D=I+L;V<D;V+=3)S(e.getX(V+0)),S(e.getX(V+1)),S(e.getX(V+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new N,s=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)gn.fromBufferAttribute(e,n),gn.normalize(),e.setXYZ(n,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Yt(d,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(n))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},G0=new Mt,ys=new As,pl=new Ri,H0=new N,ml=new N,gl=new N,xl=new N,Pd=new N,_l=new N,W0=new N,yl=new N,ht=class extends tn{constructor(e=new At,n=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_l.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Pd.fromBufferAttribute(u,e),a?_l.addScaledVector(Pd,h):_l.addScaledVector(Pd.sub(n),h))}n.add(_l)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),ys.copy(e.ray).recast(e.near),!(pl.containsPoint(ys.origin)===!1&&(ys.intersectSphere(pl,H0)===null||ys.origin.distanceToSquared(H0)>(e.far-e.near)**2))&&(G0.copy(s).invert(),ys.copy(e.ray).applyMatrix4(G0),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ys)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],A=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=A,P=b;w<P;w+=3){let _=o.getX(w),S=o.getX(w+1),R=o.getX(w+2);r=vl(this,p,e,i,l,h,u,_,S,R),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let A=o.getX(g),b=o.getX(g+1),w=o.getX(g+2);r=vl(this,a,e,i,l,h,u,A,b,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],A=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=A,P=b;w<P;w+=3){let _=w,S=w+1,R=w+2;r=vl(this,p,e,i,l,h,u,_,S,R),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let A=g,b=g+1,w=g+2;r=vl(this,a,e,i,l,h,u,A,b,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function L2(t,e,n,i,r,s,a,o){let c;if(e.side===Bn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===zi,o),c===null)return null;yl.copy(o),yl.applyMatrix4(t.matrixWorld);let l=n.ray.origin.distanceTo(yl);return l<n.near||l>n.far?null:{distance:l,point:yl.clone(),object:t}}function vl(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,ml),t.getVertexPosition(c,gl),t.getVertexPosition(l,xl);let h=L2(t,e,n,i,ml,gl,xl,W0);if(h){let u=new N;Yr.getBarycoord(W0,ml,gl,xl,u),r&&(h.uv=Yr.getInterpolatedAttribute(r,o,c,l,u,new pe)),s&&(h.uv1=Yr.getInterpolatedAttribute(s,o,c,l,u,new pe)),a&&(h.normal=Yr.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};Yr.getNormal(ml,gl,xl,d.normal),h.face=d,h.barycoord=u}return h}var Er=class t extends At{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function m(x,g,p,A,b,w,P,_,S,R,y){let v=w/S,I=P/R,L=w/2,V=P/2,D=_/2,O=S+1,B=R+1,J=0,H=0,Q=new N;for(let ce=0;ce<B;ce++){let Se=ce*I-V;for(let $e=0;$e<O;$e++){let Ke=$e*v-L;Q[x]=Ke*A,Q[g]=Se*b,Q[p]=D,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=_>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push($e/S),u.push(1-ce/R),J+=1}}for(let ce=0;ce<R;ce++)for(let Se=0;Se<S;Se++){let $e=d+Se+O*ce,Ke=d+Se+O*(ce+1),pt=d+(Se+1)+O*(ce+1),ut=d+(Se+1)+O*ce;c.push($e,Ke,ut),c.push(Ke,pt,ut),H+=6}o.addGroup(f,H,y),f+=H,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Ln(t){let e={};for(let n=0;n<t.length;n++){let i=Fs(t[n]);for(let r in i)e[r]=i[r]}return e}function D2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function xf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var nu={clone:Fs,merge:Ln},U2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U2,this.fragmentShader=N2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=D2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Go=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qr=new N,X0=new pe,q0=new pe,on=class extends Go{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Ol*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,n){return this.getViewBounds(e,X0,q0),n.subVectors(q0,X0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(hd*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ga=-90,xa=1,Vl=class extends tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(ga,xa,e,n);r.layers=this.layers,this.add(r);let s=new on(ga,xa,e,n);s.layers=this.layers,this.add(s);let a=new on(ga,xa,e,n);a.layers=this.layers,this.add(a);let o=new on(ga,xa,e,n);o.layers=this.layers,this.add(o);let c=new on(ga,xa,e,n);c.layers=this.layers,this.add(c);let l=new on(ga,xa,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(let l of n)this.remove(l);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ho=class extends On{constructor(e=[],n=Us,i,r,s,a,o,c,l,h){super(e,n,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gl=class extends Ci{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ho(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Er(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:ar});s.uniforms.tEquirect.value=n;let a=new ht(r,s),o=n.minFilter;return n.minFilter===ns&&(n.minFilter=li),new Vl(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},cn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F2={type:"move"},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F2)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Wo=class t{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xo=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var qo=class extends On{constructor(e=null,n=1,i=1,r,s,a,o,c,l=Zn,h=Zn,u,d){super(null,a,o,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends Yt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_a=new Mt,Y0=new Mt,bl=[],Z0=new nr,O2=new Mt,Co=new ht,Ro=new Ri,Yo=class extends ht{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,O2)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new nr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_a),Z0.copy(e.boundingBox).applyMatrix4(_a),this.boundingBox.union(Z0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_a),Ro.copy(e.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(Ro)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_a),Y0.multiplyMatrices(i,_a),Co.matrixWorld=Y0,Co.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){let c=bl[a];c.instanceId=s,c.object=this,n.push(c)}bl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(r*this.count),r,this.count,Sh,Wi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ld=new N,B2=new N,k2=new it,Pn=class{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Ld.subVectors(i,n).cross(B2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Ld),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||k2.getNormalMatrix(e),r=this.coplanarPoint(Ld).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Ri,z2=new pe(.5,.5),Ml=new N,Aa=class{constructor(e=new Pn,n=new Pn,i=new Pn,r=new Pn,s=new Pn,a=new Pn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ki,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],A=s[12],b=s[13],w=s[14],P=s[15];if(r[0].setComponents(l-a,f-h,p-m,P-A).normalize(),r[1].setComponents(l+a,f+h,p+m,P+A).normalize(),r[2].setComponents(l+o,f+u,p+x,P+b).normalize(),r[3].setComponents(l-o,f-u,p-x,P-b).normalize(),i)r[4].setComponents(c,d,g,w).normalize(),r[5].setComponents(l-c,f-d,p-g,P-w).normalize();else if(r[4].setComponents(l-c,f-d,p-g,P-w).normalize(),n===ki)r[5].setComponents(l+c,f+d,p+g,P+w).normalize();else if(n===Oo)r[5].setComponents(c,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let n=z2.distanceTo(e.center);return vs.radius=.7071067811865476+n,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Ml.x=r.normal.x>0?e.max.x:e.min.x,Ml.y=r.normal.y>0?e.max.y:e.min.y,Ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hl=new N,Wl=new N,J0=new Mt,Io=new As,Sl=new Ri,Dd=new N,$0=new N,Ea=class extends tn{constructor(e=new At,n=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Hl.fromBufferAttribute(n,r-1),Wl.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Hl.distanceTo(Wl);e.setAttribute("lineDistance",new st(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=s,e.ray.intersectsSphere(Sl)===!1)return;J0.copy(r).invert(),Io.copy(e.ray).applyMatrix4(J0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),A=h.getX(x+1),b=wl(this,e,Io,c,p,A,x);b&&n.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=wl(this,e,Io,c,x,g,m-1);p&&n.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=wl(this,e,Io,c,x,x+1,x);p&&n.push(p)}if(this.isLineLoop){let x=wl(this,e,Io,c,m-1,f,m-1);x&&n.push(x)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function wl(t,e,n,i,r,s,a){let o=t.geometry.attributes.position;if(Hl.fromBufferAttribute(o,r),Wl.fromBufferAttribute(o,s),n.distanceSqToSegment(Hl,Wl,Dd,$0)>i)return;Dd.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(Dd);if(!(l<e.near||l>e.far))return{distance:l,point:$0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Zo=class extends Ea{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends ir{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},K0=new Mt,Wd=new As,Tl=new Ri,Al=new N,Cs=class extends tn{constructor(e=new At,n=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=s,e.ray.intersectsSphere(Tl)===!1)return;K0.copy(r).invert(),Wd.copy(e.ray).applyMatrix4(K0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Al.fromBufferAttribute(u,g),j0(Al,g,c,r,e,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Al.fromBufferAttribute(u,m),j0(Al,m,c,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function j0(t,e,n,i,r,s,a){let o=Wd.distanceSqToPoint(t);if(o<n){let c=new N;Wd.closestPointToPoint(t,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rs=class extends On{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jo=class extends On{constructor(e,n,i=is,r,s,a,o=Zn,c=Zn,l,h=va,u=1){if(h!==va&&h!==Fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},$o=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ko=class t extends At{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],c=[],l=new N,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class t extends At{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;A(),a===!1&&(e>0&&b(!0),n>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function A(){let w=new N,P=new N,_=0,S=(n-e)/i;for(let R=0;R<=s;R++){let y=[],v=R/s,I=v*(n-e)+e;for(let L=0;L<=r;L++){let V=L/r,D=V*c+o,O=Math.sin(D),B=Math.cos(D);P.x=I*O,P.y=-v*i+g,P.z=I*B,u.push(P.x,P.y,P.z),w.set(O,S,B).normalize(),d.push(w.x,w.y,w.z),f.push(V,1-v),y.push(m++)}x.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){let v=x[y][R],I=x[y+1][R],L=x[y+1][R+1],V=x[y][R+1];(e>0||y!==0)&&(h.push(v,I,V),_+=3),(n>0||y!==s-1)&&(h.push(I,L,V),_+=3)}l.addGroup(p,_,0),p+=_}function b(w){let P=m,_=new pe,S=new N,R=0,y=w===!0?e:n,v=w===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=r;L++){let D=L/r*c+o,O=Math.cos(D),B=Math.sin(D);S.x=y*B,S.y=g*v,S.z=y*O,u.push(S.x,S.y,S.z),d.push(0,v,0),_.x=O*.5+.5,_.y=B*.5*v+.5,f.push(_.x,_.y),m++}for(let L=0;L<r;L++){let V=P+L,D=I+L;w===!0?h.push(D,D+1,V):h.push(D+1,D,V),R+=3}l.addGroup(p,R,w===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class t extends ui{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=n||(a.isVector2?new pe:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new N,r=[],s=[],a=[],o=new N,c=new Mt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new N)}s[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ca=class extends di{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,n=new pe){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Ca{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _f(){let t=0,e=0,n=0,i=0;function r(s,a,o,c){t=s,e=o,n=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var El=new N,Ud=new _f,Nd=new _f,Fd=new _f,rr=class extends di{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new N){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(El.subVectors(r[0],r[1]).add(r[0]),l=El);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(El.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=El),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ud.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Nd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Fd.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Nd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Fd.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ud.calc(c),Nd.calc(c),Fd.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Q0(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,c=t*o;return(2*n-2*i+s+a)*c+(-3*n+3*i-2*s-a)*o+s*t+n}function V2(t,e){let n=1-t;return n*n*e}function G2(t,e){return 2*(1-t)*t*e}function H2(t,e){return t*t*e}function Do(t,e,n,i){return V2(t,e)+G2(t,n)+H2(t,i)}function W2(t,e){let n=1-t;return n*n*n*e}function X2(t,e){let n=1-t;return 3*n*n*t*e}function q2(t,e){return 3*(1-t)*t*t*e}function Y2(t,e){return t*t*t*e}function Uo(t,e,n,i,r){return W2(t,e)+X2(t,n)+q2(t,i)+Y2(t,r)}var Qo=class extends di{constructor(e=new pe,n=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new pe){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Uo(e,r.x,s.x,a.x,o.x),Uo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends di{constructor(e=new N,n=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new N){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Uo(e,r.x,s.x,a.x,o.x),Uo(e,r.y,s.y,a.y,o.y),Uo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends di{constructor(e=new pe,n=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new pe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new pe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends di{constructor(e=new N,n=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new N){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new N){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends di{constructor(e=new pe,n=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new pe){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Do(e,r.x,s.x,a.x),Do(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends di{constructor(e=new N,n=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new N){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Do(e,r.x,s.x,a.x),Do(e,r.y,s.y,a.y),Do(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new pe){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(Q0(o,c.x,l.x,h.x,u.x),Q0(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new pe().fromArray(r))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:rr,CubicBezierCurve:Qo,CubicBezierCurve3:ql,EllipseCurve:Ca,LineCurve:ec,LineCurve3:Yl,QuadraticBezierCurve:tc,QuadraticBezierCurve3:nc,SplineCurve:ic}),Jl=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new Zl[r.type]().fromJSON(r))}return this}},rc=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new ec(this.currentPoint.clone(),new pe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new tc(this.currentPoint.clone(),new pe(e,n),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Qo(this.currentPoint.clone(),new pe(e,n),new pe(i,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new ic(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,n+c,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,n+h,i,r,s,a,o,c),this}absellipse(e,n,i,r,s,a,o,c){let l=new Ca(e,n,i,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ra=class extends rc{constructor(e){super(e),this.uuid=Oa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new rc().fromJSON(r))}return this}};function Z2(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=Km(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=Q2(t,e,s,n)),t.length>80*n){o=t[0],c=t[1];let h=o,u=c;for(let d=n;d<r;d+=n){let f=t[d],m=t[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return sc(s,a,n,o,c,l,0),a}function Km(t,e,n,i,r){let s;if(r===h3(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=em(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=em(a/i|0,t[a],t[a+1],s);return s&&Ia(s,s.next)&&(oc(s),s=s.next),s}function Is(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ia(n,n.next)||Vt(n.prev,n,n.next)===0)){if(oc(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function sc(t,e,n,i,r,s,a){if(!t)return;!a&&s&&r3(t,i,r,s);let o=t;for(;t.prev!==t.next;){let c=t.prev,l=t.next;if(s?$2(t,i,r,s):J2(t)){e.push(c.i,t.i,l.i),oc(t),t=l.next,o=l.next;continue}if(t=l,t===o){a?a===1?(t=K2(Is(t),e),sc(t,e,n,i,r,s,2)):a===2&&j2(t,e,n,i,r,s):sc(Is(t),e,n,i,r,s,1);break}}}function J2(t){let e=t.prev,n=t,i=t.next;if(Vt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,c=n.y,l=i.y,h=Math.min(r,s,a),u=Math.min(o,c,l),d=Math.max(r,s,a),f=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Lo(r,o,s,c,a,l,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $2(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Vt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),p=Xd(f,m,e,n,i),A=Xd(x,g,e,n,i),b=t.prevZ,w=t.nextZ;for(;b&&b.z>=p&&w&&w.z<=A;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&Lo(o,h,c,u,l,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&w!==r&&w!==a&&Lo(o,h,c,u,l,d,w.x,w.y)&&Vt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&Lo(o,h,c,u,l,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=A;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&w!==r&&w!==a&&Lo(o,h,c,u,l,d,w.x,w.y)&&Vt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function K2(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Ia(i,r)&&Qm(i,n,n.next,r)&&ac(i,r)&&ac(r,i)&&(e.push(i.i,n.i,r.i),oc(n),oc(n.next),n=t=r),n=n.next}while(n!==t);return Is(n)}function j2(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o3(a,o)){let c=eg(a,o);a=Is(a,a.next),c=Is(c,c.next),sc(a,e,n,i,r,s,0),sc(c,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function Q2(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,c=s<a-1?e[s+1]*i:t.length,l=Km(t,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(a3(l))}r.sort(e3);for(let s=0;s<r.length;s++)n=t3(r[s],n);return n}function e3(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function t3(t,e){let n=n3(t,e);if(!n)return e;let i=eg(n,t);return Is(i,i.next),Is(n,n.next)}function n3(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(Ia(t,n))return n;do{if(Ia(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&jm(r<l?i:s,r,c,l,r<l?s:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);ac(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&i3(a,n)))&&(a=n,h=u)}n=n.next}while(n!==o);return a}function i3(t,e){return Vt(t.prev,t,e.prev)<0&&Vt(e.next,t,t.next)<0}function r3(t,e,n,i){let r=t;do r.z===0&&(r.z=Xd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,s3(r)}function s3(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<n&&(o++,a=a.nextZ,!!a);l++);let c=n;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Xd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function a3(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function jm(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Lo(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&jm(t,e,n,i,r,s,a,o)}function o3(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!c3(t,e)&&(ac(t,e)&&ac(e,t)&&l3(t,e)&&(Vt(t.prev,t,e.prev)||Vt(t,e.prev,e))||Ia(t,e)&&Vt(t.prev,t,t.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ia(t,e){return t.x===e.x&&t.y===e.y}function Qm(t,e,n,i){let r=Rl(Vt(t,e,n)),s=Rl(Vt(t,e,i)),a=Rl(Vt(n,i,t)),o=Rl(Vt(n,i,e));return!!(r!==s&&a!==o||r===0&&Cl(t,n,e)||s===0&&Cl(t,i,e)||a===0&&Cl(n,t,i)||o===0&&Cl(n,e,i))}function Cl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Rl(t){return t>0?1:t<0?-1:0}function c3(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Qm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ac(t,e){return Vt(t.prev,t,t.next)<0?Vt(t,e,t.next)>=0&&Vt(t,t.prev,e)>=0:Vt(t,e,t.prev)<0||Vt(t,t.next,e)<0}function l3(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function eg(t,e){let n=qd(t.i,t.x,t.y),i=qd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function em(t,e,n,i){let r=qd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function qd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h3(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var Yd=class{static triangulate(e,n,i=2){return Z2(e,n,i)}},Ms=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];tm(e),nm(i,e);let a=e.length;n.forEach(tm);for(let c=0;c<n.length;c++)r.push(a),a+=n[c].length,nm(i,n[c]);let o=Yd.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function tm(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function nm(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var cc=class t extends At{constructor(e=new Ra([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function a(o){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,A=n.UVGenerator!==void 0?n.UVGenerator:u3,b,w=!1,P,_,S,R;p&&(b=p.getSpacedPoints(h),w=!0,d=!1,P=p.computeFrenetFrames(h,!1),_=new N,S=new N,R=new N),d||(g=0,f=0,m=0,x=0);let y=o.extractPoints(l),v=y.shape,I=y.holes;if(!Ms.isClockWise(v)){v=v.reverse();for(let ie=0,C=I.length;ie<C;ie++){let ne=I[ie];Ms.isClockWise(ne)&&(I[ie]=ne.reverse())}}function V(ie){let ne=10000000000000001e-36,ae=ie[0];for(let he=1;he<=ie.length;he++){let se=he%ie.length,we=ie[se],me=we.x-ae.x,Ae=we.y-ae.y,E=me*me+Ae*Ae,M=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ae.x),Math.abs(ae.y)),G=ne*M*M;if(E<=G){ie.splice(se,1),he--;continue}ae=we}}V(v),I.forEach(V);let D=I.length,O=v;for(let ie=0;ie<D;ie++){let C=I[ie];v=v.concat(C)}function B(ie,C,ne){return C||ct("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(C,ne)}let J=v.length;function H(ie,C,ne){let ae,he,se,we=ie.x-C.x,me=ie.y-C.y,Ae=ne.x-ie.x,E=ne.y-ie.y,M=we*we+me*me,G=we*E-me*Ae;if(Math.abs(G)>Number.EPSILON){let Y=Math.sqrt(M),ee=Math.sqrt(Ae*Ae+E*E),q=C.x-me/Y,Pe=C.y+we/Y,xe=ne.x-E/ee,De=ne.y+Ae/ee,Ce=((xe-q)*E-(De-Pe)*Ae)/(we*E-me*Ae);ae=q+we*Ce-ie.x,he=Pe+me*Ce-ie.y;let re=ae*ae+he*he;if(re<=2)return new pe(ae,he);se=Math.sqrt(re/2)}else{let Y=!1;we>Number.EPSILON?Ae>Number.EPSILON&&(Y=!0):we<-Number.EPSILON?Ae<-Number.EPSILON&&(Y=!0):Math.sign(me)===Math.sign(E)&&(Y=!0),Y?(ae=-me,he=we,se=Math.sqrt(M)):(ae=we,he=me,se=Math.sqrt(M/2))}return new pe(ae/se,he/se)}let Q=[];for(let ie=0,C=O.length,ne=C-1,ae=ie+1;ie<C;ie++,ne++,ae++)ne===C&&(ne=0),ae===C&&(ae=0),Q[ie]=H(O[ie],O[ne],O[ae]);let ce=[],Se,$e=Q.concat();for(let ie=0,C=D;ie<C;ie++){let ne=I[ie];Se=[];for(let ae=0,he=ne.length,se=he-1,we=ae+1;ae<he;ae++,se++,we++)se===he&&(se=0),we===he&&(we=0),Se[ae]=H(ne[ae],ne[se],ne[we]);ce.push(Se),$e=$e.concat(Se)}let Ke;if(g===0)Ke=Ms.triangulateShape(O,I);else{let ie=[],C=[];for(let ne=0;ne<g;ne++){let ae=ne/g,he=f*Math.cos(ae*Math.PI/2),se=m*Math.sin(ae*Math.PI/2)+x;for(let we=0,me=O.length;we<me;we++){let Ae=B(O[we],Q[we],se);ke(Ae.x,Ae.y,-he),ae===0&&ie.push(Ae)}for(let we=0,me=D;we<me;we++){let Ae=I[we];Se=ce[we];let E=[];for(let M=0,G=Ae.length;M<G;M++){let Y=B(Ae[M],Se[M],se);ke(Y.x,Y.y,-he),ae===0&&E.push(Y)}ae===0&&C.push(E)}}Ke=Ms.triangulateShape(ie,C)}let pt=Ke.length,ut=m+x;for(let ie=0;ie<J;ie++){let C=d?B(v[ie],$e[ie],ut):v[ie];w?(S.copy(P.normals[0]).multiplyScalar(C.x),_.copy(P.binormals[0]).multiplyScalar(C.y),R.copy(b[0]).add(S).add(_),ke(R.x,R.y,R.z)):ke(C.x,C.y,0)}for(let ie=1;ie<=h;ie++)for(let C=0;C<J;C++){let ne=d?B(v[C],$e[C],ut):v[C];w?(S.copy(P.normals[ie]).multiplyScalar(ne.x),_.copy(P.binormals[ie]).multiplyScalar(ne.y),R.copy(b[ie]).add(S).add(_),ke(R.x,R.y,R.z)):ke(ne.x,ne.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let C=ie/g,ne=f*Math.cos(C*Math.PI/2),ae=m*Math.sin(C*Math.PI/2)+x;for(let he=0,se=O.length;he<se;he++){let we=B(O[he],Q[he],ae);ke(we.x,we.y,u+ne)}for(let he=0,se=I.length;he<se;he++){let we=I[he];Se=ce[he];for(let me=0,Ae=we.length;me<Ae;me++){let E=B(we[me],Se[me],ae);w?ke(E.x,E.y+b[h-1].y,b[h-1].x+ne):ke(E.x,E.y,u+ne)}}}$(),te();function $(){let ie=r.length/3;if(d){let C=0,ne=J*C;for(let ae=0;ae<pt;ae++){let he=Ke[ae];Ee(he[2]+ne,he[1]+ne,he[0]+ne)}C=h+g*2,ne=J*C;for(let ae=0;ae<pt;ae++){let he=Ke[ae];Ee(he[0]+ne,he[1]+ne,he[2]+ne)}}else{for(let C=0;C<pt;C++){let ne=Ke[C];Ee(ne[2],ne[1],ne[0])}for(let C=0;C<pt;C++){let ne=Ke[C];Ee(ne[0]+J*h,ne[1]+J*h,ne[2]+J*h)}}i.addGroup(ie,r.length/3-ie,0)}function te(){let ie=r.length/3,C=0;Te(O,C),C+=O.length;for(let ne=0,ae=I.length;ne<ae;ne++){let he=I[ne];Te(he,C),C+=he.length}i.addGroup(ie,r.length/3-ie,1)}function Te(ie,C){let ne=ie.length;for(;--ne>=0;){let ae=ne,he=ne-1;he<0&&(he=ie.length-1);for(let se=0,we=h+g*2;se<we;se++){let me=J*se,Ae=J*(se+1),E=C+ae+me,M=C+he+me,G=C+he+Ae,Y=C+ae+Ae;rt(E,M,G,Y)}}}function ke(ie,C,ne){c.push(ie),c.push(C),c.push(ne)}function Ee(ie,C,ne){yt(ie),yt(C),yt(ne);let ae=r.length/3,he=A.generateTopUV(i,r,ae-3,ae-2,ae-1);qe(he[0]),qe(he[1]),qe(he[2])}function rt(ie,C,ne,ae){yt(ie),yt(C),yt(ae),yt(C),yt(ne),yt(ae);let he=r.length/3,se=A.generateSideWallUV(i,r,he-6,he-3,he-2,he-1);qe(se[0]),qe(se[1]),qe(se[3]),qe(se[1]),qe(se[2]),qe(se[3])}function yt(ie){r.push(c[ie*3+0]),r.push(c[ie*3+1]),r.push(c[ie*3+2])}function qe(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return d3(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Zl[r.type]().fromJSON(r)),new t(i,e.options)}},u3={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new pe(s,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],c=e[n*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-u),new pe(d,1-m),new pe(x,1-p)]:[new pe(o,1-c),new pe(h,1-u),new pe(f,1-m),new pe(g,1-p)]}};function d3(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var Kr=class t extends At{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=n/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let A=p*d-a;for(let b=0;b<l;b++){let w=b*u-s;m.push(w,-A,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let b=A+l*p,w=A+l*(p+1),P=A+1+l*(p+1),_=A+1+l*p;f.push(b,w,_),f.push(w,P,_)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},lc=class t extends At{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],h=[],u=e,d=(n-e)/r,f=new N,m=new pe;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/n+1)/2,m.y=(f.y/n+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let A=p+g,b=A,w=A+i+1,P=A+i+2,_=A+1;o.push(b,w,_),o.push(w,P,_)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var jr=class t extends At{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,d=new N,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let A=[],b=p/i,w=0;p===0&&a===0?w=.5/n:p===i&&c===Math.PI&&(w=-.5/n);for(let P=0;P<=n;P++){let _=P/n;u.x=-e*Math.cos(r+_*s)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(r+_*s)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(_+w,1-b),A.push(l++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<n;A++){let b=h[p][A+1],w=h[p][A],P=h[p+1][A],_=h[p+1][A+1];(p!==0||a>0)&&f.push(b,w,_),(p!==i-1||c<Math.PI)&&f.push(w,P,_)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qr=class t extends At{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let x=m/r*s,g=f/i*Math.PI*2;u.x=(e+n*Math.cos(g))*Math.cos(x),u.y=(e+n*Math.cos(g))*Math.sin(x),u.z=n*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let x=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,A=(r+1)*f+m;a.push(x,g,A),a.push(g,p,A)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ps=class t extends At{constructor(e=new nc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new pe,h=new N,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function x(){for(let b=0;b<n;b++)g(b);g(s===!1?n:0),A(),p()}function g(b){h=e.getPointAt(b/n,h);let w=a.normals[b],P=a.binormals[b];for(let _=0;_<=r;_++){let S=_/r*Math.PI*2,R=Math.sin(S),y=-Math.cos(S);c.x=y*w.x+R*P.x,c.y=y*w.y+R*P.y,c.z=y*w.z+R*P.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=n;b++)for(let w=1;w<=r;w++){let P=(r+1)*(b-1)+(w-1),_=(r+1)*b+(w-1),S=(r+1)*b+w,R=(r+1)*(b-1)+w;m.push(P,_,R),m.push(_,S,R)}}function A(){for(let b=0;b<=n;b++)for(let w=0;w<=r;w++)l.x=b/n,l.y=w/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $n=class extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gi=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $l=class extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Il(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function f3(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ls=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends Ls{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kd,endingEnd:kd}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zd:s=e,o=2*n-i;break;case Vd:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zd:a=e,c=2*i-n;break;case Vd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-n)/(r-n),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,A=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,w=f*g-f*x;for(let P=0;P!==o;++P)s[P]=p*a[h+P]+A*a[l+P]+b*a[c+P]+w*a[u+P];return s}},Ql=class extends Ls{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},eh=class extends Ls{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Il(n,this.TimeBufferType),this.values=Il(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Il(e.times,Array),values:Il(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case No:n=this.InterpolantFactoryMethodDiscrete;break;case Fl:n=this.InterpolantFactoryMethodLinear;break;case Pl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&f3(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=n[u+m];if(x!==n[d+m]||x!==n[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Fl;var es=class extends fi{constructor(e,n,i){super(e,n,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=No;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}};th.prototype.ValueTypeName="color";var nh=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}};nh.prototype.ValueTypeName="number";var ih=class extends Ls{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(r-n),l=e*o;for(let h=l+o;l!==h;l+=4)Ar.slerpFlat(s,0,a,l-o,a,l,c);return s}},hc=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};hc.prototype.ValueTypeName="quaternion";hc.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends fi{constructor(e,n,i){super(e,n,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=No;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}};rh.prototype.ValueTypeName="vector";var sh=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tg=new sh,ah=class{constructor(e){this.manager=e!==void 0?e:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends tn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},uc=class extends Pa{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Od=new Mt,im=new N,rm=new N,oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;im.setFromMatrixPosition(e.matrixWorld),n.position.copy(im),rm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(rm),n.updateMatrixWorld(),Od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sm=new Mt,Po=new N,Bd=new N,Zd=class extends oh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),Bd.copy(i.position),Bd.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Bd),i.updateMatrixWorld(),r.makeTranslation(-Po.x,-Po.y,-Po.z),sm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sm,i.coordinateSystem,i.reversedDepth)}},La=class extends Pa{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},dc=class extends Go{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Jd=class extends oh{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Pa{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Jd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ch=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yf="\\[\\]\\.:\\/",p3=new RegExp("["+yf+"]","g"),vf="[^"+yf+"]",m3="[^"+yf.replace("\\.","")+"]",g3=/((?:WC+[\/:])*)/.source.replace("WC",vf),x3=/(WCOD+)?/.source.replace("WCOD",m3),_3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),y3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),v3=new RegExp("^"+g3+x3+_3+y3+"$"),b3=["material","materials","bones","map"],$d=class{constructor(e,n,i){let r=i||Ot.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ot=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p3,"")}static parseTrackName(e){let n=v3.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);b3.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=n.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=$d;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fT=new Float32Array(1);var am=new Mt,fc=class{constructor(e,n,i=0,r=1/0){this.ray=new As(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):ct("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(am),this}intersectObject(e,n=!0,i=[]){return Kd(e,this,i,n),i.sort(om),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Kd(e[r],this,i,n);return i.sort(om),i}};function om(t,e){return t.distance-e.distance}function Kd(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){let s=t.children;for(let a=0,o=s.length;a<o;a++)Kd(s[a],e,n,!0)}}function bf(t,e,n,i){let r=M3(i);switch(n){case lf:return t*e;case Sh:return t*e/r.components*r.byteLength;case wh:return t*e/r.components*r.byteLength;case Th:return t*e*2/r.components*r.byteLength;case Ah:return t*e*2/r.components*r.byteLength;case hf:return t*e*3/r.components*r.byteLength;case Ii:return t*e*4/r.components*r.byteLength;case Eh:return t*e*4/r.components*r.byteLength;case gc:case xc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _c:case yc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rh:case Ph:return Math.max(t,16)*Math.max(e,8)/4;case Ch:case Ih:return Math.max(t,8)*Math.max(e,8)/2;case Lh:case Dh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case zh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Jh:case $h:case Kh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case jh:case Qh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case eu:case tu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function M3(t){switch(t){case Hi:case sf:return{byteLength:1,components:1};case Ua:case af:case Rr:return{byteLength:2,components:1};case bh:case Mh:return{byteLength:2,components:4};case is:case vh:case Wi:return{byteLength:4,components:1};case of:case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function wg(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function R3(t){let e=new WeakMap;function n(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(t.bindBuffer(l,o),u.length===0)t.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];t.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var I3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,L3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,O3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,k3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,W3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,X3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Q3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ey=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ty=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,by=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,My=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ey=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ry=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ky=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ov=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$v=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,eb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ab=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ob=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:I3,alphahash_pars_fragment:P3,alphamap_fragment:L3,alphamap_pars_fragment:D3,alphatest_fragment:U3,alphatest_pars_fragment:N3,aomap_fragment:F3,aomap_pars_fragment:O3,batching_pars_vertex:B3,batching_vertex:k3,begin_vertex:z3,beginnormal_vertex:V3,bsdfs:G3,iridescence_fragment:H3,bumpmap_pars_fragment:W3,clipping_planes_fragment:X3,clipping_planes_pars_fragment:q3,clipping_planes_pars_vertex:Y3,clipping_planes_vertex:Z3,color_fragment:J3,color_pars_fragment:$3,color_pars_vertex:K3,color_vertex:j3,common:Q3,cube_uv_reflection_fragment:ey,defaultnormal_vertex:ty,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:ry,emissivemap_pars_fragment:sy,colorspace_fragment:ay,colorspace_pars_fragment:oy,envmap_fragment:cy,envmap_common_pars_fragment:ly,envmap_pars_fragment:hy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:My,envmap_vertex:dy,fog_vertex:fy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:xy,lightmap_pars_fragment:_y,lights_lambert_fragment:yy,lights_lambert_pars_fragment:vy,lights_pars_begin:by,lights_toon_fragment:Sy,lights_toon_pars_fragment:wy,lights_phong_fragment:Ty,lights_phong_pars_fragment:Ay,lights_physical_fragment:Ey,lights_physical_pars_fragment:Cy,lights_fragment_begin:Ry,lights_fragment_maps:Iy,lights_fragment_end:Py,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Uy,logdepthbuf_vertex:Ny,map_fragment:Fy,map_pars_fragment:Oy,map_particle_fragment:By,map_particle_pars_fragment:ky,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Gy,morphcolor_vertex:Hy,morphnormal_vertex:Wy,morphtarget_pars_vertex:Xy,morphtarget_vertex:qy,normal_fragment_begin:Yy,normal_fragment_maps:Zy,normal_pars_fragment:Jy,normal_pars_vertex:$y,normal_vertex:Ky,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Qy,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:rv,premultiplied_alpha_fragment:sv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:cv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:dv,shadowmap_vertex:fv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:_v,specularmap_fragment:yv,specularmap_pars_fragment:vv,tonemapping_fragment:bv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Ev,worldpos_vertex:Cv,background_vert:Rv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Uv,depth_vert:Nv,depth_frag:Fv,distanceRGBA_vert:Ov,distanceRGBA_frag:Bv,equirect_vert:kv,equirect_frag:zv,linedashed_vert:Vv,linedashed_frag:Gv,meshbasic_vert:Hv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Zv,meshnormal_vert:Jv,meshnormal_frag:$v,meshphong_vert:Kv,meshphong_frag:jv,meshphysical_vert:Qv,meshphysical_frag:eb,meshtoon_vert:tb,meshtoon_frag:nb,points_vert:ib,points_frag:rb,shadow_vert:sb,shadow_frag:ab,sprite_vert:ob,sprite_frag:cb},ve={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},or={basic:{uniforms:Ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Ln([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Ln([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Ln([ve.points,ve.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Ln([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Ln([ve.common,ve.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Ln([ve.sprite,ve.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Ln([ve.common,ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Ln([ve.lights,ve.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};or.physical={uniforms:Ln([or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var iu={r:0,b:0,g:0},Os=new Vi,lb=new Mt;function hb(t,e,n,i,r,s,a){let o=new Ve(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?n:e).get(w)),w}function x(b){let w=!1,P=m(b);P===null?p(o,c):P&&P.isColor&&(p(P,1),w=!0);let _=t.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(b,w){let P=m(w);P&&(P.isCubeTexture||P.mapping===pc)?(h===void 0&&(h=new ht(new Er(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Fs(or.backgroundCube.uniforms),vertexShader:or.backgroundCube.vertexShader,fragmentShader:or.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Os.copy(w.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(Os)),h.material.toneMapped=gt.getTransfer(P.colorSpace)!==Pt,(u!==P||d!==P.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=t.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new ht(new Kr(2,2),new Jn({name:"BackgroundMaterial",uniforms:Fs(or.background.uniforms),vertexShader:or.background.vertexShader,fragmentShader:or.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=gt.getTransfer(P.colorSpace)!==Pt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,f=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,w){b.getRGB(iu,xf(t)),i.buffers.color.setClear(iu.r,iu.g,iu.b,w,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),c=w,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:g,dispose:A}}function ub(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(v,I,L,V,D){let O=!1,B=u(V,L,I);s!==B&&(s=B,l(s.object)),O=f(v,V,L,D),O&&m(v,V,L,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(v,I,L,V),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return t.createVertexArray()}function l(v){return t.bindVertexArray(v)}function h(v){return t.deleteVertexArray(v)}function u(v,I,L){let V=L.wireframe===!0,D=i[v.id];D===void 0&&(D={},i[v.id]=D);let O=D[I.id];O===void 0&&(O={},D[I.id]=O);let B=O[V];return B===void 0&&(B=d(c()),O[V]=B),B}function d(v){let I=[],L=[],V=[];for(let D=0;D<n;D++)I[D]=0,L[D]=0,V[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:V,object:v,attributes:{},index:null}}function f(v,I,L,V){let D=s.attributes,O=I.attributes,B=0,J=L.getAttributes();for(let H in J)if(J[H].location>=0){let ce=D[H],Se=O[H];if(Se===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),ce===void 0||ce.attribute!==Se||Se&&ce.data!==Se.data)return!0;B++}return s.attributesNum!==B||s.index!==V}function m(v,I,L,V){let D={},O=I.attributes,B=0,J=L.getAttributes();for(let H in J)if(J[H].location>=0){let ce=O[H];ce===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let Se={};Se.attribute=ce,ce&&ce.data&&(Se.data=ce.data),D[H]=Se,B++}s.attributes=D,s.attributesNum=B,s.index=V}function x(){let v=s.newAttributes;for(let I=0,L=v.length;I<L;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){let L=s.newAttributes,V=s.enabledAttributes,D=s.attributeDivisors;L[v]=1,V[v]===0&&(t.enableVertexAttribArray(v),V[v]=1),D[v]!==I&&(t.vertexAttribDivisor(v,I),D[v]=I)}function A(){let v=s.newAttributes,I=s.enabledAttributes;for(let L=0,V=I.length;L<V;L++)I[L]!==v[L]&&(t.disableVertexAttribArray(L),I[L]=0)}function b(v,I,L,V,D,O,B){B===!0?t.vertexAttribIPointer(v,I,L,D,O):t.vertexAttribPointer(v,I,L,V,D,O)}function w(v,I,L,V){x();let D=V.attributes,O=L.getAttributes(),B=I.defaultAttributeValues;for(let J in O){let H=O[J];if(H.location>=0){let Q=D[J];if(Q===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let ce=Q.normalized,Se=Q.itemSize,$e=e.get(Q);if($e===void 0)continue;let Ke=$e.buffer,pt=$e.type,ut=$e.bytesPerElement,$=pt===t.INT||pt===t.UNSIGNED_INT||Q.gpuType===vh;if(Q.isInterleavedBufferAttribute){let te=Q.data,Te=te.stride,ke=Q.offset;if(te.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)p(H.location+Ee,te.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)g(H.location+Ee);t.bindBuffer(t.ARRAY_BUFFER,Ke);for(let Ee=0;Ee<H.locationSize;Ee++)b(H.location+Ee,Se/H.locationSize,pt,ce,Te*ut,(ke+Se/H.locationSize*Ee)*ut,$)}else{if(Q.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)p(H.location+te,Q.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let te=0;te<H.locationSize;te++)g(H.location+te);t.bindBuffer(t.ARRAY_BUFFER,Ke);for(let te=0;te<H.locationSize;te++)b(H.location+te,Se/H.locationSize,pt,ce,Se*ut,Se/H.locationSize*te*ut,$)}}else if(B!==void 0){let ce=B[J];if(ce!==void 0)switch(ce.length){case 2:t.vertexAttrib2fv(H.location,ce);break;case 3:t.vertexAttrib3fv(H.location,ce);break;case 4:t.vertexAttrib4fv(H.location,ce);break;default:t.vertexAttrib1fv(H.location,ce)}}}}A()}function P(){R();for(let v in i){let I=i[v];for(let L in I){let V=I[L];for(let D in V)h(V[D].object),delete V[D];delete I[L]}delete i[v]}}function _(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let L in I){let V=I[L];for(let D in V)h(V[D].object),delete V[D];delete I[L]}delete i[v.id]}function S(v){for(let I in i){let L=i[I];if(L[v.id]===void 0)continue;let V=L[v.id];for(let D in V)h(V[D].object),delete V[D];delete L[v.id]}}function R(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function db(t,e,n){let i;function r(l){i=l}function s(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){u!==0&&(t.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];n.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function fb(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Ii&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let R=S===Rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Hi&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Wi&&!R)}function c(S){if(S==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);h!==l&&(je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,_=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:P,maxSamples:_}}function pb(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Pn,o=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let A=s?0:i,b=A*4,w=p.clippingState||null;c.value=w,w=h(m,d,b,f);for(let P=0;P!==b;++P)w[P]=n[P];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,w=f;b!==x;++b,w+=4)a.copy(u[b]).applyMatrix4(A,o),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function mb(t){let e=new WeakMap;function n(a,o){return o===xh?a.mapping=Us:o===_h&&(a.mapping=Ns),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xh||o===_h)if(e.has(a)){let c=e.get(a).texture;return n(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Gl(c.height);return l.fromEquirectangularTexture(t,a),e.set(a,l),a.addEventListener("dispose",r),n(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var rs=4,ng=[.125,.215,.35,.446,.526,.582],ks=20,gb=256,vc=new dc,ig=new Ve,Mf=null,Sf=0,wf=0,Tf=!1,xb=new N,su=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=xb}=s;Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mf,Sf,wf),this._renderer.xr.enabled=Tf,e.scissorTest=!1,Ba(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Rr,format:Ii,colorSpace:Ts,depthBuffer:!1},r=rg(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rg(e,n,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_b(s)),this._blurMaterial=vb(s,e,n),this._ggxMaterial=yb(s,e,n)}return r}_compileMaterial(e){let n=new ht(new At,e);this._renderer.compile(n,vc)}_sceneToCubeUV(e,n,i,r,s){let c=new on(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ig),u.toneMapping=Cr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Er,new hi({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,p=!0):(g.color.copy(ig),p=!0);for(let b=0;b<6;b++){let w=b%3;w===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):w===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let P=this._cubeSize;Ba(r,w*P,b>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=A}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Us||e.mapping===Ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sg());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Ba(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,vc)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-rs?i-m+rs:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-n,Ba(s,g,p,3*x,2*x),r.setRenderTarget(s),r.render(o,vc),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-i,Ba(e,g,p,3*x,2*x),r.setRenderTarget(e),r.render(o,vc)}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ct("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=l;let d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ks-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):ks;g>ks&&je(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let p=[],A=0;for(let S=0;S<ks;++S){let R=S/x,y=Math.exp(-R*R/2);p.push(y),S===0?A+=y:S<g&&(A+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/A;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let w=this._sizeLods[r],P=3*w*(r>b-rs?r-b+rs:0),_=4*(this._cubeSize-w);Ba(n,P,_,3*w,2*w),c.setRenderTarget(n),c.render(u,vc)}};function _b(t){let e=[],n=[],i=[],r=t,s=t-rs+1+ng.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let c=1/o;a>t-rs?c=ng[a-t+rs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,A=new Float32Array(x*m*f),b=new Float32Array(g*m*f),w=new Float32Array(p*m*f);for(let _=0;_<f;_++){let S=_%3*2/3-1,R=_>2?0:-1,y=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];A.set(y,x*m*_),b.set(d,g*m*_);let v=[_,_,_,_,_,_];w.set(v,p*m*_)}let P=new At;P.setAttribute("position",new Yt(A,x)),P.setAttribute("uv",new Yt(b,g)),P.setAttribute("faceIndex",new Yt(w,p)),i.push(new ht(P,null)),r>rs&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function rg(t,e,n){let i=new Ci(t,e,n);return i.texture.mapping=pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ba(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function yb(t,e,n){return new Jn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ou(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function vb(t,e,n){let i=new Float32Array(ks),r=new N(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function sg(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function ag(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function ou(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bb(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===xh||c===_h,h=c===Us||c===Ns;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new su(t)),u=l?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(n===null&&(n=new su(t)),u=l?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Mb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ma("WebGLRenderer: "+i+" extension not supported."),r}}}function Sb(t,e,n,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],t.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let b=0,w=A.length;b<w;b+=3){let P=A[b+0],_=A[b+1],S=A[b+2];d.push(P,_,_,S,S,P)}}else if(m!==void 0){let A=m.array;x=m.version;for(let b=0,w=A.length/3-1;b<w;b+=3){let P=b+0,_=b+1,S=b+2;d.push(P,_,_,S,S,P)}}else return;let g=new(mf(d)?Vo:zo)(d,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function wb(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){t.drawElements(i,f,s,d*a),n.update(f,i,1)}function l(d,f,m){m!==0&&(t.drawElementsInstanced(i,f,s,d*a,m),n.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];n.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let A=0;A<m;A++)p+=f[A]*x[A];n.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Ab(t,e,n){let i=new WeakMap,r=new bt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let y=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let w=o.attributes.position.count*b,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let _=new Float32Array(w*P*4*u),S=new ko(_,w,P,u);S.type=Wi,S.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let I=g[v],L=p[v],V=A[v],D=w*P*4*v;for(let O=0;O<I.count;O++){let B=O*R;f===!0&&(r.fromBufferAttribute(I,O),_[D+B+0]=r.x,_[D+B+1]=r.y,_[D+B+2]=r.z,_[D+B+3]=0),m===!0&&(r.fromBufferAttribute(L,O),_[D+B+4]=r.x,_[D+B+5]=r.y,_[D+B+6]=r.z,_[D+B+7]=0),x===!0&&(r.fromBufferAttribute(V,O),_[D+B+8]=r.x,_[D+B+9]=r.y,_[D+B+10]=r.z,_[D+B+11]=V.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new pe(w,P)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(t,"morphTargetBaseInfluence",m),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function Eb(t,e,n,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:a}}var Tg=new On,og=new Jo(1,1),Ag=new ko,Eg=new zl,Cg=new Ho,cg=[],lg=[],hg=new Float32Array(16),ug=new Float32Array(9),dg=new Float32Array(4);function za(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=cg[r];if(s===void 0&&(s=new Float32Array(r),cg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function ln(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function hn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function cu(t,e){let n=lg[e];n===void 0&&(n=new Int32Array(e),lg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Cb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Rb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2fv(this.addr,e),hn(n,e)}}function Ib(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ln(n,e))return;t.uniform3fv(this.addr,e),hn(n,e)}}function Pb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4fv(this.addr,e),hn(n,e)}}function Lb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),hn(n,e)}else{if(ln(n,i))return;dg.set(i),t.uniformMatrix2fv(this.addr,!1,dg),hn(n,i)}}function Db(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),hn(n,e)}else{if(ln(n,i))return;ug.set(i),t.uniformMatrix3fv(this.addr,!1,ug),hn(n,i)}}function Ub(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),hn(n,e)}else{if(ln(n,i))return;hg.set(i),t.uniformMatrix4fv(this.addr,!1,hg),hn(n,i)}}function Nb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Fb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2iv(this.addr,e),hn(n,e)}}function Ob(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3iv(this.addr,e),hn(n,e)}}function Bb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4iv(this.addr,e),hn(n,e)}}function kb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function zb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2uiv(this.addr,e),hn(n,e)}}function Vb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3uiv(this.addr,e),hn(n,e)}}function Gb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4uiv(this.addr,e),hn(n,e)}}function Hb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(og.compareFunction=df,s=og):s=Tg,n.setTexture2D(e||s,r)}function Wb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Eg,r)}function Xb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Cg,r)}function qb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ag,r)}function Yb(t){switch(t){case 5126:return Cb;case 35664:return Rb;case 35665:return Ib;case 35666:return Pb;case 35674:return Lb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return Nb;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return zb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return qb}}function Zb(t,e){t.uniform1fv(this.addr,e)}function Jb(t,e){let n=za(e,this.size,2);t.uniform2fv(this.addr,n)}function $b(t,e){let n=za(e,this.size,3);t.uniform3fv(this.addr,n)}function Kb(t,e){let n=za(e,this.size,4);t.uniform4fv(this.addr,n)}function jb(t,e){let n=za(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Qb(t,e){let n=za(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function eM(t,e){let n=za(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function tM(t,e){t.uniform1iv(this.addr,e)}function nM(t,e){t.uniform2iv(this.addr,e)}function iM(t,e){t.uniform3iv(this.addr,e)}function rM(t,e){t.uniform4iv(this.addr,e)}function sM(t,e){t.uniform1uiv(this.addr,e)}function aM(t,e){t.uniform2uiv(this.addr,e)}function oM(t,e){t.uniform3uiv(this.addr,e)}function cM(t,e){t.uniform4uiv(this.addr,e)}function lM(t,e,n){let i=this.cache,r=e.length,s=cu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Tg,s[a])}function hM(t,e,n){let i=this.cache,r=e.length,s=cu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Eg,s[a])}function uM(t,e,n){let i=this.cache,r=e.length,s=cu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Cg,s[a])}function dM(t,e,n){let i=this.cache,r=e.length,s=cu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ag,s[a])}function fM(t){switch(t){case 5126:return Zb;case 35664:return Jb;case 35665:return $b;case 35666:return Kb;case 35674:return jb;case 35675:return Qb;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return rM;case 5125:return sM;case 36294:return aM;case 36295:return oM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return dM}}var Ef=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Yb(n.type)}},Cf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=fM(n.type)}},Rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Af=/(\w+)(\])?(\[|\.)?/g;function fg(t,e){t.seq.push(e),t.map[e.id]=e}function pM(t,e,n){let i=t.name,r=i.length;for(Af.lastIndex=0;;){let s=Af.exec(i),a=Af.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){fg(n,l===void 0?new Ef(o,t,e):new Cf(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new Rf(o),fg(n,u)),n=u}}}var ka=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);pM(s,a,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function pg(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var mM=37297,gM=0;function xM(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var mg=new it;function _M(t){gt._getMatrix(mg,gt.workingColorSpace,t);let e=`mat3( ${mg.elements.map(n=>n.toFixed(4))} )`;switch(gt.getTransfer(t)){case Fo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function gg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+xM(t.getShaderSource(e),o)}else return s}function yM(t,e){let n=_M(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function vM(t,e){let n;switch(e){case Pm:n="Linear";break;case Lm:n="Reinhard";break;case Dm:n="Cineon";break;case gh:n="ACESFilmic";break;case Nm:n="AgX";break;case Fm:n="Neutral";break;case Um:n="Custom";break;default:je("WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ru=new N;function bM(){gt.getLuminanceCoefficients(ru);let t=ru.x.toFixed(4),e=ru.y.toFixed(4),n=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bc).join(`
`)}function SM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function bc(t){return t!==""}function xg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _g(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(t){return t.replace(TM,EM)}var AM=new Map;function EM(t,e){let n=at[e];if(n===void 0){let i=AM.get(e);if(i!==void 0)n=at[i],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return If(n)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(t){return t.replace(CM,RM)}function RM(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function IM(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===hm?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===sr&&(e="SHADOWMAP_TYPE_VSM"),e}function PM(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LM(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function DM(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case nf:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Im:e="ENVMAP_BLENDING_ADD";break}return e}function UM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function NM(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,c=IM(n),l=PM(n),h=LM(n),u=DM(n),d=UM(n),f=MM(n),m=SM(s),x=r.createProgram(),g,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(bc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(bc).join(`
`),p.length>0&&(p+=`
`)):(g=[vg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bc).join(`
`),p=[vg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cr?"#define TONE_MAPPING":"",n.toneMapping!==Cr?at.tonemapping_pars_fragment:"",n.toneMapping!==Cr?vM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yM("linearToOutputTexel",n.outputColorSpace),bM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bc).join(`
`)),a=If(a),a=xg(a,n),a=_g(a,n),o=If(o),o=xg(o,n),o=_g(o,n),a=yg(a),o=yg(o),n.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=A+g+a,w=A+p+o,P=pg(r,r.VERTEX_SHADER,b),_=pg(r,r.FRAGMENT_SHADER,w);r.attachShader(x,P),r.attachShader(x,_),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(I){if(t.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",V=r.getShaderInfoLog(P)||"",D=r.getShaderInfoLog(_)||"",O=L.trim(),B=V.trim(),J=D.trim(),H=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,P,_);else{let ce=gg(r,P,"vertex"),Se=gg(r,_,"fragment");ct("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ce+`
`+Se)}else O!==""?je("WebGLProgram: Program Info Log:",O):(B===""||J==="")&&(Q=!1);Q&&(I.diagnostics={runnable:H,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:J,prefix:p}})}r.deleteShader(P),r.deleteShader(_),R=new ka(r,x),y=wM(r,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,mM)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=_,this}var FM=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Lf(e),n.set(e,i)),i}},Lf=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function OM(t,e,n,i,r,s,a){let o=new wa,c=new Pf,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,v,I,L,V){let D=L.fog,O=V.geometry,B=y.isMeshStandardMaterial?L.environment:null,J=(y.isMeshStandardMaterial?n:e).get(y.envMap||B),H=J&&J.mapping===pc?J.image.height:null,Q=m[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ce=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Se=ce!==void 0?ce.length:0,$e=0;O.morphAttributes.position!==void 0&&($e=1),O.morphAttributes.normal!==void 0&&($e=2),O.morphAttributes.color!==void 0&&($e=3);let Ke,pt,ut,$;if(Q){let vt=or[Q];Ke=vt.vertexShader,pt=vt.fragmentShader}else Ke=y.vertexShader,pt=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),$=c.getFragmentShaderID(y);let te=t.getRenderTarget(),Te=t.state.buffers.depth.getReversed(),ke=V.isInstancedMesh===!0,Ee=V.isBatchedMesh===!0,rt=!!y.map,yt=!!y.matcap,qe=!!J,ie=!!y.aoMap,C=!!y.lightMap,ne=!!y.bumpMap,ae=!!y.normalMap,he=!!y.displacementMap,se=!!y.emissiveMap,we=!!y.metalnessMap,me=!!y.roughnessMap,Ae=y.anisotropy>0,E=y.clearcoat>0,M=y.dispersion>0,G=y.iridescence>0,Y=y.sheen>0,ee=y.transmission>0,q=Ae&&!!y.anisotropyMap,Pe=E&&!!y.clearcoatMap,xe=E&&!!y.clearcoatNormalMap,De=E&&!!y.clearcoatRoughnessMap,Ce=G&&!!y.iridescenceMap,re=G&&!!y.iridescenceThicknessMap,ue=Y&&!!y.sheenColorMap,He=Y&&!!y.sheenRoughnessMap,We=!!y.specularMap,ye=!!y.specularColorMap,Ye=!!y.specularIntensityMap,U=ee&&!!y.transmissionMap,_e=ee&&!!y.thicknessMap,ge=!!y.gradientMap,fe=!!y.alphaMap,oe=y.alphaTest>0,j=!!y.alphaHash,Re=!!y.extensions,Ze=Cr;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ze=t.toneMapping);let tt={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Ke,fragmentShader:pt,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&V._colorsTexture!==null,instancing:ke,instancingColor:ke&&V.instanceColor!==null,instancingMorph:ke&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?t.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ts,alphaToCoverage:!!y.alphaToCoverage,map:rt,matcap:yt,envMap:qe,envMapMode:qe&&J.mapping,envMapCubeUVHeight:H,aoMap:ie,lightMap:C,bumpMap:ne,normalMap:ae,displacementMap:d&&he,emissiveMap:se,normalMapObjectSpace:ae&&y.normalMapType===zm,normalMapTangentSpace:ae&&y.normalMapType===uf,metalnessMap:we,roughnessMap:me,anisotropy:Ae,anisotropyMap:q,clearcoat:E,clearcoatMap:Pe,clearcoatNormalMap:xe,clearcoatRoughnessMap:De,dispersion:M,iridescence:G,iridescenceMap:Ce,iridescenceThicknessMap:re,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:He,specularMap:We,specularColorMap:ye,specularIntensityMap:Ye,transmission:ee,transmissionMap:U,thicknessMap:_e,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Ss&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:oe,alphaHash:j,combine:y.combine,mapUv:rt&&x(y.map.channel),aoMapUv:ie&&x(y.aoMap.channel),lightMapUv:C&&x(y.lightMap.channel),bumpMapUv:ne&&x(y.bumpMap.channel),normalMapUv:ae&&x(y.normalMap.channel),displacementMapUv:he&&x(y.displacementMap.channel),emissiveMapUv:se&&x(y.emissiveMap.channel),metalnessMapUv:we&&x(y.metalnessMap.channel),roughnessMapUv:me&&x(y.roughnessMap.channel),anisotropyMapUv:q&&x(y.anisotropyMap.channel),clearcoatMapUv:Pe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(y.sheenRoughnessMap.channel),specularMapUv:We&&x(y.specularMap.channel),specularColorMapUv:ye&&x(y.specularColorMap.channel),specularIntensityMapUv:Ye&&x(y.specularIntensityMap.channel),transmissionMapUv:U&&x(y.transmissionMap.channel),thicknessMapUv:_e&&x(y.thicknessMap.channel),alphaMapUv:fe&&x(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ae||Ae),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(rt||fe),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:V.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:$e,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ze,decodeVideoTexture:rt&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pi,flipSided:y.side===Bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)v.push(I),v.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(A(v,y),b(v,y),v.push(t.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function A(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function w(y){let v=m[y.type],I;if(v){let L=or[v];I=nu.clone(L.uniforms)}else I=y.uniforms;return I}function P(y,v){let I;for(let L=0,V=h.length;L<V;L++){let D=h[L];if(D.cacheKey===v){I=D,++I.usedTimes;break}}return I===void 0&&(I=new NM(t,v,y,s),h.push(I)),I}function _(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function S(y){c.remove(y)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:P,releaseProgram:_,releaseShaderCache:S,programs:h,dispose:R}}function BM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function kM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function bg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Mg(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u,d,f,m,x,g){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},t[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):n.push(p)}function c(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):n.unshift(p)}function l(u,d){n.length>1&&n.sort(u||kM),i.length>1&&i.sort(d||bg),r.length>1&&r.sort(d||bg)}function h(){for(let u=e,d=t.length;u<d;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function zM(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Mg,t.set(i,[a])):r>=s.length?(a=new Mg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function VM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new Ve};break;case"SpotLight":n={position:new N,direction:new N,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":n={color:new Ve,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function GM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var HM=0;function WM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function XM(t){let e=new VM,n=GM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let r=new N,s=new Mt,a=new Mt;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,A=0,b=0,w=0,P=0,_=0,S=0;l.sort(WM);for(let y=0,v=l.length;y<v;y++){let I=l[y],L=I.color,V=I.intensity,D=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*V,u+=L.g*V,d+=L.b*V;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],V);S++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,H=n.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=I.shadow.matrix,A++}i.directional[f]=B,f++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(L).multiplyScalar(V),B.distance=D,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[x]=B;let J=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,J.updateMatrices(I),I.castShadow&&_++),i.spotLightMatrix[x]=J.matrix,I.castShadow){let H=n.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=O,w++}x++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(L).multiplyScalar(V),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=B,g++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let J=I.shadow,H=n.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=B,m++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(V),B.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[p]=B,p++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==w||R.numSpotMaps!==P||R.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+P-_,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=w,R.numSpotMaps=P,R.numLightProbes=S,i.version=HM++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let b=l[p];if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function Sg(t){let e=new XM(t),n=[],i=[];function r(h){l.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function c(h){e.setupView(n,h)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function qM(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Sg(t),e.set(r,[o])):s>=a.length?(o=new Sg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function JM(t,e,n){let i=new Aa,r=new pe,s=new pe,a=new bt,o=new $l({depthPacking:km}),c=new Kl,l={},h=n.maxTextureSize,u={[zi]:Bn,[Bn]:zi,[pi]:pi},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let p=this.type;this.render=function(_,S,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let y=t.getRenderTarget(),v=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),L=t.state;L.setBlending(ar),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let V=p!==sr&&this.type===sr,D=p===sr&&this.type!==sr;for(let O=0,B=_.length;O<B;O++){let J=_[O],H=J.shadow;if(H===void 0){je("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Q=H.getFrameExtents();if(r.multiply(Q),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||V===!0||D===!0){let Se=this.type!==sr?{minFilter:Zn,magFilter:Zn}:{};H.map!==null&&H.map.dispose(),H.map=new Ci(r.x,r.y,Se),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let ce=H.getViewportCount();for(let Se=0;Se<ce;Se++){let $e=H.getViewport(Se);a.set(s.x*$e.x,s.y*$e.y,s.x*$e.z,s.y*$e.w),L.viewport(a),H.updateMatrices(J,Se),i=H.getFrustum(),w(S,R,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===sr&&A(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(y,v,I)};function A(_,S){let R=e.update(x);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ci(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,t.setRenderTarget(_.mapPass),t.clear(),t.renderBufferDirect(S,null,R,d,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,t.setRenderTarget(_.map),t.clear(),t.renderBufferDirect(S,null,R,f,x,null)}function b(_,S,R,y){let v=null,I=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?c:o,t.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=v.uuid,V=S.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let O=D[V];O===void 0&&(O=v.clone(),D[V]=O,S.addEventListener("dispose",P)),v=O}if(v.visible=S.visible,v.wireframe=S.wireframe,y===sr?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=t.properties.get(v);L.light=R}return v}function w(_,S,R,y,v){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&v===sr)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let V=e.update(_),D=_.material;if(Array.isArray(D)){let O=V.groups;for(let B=0,J=O.length;B<J;B++){let H=O[B],Q=D[H.materialIndex];if(Q&&Q.visible){let ce=b(_,Q,y,v);_.onBeforeShadow(t,_,S,R,V,ce,H),t.renderBufferDirect(R,null,V,ce,_,H),_.onAfterShadow(t,_,S,R,V,ce,H)}}}else if(D.visible){let O=b(_,D,y,v);_.onBeforeShadow(t,_,S,R,V,O,null),t.renderBufferDirect(R,null,V,O,_,null),_.onAfterShadow(t,_,S,R,V,O,null)}}let L=_.children;for(let V=0,D=L.length;V<D;V++)w(L[V],S,R,y,v)}function P(_){_.target.removeEventListener("dispose",P);for(let R in l){let y=l[R],v=_.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var $M={[lh]:hh,[uh]:ph,[dh]:mh,[ws]:fh,[hh]:lh,[ph]:uh,[mh]:dh,[fh]:ws};function KM(t,e){function n(){let U=!1,_e=new bt,ge=null,fe=new bt(0,0,0,0);return{setMask:function(oe){ge!==oe&&!U&&(t.colorMask(oe,oe,oe,oe),ge=oe)},setLocked:function(oe){U=oe},setClear:function(oe,j,Re,Ze,tt){tt===!0&&(oe*=Ze,j*=Ze,Re*=Ze),_e.set(oe,j,Re,Ze),fe.equals(_e)===!1&&(t.clearColor(oe,j,Re,Ze),fe.copy(_e))},reset:function(){U=!1,ge=null,fe.set(-1,0,0,0)}}}function i(){let U=!1,_e=!1,ge=null,fe=null,oe=null;return{setReversed:function(j){if(_e!==j){let Re=e.get("EXT_clip_control");j?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),_e=j;let Ze=oe;oe=null,this.setClear(Ze)}},getReversed:function(){return _e},setTest:function(j){j?te(t.DEPTH_TEST):Te(t.DEPTH_TEST)},setMask:function(j){ge!==j&&!U&&(t.depthMask(j),ge=j)},setFunc:function(j){if(_e&&(j=$M[j]),fe!==j){switch(j){case lh:t.depthFunc(t.NEVER);break;case hh:t.depthFunc(t.ALWAYS);break;case uh:t.depthFunc(t.LESS);break;case ws:t.depthFunc(t.LEQUAL);break;case dh:t.depthFunc(t.EQUAL);break;case fh:t.depthFunc(t.GEQUAL);break;case ph:t.depthFunc(t.GREATER);break;case mh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}fe=j}},setLocked:function(j){U=j},setClear:function(j){oe!==j&&(_e&&(j=1-j),t.clearDepth(j),oe=j)},reset:function(){U=!1,ge=null,fe=null,oe=null,_e=!1}}}function r(){let U=!1,_e=null,ge=null,fe=null,oe=null,j=null,Re=null,Ze=null,tt=null;return{setTest:function(vt){U||(vt?te(t.STENCIL_TEST):Te(t.STENCIL_TEST))},setMask:function(vt){_e!==vt&&!U&&(t.stencilMask(vt),_e=vt)},setFunc:function(vt,Un,An){(ge!==vt||fe!==Un||oe!==An)&&(t.stencilFunc(vt,Un,An),ge=vt,fe=Un,oe=An)},setOp:function(vt,Un,An){(j!==vt||Re!==Un||Ze!==An)&&(t.stencilOp(vt,Un,An),j=vt,Re=Un,Ze=An)},setLocked:function(vt){U=vt},setClear:function(vt){tt!==vt&&(t.clearStencil(vt),tt=vt)},reset:function(){U=!1,_e=null,ge=null,fe=null,oe=null,j=null,Re=null,Ze=null,tt=null}}}let s=new n,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,A=null,b=null,w=null,P=null,_=null,S=new Ve(0,0,0),R=0,y=!1,v=null,I=null,L=null,V=null,D=null,O=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=J>=2);let Q=null,ce={},Se=t.getParameter(t.SCISSOR_BOX),$e=t.getParameter(t.VIEWPORT),Ke=new bt().fromArray(Se),pt=new bt().fromArray($e);function ut(U,_e,ge,fe){let oe=new Uint8Array(4),j=t.createTexture();t.bindTexture(U,j),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Re=0;Re<ge;Re++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(_e,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(_e+Re,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return j}let $={};$[t.TEXTURE_2D]=ut(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=ut(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=ut(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=ut(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(t.DEPTH_TEST),a.setFunc(ws),ne(!1),ae(jd),te(t.CULL_FACE),ie(ar);function te(U){h[U]!==!0&&(t.enable(U),h[U]=!0)}function Te(U){h[U]!==!1&&(t.disable(U),h[U]=!1)}function ke(U,_e){return u[U]!==_e?(t.bindFramebuffer(U,_e),u[U]=_e,U===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=_e),U===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ee(U,_e){let ge=f,fe=!1;if(U){ge=d.get(_e),ge===void 0&&(ge=[],d.set(_e,ge));let oe=U.textures;if(ge.length!==oe.length||ge[0]!==t.COLOR_ATTACHMENT0){for(let j=0,Re=oe.length;j<Re;j++)ge[j]=t.COLOR_ATTACHMENT0+j;ge.length=oe.length,fe=!0}}else ge[0]!==t.BACK&&(ge[0]=t.BACK,fe=!0);fe&&t.drawBuffers(ge)}function rt(U){return m!==U?(t.useProgram(U),m=U,!0):!1}let yt={[Zr]:t.FUNC_ADD,[dm]:t.FUNC_SUBTRACT,[fm]:t.FUNC_REVERSE_SUBTRACT};yt[pm]=t.MIN,yt[mm]=t.MAX;let qe={[gm]:t.ZERO,[xm]:t.ONE,[_m]:t.SRC_COLOR,[Ll]:t.SRC_ALPHA,[wm]:t.SRC_ALPHA_SATURATE,[Mm]:t.DST_COLOR,[vm]:t.DST_ALPHA,[ym]:t.ONE_MINUS_SRC_COLOR,[Dl]:t.ONE_MINUS_SRC_ALPHA,[Sm]:t.ONE_MINUS_DST_COLOR,[bm]:t.ONE_MINUS_DST_ALPHA,[Tm]:t.CONSTANT_COLOR,[Am]:t.ONE_MINUS_CONSTANT_COLOR,[Em]:t.CONSTANT_ALPHA,[Cm]:t.ONE_MINUS_CONSTANT_ALPHA};function ie(U,_e,ge,fe,oe,j,Re,Ze,tt,vt){if(U===ar){x===!0&&(Te(t.BLEND),x=!1);return}if(x===!1&&(te(t.BLEND),x=!0),U!==um){if(U!==g||vt!==y){if((p!==Zr||w!==Zr)&&(t.blendEquation(t.FUNC_ADD),p=Zr,w=Zr),vt)switch(U){case Ss:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ds:t.blendFunc(t.ONE,t.ONE);break;case ef:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case tf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ct("WebGLState: Invalid blending: ",U);break}else switch(U){case Ss:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ds:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ef:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",U);break}A=null,b=null,P=null,_=null,S.set(0,0,0),R=0,g=U,y=vt}return}oe=oe||_e,j=j||ge,Re=Re||fe,(_e!==p||oe!==w)&&(t.blendEquationSeparate(yt[_e],yt[oe]),p=_e,w=oe),(ge!==A||fe!==b||j!==P||Re!==_)&&(t.blendFuncSeparate(qe[ge],qe[fe],qe[j],qe[Re]),A=ge,b=fe,P=j,_=Re),(Ze.equals(S)===!1||tt!==R)&&(t.blendColor(Ze.r,Ze.g,Ze.b,tt),S.copy(Ze),R=tt),g=U,y=!1}function C(U,_e){U.side===pi?Te(t.CULL_FACE):te(t.CULL_FACE);let ge=U.side===Bn;_e&&(ge=!ge),ne(ge),U.blending===Ss&&U.transparent===!1?ie(ar):ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let fe=U.stencilWrite;o.setTest(fe),fe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(t.SAMPLE_ALPHA_TO_COVERAGE):Te(t.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){v!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),v=U)}function ae(U){U!==cm?(te(t.CULL_FACE),U!==I&&(U===jd?t.cullFace(t.BACK):U===lm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Te(t.CULL_FACE),I=U}function he(U){U!==L&&(B&&t.lineWidth(U),L=U)}function se(U,_e,ge){U?(te(t.POLYGON_OFFSET_FILL),(V!==_e||D!==ge)&&(t.polygonOffset(_e,ge),V=_e,D=ge)):Te(t.POLYGON_OFFSET_FILL)}function we(U){U?te(t.SCISSOR_TEST):Te(t.SCISSOR_TEST)}function me(U){U===void 0&&(U=t.TEXTURE0+O-1),Q!==U&&(t.activeTexture(U),Q=U)}function Ae(U,_e,ge){ge===void 0&&(Q===null?ge=t.TEXTURE0+O-1:ge=Q);let fe=ce[ge];fe===void 0&&(fe={type:void 0,texture:void 0},ce[ge]=fe),(fe.type!==U||fe.texture!==_e)&&(Q!==ge&&(t.activeTexture(ge),Q=ge),t.bindTexture(U,_e||$[U]),fe.type=U,fe.texture=_e)}function E(){let U=ce[Q];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{t.compressedTexImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function G(){try{t.compressedTexImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Y(){try{t.texSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function ee(){try{t.texSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Pe(){try{t.compressedTexSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function xe(){try{t.texStorage2D(...arguments)}catch(U){U("WebGLState:",U)}}function De(){try{t.texStorage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Ce(){try{t.texImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function re(){try{t.texImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function ue(U){Ke.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function He(U){pt.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),pt.copy(U))}function We(U,_e){let ge=l.get(_e);ge===void 0&&(ge=new WeakMap,l.set(_e,ge));let fe=ge.get(U);fe===void 0&&(fe=t.getUniformBlockIndex(_e,U.name),ge.set(U,fe))}function ye(U,_e){let fe=l.get(_e).get(U);c.get(_e)!==fe&&(t.uniformBlockBinding(_e,fe,U.__bindingPointIndex),c.set(_e,fe))}function Ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},Q=null,ce={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,A=null,b=null,w=null,P=null,_=null,S=new Ve(0,0,0),R=0,y=!1,v=null,I=null,L=null,V=null,D=null,Ke.set(0,0,t.canvas.width,t.canvas.height),pt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:Te,bindFramebuffer:ke,drawBuffers:Ee,useProgram:rt,setBlending:ie,setMaterial:C,setFlipSided:ne,setCullFace:ae,setLineWidth:he,setPolygonOffset:se,setScissorTest:we,activeTexture:me,bindTexture:Ae,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Ce,texImage3D:re,updateUBOMapping:We,uniformBlockBinding:ye,texStorage2D:xe,texStorage3D:De,texSubImage2D:Y,texSubImage3D:ee,compressedTexSubImage2D:q,compressedTexSubImage3D:Pe,scissor:ue,viewport:He,reset:Ye}}function jM(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return f?new OffscreenCanvas(E,M):Bo("canvas")}function x(E,M,G){let Y=1,ee=Ae(E);if((ee.width>G||ee.height>G)&&(Y=G/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(Y*ee.width),Pe=Math.floor(Y*ee.height);u===void 0&&(u=m(q,Pe));let xe=M?m(q,Pe):u;return xe.width=q,xe.height=Pe,xe.getContext("2d").drawImage(E,0,0,q,Pe),je("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Pe+")."),xe}else return"data"in E&&je("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){t.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(E,M,G,Y,ee=!1){if(E!==null){if(t[E]!==void 0)return t[E];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=M;if(M===t.RED&&(G===t.FLOAT&&(q=t.R32F),G===t.HALF_FLOAT&&(q=t.R16F),G===t.UNSIGNED_BYTE&&(q=t.R8)),M===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.R8UI),G===t.UNSIGNED_SHORT&&(q=t.R16UI),G===t.UNSIGNED_INT&&(q=t.R32UI),G===t.BYTE&&(q=t.R8I),G===t.SHORT&&(q=t.R16I),G===t.INT&&(q=t.R32I)),M===t.RG&&(G===t.FLOAT&&(q=t.RG32F),G===t.HALF_FLOAT&&(q=t.RG16F),G===t.UNSIGNED_BYTE&&(q=t.RG8)),M===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.RG8UI),G===t.UNSIGNED_SHORT&&(q=t.RG16UI),G===t.UNSIGNED_INT&&(q=t.RG32UI),G===t.BYTE&&(q=t.RG8I),G===t.SHORT&&(q=t.RG16I),G===t.INT&&(q=t.RG32I)),M===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.RGB8UI),G===t.UNSIGNED_SHORT&&(q=t.RGB16UI),G===t.UNSIGNED_INT&&(q=t.RGB32UI),G===t.BYTE&&(q=t.RGB8I),G===t.SHORT&&(q=t.RGB16I),G===t.INT&&(q=t.RGB32I)),M===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),G===t.UNSIGNED_INT&&(q=t.RGBA32UI),G===t.BYTE&&(q=t.RGBA8I),G===t.SHORT&&(q=t.RGBA16I),G===t.INT&&(q=t.RGBA32I)),M===t.RGB&&(G===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),M===t.RGBA){let Pe=ee?Fo:gt.getTransfer(Y);G===t.FLOAT&&(q=t.RGBA32F),G===t.HALF_FLOAT&&(q=t.RGBA16F),G===t.UNSIGNED_BYTE&&(q=Pe===Pt?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function w(E,M){let G;return E?M===null||M===is||M===Na?G=t.DEPTH24_STENCIL8:M===Wi?G=t.DEPTH32F_STENCIL8:M===Ua&&(G=t.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===is||M===Na?G=t.DEPTH_COMPONENT24:M===Wi?G=t.DEPTH_COMPONENT32F:M===Ua&&(G=t.DEPTH_COMPONENT16),G}function P(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zn&&E.minFilter!==li?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function _(E){let M=E.target;M.removeEventListener("dispose",_),R(M),M.isVideoTexture&&h.delete(M)}function S(E){let M=E.target;M.removeEventListener("dispose",S),v(M)}function R(E){let M=i.get(E);if(M.__webglInit===void 0)return;let G=E.source,Y=d.get(G);if(Y){let ee=Y[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(E),Object.keys(Y).length===0&&d.delete(G)}i.remove(E)}function y(E){let M=i.get(E);t.deleteTexture(M.__webglTexture);let G=E.source,Y=d.get(G);delete Y[M.__cacheKey],a.memory.textures--}function v(E){let M=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ee=0;ee<M.__webglFramebuffer[Y].length;ee++)t.deleteFramebuffer(M.__webglFramebuffer[Y][ee]);else t.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)t.deleteFramebuffer(M.__webglFramebuffer[Y]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=E.textures;for(let Y=0,ee=G.length;Y<ee;Y++){let q=i.get(G[Y]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(E)}let I=0;function L(){I=0}function V(){let E=I;return E>=r.maxTextures&&je("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function D(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function O(E,M){let G=i.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let Y=E.image;if(Y===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,E,M);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+M)}function B(E,M){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){$(G,E,M);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+M)}function J(E,M){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){$(G,E,M);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+M)}function H(E,M){let G=i.get(E);if(E.version>0&&G.__version!==E.version){te(G,E,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+M)}let Q={[Ul]:t.REPEAT,[tr]:t.CLAMP_TO_EDGE,[Nl]:t.MIRRORED_REPEAT},ce={[Zn]:t.NEAREST,[Om]:t.NEAREST_MIPMAP_NEAREST,[mc]:t.NEAREST_MIPMAP_LINEAR,[li]:t.LINEAR,[yh]:t.LINEAR_MIPMAP_NEAREST,[ns]:t.LINEAR_MIPMAP_LINEAR},Se={[Vm]:t.NEVER,[Ym]:t.ALWAYS,[Gm]:t.LESS,[df]:t.LEQUAL,[Hm]:t.EQUAL,[qm]:t.GEQUAL,[Wm]:t.GREATER,[Xm]:t.NOTEQUAL};function $e(E,M){if(M.type===Wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===li||M.magFilter===yh||M.magFilter===mc||M.magFilter===ns||M.minFilter===li||M.minFilter===yh||M.minFilter===mc||M.minFilter===ns)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(E,t.TEXTURE_WRAP_S,Q[M.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,Q[M.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,Q[M.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,ce[M.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zn||M.minFilter!==mc&&M.minFilter!==ns||M.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ke(E,M){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",_));let Y=M.source,ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));let q=D(M);if(q!==E.__cacheKey){ee[q]===void 0&&(ee[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[q].usedTimes++;let Pe=ee[E.__cacheKey];Pe!==void 0&&(ee[E.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(M)),E.__cacheKey=q,E.__webglTexture=ee[q].texture}return G}function pt(E,M,G){return Math.floor(Math.floor(E/G)/M)}function ut(E,M,G,Y){let q=E.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,G,Y,M.data);else{q.sort((re,ue)=>re.start-ue.start);let Pe=0;for(let re=1;re<q.length;re++){let ue=q[Pe],He=q[re],We=ue.start+ue.count,ye=pt(He.start,M.width,4),Ye=pt(ue.start,M.width,4);He.start<=We+1&&ye===Ye&&pt(He.start+He.count-1,M.width,4)===ye?ue.count=Math.max(ue.count,He.start+He.count-ue.start):(++Pe,q[Pe]=He)}q.length=Pe+1;let xe=t.getParameter(t.UNPACK_ROW_LENGTH),De=t.getParameter(t.UNPACK_SKIP_PIXELS),Ce=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let re=0,ue=q.length;re<ue;re++){let He=q[re],We=Math.floor(He.start/4),ye=Math.ceil(He.count/4),Ye=We%M.width,U=Math.floor(We/M.width),_e=ye,ge=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,Ye,U,_e,ge,G,Y,M.data)}E.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,xe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,De),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ce)}}function $(E,M,G){let Y=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=t.TEXTURE_3D);let ee=Ke(E,M),q=M.source;n.bindTexture(Y,E.__webglTexture,t.TEXTURE0+G);let Pe=i.get(q);if(q.version!==Pe.__version||ee===!0){n.activeTexture(t.TEXTURE0+G);let xe=gt.getPrimaries(gt.workingColorSpace),De=M.colorSpace===Ir?null:gt.getPrimaries(M.colorSpace),Ce=M.colorSpace===Ir||xe===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let re=x(M.image,!1,r.maxTextureSize);re=me(M,re);let ue=s.convert(M.format,M.colorSpace),He=s.convert(M.type),We=b(M.internalFormat,ue,He,M.colorSpace,M.isVideoTexture);$e(Y,M);let ye,Ye=M.mipmaps,U=M.isVideoTexture!==!0,_e=Pe.__version===void 0||ee===!0,ge=q.dataReady,fe=P(M,re);if(M.isDepthTexture)We=w(M.format===Fa,M.type),_e&&(U?n.texStorage2D(t.TEXTURE_2D,1,We,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,We,re.width,re.height,0,ue,He,null));else if(M.isDataTexture)if(Ye.length>0){U&&_e&&n.texStorage2D(t.TEXTURE_2D,fe,We,Ye[0].width,Ye[0].height);for(let oe=0,j=Ye.length;oe<j;oe++)ye=Ye[oe],U?ge&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ye.width,ye.height,ue,He,ye.data):n.texImage2D(t.TEXTURE_2D,oe,We,ye.width,ye.height,0,ue,He,ye.data);M.generateMipmaps=!1}else U?(_e&&n.texStorage2D(t.TEXTURE_2D,fe,We,re.width,re.height),ge&&ut(M,re,ue,He)):n.texImage2D(t.TEXTURE_2D,0,We,re.width,re.height,0,ue,He,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,We,Ye[0].width,Ye[0].height,re.depth);for(let oe=0,j=Ye.length;oe<j;oe++)if(ye=Ye[oe],M.format!==Ii)if(ue!==null)if(U){if(ge)if(M.layerUpdates.size>0){let Re=bf(ye.width,ye.height,M.format,M.type);for(let Ze of M.layerUpdates){let tt=ye.data.subarray(Ze*Re/ye.data.BYTES_PER_ELEMENT,(Ze+1)*Re/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Ze,ye.width,ye.height,1,ue,tt)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,ue,ye.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,We,ye.width,ye.height,re.depth,0,ye.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ge&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,ue,He,ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,We,ye.width,ye.height,re.depth,0,ue,He,ye.data)}else{U&&_e&&n.texStorage2D(t.TEXTURE_2D,fe,We,Ye[0].width,Ye[0].height);for(let oe=0,j=Ye.length;oe<j;oe++)ye=Ye[oe],M.format!==Ii?ue!==null?U?ge&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,ye.width,ye.height,ue,ye.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,We,ye.width,ye.height,0,ye.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ge&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ye.width,ye.height,ue,He,ye.data):n.texImage2D(t.TEXTURE_2D,oe,We,ye.width,ye.height,0,ue,He,ye.data)}else if(M.isDataArrayTexture)if(U){if(_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,We,re.width,re.height,re.depth),ge)if(M.layerUpdates.size>0){let oe=bf(re.width,re.height,M.format,M.type);for(let j of M.layerUpdates){let Re=re.data.subarray(j*oe/re.data.BYTES_PER_ELEMENT,(j+1)*oe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,j,re.width,re.height,1,ue,He,Re)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ue,He,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,We,re.width,re.height,re.depth,0,ue,He,re.data);else if(M.isData3DTexture)U?(_e&&n.texStorage3D(t.TEXTURE_3D,fe,We,re.width,re.height,re.depth),ge&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ue,He,re.data)):n.texImage3D(t.TEXTURE_3D,0,We,re.width,re.height,re.depth,0,ue,He,re.data);else if(M.isFramebufferTexture){if(_e)if(U)n.texStorage2D(t.TEXTURE_2D,fe,We,re.width,re.height);else{let oe=re.width,j=re.height;for(let Re=0;Re<fe;Re++)n.texImage2D(t.TEXTURE_2D,Re,We,oe,j,0,ue,He,null),oe>>=1,j>>=1}}else if(Ye.length>0){if(U&&_e){let oe=Ae(Ye[0]);n.texStorage2D(t.TEXTURE_2D,fe,We,oe.width,oe.height)}for(let oe=0,j=Ye.length;oe<j;oe++)ye=Ye[oe],U?ge&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ue,He,ye):n.texImage2D(t.TEXTURE_2D,oe,We,ue,He,ye);M.generateMipmaps=!1}else if(U){if(_e){let oe=Ae(re);n.texStorage2D(t.TEXTURE_2D,fe,We,oe.width,oe.height)}ge&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,He,re)}else n.texImage2D(t.TEXTURE_2D,0,We,ue,He,re);g(M)&&p(Y),Pe.__version=q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function te(E,M,G){if(M.image.length!==6)return;let Y=Ke(E,M),ee=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+G);let q=i.get(ee);if(ee.version!==q.__version||Y===!0){n.activeTexture(t.TEXTURE0+G);let Pe=gt.getPrimaries(gt.workingColorSpace),xe=M.colorSpace===Ir?null:gt.getPrimaries(M.colorSpace),De=M.colorSpace===Ir||Pe===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let j=0;j<6;j++)!Ce&&!re?ue[j]=x(M.image[j],!0,r.maxCubemapSize):ue[j]=re?M.image[j].image:M.image[j],ue[j]=me(M,ue[j]);let He=ue[0],We=s.convert(M.format,M.colorSpace),ye=s.convert(M.type),Ye=b(M.internalFormat,We,ye,M.colorSpace),U=M.isVideoTexture!==!0,_e=q.__version===void 0||Y===!0,ge=ee.dataReady,fe=P(M,He);$e(t.TEXTURE_CUBE_MAP,M);let oe;if(Ce){U&&_e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,fe,Ye,He.width,He.height);for(let j=0;j<6;j++){oe=ue[j].mipmaps;for(let Re=0;Re<oe.length;Re++){let Ze=oe[Re];M.format!==Ii?We!==null?U?ge&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,0,0,Ze.width,Ze.height,We,Ze.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,Ye,Ze.width,Ze.height,0,Ze.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,0,0,Ze.width,Ze.height,We,ye,Ze.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,Ye,Ze.width,Ze.height,0,We,ye,Ze.data)}}}else{if(oe=M.mipmaps,U&&_e){oe.length>0&&fe++;let j=Ae(ue[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,fe,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(re){U?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ue[j].width,ue[j].height,We,ye,ue[j].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,ue[j].width,ue[j].height,0,We,ye,ue[j].data);for(let Re=0;Re<oe.length;Re++){let tt=oe[Re].image[j].image;U?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,0,0,tt.width,tt.height,We,ye,tt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,Ye,tt.width,tt.height,0,We,ye,tt.data)}}else{U?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,We,ye,ue[j]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,We,ye,ue[j]);for(let Re=0;Re<oe.length;Re++){let Ze=oe[Re];U?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,0,0,We,ye,Ze.image[j]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,Ye,We,ye,Ze.image[j])}}}g(M)&&p(t.TEXTURE_CUBE_MAP),q.__version=ee.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Te(E,M,G,Y,ee,q){let Pe=s.convert(G.format,G.colorSpace),xe=s.convert(G.type),De=b(G.internalFormat,Pe,xe,G.colorSpace),Ce=i.get(M),re=i.get(G);if(re.__renderTarget=M,!Ce.__hasExternalTextures){let ue=Math.max(1,M.width>>q),He=Math.max(1,M.height>>q);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,q,De,ue,He,M.depth,0,Pe,xe,null):n.texImage2D(ee,q,De,ue,He,0,Pe,xe,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,ee,re.__webglTexture,0,he(M)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Y,ee,re.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ke(E,M,G){if(t.bindRenderbuffer(t.RENDERBUFFER,E),M.depthBuffer){let Y=M.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,q=w(M.stencilBuffer,ee),Pe=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=he(M);se(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xe,q,M.width,M.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,xe,q,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,q,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Pe,t.RENDERBUFFER,E)}else{let Y=M.textures;for(let ee=0;ee<Y.length;ee++){let q=Y[ee],Pe=s.convert(q.format,q.colorSpace),xe=s.convert(q.type),De=b(q.internalFormat,Pe,xe,q.colorSpace),Ce=he(M);G&&se(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ce,De,M.width,M.height):se(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ce,De,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,De,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ee(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let ee=Y.__webglTexture,q=he(M);if(M.depthTexture.format===va)se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Fa)se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function rt(E){let M=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Y}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Y=E.texture.mipmaps;Y&&Y.length>0?Ee(M.__webglFramebuffer[0],E):Ee(M.__webglFramebuffer,E)}else if(G){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=t.createRenderbuffer(),ke(M.__webglDepthbuffer[Y],E,!1);else{let ee=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Y];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,q)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),ke(M.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function yt(E,M,G){let Y=i.get(E);M!==void 0&&Te(Y.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&rt(E)}function qe(E){let M=E.texture,G=i.get(E),Y=i.get(M);E.addEventListener("dispose",S);let ee=E.textures,q=E.isWebGLCubeRenderTarget===!0,Pe=ee.length>1;if(Pe||(Y.__webglTexture===void 0&&(Y.__webglTexture=t.createTexture()),Y.__version=M.version,a.memory.textures++),q){G.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[xe]=[];for(let De=0;De<M.mipmaps.length;De++)G.__webglFramebuffer[xe][De]=t.createFramebuffer()}else G.__webglFramebuffer[xe]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)G.__webglFramebuffer[xe]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Pe)for(let xe=0,De=ee.length;xe<De;xe++){let Ce=i.get(ee[xe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&se(E)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xe=0;xe<ee.length;xe++){let De=ee[xe];G.__webglColorRenderbuffer[xe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[xe]);let Ce=s.convert(De.format,De.colorSpace),re=s.convert(De.type),ue=b(De.internalFormat,Ce,re,De.colorSpace,E.isXRRenderTarget===!0),He=he(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,He,ue,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,G.__webglColorRenderbuffer[xe])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),ke(G.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture),$e(t.TEXTURE_CUBE_MAP,M);for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)Te(G.__webglFramebuffer[xe][De],E,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,De);else Te(G.__webglFramebuffer[xe],E,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(M)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let xe=0,De=ee.length;xe<De;xe++){let Ce=ee[xe],re=i.get(Ce),ue=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,re.__webglTexture),$e(ue,Ce),Te(G.__webglFramebuffer,E,Ce,t.COLOR_ATTACHMENT0+xe,ue,0),g(Ce)&&p(ue)}n.unbindTexture()}else{let xe=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(xe,Y.__webglTexture),$e(xe,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)Te(G.__webglFramebuffer[De],E,M,t.COLOR_ATTACHMENT0,xe,De);else Te(G.__webglFramebuffer,E,M,t.COLOR_ATTACHMENT0,xe,0);g(M)&&p(xe),n.unbindTexture()}E.depthBuffer&&rt(E)}function ie(E){let M=E.textures;for(let G=0,Y=M.length;G<Y;G++){let ee=M[G];if(g(ee)){let q=A(E),Pe=i.get(ee).__webglTexture;n.bindTexture(q,Pe),p(q),n.unbindTexture()}}}let C=[],ne=[];function ae(E){if(E.samples>0){if(se(E)===!1){let M=E.textures,G=E.width,Y=E.height,ee=t.COLOR_BUFFER_BIT,q=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Pe=i.get(E),xe=M.length>1;if(xe)for(let Ce=0;Ce<M.length;Ce++)n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let De=E.texture.mipmaps;De&&De.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),xe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let re=i.get(M[Ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,re,0)}t.blitFramebuffer(0,0,G,Y,0,0,G,Y,ee,t.NEAREST),c===!0&&(C.length=0,ne.length=0,C.push(t.COLOR_ATTACHMENT0+Ce),E.depthBuffer&&E.resolveDepthBuffer===!1&&(C.push(q),ne.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ne)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,C))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),xe)for(let Ce=0;Ce<M.length;Ce++){n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let re=i.get(M[Ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,re,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let M=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function he(E){return Math.min(r.maxSamples,E.samples)}function se(E){let M=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function me(E,M){let G=E.colorSpace,Y=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Ts&&G!==Ir&&(gt.getTransfer(G)===Pt?(Y!==Ii||ee!==Hi)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),M}function Ae(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=yt,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=se}function QM(t,e){function n(i,r=Ir){let s,a=gt.getTransfer(r);if(i===Hi)return t.UNSIGNED_BYTE;if(i===bh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===of)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return t.BYTE;if(i===af)return t.SHORT;if(i===Ua)return t.UNSIGNED_SHORT;if(i===vh)return t.INT;if(i===is)return t.UNSIGNED_INT;if(i===Wi)return t.FLOAT;if(i===Rr)return t.HALF_FLOAT;if(i===lf)return t.ALPHA;if(i===hf)return t.RGB;if(i===Ii)return t.RGBA;if(i===va)return t.DEPTH_COMPONENT;if(i===Fa)return t.DEPTH_STENCIL;if(i===Sh)return t.RED;if(i===wh)return t.RED_INTEGER;if(i===Th)return t.RG;if(i===Ah)return t.RG_INTEGER;if(i===Eh)return t.RGBA_INTEGER;if(i===gc||i===xc||i===_c||i===yc)if(a===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ch||i===Rh||i===Ih||i===Ph)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ch)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lh||i===Dh||i===Uh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lh||i===Dh)return a===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nh||i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jh||i===$h||i===Kh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Jh)return a===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$h)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Qh||i===eu||i===tu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Na?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var eS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Jn({vertexShader:eS,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ht(new Kr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Tr{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Df,p={},A=n.getContextAttributes(),b=null,w=null,P=[],_=[],S=new pe,R=null,y=new on;y.viewport=new bt;let v=new on;v.viewport=new bt;let I=[y,v],L=new ch,V=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=P[$];return te===void 0&&(te=new Ta,P[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=P[$];return te===void 0&&(te=new Ta,P[$]=te),te.getGripSpace()},this.getHand=function($){let te=P[$];return te===void 0&&(te=new Ta,P[$]=te),te.getHandSpace()};function O($){let te=_.indexOf($.inputSource);if(te===-1)return;let Te=P[te];Te!==void 0&&(Te.update($.inputSource,$.frame,l||a),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",J);for(let $=0;$<P.length;$++){let te=_[$];te!==null&&(_[$]=null,P[$].disconnect(te))}V=null,D=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(b),f=null,d=null,u=null,r=null,w=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",J),A.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ke=null,Ee=null;A.depth&&(Ee=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Te=A.stencil?Fa:va,ke=A.stencil?Na:is);let rt={colorFormat:n.RGBA8,depthFormat:Ee,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(rt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Ci(d.textureWidth,d.textureHeight,{format:Ii,type:Hi,depthTexture:new Jo(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ci(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ut.setContext(r),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let te=0;te<$.removed.length;te++){let Te=$.removed[te],ke=_.indexOf(Te);ke>=0&&(_[ke]=null,P[ke].disconnect(Te))}for(let te=0;te<$.added.length;te++){let Te=$.added[te],ke=_.indexOf(Te);if(ke===-1){for(let rt=0;rt<P.length;rt++)if(rt>=_.length){_.push(Te),ke=rt;break}else if(_[rt]===null){_[rt]=Te,ke=rt;break}if(ke===-1)break}let Ee=P[ke];Ee&&Ee.connect(Te)}}let H=new N,Q=new N;function ce($,te,Te){H.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(Te.matrixWorld);let ke=H.distanceTo(Q),Ee=te.projectionMatrix.elements,rt=Te.projectionMatrix.elements,yt=Ee[14]/(Ee[10]-1),qe=Ee[14]/(Ee[10]+1),ie=(Ee[9]+1)/Ee[5],C=(Ee[9]-1)/Ee[5],ne=(Ee[8]-1)/Ee[0],ae=(rt[8]+1)/rt[0],he=yt*ne,se=yt*ae,we=ke/(-ne+ae),me=we*-ne;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(me),$.translateZ(we),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ae=yt+we,E=qe+we,M=he-me,G=se+(ke-me),Y=ie*qe/E*Ae,ee=C*qe/E*Ae;$.projectionMatrix.makePerspective(M,G,Y,ee,Ae,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Se($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let te=$.near,Te=$.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),L.near=v.near=y.near=te,L.far=v.far=y.far=Te,(V!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,D=L.far),L.layers.mask=$.layers.mask|6,y.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let ke=$.parent,Ee=L.cameras;Se(L,ke);for(let rt=0;rt<Ee.length;rt++)Se(Ee[rt],ke);Ee.length===2?ce(L,y,v):L.projectionMatrix.copy(y.projectionMatrix),$e($,L,ke)};function $e($,te,Te){Te===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ol*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return p[$]};let Ke=null;function pt($,te){if(h=te.getViewerPose(l||a),m=te,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ke=!1;Te.length!==L.cameras.length&&(L.cameras.length=0,ke=!0);for(let qe=0;qe<Te.length;qe++){let ie=Te[qe],C=null;if(f!==null)C=f.getViewport(ie);else{let ae=u.getViewSubImage(d,ie);C=ae.viewport,qe===0&&(e.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(w))}let ne=I[qe];ne===void 0&&(ne=new on,ne.layers.enable(qe),ne.viewport=new bt,I[qe]=ne),ne.matrix.fromArray(ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(C.x,C.y,C.width,C.height),qe===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ke===!0&&L.cameras.push(ne)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let qe=u.getDepthInformation(Te[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,r.renderState)}if(Ee&&Ee.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<Te.length;qe++){let ie=Te[qe].camera;if(ie){let C=p[ie];C||(C=new $o,p[ie]=C);let ne=u.getCameraImage(ie);C.sourceTexture=ne}}}}for(let Te=0;Te<P.length;Te++){let ke=_[Te],Ee=P[Te];ke!==null&&Ee!==void 0&&Ee.update(ke,te,l||a)}Ke&&Ke($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let ut=new wg;ut.setAnimationLoop(pt),this.setAnimationLoop=function($){Ke=$},this.dispose=function(){}}},Bs=new Vi,nS=new Mt;function iS(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,xf(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,A,b,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,A,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),b=A.envMap,w=A.envMapRotation;b&&(g.envMap.value=b,Bs.copy(w),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),g.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(Bs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=b*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rS(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,b){let w=b.program;i.uniformBlockBinding(A,w)}function l(A,b){let w=r[A.id];w===void 0&&(m(A),w=h(A),r[A.id]=w,A.addEventListener("dispose",g));let P=b.program;i.updateUBOMapping(A,P);let _=e.render.frame;s[A.id]!==_&&(d(A),s[A.id]=_)}function h(A){let b=u();A.__bindingPointIndex=b;let w=t.createBuffer(),P=A.__size,_=A.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,P,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let b=r[A.id],w=A.uniforms,P=A.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let _=0,S=w.length;_<S;_++){let R=Array.isArray(w[_])?w[_]:[w[_]];for(let y=0,v=R.length;y<v;y++){let I=R[y];if(f(I,_,y,P)===!0){let L=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],D=0;for(let O=0;O<V.length;O++){let B=V[O],J=x(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,t.bufferSubData(t.UNIFORM_BUFFER,L+D,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(A,b,w,P){let _=A.value,S=b+"_"+w;if(P[S]===void 0)return typeof _=="number"||typeof _=="boolean"?P[S]=_:P[S]=_.clone(),!0;{let R=P[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return P[S]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function m(A){let b=A.uniforms,w=0,P=16;for(let S=0,R=b.length;S<R;S++){let y=Array.isArray(b[S])?b[S]:[b[S]];for(let v=0,I=y.length;v<I;v++){let L=y[v],V=Array.isArray(L.value)?L.value:[L.value];for(let D=0,O=V.length;D<O;D++){let B=V[D],J=x(B),H=w%P,Q=H%J.boundary,ce=H+Q;w+=Q,ce!==0&&P-ce<J.storage&&(w+=P-ce),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=J.storage}}}let _=w%P;return _>0&&(w+=P-_),A.__size=w,A.__cache={},this}function x(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):je("WebGLRenderer: Unsupported uniform value type.",A),b}function g(A){let b=A.target;b.removeEventListener("dispose",g);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),t.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let A in r)t.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var sS=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Pr=null;function aS(){return Pr===null&&(Pr=new qo(sS,32,32,Th,Rr),Pr.minFilter=li,Pr.magFilter=li,Pr.wrapS=tr,Pr.wrapT=tr,Pr.generateMipmaps=!1,Pr.needsUpdate=!0),Pr}var au=class{constructor(e={}){let{canvas:n=Zm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Set([Eh,Ah,wh]),x=new Set([Hi,is,Ua,Na,bh,Mh]),g=new Uint32Array(4),p=new Int32Array(4),A=null,b=null,w=[],P=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=wn;let R=0,y=0,v=null,I=-1,L=null,V=new bt,D=new bt,O=null,B=new Ve(0),J=0,H=n.width,Q=n.height,ce=1,Se=null,$e=null,Ke=new bt(0,0,H,Q),pt=new bt(0,0,H,Q),ut=!1,$=new Aa,te=!1,Te=!1,ke=new Mt,Ee=new N,rt=new bt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function ie(){return v===null?ce:1}let C=i;function ne(T,z){return n.getContext(T,z)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"181"}`),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",j,!1),n.addEventListener("webglcontextcreationerror",Re,!1),C===null){let z="webgl2";if(C=ne(z,T),C===null)throw ne(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let ae,he,se,we,me,Ae,E,M,G,Y,ee,q,Pe,xe,De,Ce,re,ue,He,We,ye,Ye,U,_e;function ge(){ae=new Mb(C),ae.init(),Ye=new QM(C,ae),he=new fb(C,ae,e,Ye),se=new KM(C,ae),he.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),we=new Tb(C),me=new BM,Ae=new jM(C,ae,se,me,he,Ye,we),E=new mb(_),M=new bb(_),G=new R3(C),U=new ub(C,G),Y=new Sb(C,G,we,U),ee=new Eb(C,Y,G,we),He=new Ab(C,he,Ae),Ce=new pb(me),q=new OM(_,E,M,ae,he,U,Ce),Pe=new iS(_,me),xe=new zM,De=new qM(ae),ue=new hb(_,E,M,se,ee,f,c),re=new JM(_,ee,he),_e=new rS(C,we,he,se),We=new db(C,ae,we),ye=new wb(C,ae,we),we.programs=q.programs,_.capabilities=he,_.extensions=ae,_.properties=me,_.renderLists=xe,_.shadowMap=re,_.state=se,_.info=we}ge();let fe=new Uf(_,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T!==void 0&&(ce=T,this.setSize(H,Q,!1))},this.getSize=function(T){return T.set(H,Q)},this.setSize=function(T,z,W=!0){if(fe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,Q=z,n.width=Math.floor(T*ce),n.height=Math.floor(z*ce),W===!0&&(n.style.width=T+"px",n.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(H*ce,Q*ce).floor()},this.setDrawingBufferSize=function(T,z,W){H=T,Q=z,ce=W,n.width=Math.floor(T*W),n.height=Math.floor(z*W),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(Ke)},this.setViewport=function(T,z,W,X){T.isVector4?Ke.set(T.x,T.y,T.z,T.w):Ke.set(T,z,W,X),se.viewport(V.copy(Ke).multiplyScalar(ce).round())},this.getScissor=function(T){return T.copy(pt)},this.setScissor=function(T,z,W,X){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,z,W,X),se.scissor(D.copy(pt).multiplyScalar(ce).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(T){se.setScissorTest(ut=T)},this.setOpaqueSort=function(T){Se=T},this.setTransparentSort=function(T){$e=T},this.getClearColor=function(T){return T.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,W=!0){let X=0;if(T){let k=!1;if(v!==null){let le=v.texture.format;k=m.has(le)}if(k){let le=v.texture.type,be=x.has(le),Le=ue.getClearColor(),de=ue.getClearAlpha(),ze=Le.r,Ne=Le.g,Ue=Le.b;be?(g[0]=ze,g[1]=Ne,g[2]=Ue,g[3]=de,C.clearBufferuiv(C.COLOR,0,g)):(p[0]=ze,p[1]=Ne,p[2]=Ue,p[3]=de,C.clearBufferiv(C.COLOR,0,p))}else X|=C.COLOR_BUFFER_BIT}z&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",j,!1),n.removeEventListener("webglcontextcreationerror",Re,!1),ue.dispose(),xe.dispose(),De.dispose(),me.dispose(),E.dispose(),M.dispose(),ee.dispose(),U.dispose(),_e.dispose(),q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",yo),fe.removeEventListener("sessionend",nl),Wn.stop()};function oe(T){T.preventDefault(),gf("WebGLRenderer: Context Lost."),S=!0}function j(){gf("WebGLRenderer: Context Restored."),S=!1;let T=we.autoReset,z=re.enabled,W=re.autoUpdate,X=re.needsUpdate,k=re.type;ge(),we.autoReset=T,re.enabled=z,re.autoUpdate=W,re.needsUpdate=X,re.type=k}function Re(T){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ze(T){let z=T.target;z.removeEventListener("dispose",Ze),tt(z)}function tt(T){vt(T),me.remove(T)}function vt(T){let z=me.get(T).programs;z!==void 0&&(z.forEach(function(W){q.releaseProgram(W)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,W,X,k,le){z===null&&(z=yt);let be=k.isMesh&&k.matrixWorld.determinant()<0,Le=gs(T,z,W,X,k);se.setMaterial(X,be);let de=W.index,ze=1;if(X.wireframe===!0){if(de=Y.getWireframeAttribute(W),de===void 0)return;ze=2}let Ne=W.drawRange,Ue=W.attributes.position,Qe=Ne.start*ze,wt=(Ne.start+Ne.count)*ze;le!==null&&(Qe=Math.max(Qe,le.start*ze),wt=Math.min(wt,(le.start+le.count)*ze)),de!==null?(Qe=Math.max(Qe,0),wt=Math.min(wt,de.count)):Ue!=null&&(Qe=Math.max(Qe,0),wt=Math.min(wt,Ue.count));let Tt=wt-Qe;if(Tt<0||Tt===1/0)return;U.setup(k,X,Le,W,de);let Nt,Ct=We;if(de!==null&&(Nt=G.get(de),Ct=ye,Ct.setIndex(Nt)),k.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*ie()),Ct.setMode(C.LINES)):Ct.setMode(C.TRIANGLES);else if(k.isLine){let Xe=X.linewidth;Xe===void 0&&(Xe=1),se.setLineWidth(Xe*ie()),k.isLineSegments?Ct.setMode(C.LINES):k.isLineLoop?Ct.setMode(C.LINE_LOOP):Ct.setMode(C.LINE_STRIP)}else k.isPoints?Ct.setMode(C.POINTS):k.isSprite&&Ct.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ma("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Xe=k._multiDrawStarts,Dt=k._multiDrawCounts,dt=k._multiDrawCount,mn=de?G.get(de).bytesPerElement:1,Ki=me.get(X).currentProgram.getUniforms();for(let bn=0;bn<dt;bn++)Ki.setValue(C,"_gl_DrawID",bn),Ct.render(Xe[bn]/mn,Dt[bn])}else if(k.isInstancedMesh)Ct.renderInstances(Qe,Tt,k.count);else if(W.isInstancedBufferGeometry){let Xe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Dt=Math.min(W.instanceCount,Xe);Ct.renderInstances(Qe,Tt,Dt)}else Ct.render(Qe,Tt)};function Un(T,z,W){T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=Bn,T.needsUpdate=!0,ms(T,z,W),T.side=zi,T.needsUpdate=!0,ms(T,z,W),T.side=pi):ms(T,z,W)}this.compile=function(T,z,W=null){W===null&&(W=T),b=De.get(W),b.init(z),P.push(b),W.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights();let X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let be=0;be<le.length;be++){let Le=le[be];Un(Le,W,k),X.add(Le)}else Un(le,W,k),X.add(le)}),b=P.pop(),X},this.compileAsync=function(T,z,W=null){let X=this.compile(T,z,W);return new Promise(k=>{function le(){if(X.forEach(function(be){me.get(be).currentProgram.isReady()&&X.delete(be)}),X.size===0){k(T);return}setTimeout(le,10)}ae.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let An=null;function tl(T){An&&An(T)}function yo(){Wn.stop()}function nl(){Wn.start()}let Wn=new wg;Wn.setAnimationLoop(tl),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(T){An=T,fe.setAnimationLoop(T),T===null?Wn.stop():Wn.start()},fe.addEventListener("sessionstart",yo),fe.addEventListener("sessionend",nl),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,v),b=De.get(T,P.length),b.init(z),P.push(b),ke.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(ke,ki,z.reversedDepth),Te=this.localClippingEnabled,te=Ce.init(this.clippingPlanes,Te),A=xe.get(T,w.length),A.init(),w.push(A),fe.enabled===!0&&fe.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&Xn(le,z,-1/0,_.sortObjects)}Xn(T,z,0,_.sortObjects),A.finish(),_.sortObjects===!0&&A.sort(Se,$e),qe=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,qe&&ue.addToRenderList(A,T),this.info.render.frame++,te===!0&&Ce.beginShadows();let W=b.state.shadowsArray;re.render(W,T,z),te===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=A.opaque,k=A.transmissive;if(b.setupLights(),z.isArrayCamera){let le=z.cameras;if(k.length>0)for(let be=0,Le=le.length;be<Le;be++){let de=le[be];vo(X,k,T,de)}qe&&ue.render(T);for(let be=0,Le=le.length;be<Le;be++){let de=le[be];na(A,T,de,de.viewport)}}else k.length>0&&vo(X,k,T,z),qe&&ue.render(T),na(A,T,z);v!==null&&y===0&&(Ae.updateMultisampleRenderTarget(v),Ae.updateRenderTargetMipmap(v)),T.isScene===!0&&T.onAfterRender(_,T,z),U.resetDefaultState(),I=-1,L=null,P.pop(),P.length>0?(b=P[P.length-1],te===!0&&Ce.setGlobalState(_.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?A=w[w.length-1]:A=null};function Xn(T,z,W,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){X&&rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ke);let be=ee.update(T),Le=T.material;Le.visible&&A.push(T,be,Le,W,rt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let be=ee.update(T),Le=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),rt.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),rt.copy(be.boundingSphere.center)),rt.applyMatrix4(T.matrixWorld).applyMatrix4(ke)),Array.isArray(Le)){let de=be.groups;for(let ze=0,Ne=de.length;ze<Ne;ze++){let Ue=de[ze],Qe=Le[Ue.materialIndex];Qe&&Qe.visible&&A.push(T,be,Qe,W,rt.z,Ue)}}else Le.visible&&A.push(T,be,Le,W,rt.z,null)}}let le=T.children;for(let be=0,Le=le.length;be<Le;be++)Xn(le[be],z,W,X)}function na(T,z,W,X){let{opaque:k,transmissive:le,transparent:be}=T;b.setupLightsView(W),te===!0&&Ce.setGlobalState(_.clippingPlanes,W),X&&se.viewport(V.copy(X)),k.length>0&&Qt(k,z,W),le.length>0&&Qt(le,z,W),be.length>0&&Qt(be,z,W),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function vo(T,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[X.id]===void 0&&(b.state.transmissionRenderTarget[X.id]=new Ci(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Rr:Hi,minFilter:ns,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let le=b.state.transmissionRenderTarget[X.id],be=X.viewport||V;le.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),de=_.getActiveCubeFace(),ze=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(B),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),qe&&ue.render(W);let Ne=_.toneMapping;_.toneMapping=Cr;let Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),te===!0&&Ce.setGlobalState(_.clippingPlanes,X),Qt(T,W,X),Ae.updateMultisampleRenderTarget(le),Ae.updateRenderTargetMipmap(le),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let wt=0,Tt=z.length;wt<Tt;wt++){let Nt=z[wt],{object:Ct,geometry:Xe,material:Dt,group:dt}=Nt;if(Dt.side===pi&&Ct.layers.test(X.layers)){let mn=Dt.side;Dt.side=Bn,Dt.needsUpdate=!0,si(Ct,W,X,Xe,Dt,dt),Dt.side=mn,Dt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ae.updateMultisampleRenderTarget(le),Ae.updateRenderTargetMipmap(le))}_.setRenderTarget(Le,de,ze),_.setClearColor(B,J),Ue!==void 0&&(X.viewport=Ue),_.toneMapping=Ne}function Qt(T,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,le=T.length;k<le;k++){let be=T[k],{object:Le,geometry:de,group:ze}=be,Ne=be.material;Ne.allowOverride===!0&&X!==null&&(Ne=X),Le.layers.test(W.layers)&&si(Le,z,W,de,Ne,ze)}}function si(T,z,W,X,k,le){T.onBeforeRender(_,z,W,X,k,le),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,z,W,X,T,le),k.transparent===!0&&k.side===pi&&k.forceSinglePass===!1?(k.side=Bn,k.needsUpdate=!0,_.renderBufferDirect(W,z,X,k,T,le),k.side=zi,k.needsUpdate=!0,_.renderBufferDirect(W,z,X,k,T,le),k.side=pi):_.renderBufferDirect(W,z,X,k,T,le),T.onAfterRender(_,z,W,X,k,le)}function ms(T,z,W){z.isScene!==!0&&(z=yt);let X=me.get(T),k=b.state.lights,le=b.state.shadowsArray,be=k.state.version,Le=q.getParameters(T,k.state,le,z,W),de=q.getProgramCacheKey(Le),ze=X.programs;X.environment=T.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(T.isMeshStandardMaterial?M:E).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",Ze),ze=new Map,X.programs=ze);let Ne=ze.get(de);if(Ne!==void 0){if(X.currentProgram===Ne&&X.lightsStateVersion===be)return ai(T,Le),Ne}else Le.uniforms=q.getUniforms(T),T.onBeforeCompile(Le,_),Ne=q.acquireProgram(Le,de),ze.set(de,Ne),X.uniforms=Le.uniforms;let Ue=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=Ce.uniform),ai(T,Le),X.needsLights=pn(T),X.lightsStateVersion=be,X.needsLights&&(Ue.ambientLightColor.value=k.state.ambient,Ue.lightProbe.value=k.state.probe,Ue.directionalLights.value=k.state.directional,Ue.directionalLightShadows.value=k.state.directionalShadow,Ue.spotLights.value=k.state.spot,Ue.spotLightShadows.value=k.state.spotShadow,Ue.rectAreaLights.value=k.state.rectArea,Ue.ltc_1.value=k.state.rectAreaLTC1,Ue.ltc_2.value=k.state.rectAreaLTC2,Ue.pointLights.value=k.state.point,Ue.pointLightShadows.value=k.state.pointShadow,Ue.hemisphereLights.value=k.state.hemi,Ue.directionalShadowMap.value=k.state.directionalShadowMap,Ue.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ue.spotShadowMap.value=k.state.spotShadowMap,Ue.spotLightMatrix.value=k.state.spotLightMatrix,Ue.spotLightMap.value=k.state.spotLightMap,Ue.pointShadowMap.value=k.state.pointShadowMap,Ue.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ne,X.uniformsList=null,Ne}function ia(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=ka.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function ai(T,z){let W=me.get(T);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function gs(T,z,W,X,k){z.isScene!==!0&&(z=yt),Ae.resetTextureUnits();let le=z.fog,be=X.isMeshStandardMaterial?z.environment:null,Le=v===null?_.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Ts,de=(X.isMeshStandardMaterial?M:E).get(X.envMap||be),ze=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ne=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,wt=!!W.morphAttributes.color,Tt=Cr;X.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=Nt!==void 0?Nt.length:0,Xe=me.get(X),Dt=b.state.lights;if(te===!0&&(Te===!0||T!==L)){let Mn=T===L&&X.id===I;Ce.setState(X,T,Mn)}let dt=!1;X.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Dt.state.version||Xe.outputColorSpace!==Le||k.isBatchedMesh&&Xe.batching===!1||!k.isBatchedMesh&&Xe.batching===!0||k.isBatchedMesh&&Xe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Xe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Xe.instancing===!1||!k.isInstancedMesh&&Xe.instancing===!0||k.isSkinnedMesh&&Xe.skinning===!1||!k.isSkinnedMesh&&Xe.skinning===!0||k.isInstancedMesh&&Xe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Xe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Xe.instancingMorph===!1&&k.morphTexture!==null||Xe.envMap!==de||X.fog===!0&&Xe.fog!==le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Ce.numPlanes||Xe.numIntersection!==Ce.numIntersection)||Xe.vertexAlphas!==ze||Xe.vertexTangents!==Ne||Xe.morphTargets!==Ue||Xe.morphNormals!==Qe||Xe.morphColors!==wt||Xe.toneMapping!==Tt||Xe.morphTargetsCount!==Ct)&&(dt=!0):(dt=!0,Xe.__version=X.version);let mn=Xe.currentProgram;dt===!0&&(mn=ms(X,z,k));let Ki=!1,bn=!1,zr=!1,Ft=mn.getUniforms(),En=Xe.uniforms;if(se.useProgram(mn.program)&&(Ki=!0,bn=!0,zr=!0),X.id!==I&&(I=X.id,bn=!0),Ki||L!==T){se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ft.setValue(C,"projectionMatrix",T.projectionMatrix),Ft.setValue(C,"viewMatrix",T.matrixWorldInverse);let Cn=Ft.map.cameraPosition;Cn!==void 0&&Cn.setValue(C,Ee.setFromMatrixPosition(T.matrixWorld)),he.logarithmicDepthBuffer&&Ft.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ft.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,bn=!0,zr=!0)}if(k.isSkinnedMesh){Ft.setOptional(C,k,"bindMatrix"),Ft.setOptional(C,k,"bindMatrixInverse");let Mn=k.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(C,"boneTexture",Mn.boneTexture,Ae))}k.isBatchedMesh&&(Ft.setOptional(C,k,"batchingTexture"),Ft.setValue(C,"batchingTexture",k._matricesTexture,Ae),Ft.setOptional(C,k,"batchingIdTexture"),Ft.setValue(C,"batchingIdTexture",k._indirectTexture,Ae),Ft.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&Ft.setValue(C,"batchingColorTexture",k._colorsTexture,Ae));let Nn=W.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&He.update(k,W,mn),(bn||Xe.receiveShadow!==k.receiveShadow)&&(Xe.receiveShadow=k.receiveShadow,Ft.setValue(C,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(En.envMap.value=de,En.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=aS()),bn&&(Ft.setValue(C,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&bo(En,zr),le&&X.fog===!0&&Pe.refreshFogUniforms(En,le),Pe.refreshMaterialUniforms(En,X,ce,Q,b.state.transmissionRenderTarget[T.id]),ka.upload(C,ia(Xe),En,Ae)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ka.upload(C,ia(Xe),En,Ae),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ft.setValue(C,"center",k.center),Ft.setValue(C,"modelViewMatrix",k.modelViewMatrix),Ft.setValue(C,"normalMatrix",k.normalMatrix),Ft.setValue(C,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Mn=X.uniformsGroups;for(let Cn=0,Mo=Mn.length;Cn<Mo;Cn++){let ji=Mn[Cn];_e.update(ji,mn),_e.bind(ji,mn)}}return mn}function bo(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function pn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(T,z,W){let X=me.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=z,me.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let W=me.get(T);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};let $i=C.createFramebuffer();this.setRenderTarget=function(T,z=0,W=0){v=T,R=z,y=W;let X=!0,k=null,le=!1,be=!1;if(T){let de=me.get(T);if(de.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(de.__webglFramebuffer===void 0)Ae.setupRenderTarget(T);else if(de.__hasExternalTextures)Ae.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(de.__boundDepthTexture!==Ue){if(Ue!==null&&me.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);let Ne=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[z])?k=Ne[z][W]:k=Ne[z],le=!0):T.samples>0&&Ae.useMultisampledRTT(T)===!1?k=me.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?k=Ne[W]:k=Ne,V.copy(T.viewport),D.copy(T.scissor),O=T.scissorTest}else V.copy(Ke).multiplyScalar(ce).floor(),D.copy(pt).multiplyScalar(ce).floor(),O=ut;if(W!==0&&(k=$i),se.bindFramebuffer(C.FRAMEBUFFER,k)&&X&&se.drawBuffers(T,k),se.viewport(V),se.scissor(D),se.setScissorTest(O),le){let de=me.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,de.__webglTexture,W)}else if(be){let de=z;for(let ze=0;ze<T.textures.length;ze++){let Ne=me.get(T.textures[ze]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ze,Ne.__webglTexture,W,de)}}else if(T!==null&&W!==0){let de=me.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,de.__webglTexture,W)}I=-1},this.readRenderTargetPixels=function(T,z,W,X,k,le,be,Le=0){if(!(T&&T.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(de=de[be]),de){se.bindFramebuffer(C.FRAMEBUFFER,de);try{let ze=T.textures[Le],Ne=ze.format,Ue=ze.type;if(!he.textureFormatReadable(Ne)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Ue)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&W>=0&&W<=T.height-k&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le),C.readPixels(z,W,X,k,Ye.convert(Ne),Ye.convert(Ue),le))}finally{let ze=v!==null?me.get(v).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,z,W,X,k,le,be,Le=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(de=de[be]),de)if(z>=0&&z<=T.width-X&&W>=0&&W<=T.height-k){se.bindFramebuffer(C.FRAMEBUFFER,de);let ze=T.textures[Le],Ne=ze.format,Ue=ze.type;if(!he.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.bufferData(C.PIXEL_PACK_BUFFER,le.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le),C.readPixels(z,W,X,k,Ye.convert(Ne),Ye.convert(Ue),0);let wt=v!==null?me.get(v).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,wt);let Tt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Jm(C,Tt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,le),C.deleteBuffer(Qe),C.deleteSync(Tt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,W=0){let X=Math.pow(2,-W),k=Math.floor(T.image.width*X),le=Math.floor(T.image.height*X),be=z!==null?z.x:0,Le=z!==null?z.y:0;Ae.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,be,Le,k,le),se.unbindTexture()};let ra=C.createFramebuffer(),sa=C.createFramebuffer();this.copyTextureToTexture=function(T,z,W=null,X=null,k=0,le=null){le===null&&(k!==0?(Ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=k,k=0):le=0);let be,Le,de,ze,Ne,Ue,Qe,wt,Tt,Nt=T.isCompressedTexture?T.mipmaps[le]:T.image;if(W!==null)be=W.max.x-W.min.x,Le=W.max.y-W.min.y,de=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,Ne=W.min.y,Ue=W.isBox3?W.min.z:0;else{let Nn=Math.pow(2,-k);be=Math.floor(Nt.width*Nn),Le=Math.floor(Nt.height*Nn),T.isDataArrayTexture?de=Nt.depth:T.isData3DTexture?de=Math.floor(Nt.depth*Nn):de=1,ze=0,Ne=0,Ue=0}X!==null?(Qe=X.x,wt=X.y,Tt=X.z):(Qe=0,wt=0,Tt=0);let Ct=Ye.convert(z.format),Xe=Ye.convert(z.type),Dt;z.isData3DTexture?(Ae.setTexture3D(z,0),Dt=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ae.setTexture2DArray(z,0),Dt=C.TEXTURE_2D_ARRAY):(Ae.setTexture2D(z,0),Dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let dt=C.getParameter(C.UNPACK_ROW_LENGTH),mn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ki=C.getParameter(C.UNPACK_SKIP_PIXELS),bn=C.getParameter(C.UNPACK_SKIP_ROWS),zr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Nt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Nt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ne),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ue);let Ft=T.isDataArrayTexture||T.isData3DTexture,En=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Nn=me.get(T),Mn=me.get(z),Cn=me.get(Nn.__renderTarget),Mo=me.get(Mn.__renderTarget);se.bindFramebuffer(C.READ_FRAMEBUFFER,Cn.__webglFramebuffer),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let ji=0;ji<de;ji++)Ft&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.get(T).__webglTexture,k,Ue+ji),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.get(z).__webglTexture,le,Tt+ji)),C.blitFramebuffer(ze,Ne,be,Le,Qe,wt,be,Le,C.DEPTH_BUFFER_BIT,C.NEAREST);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||me.has(T)){let Nn=me.get(T),Mn=me.get(z);se.bindFramebuffer(C.READ_FRAMEBUFFER,ra),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,sa);for(let Cn=0;Cn<de;Cn++)Ft?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nn.__webglTexture,k,Ue+Cn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nn.__webglTexture,k),En?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mn.__webglTexture,le,Tt+Cn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mn.__webglTexture,le),k!==0?C.blitFramebuffer(ze,Ne,be,Le,Qe,wt,be,Le,C.COLOR_BUFFER_BIT,C.NEAREST):En?C.copyTexSubImage3D(Dt,le,Qe,wt,Tt+Cn,ze,Ne,be,Le):C.copyTexSubImage2D(Dt,le,Qe,wt,ze,Ne,be,Le);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else En?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Dt,le,Qe,wt,Tt,be,Le,de,Ct,Xe,Nt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,le,Qe,wt,Tt,be,Le,de,Ct,Nt.data):C.texSubImage3D(Dt,le,Qe,wt,Tt,be,Le,de,Ct,Xe,Nt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,le,Qe,wt,be,Le,Ct,Xe,Nt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,le,Qe,wt,Nt.width,Nt.height,Ct,Nt.data):C.texSubImage2D(C.TEXTURE_2D,le,Qe,wt,be,Le,Ct,Xe,Nt);C.pixelStorei(C.UNPACK_ROW_LENGTH,dt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ki),C.pixelStorei(C.UNPACK_SKIP_ROWS,bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zr),le===0&&z.generateMipmaps&&C.generateMipmap(Dt),se.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&Ae.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ae.setTextureCube(T,0):T.isData3DTexture?Ae.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ae.setTexture2DArray(T,0):Ae.setTexture2D(T,0),se.unbindTexture()},this.resetState=function(){R=0,y=0,v=null,se.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),n.unpackColorSpace=gt._getUnpackColorSpace()}};var Mc=class t extends ht{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new on;let i=this,r=n.color!==void 0?new Ve(n.color):new Ve(8355711),s=n.textureWidth||512,a=n.textureHeight||512,o=n.clipBias||0,c=n.shader||t.ReflectorShader,l=n.multisample!==void 0?n.multisample:4,h=new Pn,u=new N,d=new N,f=new N,m=new Mt,x=new N(0,0,-1),g=new bt,p=new N,A=new N,b=new bt,w=new Mt,P=this.camera,_=new Ci(s,a,{samples:l,type:Rr}),S=new Jn({name:c.name!==void 0?c.name:"unspecified",uniforms:nu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=_.texture,S.uniforms.color.value=r,S.uniforms.textureMatrix.value=w,this.material=S,this.onBeforeRender=function(R,y,v){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),A.subVectors(d,x),A.reflect(u).negate(),A.add(d),P.position.copy(p),P.up.set(0,1,0),P.up.applyMatrix4(m),P.up.reflect(u),P.lookAt(A),P.far=v.far,P.updateMatrixWorld(),P.projectionMatrix.copy(v.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(P.projectionMatrix),w.multiply(P.matrixWorldInverse),w.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(P.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=P.projectionMatrix;b.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],b.z=-1,b.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(b)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-o,L.elements[14]=g.w,i.visible=!1;let V=R.getRenderTarget(),D=R.xr.enabled,O=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(_),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(y,P),R.xr.enabled=D,R.shadowMap.autoUpdate=O,R.setRenderTarget(V);let B=v.viewport;B!==void 0&&R.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),i.material.dispose()}}};Mc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function hu(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,c=new At,l=0;for(let h=0;h<t.length;++h){let u=t[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(n){let h=0,u=[];for(let d=0;d<t.length;++d){let f=t[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=t[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Rg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=Rg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Rg(t){let e,n,i,r=-1,s=0;for(let l=0;l<t.length;++l){let h=t[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let a=new e(s),o=new Yt(a,n,i),c=0;for(let l=0;l<t.length;++l){let h=t[l];if(h.isInterleavedBufferAttribute){let u=c/n;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<n;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,c);c+=h.count*n}return r!==void 0&&(o.gpuType=r),o}var Sc=(t,e,n)=>new N(t,e,n),Xt=Math.sin,jn=Math.cos,wc=2*Math.PI,Pg=[[-.109,.014,.022,.09],[-.094,.125,.115,.078],[-.068,.245,.175,.055],[-.011,.333,.217,.025],[.078,.369,.252,.006],[.178,.366,.266,-.005],[.275,.349,.259,-.015],[.365,.32,.23,-.025],[.445,.253,.183,-.031],[.512,.144,.115,-.033],[.549,.012,.016,-.029]];function oS(t,e){let n=1;for(;n<t.length-1&&t[n][0]<e;)n++;let i=t[n-1],r=t[n],s=Math.max(0,Math.min(1,(e-i[0])/(r[0]-i[0])));return[i[1]+(r[1]-i[1])*s,i[2]+(r[2]-i[2])*s,i[3]+(r[3]-i[3])*s]}function Kn(t,e){let[n,i,r]=oS(Pg,e);return r+i*Math.pow(Math.max(.012,1-Math.pow(Math.min(.998,Math.abs(t)/n),2.6)),.5)}function cS(t,e=20,n=1,i=0){let r=[],s=[];t.forEach(([o,c,l,h],u)=>{for(let d=0;d<e;d++){let f=d/e*wc,m=1+i*(u/(t.length-1))*(.65*jn(9*f)+.35*jn(17*f)),x=Xt(f),g=jn(f);r.push(m*c*Math.sign(x)*Math.pow(Math.abs(x),n),o+i*.042*jn(12*f)*(u/(t.length-1)),h+l*m*g)}});for(let o=0;o<t.length-1;o++)for(let c=0;c<e;c++){let l=o*e+c,h=o*e+(c+1)%e;s.push(l,h,h+e,l,h+e,l+e)}let a=new At;return a.setAttribute("position",new st(r,3)),a.setIndex(s),a.computeVertexNormals(),a}function lS(t,e,n,i,r,s,a=0,o=0,c=14,l=8){let h=new jr(1,c,l);return h.scale(i,r,s),a&&h.rotateZ(a),o&&h.rotateY(o),h.translate(t,e,n)}function hS(t,e=11,n=.009,i=6){return new Ps(new rr(t.map(r=>Sc(...r))),e,n,i,!1)}function uS(t,e,n=13,i=10){let r=new rr(t.map(d=>Sc(...d))),s=[],a=[];for(let d=0;d<=n;d++){let f=d/n,m=r.getPoint(f),x=r.getTangent(f).normalize(),g=Sc(0,0,1).addScaledVector(x,-x.z).normalize();g.lengthSq()<.1&&g.set(0,1,0).addScaledVector(x,-x.y).normalize();let p=new N().crossVectors(g,x).normalize(),[A,b]=e(f);for(let w=0;w<i;w++){let P=w/i*wc,_=m.clone().addScaledVector(p,A*jn(P)).addScaledVector(g,b*Xt(P));s.push(_.x,_.y,_.z)}}for(let d=0;d<n;d++)for(let f=0;f<i;f++){let m=d*i+f,x=d*i+(f+1)%i;a.push(m,m+i,x,m+i,x+i,x)}let o=new At;o.setAttribute("position",new st(s,3)),o.setIndex(a),o.computeVertexNormals();let c=o.getAttribute("position"),l=o.getAttribute("normal"),h=Math.floor(n/2)*i;if(new N().fromBufferAttribute(c,h).sub(r.getPoint(Math.floor(n/2)/n)).dot(new N().fromBufferAttribute(l,h))<0){for(let d=0;d<a.length;d+=3)[a[d+1],a[d+2]]=[a[d+2],a[d+1]];o.setIndex(a),o.computeVertexNormals()}return o}function dS(t=32,e=15){let n=[],i=[];for(let s=0;s<=e;s++)for(let a=0;a<t;a++){let o=a/t*wc,c=(1+jn(o))/2,h=.006+(1.68+.96*(1-Math.pow(c,2.7))-.006)*s/e,u=.013*Xt(3*o+5*h)*Math.pow(Xt(h),2)+.007*jn(9*o+.8*Xt(h)),d=(.415+u)*Xt(h)*Xt(o)+.015*jn(h),f=(.305+u)*Xt(h)*jn(o)-.045,m=.239+.385*jn(h)+.006*Xt(5*o)*Xt(h)**3;n.push(d,m,f)}for(let s=0;s<e;s++)for(let a=0;a<t;a++){let o=s*t+a,c=s*t+(a+1)%t;i.push(o,c+t,c,o,o+t,c+t)}let r=new At;return r.setAttribute("position",new st(n,3)),r.setIndex(i),r.computeVertexNormals(),r}var fS=(t,e,n)=>n<t?0:n>e?1:(n-t)/(e-t),pS={skin:[16766651,.66],ear:[16231057,.73],hair:[7029040,.58],lock:[8409658,.57],lock2:[9264964,.61],detail:[10579537,.7],eye:[2168595,.33],glint:[16773852,.53],lip:[10049860,.71],cloth:[11132114,.87],rib:[8239792,.88],dress:[16314852,.88],lace:[16775403,.88],waist:[9226687,.83],button:[16772819,.66],flower:[12312534,.89],shoe:[11258816,.83]};function Ig([t,e]){return new Gi({color:t,roughness:e,metalness:0,clearcoat:e>.78?.025:.09,clearcoatRoughness:.53,sheen:e>.78?.27:0,sheenRoughness:.81,sheenColor:new Ve(16775401)})}function Lg(t="balanced"){let e=t==="full"?1:t==="compact"?.51:t==="viewport"?.38:.68,n=(_,S)=>Math.max(S,Math.round(e*_)),i=(_,S,R,y)=>uS(_,S,n(R,6),n(y,6)),r=(_,S,R,y)=>cS(_,n(S,14),R,y),s=new Map,a=(_,S,R="")=>{S.hasAttribute("uv")&&S.deleteAttribute("uv");let y=_+"|"+R;s.has(y)||s.set(y,[]),s.get(y).push(S)},o=(_,S,R,y,v,I,L,V=0,D=0,O=14,B=8,J="")=>a(_,lS(S,R,y,v,I,L,V,D,n(O,6),n(B,4)),J),c=(_,S,R,y,v=6,I="")=>a(_,hS(S,n(R,2),y,n(v,4)),I),l=r(Pg,36,.77);l.computeBoundingBox();let h=[],u=l.getAttribute("position"),d=new Ve(16766651),f=new Ve(15964297),m=Sc(0,0,0);for(let _=0;_<u.count;_++){m.fromBufferAttribute(u,_);let S=Math.abs(m.x),R=m.y,y=m.z,v=fS(.04,.24,y)*(.88*Math.exp(-((S-.239)**2/.0062+(R-.031)**2/.00145))+.19*Math.exp(-(S*S/.0047+(R-.082)**2/.006))),I=d.clone().lerp(f,Math.min(.9,v));h.push(I.r,I.g,I.b)}l.setAttribute("color",new st(h,3));let x=Ig([16777215,.66]);x.vertexColors=!0;let g=[{geometry:l,material:x}];o("skin",0,-.123,.012,.083,.078,.077),o("skin",0,-.151,.132,.087,.071,.023,0,0,12,7);for(let _ of[-1,1])o("skin",_*.39,.059,.15,.053,.07,.053,-_*.13,0,12,8),o("ear",_*.407,.061,.19,.022,.044,.017,-_*.09,_*.24,10,6);a("hair",dS(n(32,18),n(15,9)));for(let _ of[-1,1])for(let S=0;S<4;S++){let R=.17+.064*S,y=-.21+.039*S,v=[[_*R,.376,-.099],[_*(R+.026),.19,y-.031],[_*(R+.022),-.001,y-.046],[_*(R-.019),-.204,y],[_*(R+.056),-.312-.017*(3-S),y+.048]];a(S%2?"lock":"hair",i(v,I=>[.042+.071*Xt(Math.PI*I)**.63*(1-.5*I),.039+.061*Xt(Math.PI*I)**.82].map(L=>L*(1-I**6)+.002),15,9))}let p=[{coords:[[.034,.598,-.026],[.146,.547,.107],[.244,.402,.178],[.32,.251,.181],[.348,.097,.163],[.347,-.075,.087],[.288,-.218,.091]],w:.064,d:.03,mat:"lock"},{coords:[[.026,.602,-.014],[-.095,.557,.089],[-.213,.416,.179],[-.316,.272,.177],[-.357,.106,.161],[-.345,-.068,.107],[-.274,-.216,.102]],w:.068,d:.029,mat:"lock"},{coords:[[-.02,.58,.06],[-.163,.503,.151],[-.281,.342,.213],[-.316,.192,.207],[-.291,.032,.173],[-.238,-.131,.13]],w:.04,d:.021,mat:"lock2"},{coords:[[.075,.579,.061],[.202,.508,.141],[.299,.35,.219],[.34,.183,.19],[.318,.019,.162],[.275,-.122,.153]],w:.041,d:.024,mat:"lock2"}];for(let _ of p)a(_.mat,i(_.coords,S=>[(.017+_.w*Xt(Math.PI*S)**.57)*(1-S**7)+.001,(.014+_.d*Xt(Math.PI*S)**.59)*(1-S**6)+.001],17,10));let A=[{xy:[[.052,.556],[.019,.494],[-.053,.372],[-.132,.267],[-.205,.181]],w:.058,m:"hair"},{xy:[[.073,.555],[.048,.483],[.006,.373],[-.047,.271],[-.107,.19]],w:.033,m:"lock"},{xy:[[.083,.548],[.084,.472],[.067,.365],[.043,.275],[.007,.185]],w:.025,m:"lock2"},{xy:[[.062,.56],[.139,.483],[.192,.389],[.245,.286],[.29,.206],[.323,.157]],w:.068,m:"hair"},{xy:[[.073,.553],[.174,.491],[.237,.393],[.287,.298],[.327,.226]],w:.046,m:"lock"},{xy:[[-.006,.552],[-.094,.477],[-.176,.386],[-.248,.282],[-.3,.193],[-.305,.143]],w:.072,m:"hair"},{xy:[[.002,.547],[-.064,.481],[-.135,.38],[-.195,.294],[-.258,.229]],w:.038,m:"lock2"}];for(let _=0;_<A.length;_++){let S=A[_],R=S.xy.map(([y,v],I,L)=>[y,v,Kn(y,v)+.028+.054*(1-I/L.length)+_%3*.003]);a(S.m,i(R,y=>[(.017+S.w*Xt(Math.PI*y)**.62)*(1-y**8)+.001,(.014+.017*Xt(Math.PI*y)**.55)*(1-y**8)+.001],13,9))}for(let _ of[-1,1]){let S=_*.151,R=.123,y=Kn(S,R);o("eye",S,R,y+.006,.032,.055,.012,_*.025,_*.17,16,10,"eyes-default"),o("glint",S-.008,R+.018,y+.017,.0055,.008,.0025,0,0,8,6,"eyes-default"),c("eye",[[S-.035,.111,Kn(S-.035,.111)+.007],[S-.018,.135,Kn(S-.018,.135)+.018],[S+.006,.143,Kn(S+.006,.143)+.018],[S+.033,.119,Kn(S+.033,.119)+.005]],10,.0084,7,"eyes-happy"),c("eye",[[S-.036,.108,Kn(S-.036,.108)+.008],[S-.012,.096,Kn(S-.012,.096)+.011],[S+.014,.096,Kn(S+.014,.096)+.01],[S+.034,.109,Kn(S+.034,.109)+.005]],10,.006,7,"eyes-calm");let v=[[S-.024,.234],[S-.008,.242],[S+.011,.241],[S+.023,.233]].map(([I,L])=>[I,L,Kn(I,L)+.004]);c("detail",v,7,.0058,5);for(let I=0;I<2;I++){let L=_*(.224+I*.017),V=.029+I*.005;c("ear",[[L-.004,V-.009,Kn(L-.004,V-.009)+.002],[L+.004,V+.009,Kn(L+.004,V+.009)+.002]],3,.003,5)}}let b=Kn(0,-.018);o("lip",0,-.015,b+.005,.011,.004,.004,0,0,10,6,"mouth-default"),o("lip",0,-.017,b+.004,.02,.012,.006,0,0,12,7,"mouth-happy"),o("ear",0,-.023,b+.01,.011,.0037,.0025,0,0,10,5,"mouth-happy"),c("lip",[[-.01,-.018,b+.008],[0,-.021,b+.009],[.009,-.018,b+.008]],6,.0032,6,"mouth-calm"),a("dress",r([[-.529,.014,.01,.006],[-.514,.18,.113,.008],[-.499,.203,.124,.009],[-.459,.208,.126,.007],[-.368,.16,.106,.014],[-.307,.124,.103,.018],[-.234,.123,.108,.022],[-.173,.119,.094,.016],[-.145,.054,.048,.019]],30,.83,.06)),a("lace",r([[-.522,.161,.1,.007],[-.515,.19,.119,.009],[-.501,.206,.128,.01],[-.487,.203,.126,.008]],24,.84,.071));let w=t==="viewport"?12:21;for(let _=0;_<w;_++){let S=_/w*wc,R=.189*Xt(S),y=.011+.113*jn(S);o("lace",R,-.518-.002*jn(_*2),y,.018,.007,.011,0,S,8,5)}for(let _ of[-1,1]){let S=[[_*.077,-.124,.022],[_*.124,-.168,.022],[_*.153,-.254,.021],[_*.167,-.354,.015],[_*.188,-.471,.007]];a("cloth",i(S,L=>[(.036+.025*Xt(Math.PI*L))*(1-.21*L),(.052+.047*Xt(Math.PI*L)**.58)*(1-.09*L)],12,12),"cloth");let R=[[_*.119,-.167,.001],[_*.156,-.228,.003],[_*.196,-.317,.01],[_*.223,-.397,.023],[_*.235,-.437,.033]];a("cloth",i(R,L=>[.044+.014*Xt(Math.PI*L)**.66,.048+.013*Xt(Math.PI*L)**.75],11,10),"cloth"),o("rib",_*.234,-.43,.034,.048,.027,.048,_*.28,0,12,7),o("skin",_*.242,-.46,.04,.037,.031,.034,_*.18,0,12,8),o("skin",_*.225,-.458,.061,.013,.02,.015,-_*.32,0,9,6);let y=[[_*.057,-.127,.084],[_*.078,-.187,.126],[_*.083,-.285,.128],[_*.104,-.385,.124],[_*.135,-.472,.119]];c("rib",y,13,.009,7);let v=new rr(y.map(L=>Sc(...L))),I=t==="viewport"?5:12;for(let L=0;L<I;L++){let V=v.getPoint(.06+.9*L/(I-1));c("waist",[[V.x-_*.005,V.y,V.z+.007],[V.x+_*.011,V.y-.001,V.z+.006]],2,.0027,4)}c("rib",[[_*.135,-.472,.118],[_*.165,-.475,.112],[_*.196,-.464,.083],[_*.202,-.466,.017]],9,.007,6);for(let L=0;L<2;L++){let V=_*(.179+L*.019);c("waist",[[_*.141+L*_*.009,-.236,.054],[V,-.325,.061],[V+_*.017,-.401,.07]],7,.0025,5)}}for(let _=0;_<6;_++){let S=-.065+.026*_;o("lace",S,-.195-.008*jn(S*19),.126,.016,.01,.011,0,0,8,6)}for(let _=0;_<3;_++){let S=-.239-_*.075,R=.095+_*.015;o("button",R,S,.134,.0087,.009,.0052,0,0,9,5),c("rib",[[R-.003,S-.001,.139],[R+.003,S+.001,.139]],2,.0014,4)}for(let _=0;_<2;_++)o("button",0,-.234-_*.032,.139,.0058,.0065,.0035,0,0,8,5);c("waist",[[-.103,-.313,.088],[-.058,-.319,.124],[0,-.323,.139],[.063,-.319,.123],[.102,-.31,.088]],11,.0058,7);function P(_,S,R,y){o("waist",_,S,R+.003,.009*y,.008*y,.006*y,0,0,10,6);for(let v of[-1,1])c("waist",[[_,S,R],[_+v*.026*y,S+.02*y,R+.004],[_+v*.041*y,S+.016*y,R+.008],[_+v*.037*y,S-.007*y,R+.01],[_,S,R]],10,.0042*y,6),c("waist",[[_,S-.003,R],[_+v*.017*y,S-.03*y,R+.001],[_+v*.021*y,S-.06*y,R-.002]],7,.0045*y,6)}P(0,-.323,.14,1.1),P(.121,-.22,.139,.77);for(let[_,S,R,y]of[[-.056,-.394,.118,1],[.071,-.432,.12,.76],[-.092,-.467,.113,.78],[.018,-.473,.133,1],[.05,-.373,.118,.8],[-.047,-.276,.128,.74],[.038,-.219,.13,.63]]){o("button",_,S,R+.003,.0032*y,.0032*y,.002,0,0,7,4);let v=t==="viewport"?2:4;for(let I=0;I<v;I++){let L=I*wc/v;o("flower",_+jn(L)*.007*y,S+Xt(L)*.007*y,R+.003,.005*y,.0031*y,.002,L,0,7,4)}}for(let _ of[-1,1])o("lace",_*.061,-.533,.02,.036,.034,.036,0,0,12,7),o("shoe",_*.063,-.552,.042,.045,.02,.054,-_*.04,0,12,7);for(let[_,S]of s){let[R,y]=_.split("|"),v=S.length===1?S[0]:hu(S);if(!v)throw new Error("Cannot combine character group: "+_);v.computeBoundingBox();let I={geometry:v,material:Ig(pS[R])};y&&(I.tag=y),g.push(I)}return g}function Dg(t="viewport"){let e=new Map;for(let n of Lg(t)){let i=n.tag==="cloth"?"cloth":n.tag?.split("-")[1],r=i==="cloth"?"cloth":i?"face-"+i:"body",s=n.geometry;if(!s.hasAttribute("color")){let o=n.material.color,c=s.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c*3;h+=3)l[h]=o.r,l[h+1]=o.g,l[h+2]=o.b;s.setAttribute("color",new Yt(l,3))}let a=e.get(r)||[];a.push(s),e.set(r,a)}return[...e].map(([n,i])=>{let r=hu(i);if(!r)throw Error("Failed to batch character mesh "+n);return{tag:n,geometry:r,material:new $n({color:16777215,vertexColors:!0,roughness:n.startsWith("face-")?.44:.68})}})}var Ec={christmas:{bg:465169,floor:1060898,glow:16765320,colors:[11727065,10279626,9226431,13036505,11131844]},sakura:{bg:2430242,floor:5648459,glow:16756693,colors:[16367072,15438778,15644636,16106961,15114430]},ice:{bg:465196,floor:1783382,glow:12184575,colors:[11788025,10674159,11913464,13692415,10338268]},mint:{bg:334359,floor:1260852,glow:12124133,colors:[10280657,11136736,8505538,9950378,12186072]},gold:{bg:2560521,floor:5319184,glow:16768920,colors:[16106625,15248248,15978654,16309676,14265702]},twilight:{bg:1119013,floor:3024980,glow:13352191,colors:[13218555,12699132,13867207,10267903,14990315]}},Ac=Object.freeze({shape:"tree",arrangement:"natural",theme:"christmas",expression:"default",material:"soft",camera:"standard",elasticity:.82,rhythm:.72,gloss:.86,wave:"bounce",effect:"snow",count:64,music:!1,sound:!0,dome:!1,gathered:!1,mic:!1,zen:!1,card:null}),mS={shape:["tree","heart","mirror","constellation","orbit"],arrangement:["natural","grid","stack"],theme:[...Object.keys(Ec),"auto"],expression:["default","happy","calm"],material:["soft","ceramic","amber","velvet"],camera:["standard","low","macro"],effect:["off","snow","fireflies","gold","storm"],wave:["sine","pulse","ripple","square","triangle","saw","bounce","wiggle","shimmer"]};function Nf(t={}){(!t||typeof t!="object")&&(t={});let e={...Ac};for(let[n,i]of Object.entries(mS))i.includes(t[n])&&(e[n]=t[n]);for(let n of["elasticity","rhythm","gloss"])typeof t[n]=="number"&&Number.isFinite(t[n])&&(e[n]=Math.min(1,Math.max(0,t[n])));typeof t.count=="number"&&Number.isFinite(t.count)&&(e.count=Math.max(1,Math.min(108,Math.floor(t.count))));for(let n of["dome","sound"])typeof t[n]=="boolean"&&(e[n]=t[n]);return t.card&&(e.card=zs(t.card)),e}function zs(t={}){if(!t||typeof t!="object")return null;let e=(i,r)=>Array.from(String(i??"").trim()).slice(0,r).join(""),n={to:e(t.to,28),message:e(t.message,160),from:e(t.from,24),paper:["ivory","mint","midnight","rose","classic","noir","gold","custard","blush","night"].includes(t.paper)?t.paper:"ivory"};return n.to||n.message||n.from?n:null}function Fg(t){try{let e=new URLSearchParams(t.slice(1)),n=e.get("scene"),i=e.get("card");if(n)return{...Nf(JSON.parse(n)),card:i?zs(JSON.parse(i)):Nf(JSON.parse(n)).card};if(i)return{...Ac,card:zs(JSON.parse(i))}}catch{}return{...Ac}}function Og(t,e){let n=new URL(t),i=Nf(e);delete i.card;let r=zs(e.card);return n.hash=new URLSearchParams({scene:JSON.stringify(i),...r&&{card:JSON.stringify(r)}}),n.href}var Ug=Math.PI*2,Tc=2.39996322972865,Ng=[[0,2.25],[.45,.83],[1.86,.72],[.78,-.12],[1.2,-1.62],[0,-.84],[-1.2,-1.62],[-.78,-.12],[-1.86,.72],[-.45,.83]];function Ff(t,e,n,i=!1){let r=[];if(i){for(let s=0;s<t;s++){let a=s*Ug/12,o=s<12?2.55:3.55+.45*Math.floor((s-12)/22);s>=12&&(a=(s-12)*Tc),r.push([Math.cos(a)*o,-.45+Math.floor(Math.max(0,s-12)/22)*.52,Math.sin(a)*o])}return r}for(let s=0;s<t;s++){let a,o,c,l=s/Math.max(t-1,1);if(e==="tree"){let h=n==="stack"?Math.max(3,Math.round(Math.sqrt(t))):9,u=Math.min(h-1,Math.floor((1-Math.sqrt(1-l))*(h-1)+.01)),d=n==="grid"?s%10*Ug/10+u%2*.17:s*Tc;o=-1.52+u*3.95/(h-1)+(n==="natural"?Math.sin(s*4)*.09:0);let f=2.1*(1-u/(h-.35))+.045;a=Math.cos(d)*f,c=Math.sin(d)*f}else if(e==="heart"){let h=s*Tc,u=s%4===0?1:.52+s*23%100/180;a=u*.15*16*Math.sin(h)**3,o=u*.15*(13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h))+.42,c=n==="grid"?0:(s%4-1.5)*.28}else if(e==="mirror"){let h=s*Tc,u=Math.sqrt(l)*2.86;a=Math.cos(h)*u,c=Math.sin(h)*u,o=-.84+.25*Math.sin(s*2.47)+(n==="stack"?s%3*.38:0)}else if(e==="constellation"){let h=Math.floor(l*9.9999),u=Ng[h],d=Ng[(h+1)%10],f=l*10-h,m=n==="grid"?1:.78+s*23%7/25;a=(u[0]+(d[0]-u[0])*f)*m,o=(u[1]+(d[1]-u[1])*f)*m+.42,c=(s%5-2)*(n==="grid"?.06:.3)}else{let h=s*Tc,u=1.25+s%3*.68;a=Math.cos(h)*u,o=Math.sin(h)*u*.61+.46,c=Math.sin(h)*u*.59+(s%3-1)*.23,n==="stack"&&(o+=(s%3-1)*.28)}r.push([a,o,c])}return r}function Of(t,e){return({tree:.58,heart:.56,mirror:.54,constellation:.5,orbit:.54}[t]??.54)*(e>90?.87:e<25?1.12:1)}function Bf(t){return{rad:t*.69,height:t*.76}}function kf(t,e,n,{floor:i=-1.68,ceiling:r=8,core:s=0,fixed:a=-1,passes:o=16}={}){let c=Bf(n),l=c.rad*2,h=c.height*2,u=l*l,d=()=>{for(let f=0;f<e;f++){let m=t[f];if(m.y=Math.max(i+c.height,Math.min(r-c.height,m.y)),s&&m.y<2.87){let x=Math.hypot(m.x,m.z),g=c.rad+s;if(x<g){let p=x>1e-5?Math.atan2(m.z,m.x):f*2.39996;m.x=Math.cos(p)*g,m.z=Math.sin(p)*g}}}};d();for(let f=0;f<o;f++){let m=0;for(let x=0;x<e;x++)for(let g=x+1;g<e;g++){let p=t[x],A=t[g],b=A.y-p.y,w=h-Math.abs(b);if(w<=0)continue;let P=A.x-p.x,_=A.z-p.z,S=P*P+_*_;if(S>=u)continue;let R=Math.sqrt(S),y=l-R,v=x===a?.075:g===a?.925:.5,I;if(w<y*.89&&(p.y>i+c.height+.013||A.y>i+c.height+.013)){if(I=(b<0?-1:1)*(w+.0012),I>0){let L=Math.min(I*v,p.y-(i+c.height));p.y-=L,A.y+=I-L}else{let L=-I,V=Math.min(L*(1-v),A.y-(i+c.height));A.y-=V,p.y+=L-V}m=Math.max(m,w)}else{let L,V;if(R>1e-5)L=P/R,V=_/R;else{let D=(g*17+x*11)*2.399963;L=Math.cos(D),V=Math.sin(D)}I=y+.0012,p.x-=L*I*v,p.z-=V*I*v,A.x+=L*I*(1-v),A.z+=V*I*(1-v),m=Math.max(m,y)}}if(d(),m<5e-4)break}if(gS(t,e,n)>1e-5){let f=Array.from({length:e},(x,g)=>g);a>=0&&(f.splice(a,1),f.unshift(a));let m=[];for(let x of f){let g=t[x],p=[];if(s&&g.y<2.87&&Math.abs(g.x)<s+c.rad){let A=Math.sqrt((s+c.rad)**2-g.x*g.x);p.push([-A-.0013,A+.0013])}for(let A of m){let b=t[A],w=g.x-b.x;if(Math.abs(g.y-b.y)>=h||Math.abs(w)>=l)continue;let P=Math.sqrt(Math.max(0,u-w*w))+.0013;p.push([b.z-P,b.z+P])}if(p.length){p.sort((b,w)=>b[0]-w[0]);let A=[];for(let b of p){let w=A.at(-1);w&&w[1]>=b[0]?w[1]=Math.max(w[1],b[1]):A.push(b)}for(let[b,w]of A)if(g.z>b&&g.z<w){g.z=g.z-b<=w-g.z?b:w;break}}m.push(x)}}return t}function gS(t,e,n){let{rad:i,height:r}=Bf(n),s=0;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++){let c=t[a],l=t[o],h=Math.min(2*i-Math.hypot(c.x-l.x,c.z-l.z),2*r-Math.abs(c.y-l.y));s=Math.max(s,h)}return s}function zf(t,e,n,i,r,{floor:s=-1.68,ceiling:a=8,core:o=0}={},c=.28){let l=t[n],{rad:h,height:u}=Bf(r),d=2*h,f=2*u,m=i.x,x=Math.max(s+u,Math.min(a-u,i.y)),g=i.z,p=Math.hypot(m-l.x,x-l.y,g-l.z);if(p>c){let b=c/p;m=l.x+(m-l.x)*b,x=l.y+(x-l.y)*b,g=l.z+(g-l.z)*b}function A(b,w,P){let _=Math.hypot(b,w,P);if(_<1e-6)return;let S=1,R=b*b+P*P;function y(v,I,L,V,D){let O=l.y-I,B=0,J=S;if(w===0){if(Math.abs(O)>=D)return}else{let Se=(-D-O)/w,$e=(D-O)/w;Se>$e&&([Se,$e]=[$e,Se]),B=Math.max(B,Se),J=Math.min(J,$e)}if(B>=J)return;let H=l.x-v,Q=l.z-L,ce=H*H+Q*Q-V*V;if(R<1e-14){if(ce>=0)return}else{let Se=H*b+Q*P,$e=Se*Se-R*ce;if($e<=0)return;let Ke=Math.sqrt($e);B=Math.max(B,(-Se-Ke)/R),J=Math.min(J,(-Se+Ke)/R)}B<J&&(S=Math.max(0,B-1e-5/_))}o&&y(0,-50,0,o+h,52.87);for(let v=0;v<e&&S>0;v++)if(v!==n){let I=t[v];if(Math.abs(l.x-I.x)>d+Math.abs(b)||Math.abs(l.z-I.z)>d+Math.abs(P)||Math.abs(l.y-I.y)>f+Math.abs(w))continue;y(I.x,I.y,I.z,d,f)}l.x+=b*S,l.y+=w*S,l.z+=P*S}A(m-l.x,x-l.y,g-l.z),A(0,x-l.y,0),Math.abs(m-l.x)>=Math.abs(g-l.z)?(A(m-l.x,0,0),A(0,0,g-l.z)):(A(0,0,g-l.z),A(m-l.x,0,0))}var ss=(t,e,n)=>Math.max(e,Math.min(n,t)),kn=t=>(Math.sin(t*127.1+311.7)*43758.5453123%1+1)%1;function Bg(t,e,{onHit:n,onPhoto:i,onCard:r,onSeat:s,onLever:a}={}){let o=new au({canvas:t,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),c=o.getContext(),l=c.getExtension("WEBGL_debug_renderer_info"),h=!!l&&/swiftshader|llvmpipe|software/i.test(c.getParameter(l.UNMASKED_RENDERER_WEBGL)),u=innerWidth<760||matchMedia("(pointer:coarse)").matches,d=h?.74:Math.min(devicePixelRatio,u?.91:1.16),f=h?.51:u?.62:.8;o.setPixelRatio(d),o.outputColorSpace=wn,o.toneMapping=gh,o.toneMappingExposure=1.28;let m=new Xo,x=new N(0,.37,0),g=new on(40,1,.35,70);m.background=new Ve(465169),m.fog=new Wo(465169,.058);let p=new cn;m.add(p);let A=new uc(15073267,5786447,2),b=new Da(16771793,2.4),w=new Da(10024413,1.55),P=new La(16763529,18,22);b.position.set(3,6,7),w.position.set(-4,3,-4),P.position.set(-4,2,3),m.add(A,b,w,P);let _={texture:null},S=.2,R=.16,y=10.9,v=10.9,I=!1,L=null,V=-1,D=new cn;m.add(D);let O=new ht(new Ko(38,96),new $n({color:1324841,roughness:.82,metalness:.12}));O.rotation.x=-Math.PI/2,O.position.y=-1.9,D.add(O);let B=new Mc(new Kr(22,22),{clipBias:.004,textureWidth:h||u?192:320,textureHeight:h||u?192:320,color:8554382,multisample:0});B.rotation.x=-Math.PI/2,B.position.y=-1.87,D.add(B);let J=B.onBeforeRender.bind(B),H=-999;B.onBeforeRender=(...F)=>{let Z=performance.now();Z-H>=(h||u?48:22)&&(H=Z,J(...F))};let Q=[];for(let F=0;F<6;F++){let Z=new ht(new lc(.96,1,64),new hi({color:12121064,transparent:!0,opacity:0,side:pi,depthWrite:!1}));Z.rotation.x=-Math.PI/2,Z.visible=!1,Z.position.y=-1.84,D.add(Z),Q.push({g:Z,t:1})}let ce=new ht(new ui(2.66,2.81,.2,96),new $n({color:1321766,roughness:.43,metalness:.55}));ce.position.y=-1.82,D.add(ce);for(let F=0;F<4;F++){let Z=new ht(new Qr(2.66+.12*F,.009+(F===1?.009:0),6,100),new hi({color:16764550,transparent:!0,opacity:.41-.065*F}));Z.rotation.x=Math.PI/2,Z.position.y=-1.706+.003*F,D.add(Z)}function Se(){let F=new Ra;for(let K=0;K<10;K++){let ft=Math.PI/2+K*Math.PI/5,ot=K%2?.23:.51,et=Math.cos(ft)*ot,It=Math.sin(ft)*ot;K?F.lineTo(et,It):F.moveTo(et,It)}F.closePath();let Z=new cc(F,{depth:.13,bevelEnabled:!0,bevelSize:.037,bevelThickness:.038,bevelSegments:3,steps:1});return Z.translate(0,0,-.065),Z}let $e=new Gi({color:16766862,roughness:.26,metalness:.42,emissive:14853708,emissiveIntensity:.3}),Ke=new ht(Se(),$e);m.add(Ke);let pt=new ht(new Qr(.65,.009,5,72),new hi({color:16769957,transparent:!0,opacity:.39}));Ke.add(pt);let ut=new cn;m.add(ut);let $=new ht(new ui(.07,.19,3.78,24),new $n({color:13013841,metalness:.55,roughness:.4,emissive:4796439,emissiveIntensity:.45}));$.position.y=.27,ut.add($);for(let F=0;F<3;F++){let Z=[];for(let It=0;It<=128;It++){let Sn=It/128,Qi=Sn*Math.PI*5.75+F*2.094,er=3.08*(1-Sn)**.88+.19;Z.push(new N(Math.cos(Qi)*er,-1.58+Sn*4.32,Math.sin(Qi)*er))}let K=new rr(Z),ft=new Ps(K,130,.009+F*.002,4,!1);ut.add(new ht(ft,new hi({color:[12450797,16242818,12054783][F],transparent:!0,opacity:.48,depthWrite:!1})));let ot=[];for(let It=0;It<126;It++){let Sn=K.getPoint((It+.7)/127);Sn.x+=kn(It+F*5)*.22-.11,Sn.y+=kn(It+F*15)*.2-.1,ot.push(Sn.x,Sn.y,Sn.z)}let et=new At;et.setAttribute("position",new st(ot,3)),ut.add(new Cs(et,new $r({color:[12122861,16767907,15858943][F],size:.039,transparent:!0,opacity:.84,depthWrite:!1,blending:Ds})))}let te=new ht(new jr(3.36,38,24),new Gi({color:11987455,transparent:!0,opacity:.105,roughness:.14,metalness:.15,side:zi,depthWrite:!1,clearcoat:1}));te.position.y=.53,m.add(te);let Te=new ht(new Qr(3.28,.028,8,100),$e);Te.rotation.x=Math.PI/2,Te.position.y=-1.58,m.add(Te);let ke=new cn;m.add(ke);for(let F=0;F<3;F++){let Z=new ht(new Qr(1.32+F*.67,.009,6,80),new hi({color:12903641,transparent:!0,opacity:.27}));Z.rotation.set(.66,0,F*.42),Z.position.y=.48,ke.add(Z)}let Ee=new Zo(new At,new Es({color:12445940,transparent:!0,opacity:.31}));Ee.position.z=-.4,m.add(Ee);let rt=new Ve,yt=h||u?150:300,qe=new At,ie=new Float32Array(yt*3),C=new Float32Array(yt*3);for(let F=0;F<yt;F++){let Z=F*3;ie[Z]=(kn(F*3+1)-.5)*17,ie[Z+1]=(kn(F*3+2)-.5)*12,ie[Z+2]=(kn(F*3+3)-.5)*15,C[Z]=.62+kn(F*3)*.37,C[Z+1]=.56+kn(F*4)*.32,C[Z+2]=.28+kn(F*5)*.25}qe.setAttribute("position",new Yt(ie,3)),qe.setAttribute("color",new Yt(C,3));let ne=document.createElement("canvas");ne.width=ne.height=32;let ae=ne.getContext("2d"),he=ae.createRadialGradient(16,16,0,16,16,16);he.addColorStop(0,"rgba(255,255,255,1)"),he.addColorStop(.44,"rgba(255,255,255,.8)"),he.addColorStop(1,"rgba(255,255,255,0)"),ae.fillStyle=he,ae.fillRect(0,0,32,32);let se=new Rs(ne),we=new Cs(qe,new $r({size:.048,opacity:.8,transparent:!0,map:se,vertexColors:!0,color:16769453,depthWrite:!1,blending:Ds}));we.frustumCulled=!1,m.add(we);let me=new At,Ae=[];for(let F=0;F<165;F++)Ae.push((kn(F*7)-.5)*48,kn(F*7+1)*18-1,-12-kn(F*7+2)*17);me.setAttribute("position",new st(Ae,3)),m.add(new Cs(me,new $r({size:.077,color:11656657,transparent:!0,opacity:.55,depthWrite:!1})));let E=new cn;m.add(E);let M=new ht(new ui(.69,.84,.22,40),new $n({color:4271401,roughness:.79,metalness:.26}));M.position.y=-1.43,E.add(M);let G=[];for(let F=0;F<12;F++){let Z=new ht(new jo(.13+kn(F)*.12,.65+kn(F+15)*.54,7),new hi({color:F%2?16747829:16763500,transparent:!0,opacity:.67,blending:Ds,depthWrite:!1}));Z.position.set((kn(F+45)-.5)*.8,-.95,(kn(F+17)-.5)*.85),G.push(Z),E.add(Z)}let Y=new La(16747585,5,9);Y.position.y=-.7,E.add(Y);let ee=[];for(let F=0;F<12;F++){let Z=F*Math.PI/6,K=new ht(new ui(.14,.107,.18,18),new Gi({color:12707288,metalness:.17,roughness:.29}));K.position.set(Math.cos(Z)*2.57,-1.36,Math.sin(Z)*2.57),E.add(K),K.userData.seat=F,ee.push(K)}let q=new cn;q.position.set(3,-1.31,.15),m.add(q);let Pe=new $n({color:11502672,roughness:.3,metalness:.75}),xe=new ht(new ui(.36,.45,.15,28),Pe);xe.position.y=-.31,q.add(xe);let De=new cn;q.add(De);let Ce=new ht(new ui(.041,.062,.62,16),Pe);Ce.position.y=.22,De.add(Ce);let re=new ht(new jr(.13,20,16),new Gi({color:13271134,roughness:.26,clearcoat:.6}));re.position.y=.58,De.add(re);let ue=new ht(new ui(.13,.23,.18,16),Pe);ue.position.set(-.17,.08,0),q.add(ue);let He=new cn;m.add(He);let We=new cn;m.add(We);let ye=[],Ye=[],U=-1,_e=[],ge="",fe="",oe=-999,j="normal",Re={at:0},Ze=new tn,tt=(F,Z,K)=>new N(F,Z,K),vt=new Jr(new Float32Array(1728),16).setUsage(ff),Un=Array.from({length:108},()=>tt(0,0,0)),An=Array.from({length:108},()=>tt(0,0,0)),tl=F=>Dg(F).map(Z=>{let K=new Yo(Z.geometry,Z.material,108);return K.instanceMatrix=vt,K.frustumCulled=!1,p.add(K),{...Z,instance:K,base:Z.material.color.clone()}}),yo=tl("viewport"),nl=null,Wn=yo,Xn=Array.from({length:108},()=>tt(0,0,0)),na=Array.from({length:108},()=>tt()),vo=tt(),Qt=Array.from({length:108},(F,Z)=>({pos:tt(0,-1.4,0),goal:tt(0,-1.4,0),vel:tt(0,0,0),offset:tt(0,0,0),imp:tt(0,0,0),xrot:0,spin:0,hop:0,pop:0,hide:!1})),si=new fc,ms=new pe,ia=new Pn,ai=new N,gs=0,bo=null,pn=new Map,$i=!1,ra=0,sa=0,T=0,z=0,W=0,X=0,k=-1,le=!1,be=performance.now(),Le=0,de=0,ze=0,Ne,Ue="",Qe=performance.now(),wt=15.5,Tt=Array(12).fill(!0),Nt=0,Ct=0,Xe=0;function Dt(){let F=t.getBoundingClientRect(),Z=Math.max(1,F.width|0),K=Math.max(1,F.height|0);Z===Nt&&K===Ct&&Xe===d||(Nt=Z,Ct=K,Xe=d,o.setSize(Z,K,!1),g.aspect=Z/K,g.fov=g.aspect<.66?53:g.aspect<.9?46:40,g.updateProjectionMatrix())}new ResizeObserver(Dt).observe(t),Dt();function dt(){let F=e.theme==="auto"?Object.keys(Ec)[Math.floor(de/10)%6]:e.theme;if(F==="christmas"&&e.paletteExact&&(F=e.paletteExact),F!==Ue){Ue=F,Ne=Ec[F]||Ec.christmas,m.background=_.texture||new Ve(Ne.bg),m.fog.color.set(Ne.bg),O.material.color.set(Ne.floor),ce.material.color.set(Ne.floor).multiplyScalar(1.23),pt.material.color.set(Ne.glow),w.color.set(Ne.glow).lerp(new Ve(10484223),.52),P.color.set(Ne.glow),te.material.color.set(Ne.glow);for(let Z of Wn)if(Z.tag==="cloth"){for(let K=0;K<108;K++)Z.instance.setColorAt(K,rt.set(Ne.colors[K*7%5]).lerp(new Ve(13760747),.25));Z.instance.instanceColor.needsUpdate=!0}}}function mn(){let F={soft:[.67,.03,.12,.08],ceramic:[.19,.1,1,.16],amber:[.25,.26,.85,.26],velvet:[.96,0,.03,1]}[e.material]||[.67,.03,.12,.08];for(let Z of Wn){let K=Z.material;K.color.copy(Z.base),e.material==="amber"&&Z.tag==="cloth"&&K.color.lerp(new Ve(16763268),.56),Z.tag.startsWith("face-")||(K.roughness=ss(F[0]+.2*(.6-e.gloss),.08,1),K.metalness=F[1],"clearcoat"in K&&(K.clearcoat=F[2]*e.gloss,K.sheen=F[3],K.sheenColor.set(15202285),K.clearcoatRoughness=.21))}}function Ki(F=!1){let Z=[e.shape,e.arrangement,e.count,e.gathered].join("/");if(Z===fe&&!F)return;fe=Z;let K=Ff(e.count,e.shape,e.arrangement,e.gathered).map(et=>tt(...et)),ft=Of(e.shape,e.count);kf(K,e.count,ft,{floor:e.shape==="mirror"?-1.85:-1.69,ceiling:e.shape==="tree"&&!e.gathered?2.78:8,core:e.shape==="tree"&&!e.gathered?.18:e.gathered?.68:0,passes:95});for(let et=0;et<e.count;et++)Qt[et].goal.copy(K[et]),F&&Qt[et].pos.copy(Qt[et].goal);let ot=Ff(70,"constellation","grid").map(et=>new N(...et));Ee.geometry.dispose(),Ee.geometry=new At().setFromPoints(ot),bn()}function bn(){for(let F=0;F<ye.length;F++){let Z=ye[F],K=F/Math.max(1,ye.length)*Math.PI*2;Z.position.set(Math.sin(K)*3.6,.38+Math.cos(F*2.34)*.78,Math.cos(K)*3.48),e.shape==="constellation"&&U===F?(Z.position.set(0,.56,2.64),Z.scale.setScalar(1.62)):Z.scale.setScalar(.93)}}function zr(F,Z){for(let K of Z)F.remove(K),K.traverse(ft=>{ft.geometry&&ft.geometry.dispose(),ft.material&&ft.material.dispose()});Z.length=0}function Ft(F){_e=F,U=_e.length?0:-1,zr(He,ye),_e.forEach((Z,K)=>{let ft=new cn,ot=ss(Z.image.width/Z.image.height,.6,1.65),et=.78*Math.sqrt(ot),It=.78/Math.sqrt(ot),Sn=new ht(new Er(et+.065,It+.065,.065),new $n({color:15055992,roughness:.38,metalness:.46}));ft.add(Sn);let Qi=new ht(new Kr(et,It),new hi({map:Z,toneMapped:!1,side:pi}));Qi.position.z=.036,ft.add(Qi),ft.userData.index=K,He.add(ft),ye.push(ft)}),bn()}function En(F){zr(We,Ye),F.forEach((Z,K)=>{let ft={ivory:16181194,mint:11069653,rose:16034237,midnight:7106733,custard:16181194,blush:16034237,night:7106733}[Z.paper]||15062981,ot=new cn,et=new ht(new Er(.52,.37,.07),new Gi({color:ft,roughness:.64}));ot.add(et);let It=new At().setFromPoints([tt(-.249,.16,.042),tt(0,-.046,.044),tt(.249,.16,.042)]);ot.add(new Ea(It,new Es({color:9726820,opacity:.91,transparent:!0})));let Sn=new ht(new ui(.046,.046,.012,16),new $n({color:12733544,roughness:.5}));Sn.rotation.x=Math.PI/2,Sn.position.set(0,-.048,.048),ot.add(Sn);let Qi=K*2.4;ot.position.set(Math.cos(Qi)*3.48,.7+Math.sin(K*1.8)*1.17,Math.sin(Qi)*3.38),ot.userData.index=K,We.add(ot),Ye.push(ot)})}function Nn(F="normal",Z=1){oe=de,j=F,ze=Math.max(ze,F==="shake"?Z:0),e.sound&&n?.(4,!0)}function Mn(F){if(F<0||F>=e.count)return;let Z=Qt[F];Z.hop=1,Z.spin=1,Z.imp.y+=.2;for(let K=0;K<e.count;K++){let ft=Qt[K],ot=ft.pos.distanceTo(Z.pos);ot<.85&&K!==F&&(ft.imp.y+=.035*(1-ot/.85))}e.sound&&n?.(F,!0)}function Cn(F,Z=!0){let K=Qt[F];K&&(K.hide=!1,K.pos.set(Z?2.88:.08,Z?-1.2:3.27,Z?.15:.1),K.vel.set(Z?-.015:0,.02,0),K.pop=1)}function Mo(){Re.at=de+.5}function ji(F){let Z=Q.find(K=>K.t>=1)||Q[0];Z.t=0,Z.g.position.x=F.x,Z.g.position.z=F.z,Z.g.visible=!0}function id(F,Z){let K=t.getBoundingClientRect();ms.set((F-K.left)/K.width*2-1,-(Z-K.top)/K.height*2+1),si.setFromCamera(ms,g)}function _0(F,Z){id(F,Z);let K=-1,ft=1/0,ot=new Ri;for(let et=0;et<e.count;et++)if(!Qt[et].hide&&(ot.center.copy(Xn[et]),ot.radius=.34,si.ray.intersectSphere(ot,ai))){let It=g.position.distanceToSquared(ai);It<ft&&(K=et,ft=It)}return K}function y0(F){let Z=si.intersectObjects(F,!0);if(!Z.length)return-1;let K=Z[0].object;for(;K&&K.userData.index===void 0;)K=K.parent;return K?.userData.index??-1}function c2(F,Z){let K=t.getBoundingClientRect();return[K.left+F*K.width,K.top+Z*K.height]}function v0(F,Z,K){if(Qe=performance.now(),W=ra=F,X=sa=Z,$i=!1,z=performance.now(),k=_0(F,Z),Ke.visible&&si.intersectObject(Ke,!1).length){Nn("domino");return}if(q.visible&&si.intersectObjects([re,Ce],!1).length){le=!0;return}let ft=y0(Ye);if(ft>=0){r?.(ft),k=-1;return}let ot=He.visible?y0(ye):-1;if(ot>=0){U=U===ot&&e.shape==="constellation"?-1:ot,bn(),i?.(U),k=-1;return}if(E.visible){let et=si.intersectObjects(ee,!1);if(et.length){let It=et[0].object.userData.seat;Tt[It]=!Tt[It],s?.(Tt.filter(Boolean).length);return}}if(k>=0){L={id:k,pid:K,anchor:Xn[k].clone().sub(Qt[k].pos),at:tt(0,0,0)};let et=g.getWorldDirection(tt());ia.setFromNormalAndCoplanarPoint(et,Xn[k]),si.ray.intersectPlane(ia,ai)&&L.at.copy(ai)}else e.shape==="mirror"&&si.ray.intersectPlane(new Pn(tt(0,1,0),1.85),ai)&&ji(ai)}function rd(F,Z,K){if(Qe=performance.now(),!K){if(performance.now()-T>105){T=performance.now();let et=_0(F,Z);et!==V&&et>=0&&(Qt[et].imp.y+=.019,e.sound&&n?.(et,!1)),V=et}return}if(!$i&&Math.hypot(F-W,Z-X)<4)return;let ft=F-ra,ot=Z-sa;if(ra=F,sa=Z,$i=!0,gs=Qe+950,le){Math.abs(ot)>3&&(De.rotation.z=ss(De.rotation.z-ot*.018,-1.1,.15));return}if(L){if(id(F,Z),si.ray.intersectPlane(ia,ai)){let et=Qt[L.id];vo.copy(ai).sub(L.at).clampLength(0,1.75).add(L.anchor),et.offset.copy(vo),et.imp.set(0,0,0)}}else S-=ft*.007,R=ss(R+ot*.004,-.19,1.1)}function b0(){if(le){le=!1,a?.();return}if(L){if(!$i&&performance.now()-z<620)Mn(L.id);else if($i){let F=L.id;Qt[F].offset.copy(Xn[F]).sub(Qt[F].pos),Un[F].set(0,0,0)}}L=null,k=-1}function M0(){let F=[...pn.values()];return Math.hypot(F[0][0]-F[1][0],F[0][1]-F[1][1])}t.addEventListener("pointerdown",F=>{if(!(F.button!==0&&F.pointerType==="mouse")){try{t.setPointerCapture(F.pointerId)}catch{}pn.set(F.pointerId,[F.clientX,F.clientY]),pn.size===1?v0(F.clientX,F.clientY,F.pointerId):(L=null,$i=!0)}}),t.addEventListener("pointermove",F=>{if(pn.has(F.pointerId)){let Z=pn.size===2?M0():0;pn.set(F.pointerId,[F.clientX,F.clientY]),pn.size===2?(Qe=performance.now(),gs=Qe+950,y=ss(y-(M0()-Z)*.017,3.1,wt)):rd(F.clientX,F.clientY,!0)}else F.pointerType==="mouse"&&rd(F.clientX,F.clientY,!1)});function l2(F){if(!pn.has(F.pointerId))return;let Z=pn.size===1;if(pn.delete(F.pointerId),Z)b0();else{L=null;let K=pn.values().next().value;K&&([ra,sa]=K,$i=!0)}}t.addEventListener("pointerup",l2),t.addEventListener("lostpointercapture",F=>{pn.has(F.pointerId)&&(pn.delete(F.pointerId),L=null,le=!1)}),t.addEventListener("pointercancel",F=>{pn.delete(F.pointerId),L=null,le=!1}),t.addEventListener("wheel",F=>{F.preventDefault(),Qe=performance.now(),y=ss(y+Math.sign(F.deltaY)*.48,3.1,wt)},{passive:!1});function il(F){I=!1;let Z=F==="macro"?nl??=tl("compact"):yo;if(Wn!==Z){for(let K of Wn)K.instance.visible=!1;Wn=Z,Ue="",dt(),mn()}y={standard:10.9,low:11.3,macro:4.85}[F]??10.9,R={standard:.16,low:-.1,macro:.11}[F]??.16,innerWidth<680&&(y*=1.11)}function h2(F){["shape","count","arrangement","gathered"].includes(F)&&Ki(),F==="camera"&&il(e.camera),(F==="material"||F==="gloss")&&mn(),F==="theme"&&(Ue=""),F==="gathered"&&(I=!1,Tt.fill(!0),e.gathered?(y=12.25,R=.42):il(e.camera))}let sd=16.7,S0=performance.now(),rl=0,w0=0;function ad(F){if(document.hidden){be=F,requestAnimationFrame(ad);return}let Z=F-be,K=ss(Z/16.667,.1,3);be=F,de=F/1e3,Z>0&&Z<200&&(sd=sd*.96+Z*.04),pn.size===0&&!L&&F>gs&&F-Qe>550&&F-S0>1300&&(S0=F,sd>24?rl++:rl=0,rl>=2&&d>f&&F>w0&&(d=Math.max(f,d*.86),o.setPixelRatio(d),Dt(),w0=F+1400,rl=0)),dt(),(F-Qe>9e3||e.zen)&&!e.gathered&&!L&&pn.size===0&&(S+=.00135*K),v+=(y-v)*(1-Math.pow(.89,K));let ot=e.gathered?I?-.81:-.66:e.shape==="mirror"?-.45:e.camera==="macro"?.75:g.aspect<.68?.63:.32;x.y+=(ot-x.y)*(1-Math.pow(.915,K));let et=I?3.1:v;g.position.set(Math.sin(S)*Math.cos(R)*et,x.y+Math.sin(R)*et,Math.cos(S)*Math.cos(R)*et),g.lookAt(x);let It=e.shape==="mirror"&&!e.gathered;B.visible=It,O.visible=!It,ce.visible=!It,Ke.visible=e.shape==="tree"&&!e.gathered,Ke.position.set(0,3.08+Math.sin(de*1.4)*.055,0),Ke.rotation.y=S+.34+Math.sin(de*.5)*.23,te.visible=Te.visible=!!e.dome,ke.visible=e.shape==="orbit"&&!e.gathered,Ee.visible=e.shape==="constellation"&&!e.gathered,ut.visible=Ke.visible,ut.rotation.y=Math.sin(de*.31)*.12,E.visible=!!e.gathered,q.visible=e.shape==="tree"&&!e.gathered,De.rotation.z+=((Re.at>de?-.97:-.23)-De.rotation.z)*.15*K;for(let Me=0;Me<12;Me++){let nt=G[Me];nt.scale.set(1+Math.sin(de*7+Me)*.19,1+Math.sin(de*10+Me*2)*.35,1),nt.rotation.z=Math.sin(de*6+Me)*.21,ee[Me].material.opacity=Tt[Me]?1:.35,ee[Me].material.transparent=!Tt[Me]}if(e.effect!=="off"){let Me=qe.attributes.position.array,nt=e.effect==="storm";we.material.color.set({snow:16777215,fireflies:14286749,gold:16766113,storm:14807551}[e.effect]||16772300),we.material.vertexColors!==(e.effect==="gold")&&(we.material.vertexColors=e.effect==="gold",we.material.needsUpdate=!0),we.material.size=nt?.07:e.effect==="snow"?.078:.05;for(let qn=0;qn<yt;qn++){let Fn=qn*3;Me[Fn]+=(nt?.055:Math.sin(de*.7+qn)*.003)*K,Me[Fn+1]+=(nt?-.059:e.effect==="snow"?-.024:Math.sin(qn*2+de*1.5)*.005+.002)*K,Me[Fn]>8.5&&(Me[Fn]=-8.5),Me[Fn+1]<-4&&(Me[Fn+1]=7),Me[Fn+1]>7&&(Me[Fn+1]=-3)}qe.attributes.position.needsUpdate=!0}we.visible=e.effect!=="off";for(let Me of Q)Me.t<1&&(Me.t+=.021*K,Me.g.scale.setScalar(.12+Me.t*2.9),Me.g.material.opacity=(1-Me.t)*.4,Me.g.visible=It&&Me.t<1);for(let Me of ye)Me.quaternion.copy(g.quaternion);for(let Me of Ye)Me.quaternion.copy(g.quaternion),Me.rotation.z+=Math.sin(de*.9+Me.userData.index)*.085;ze*=.94;let Sn=de-oe,Qi=e.shape==="constellation"||e.shape==="tree";He.visible=Qi;let er=Of(e.shape,e.count),u2=1,T0=fe+"/"+er,A0=L&&$i,d2=T0===bo&&(A0||F<gs),od={floor:It?-1.85:-1.69,ceiling:Ke.visible?2.78:8,core:Ke.visible?.18:e.gathered?.68:0,fixed:L?.id??-1};for(let Me=0;Me<e.count;Me++){let nt=Qt[Me];if(nt.pos.lerp(nt.goal,1-Math.pow(.925,K)),L?.id!==Me){let C0=Math.ceil(K),ld=K/C0;for(let R0=0;R0<C0;R0++)nt.imp.addScaledVector(nt.offset,-(.028+.09*e.elasticity)*ld).multiplyScalar(Math.pow(.84+.075*e.elasticity,ld)),nt.offset.addScaledVector(nt.imp,ld)}let qn=Sn-(j==="domino"?Me*.024:Me%10*.036),Fn=de*(1.55+e.rhythm*2.1)+Me*.61,cd=e.wave==="shimmer"?Math.sin(Fn*2.7)*.56:e.wave==="bounce"?Math.abs(Math.sin(Fn))*1.3-.45:e.wave==="pulse"||e.wave==="square"?Math.sign(Math.sin(Fn)):e.wave==="triangle"?Math.asin(Math.sin(Fn))*.637:e.wave==="saw"?Fn/(Math.PI*2)%1*2-1:Math.sin(Fn),E0=qn>0&&qn<1.3?Math.sin(Math.PI*qn/1.3)*Math.sin(qn*8)*.44:0;nt.hop*=Math.pow(.91,K),nt.spin*=Math.pow(.923,K),nt.pop*=Math.pow(.88,K);let f2=nt.pos.y+nt.offset.y+.03*cd+Math.abs(nt.hop)*.27+E0+ze*Math.sin(Me*2.3+de*14)*.27,p2=nt.pos.x+nt.offset.x+ze*Math.cos(Me*.4+de*10)*.19;An[Me].set(p2,f2,nt.pos.z+nt.offset.z),na[Me].copy(An[Me]).addScaledVector(Un[Me],Math.pow(.92,K)),nt.rot=[(e.wave==="wiggle"?.062:.03)*cd,S*.29+Math.atan2(nt.pos.x,nt.pos.z)*.16+Math.PI*2*nt.spin,.026*cd+E0*.13+nt.offset.x*.085],nt.squish=ss(Math.abs(nt.imp.y)*.7+nt.hop*.17+nt.pop*.2,0,.23)}if(d2){let Me=A0?L.id:-1;Me>=0&&zf(Xn,e.count,Me,An[Me],er,od,.24*Math.min(K,1.5));for(let nt=0;nt<e.count;nt++)nt!==Me&&zf(Xn,e.count,nt,na[nt],er,od,.14*Math.min(K,1.5))}else{for(let Me=0;Me<e.count;Me++)Xn[Me].copy(na[Me]);kf(Xn,e.count,er,{...od,passes:L?8:5})}bo=T0;for(let Me=0;Me<e.count;Me++){let nt=Qt[Me],qn=nt.squish;Un[Me].copy(Xn[Me]).sub(An[Me]).clampLength(0,1.15),Ze.position.copy(Xn[Me]),Ze.rotation.set(...nt.rot),Ze.scale.set(er*(1+qn*.36),er*u2*(1-qn*.52),er*(1+qn*.36)),(nt.hide||e.gathered&&Me<12&&!Tt[Me])&&Ze.scale.setScalar(0),Ze.updateMatrix(),Ze.matrix.toArray(vt.array,Me*16)}vt.needsUpdate=!0;for(let Me of Wn)Me.instance.visible=!Me.tag.startsWith("face-")||Me.tag==="face-"+e.expression,Me.instance.count=e.count;o.render(m,g),requestAnimationFrame(ad)}return dt(),mn(),Ki(!0),il(e.camera),v=y,requestAnimationFrame(ad),{update:h2,wave:Nn,doLever:Mo,addAt:Cn,setPhotos:Ft,setCards:En,reset(){S=.2,il(e.camera);for(let F of Qt)F.offset.set(0,0,0),F.imp.set(0,0,0),F.hide=!1;gs=0,bo=null,Tt.fill(!0);for(let F of Un)F.set(0,0,0);U=-1,Ki(!0),Ue="",mn()},seatView(){return I=!I,R=I?.1:.44,I},gesture({type:F,x:Z,y:K}){if(!Number.isFinite(Z)||!Number.isFinite(K))return;let[ft,ot]=c2(Z,K);F==="pinch"&&v0(ft,ot,"camera"),F==="move"&&rd(ft,ot,!!L),F==="release"&&b0(),F==="open"&&e.shape==="mirror"&&(id(ft,ot),si.ray.intersectPlane(new Pn(tt(0,1,0),1.85),ai)&&ji(ai))},snapshot(){return o.render(m,g),new Promise(F=>t.toBlob(F,"image/png"))}}}var Gg={shape:[["tree","\u5723\u8BDE\u6811","\u2667"],["heart","\u7231\u5FC3","\u2661"],["mirror","\u955C\u9762\u6E56","\u2248"],["constellation","\u661F\u5EA7","\u2727"],["orbit","\u73AF\u5F62\u8F68\u9053","\u25CE"]],arrangement:[["natural","\u81EA\u7136\u60AC\u5782","\u22F0"],["grid","\u5BF9\u79F0\u7F51\u683C","\u25A6"],["stack","\u5C42\u53E0","\u2261"]],theme:[["christmas","\u51AC\u9752","#6a9c75"],["sakura","\u6A31\u82B1","#fa9eb6"],["ice","\u51B0\u5DDD","#84d3ff"],["mint","\u8584\u8377","#8ee4ba"],["gold","\u7425\u73C0","#f1cb79"],["twilight","\u66AE\u8272","#ad98e3"],["auto","\u81EA\u52A8","linear-gradient(130deg,#f8c48e,#c1ebb3,#8ed6fc,#dcacf0)"]],expression:[["default","\u9ED8\u8BA4","\xB7"],["happy","\u5F00\u5FC3","\u2323"],["calm","\u5B81\u9759","\u2013"]],material:[["soft","\u8F6F\u4F53","\u25EF"],["ceramic","\u9752\u74F7","\u2662"],["amber","\u7425\u73C0","\u25C8"],["velvet","\u4E1D\u7ED2","\u25CD"]],camera:[["standard","\u6807\u51C6","\u25A1"],["low","\u4F4E\u89D2\u5EA6","\u2315"],["macro","\u5FAE\u8DDD","\u2299"]],wave:[["bounce","\u5F39\u8DF3","\u223F"],["wiggle","\u6447\u66F3","\u224B"],["shimmer","\u5FAE\u5149","\u22EF"]],effect:[["off","\u5173\u95ED","\xB7"],["snow","\u96EA\u82B1","\u2744"],["gold","\u91D1\u8272\u7C92\u5B50","\u2726"],["fireflies","\u8424\u706B\u866B","\u2727"],["storm","\u66B4\u98CE\u96EA","\u2248"]],paper:[["custard","\u6696\u9EC4","#faecb8"],["blush","\u6D45\u7C89","#f7d6e2"],["mint","\u8584\u8377","#d4f0df"],["night","\u591C\u8272","#9283be"]]},Wf={shape:"\u573A\u666F\u5F62\u6001",arrangement:"\u6392\u5217\u65B9\u5F0F",theme:"\u4E3B\u9898\u914D\u8272",expression:"\u4EBA\u7269\u795E\u6001",material:"\u89D2\u8272\u6750\u8D28",camera:"\u955C\u5934",wave:"\u6446\u52A8\u6A21\u5F0F",effect:"\u7A7A\u6C14\u7C92\u5B50",paper:"\u4FE1\u7EB8"},kg={shape:["\u6811","\u7231\u5FC3","\u6E56","\u661F\u5EA7","\u8F68\u9053"],arrangement:["\u60AC\u5782","\u7F51\u683C","\u5806\u53E0"],camera:["\u6807\u51C6","\u4F4E\u89D2","\u5FAE\u8DDD"]},xt=t=>document.getElementById(t),Hf=(t,e="grid")=>Gg[t].map(([n,i,r],s)=>{let a=t==="theme"||t==="paper"?' style="--sample:'+r+'"':"",o=e==="orb"?n==="auto"?"<span>\u21BB</span>":"":a?'<i class="swatch" aria-hidden="true"></i>':'<span class="symbol" aria-hidden="true">'+r+"</span>",c=e==="orb"?"":e==="tray"&&kg[t]?kg[t][s]:i;return'<button type="button" class="'+(e==="orb"?"palette-orb":"choice")+'" title="'+i+'" aria-label="'+Wf[t]+"\uFF1A"+i+'" data-choice="'+t+'" data-value="'+n+'" aria-pressed="false"'+a+">"+o+c+"</button>"}).join(""),cr=(t,e=3)=>'<div class="grid" style="--cols:'+e+'" role="group" aria-label="'+Wf[t]+'">'+Hf(t)+"</div>",Li=(t,e,n="")=>'<div class="field '+n+'"><h3>'+t+"</h3>"+e+"</div>",Vf=(t,e)=>'<label class="range-line"><span class="label-row"><span>'+e+'</span><output data-output="'+t+'"></output></span><input type="range" min="0" max="1" step=".01" data-state="'+t+'"></label>',Gf=(t,e)=>'<label class="toggle-row"><span>'+e+'</span><input type="checkbox" data-state="'+t+'"></label>',mi=(t,e,n=" quiet")=>'<button class="button'+n+'" type="button" data-action="'+e+'">'+t+"</button>",zg=(t="")=>'<div class="wish-card" id="wish-card'+t+'"><div class="wish-stars" aria-hidden="true">\u2726 &nbsp; \u661F \u613F &nbsp; \u2726</div><div class="wish-to"></div><div class="wish-body"></div><div class="wish-from"></div></div>';function Vg(t,e={}){t.dataset.paper={ivory:"custard",rose:"blush",midnight:"night"}[e.paper]||e.paper||"custard",t.querySelector(".wish-to").textContent=e.to?"\u81F4 "+e.to:"\u81F4 \u4F60",t.querySelector(".wish-body").textContent=e.message||"\u613F\u4ECA\u5929\u7684\u4F60\uFF0C\u9047\u89C1\u4E00\u70B9\u6E29\u67D4\u7684\u5149\u3002",t.querySelector(".wish-from").textContent=e.from?"\u2014\u2014 "+e.from:""}function Hg({state:t,onChange:e,onAction:n}){let i=t,r,s="scene",a,o=0,c=0,l,h=xt("app"),u=xt("studio"),d=xt("open-panel"),f=xt("toast"),m=(D,O)=>n(D,O),x=h.querySelector(".lever"),g=null,p=0;xt("panel-scene").innerHTML=Li("\u573A\u666F\u5F62\u6001",cr("shape",2))+Li("\u6392\u5217\u65B9\u5F0F",cr("arrangement"))+Li("\u4E3B\u9898\u914D\u8272",cr("theme",3))+Li("\u955C\u5934",cr("camera"))+Li("\u573A\u666F\u56FE\u7247",'<div class="control-row">'+mi("\u4E0A\u4F20\u56FE\u7247","image-open")+mi("\u6E05\u9664\u56FE\u7247","image-clear")+'</div><p id="image-status" class="upload-state">\u56FE\u7247\u4EE5\u72EC\u7ACB\u753B\u6846\u5448\u73B0\uFF0C\u4E0D\u4F1A\u66FF\u4EE3 3D \u4EBA\u7269\u3002</p>',"upload"),xt("panel-character").innerHTML=Li("\u4EBA\u7269\u795E\u6001",cr("expression"))+Li("\u89D2\u8272\u6750\u8D28",cr("material",2))+Li("\u6DFB\u52A0\u4EBA\u7269",'<div class="control-row">'+mi("\u6DFB\u52A0 1 \u4E2A","add-one")+'<label><span class="sr-only">\u6279\u91CF\u6DFB\u52A0\u7684\u6570\u91CF</span><input aria-label="\u6279\u91CF\u6DFB\u52A0\u7684\u6570\u91CF" class="input" id="bulk-count" type="number" min="1" max="108" step="1" value="10"></label>'+mi("\u6279\u91CF\u6DFB\u52A0","add-bulk")+"</div><p>\u573A\u666F\u6700\u591A\u5BB9\u7EB3 108 \u4E2A\u5C0F\u5973\u5B69\u3002</p>"),xt("panel-motion").innerHTML=Li("\u8F6F\u4F53\u52A8\u4F5C",cr("wave")+'<svg class="wave-preview" viewBox="0 0 240 38" aria-hidden="true"><path class="wave-guide" d="M0 19H240"/><path id="wave-shape" d=""/></svg>'+Vf("elasticity","\u5F39\u6027")+Vf("rhythm","\u8282\u594F")+Vf("gloss","\u5149\u6CFD"))+Li("\u7A7A\u6C14\u7C92\u5B50",cr("effect",3))+Li("\u6C1B\u56F4\u8BBE\u7F6E",Gf("dome","\u900F\u660E\u6C34\u6676\u7A79\u9876")+Gf("music","\u97F3\u4E50\u76D2")+Gf("sound","\u70B9\u51FB\u97F3\u6548")+'<div class="control-row">'+mi("\u6643\u4E00\u6643","shake")+mi("\u591A\u7C73\u8BFA","domino")+"</div>"),xt("panel-card").innerHTML=Li("\u5199\u4E00\u5F20\u661F\u613F\u5361",cr("paper",2)+'<div class="card-inputs"><label class="card-control">\u6536\u4EF6\u4EBA<input class="input" data-card="to" maxlength="28" autocomplete="off" placeholder="\u60F3\u5199\u7ED9\u8C01\uFF1F"></label><label class="card-control">\u795D\u798F\u7559\u8A00<textarea class="input" data-card="message" maxlength="160" rows="3" placeholder="\u7559\u4E0B\u4E00\u53E5\u795D\u798F\u2026"></textarea></label><label class="card-control">\u7F72\u540D<input class="input" data-card="from" maxlength="24" autocomplete="off" placeholder="\u4F60\u7684\u540D\u5B57"></label></div><div class="control-row">'+mi("\u7075\u611F","card-inspire")+mi("\u5B58\u5165\u661F\u613F","card-save"," primary")+mi("\u9884\u89C8","card-preview")+"</div>"+zg(),"card-edit"),xt("island-layout").innerHTML=cr("arrangement"),xt("side-palette").innerHTML=Hf("theme","orb"),xt("bottom-tray").innerHTML=["shape","expression","material","camera"].map(D=>'<div class="tray-group" role="group" aria-label="'+Wf[D]+'">'+Hf(D,"tray")+"</div>").join(""),a=document.createElement("input"),a.type="file",a.accept="image/png,image/jpeg,image/webp,image/avif,image/gif",a.multiple=!0,a.hidden=!0,a.id="art-files",h.append(a),a.addEventListener("change",()=>{if(a.files.length){let D=Array.from(a.files);m("image",D)}a.value=""}),h.insertAdjacentHTML("beforeend",'<dialog class="wish-dialog" id="reader-dialog" aria-label="\u8BFB\u795D\u798F"><header><h2 id="reader-title">\u661F\u613F\u5361\u7247</h2>'+mi("\u5173\u95ED","dialog-close")+"</header>"+zg("-reader")+'<footer class="dialog-pagination">'+mi("\u4E0A\u4E00\u5F20","card-prev")+'<span id="reader-position"></span>'+mi("\u4E0B\u4E00\u5F20","card-next")+'</footer></dialog><dialog class="wish-dialog poster-dialog" id="poster-dialog" aria-label="\u6D77\u62A5\u9884\u89C8"><header><h2>\u661F\u613F\u6D77\u62A5</h2>'+mi("\u5173\u95ED","dialog-close")+'</header><img alt="\u5F85\u4FDD\u5B58\u7684\u661F\u613F\u6D77\u62A5" id="poster-image"><footer><button type="button" class="button primary" data-action="poster-download">\u4FDD\u5B58 PNG</button></footer></dialog>');function A(D){D.open||(typeof D.showModal=="function"?D.showModal():D.setAttribute("open",""))}function b(D){D.open&&(typeof D.close=="function"?D.close():D.removeAttribute("open"))}function w(D){f.textContent=D,f.hidden=!1,clearTimeout(r),r=setTimeout(()=>{f.hidden=!0},2800)}function P(D,O=!1){s=D;for(let B of h.querySelectorAll("[data-tab]")){let J=B.dataset.tab===D;B.setAttribute("aria-selected",String(J)),B.tabIndex=J?0:-1,xt("panel-"+B.dataset.tab).hidden=!J,J&&O&&B.focus()}u.querySelector(".studio-body").scrollTop=0}function _(D){u.dataset.open=String(D),d.setAttribute("aria-expanded",String(D)),d.setAttribute("aria-pressed",String(D))}d.addEventListener("click",()=>_(u.dataset.open!=="true"));function S(D){D.classList.remove("is-pulling"),D.offsetWidth,D.classList.add("is-pulling"),setTimeout(()=>D.classList.remove("is-pulling"),360)}x.addEventListener("pointerdown",D=>{D.pointerType==="mouse"&&D.button!==0||g||(g={id:D.pointerId,top:D.clientY,distance:0},x.setPointerCapture?.(D.pointerId),x.dataset.dragging="true")}),x.addEventListener("pointermove",D=>{if(g?.id!==D.pointerId)return;g.distance=Math.max(0,D.clientY-g.top);let O=Math.min(x.clientHeight*.45,g.distance);x.style.setProperty("--pull",O+"px"),x.style.setProperty("--stem-pull",O*.55+"px")});let R=D=>{if(g?.id!==D.pointerId)return;let O=D.type==="pointerup"&&g.distance>=12;g=null,delete x.dataset.dragging,x.style.removeProperty("--pull"),x.style.removeProperty("--stem-pull"),O&&(p=Date.now()+350,S(x),m("lever"))};x.addEventListener("pointerup",R),x.addEventListener("pointercancel",R),document.addEventListener("keydown",D=>{D.key==="Escape"&&u.dataset.open==="true"&&!h.querySelector("dialog[open]")&&(_(!1),d.focus())}),xt("close-panel").addEventListener("click",()=>{_(!1),d.focus()}),h.addEventListener("click",D=>{let O=D.target.closest("button");if(!O||O.disabled)return;if(O.dataset.tab){P(O.dataset.tab);return}if(O.dataset.choice){let J=O.dataset.choice;J==="paper"?e("card",{...i.card,paper:O.dataset.value}):e(J,O.dataset.value);return}let B=O.dataset.action;if(B){if(B==="dialog-close"){b(O.closest("dialog"));return}if(B==="image-open"){a.click();return}if(B==="card-compose"){P("card"),_(!0),xt("panel-card").querySelector("input").focus();return}if(B==="card-preview"){L(i.card,0,1,!0);return}if(B==="poster-download"){if(!l)return;let J=document.createElement("a");J.href=l,J.download="MochiTree-\u661F\u613F\u6D77\u62A5.png",document.body.append(J),J.click(),J.remove();return}if(B==="sound-toggle"){e("sound",!i.sound);return}if(B==="add-one"||B==="add"||B==="add-bulk"){let J=B==="add-bulk"?Math.max(1,Math.min(108,parseInt(xt("bulk-count").value,10)||1)):parseInt(O.dataset.amount,10)||1;m("add",J);return}if(B==="lever"){if(D.detail!==0&&Date.now()<p)return;S(O)}m(B)}}),h.addEventListener("input",D=>{let O=D.target,B=O.dataset.state;if(O.dataset.card){e("card",{...i.card,[O.dataset.card]:O.value});return}B&&e(B,O.type==="checkbox"?O.checked:Number(O.value))}),h.querySelector("[role=tablist]").addEventListener("keydown",D=>{let O=["scene","character","motion","card"],B=O.indexOf(s);if(D.key==="ArrowLeft")B=(B+O.length-1)%O.length;else if(D.key==="ArrowRight")B=(B+1)%O.length;else if(D.key==="Home")B=0;else if(D.key==="End")B=O.length-1;else return;D.preventDefault(),P(O[B],!0)});for(let D of h.querySelectorAll("dialog"))D.addEventListener("click",O=>{if(O.target===D){let B=D.getBoundingClientRect();(O.clientX<B.left||O.clientX>B.right||O.clientY<B.top||O.clientY>B.bottom)&&b(D)}});let y={bounce:"M0 19 Q15 -2 30 19 T60 19 T90 19 T120 19 T150 19 T180 19 T210 19 T240 19",wiggle:"M0 19 C12 3 18 35 30 19 S48 3 60 19 S78 35 90 19 S108 3 120 19 S138 35 150 19 S168 3 180 19 S198 35 210 19 S228 3 240 19",shimmer:"M0 20 L12 16 L24 25 L36 11 L48 22 L60 17 L72 20 L84 28 L96 9 L108 20 L120 16 L132 25 L144 17 L156 29 L168 15 L180 20 L192 14 L204 23 L216 13 L228 19 L240 20"};function v(D){i=D||i;let O=i.card||{};for(let H of h.querySelectorAll("[data-choice]")){let Q=H.dataset.choice,ce=Q==="paper"?{ivory:"custard",rose:"blush",midnight:"night"}[O[Q]]||O[Q]||"custard":i[Q];H.setAttribute("aria-pressed",String(ce===H.dataset.value))}for(let H of h.querySelectorAll("[data-state]")){let Q=H.dataset.state;if(H.type==="checkbox"){H.checked=!!i[Q];continue}Number.isFinite(i[Q])&&(H.value=i[Q],h.querySelector('[data-output="'+Q+'"]').textContent=Math.round(Number(H.value)*100)+"%")}for(let H of h.querySelectorAll("[data-card]")){let Q=O[H.dataset.card]||"";H.value!==Q&&(H.value=Q)}for(let[H,Q]of[["mic",i.mic],["gather",i.gathered],["zen",i.zen],["sound-toggle",i.sound]])for(let ce of h.querySelectorAll('[data-action="'+H+'"]'))ce.setAttribute("aria-pressed",String(!!Q));h.dataset.zen=String(!!i.zen);let B=h.querySelector('[data-action="zen"]');B.textContent=i.zen?"+":"\u2212",B.setAttribute("aria-label",i.zen?"\u663E\u793A\u88C5\u7F6E\u754C\u9762":"\u6298\u53E0\u88C5\u7F6E\u754C\u9762"),B.title=B.getAttribute("aria-label"),xt("stage-count").textContent=i.count??64,Number.isFinite(i.noteCount)&&(xt("notes-badge").textContent=i.noteCount),xt("scene-name").textContent=Gg.shape.find(([H])=>H===i.shape)?.[1]||"\u5723\u8BDE\u6811",xt("hearth").hidden=!i.gathered,xt("hearth-seats").textContent=Math.min(12,Number(i.count??64)),xt("wave-shape").setAttribute("d",y[i.wave]||y.bounce);let J=i.images?.length??i.imageCount??0;xt("image-status").textContent=J>0?"\u5DF2\u8F7D\u5165 "+J+" \u5F20\u573A\u666F\u56FE\uFF1B\u539F\u56FE\u53EA\u5728\u672C\u673A\u5904\u7406\u3002":"\u56FE\u7247\u4EE5\u72EC\u7ACB\u753B\u6846\u5448\u73B0\uFF0C\u4E0D\u4F1A\u66FF\u4EE3 3D \u4EBA\u7269\u3002",Vg(xt("wish-card"),O)}function I(D,O){xt("gesture-monitor").hidden=!D,xt("gesture-status").textContent=O||"";for(let B of h.querySelectorAll('[data-action="camera"]'))B.setAttribute("aria-pressed",String(D))}function L(D={},O=o,B=c,J=!1){o=Number(O)||0,c=Number(B)||0,!J&&c>0&&(xt("notes-badge").textContent=c),xt("reader-title").textContent=J?"\u795D\u798F\u5361\u9884\u89C8":"\u661F\u613F\u5361\u7247",Vg(xt("wish-card-reader"),D),xt("reader-position").textContent=c>1?o+1+" / "+c:"",xt("reader-dialog").querySelector("footer").hidden=J||c<2,A(xt("reader-dialog"))}function V(D){l?.startsWith("blob:")&&URL.revokeObjectURL(l),l=typeof D=="string"?D:URL.createObjectURL(D),xt("poster-image").src=l,A(xt("poster-dialog"))}return v(i),{sync:v,toast:w,camera:I,reader:L,poster:V,openStudio:_}}var j_=t=>Math.min(1,Math.max(0,t)),nT=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function iT(t,e={},n=1){if(!Array.isArray(t)||t.length<21)return null;let[i,r,s,a,o]=[0,4,8,9,17].map(f=>t[f]);if(![i,r,s,a,o].every(f=>f&&Number.isFinite(f.x)&&Number.isFinite(f.y)))return null;let c=(f,m)=>Math.hypot((f.x-m.x)*n,f.y-m.y),l=Math.max(.02,c(i,a),c(t[5]||a,o)),h=c(r,s)/l<(e.pinching?.33:.23),u=nT(i,s),d=e.extensionMode??null;return u>.36?d="expand":u<.19&&(d="fold"),{x:j_(1-s.x),y:j_(s.y),pinching:h,extensionMode:d}}function Q_({video:t,onGesture:e=()=>{},onState:n=()=>{}}={}){let i=null,r=null,s=null,a=0,o=!1,c=!1,l={},h=-1,u=-1/0,d=0,f=null,m=S=>new URL("./gesture/"+S,document.baseURI).href,x=()=>m("hand_landmarker.task"),g=(S,R)=>{R&&e({type:S,x:R.x,y:R.y})},p=()=>{if(s!==null&&cancelAnimationFrame(s),s=null,l.pinching&&g("release",f),l={},f=null,i)for(let S of i.getTracks())S.stop();if(i=null,t&&(t.pause(),t.srcObject=null),r){try{r.close()}catch{}r=null}window.removeEventListener("pagehide",b)};function A(S="\u6444\u50CF\u5934\u5DF2\u5173\u95ED"){a++,o=!1,c=!1,p(),n(!1,S)}function b(){A()}function w(S){if(!o||(s=requestAnimationFrame(w),t.readyState<2||t.currentTime===h||S-u<45))return;h=t.currentTime,u=S;let R;try{let v=r.detectForVideo(t,S);R=iT(v.landmarks?.[0],l,t.videoWidth/t.videoHeight||1)}catch(v){console.warn("Local gesture detection stopped:",v),A("\u624B\u52BF\u8BC6\u522B\u5DF2\u505C\u6B62\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F\u6444\u50CF\u5934\u3002");return}if(!R){d||(d=S),S-d>190&&l.pinching&&(g("release",f),l.pinching=!1),S-d>300&&(f=null);return}d=0;let y=f?{x:f.x*.32+R.x*.68,y:f.y*.32+R.y*.68}:{x:R.x,y:R.y};R.extensionMode&&R.extensionMode!==l.extensionMode&&g(R.extensionMode,y),R.pinching&&!l.pinching?g("pinch",y):!R.pinching&&l.pinching&&(g("release",y),g("open",y)),g("move",y),l=R,f=y}function P(S){switch(S?.name){case"NotAllowedError":case"SecurityError":return"\u672A\u53D6\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u5141\u8BB8\u540E\u91CD\u8BD5\uFF0C\u6216\u7EE7\u7EED\u7528\u624B\u6307\u64CD\u4F5C\u3002";case"NotFoundError":return"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\uFF0C\u89E6\u5C4F\u548C\u9F20\u6807\u4ECD\u53EF\u64CD\u4F5C\u3002";case"NotReadableError":case"AbortError":return"\u6444\u50CF\u5934\u65E0\u6CD5\u542F\u52A8\uFF0C\u53EF\u80FD\u6B63\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528\u3002";default:return"\u624B\u52BF\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u7EE7\u7EED\u7528\u89E6\u5C4F\u64CD\u4F5C\u3002"}}async function _(){if(o||c)return A(),!1;if(!t||!navigator.mediaDevices?.getUserMedia)return n(!1,"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u80FD\u8BBF\u95EE\u6444\u50CF\u5934\uFF1B\u8BF7\u5728\u652F\u6301\u6444\u50CF\u5934\u7684 HTTPS \u9875\u9762\u6216\u6D4F\u89C8\u5668\u6253\u5F00\u3002"),!1;c=!0;let S=++a;n(!1,"\u6B63\u5728\u8BF7\u6C42\u6444\u50CF\u5934\u6743\u9650\u2026"),window.addEventListener("pagehide",b);try{let R=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1});if(S!==a){for(let D of R.getTracks())D.stop();return!1}if(i=R,t.muted=!0,t.autoplay=!0,t.playsInline=!0,t.srcObject=i,await t.play(),S!==a)return!1;n(!1,"\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u624B\u52BF\u6A21\u578B\u2026");let{FilesetResolver:y,HandLandmarker:v}=await Promise.resolve().then(()=>(K_(),$_));if(S!==a)return!1;let I=m(""),L=await y.forVisionTasks(I.replace(/\/$/,""));if(S!==a)return!1;let V=await v.createFromOptions(L,{baseOptions:{modelAssetPath:x(),delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.52,minHandPresenceConfidence:.52,minTrackingConfidence:.48});return S!==a?(V.close(),!1):(r=V,i.getVideoTracks().forEach(D=>{D.addEventListener("ended",()=>{a===S&&A("\u76F8\u673A\u8FDE\u63A5\u5DF2\u7ED3\u675F\u3002")},{once:!0})}),c=!1,o=!0,h=-1,u=-1/0,d=0,n(!0,"\u6444\u50CF\u5934\u5DF2\u5F00\u542F \xB7 \u98DF\u6307\u79FB\u52A8\uFF0C\u634F\u5408\u62D6\u52A8\uFF0C\u5F20\u5F00\u624B\u638C\u5207\u6362\u5F62\u6001"),s=requestAnimationFrame(w),!0)}catch(R){return S!==a||(console.warn("Local camera hand tracking unavailable:",R),A(P(R))),!1}}return{toggle:_,stop:A,get active(){return o}}}var e2=[76,79,83,81,79,76,74,71,72,76,79,76,74,71,69,74,76,79,83,88,83,81,79,76,72,76,79,81,76,74,71,67];function t2({onMic:t,onBreeze:e}){let n,i,r,s,a,o,c=0,l=375,h=0,u=0;function d(){try{if(!n){n=new(window.AudioContext||window.webkitAudioContext),o=n.createGain(),o.gain.value=.55;let A=n.createDynamicsCompressor();o.connect(A).connect(n.destination)}return n.state==="suspended"&&n.resume().catch(()=>{}),n}catch{return null}}function f(A,b=.08,w=.85,P=0){if(!d())return;let _=n.currentTime+P,S=440*2**((A-69)/12);for(let[R,y,v]of[[1,1,w],[2.001,.28,.51],[3.03,.12,.19]]){let I=n.createOscillator(),L=n.createGain();I.type="sine",I.frequency.value=S*R,L.gain.setValueAtTime(1e-4,_),L.gain.exponentialRampToValueAtTime(Math.max(2e-4,b*y),_+.009),L.gain.exponentialRampToValueAtTime(12e-5,_+v),I.connect(L).connect(o),I.start(_),I.stop(_+v+.03)}}function m(A=0,b=!1){performance.now()-h<65&&!b||(h=performance.now(),f([72,74,76,79,81,84][A%6],b?.12:.033),b&&f(91,.064,.7,.09))}function x(A,b=.72){if(clearInterval(i),l=590-b*290,!A)return;d();function w(){let P=c++%e2.length;f(e2[P],.044,.9),P%4===0&&f(48+[0,7,5,7][Math.floor(P/4)%4],.032,1.35,.08)}w(),i=setInterval(w,l)}function g(A=!1){++u,cancelAnimationFrame(a),r?.getTracks().forEach(b=>b.stop()),r=null,s?.disconnect(),s=null,A||t(!1,"")}async function p(){if(r){g();return}let A=++u;if(!navigator.mediaDevices?.getUserMedia||!d())return t(!1,"\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u4F7F\u7528\u9EA6\u514B\u98CE\uFF0C\u8BF7\u5728\u72EC\u7ACB HTTPS \u9875\u9762\u6253\u5F00\u3002");try{let S=function(){w.getByteFrequencyData(P);let R=P.slice(0,32).reduce((y,v)=>y+v,0)/32;R>70&&performance.now()-_>230&&(e(Math.min(1,R/160)),_=performance.now()),a=requestAnimationFrame(S)},b=await navigator.mediaDevices.getUserMedia({audio:!0});if(S!==u){b.getTracks().forEach(R=>R.stop());return}r=b,s=n.createMediaStreamSource(r);let w=n.createAnalyser();w.fftSize=256,s.connect(w);let P=new Uint8Array(w.frequencyBinCount);t(!0,"\u5439\u4E00\u53E3\u6C14\uFF0C\u88C5\u7F6E\u4F1A\u968F\u58F0\u97F3\u6446\u52A8");let _=0;S()}catch(b){A===u&&t(!1,"\u9EA6\u514B\u98CE\u672A\u5F00\u542F\uFF1A"+(b.name==="NotAllowedError"?"\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5141\u8BB8\u6743\u9650\u3002":"\u672A\u627E\u5230\u53EF\u7528\u8BBE\u5907\u3002"))}}return{unlock:d,chime:m,music:x,toggleMic:p,close(){x(!1),g(!0),n?.close().catch(()=>{})}}}var n2=document.querySelector("#app"),rT=document.querySelector("#stage"),sT=t=>t?.matches?.("input,textarea,[contenteditable=true],select"),Rt={...Fg(location.hash)},aT=[{to:"\u4F60",message:"\u613F\u811A\u4E0B\u6709\u8DEF\uFF0C\u773C\u91CC\u6709\u5149\u3002",from:"\u8584\u8377\u613F\u671B\u6811",paper:"custard"},{to:"\u770B\u89C1\u8FD9\u5C01\u4FE1\u7684\u4EBA",message:"\u5FD9\u788C\u65F6\u4E5F\u53EF\u4EE5\u505C\u4E00\u505C\uFF0C\u559D\u53E3\u70ED\u8336\u3002",from:"\u56F4\u7089\u7684\u670B\u53CB",paper:"mint"},{to:"\u591C\u665A",message:"\u628A\u96BE\u8FC7\u7559\u7ED9\u4ECA\u5929\uFF0C\u628A\u661F\u661F\u7559\u7ED9\u660E\u5929\u3002",from:"\u4E00\u76CF\u5C0F\u706F",paper:"night"},{to:"\u8DDF\u6211\u4E00\u8D77\u8BB8\u613F\u5427",message:"\u613F\u597D\u4E8B\u50CF\u96EA\u4E00\u6837\uFF0C\u6084\u6084\u843D\u5230\u4F60\u8EAB\u8FB9\u3002",from:"\u51AC\u65E5\u4FE1\u5DEE",paper:"blush"}],ps=[];try{ps=JSON.parse(localStorage.getItem("mochi-cards-v1")||"[]").map(zs).filter(Boolean).slice(0,20)}catch{}var Qc=0,m0=[],g0=0,s2=!!Rt.card;s2&&(ps=[Rt.card,...ps.filter(t=>JSON.stringify(t)!==JSON.stringify(Rt.card))]);var _R=document.querySelector('[data-action="camera"]'),a2=document.getElementById("gesture-video"),td=()=>[...ps,...aT],yR=document.getElementById("gesture-status"),Kt,kr=[],jt=Hg({state:Rt,onChange:Ai,onAction:nd}),_r=t2({onMic(t,e){Rt.mic=t,jt.sync(),e&&jt.toast(e)},onBreeze:t=>Kt?.wave("shake",t)}),x0=Q_({video:a2,onGesture(t){t.type==="expand"&&Rt.shape==="tree"&&Ai("shape","constellation"),t.type==="fold"&&Rt.shape==="constellation"&&Ai("shape","tree"),Kt?.gesture(t)},onState(t,e){jt.camera(t,e),e&&!t&&jt.toast(e)}});try{Kt=Bg(rT,Rt,{onHit:_r.chime,onPhoto:t=>jt.toast(t<0?"\u5DF2\u53D6\u6D88\u7167\u7247\u805A\u7126":"\u7167\u7247 "+(t+1)),onCard:el,onSeat:t=>{let e=document.querySelector("#hearth-seats");e&&(e.textContent=t)},onLever:()=>nd("lever")}),Kt.setCards(td())}catch(t){console.error(t),n2.dataset.webgl="unavailable";let e=document.createElement("div");e.className="stage-error",e.setAttribute("role","alert"),e.textContent="\u6CA1\u80FD\u542F\u52A8 WebGL\u3002\u8BF7\u5728\u7CFB\u7EDF Chrome\u3001Edge \u6216 Safari \u4E2D\u6253\u5F00\uFF0C\u5E76\u786E\u8BA4\u6D4F\u89C8\u5668\u5141\u8BB8\u786C\u4EF6\u52A0\u901F\u3002",e.style.cssText="position:absolute;left:15%;right:15%;top:45%;z-index:9;padding:1.2rem;text-align:center;background:#20272c;color:#fff",n2.append(e),jt.toast("\u5F53\u524D\u8BBE\u5907\u6CA1\u6709\u53EF\u7528\u7684 3D \u6E32\u67D3\u3002")}s2&&Rt.card&&setTimeout(()=>el(0),430);function Ai(t,e){Rt[t]=e,t==="music"&&_r.music(e,Rt.rhythm),t==="rhythm"&&Rt.music&&_r.music(!0,e),Kt?.update(t),jt.sync(Rt)}var o2=()=>{for(let t of m0)clearTimeout(t);m0=[],g0++};function i2(t,e=!1){if(!Kt)return;if(Rt.count>=108)return Kt.wave("domino"),jt.toast("\u5DF2\u7ECF\u6EE1\u5458\uFF0C\u9001\u4F60\u4E00\u9053\u56DE\u5F39\u6CE2\uFF01");let n=g0;Rt.shape!=="tree"&&Ai("shape","tree"),e&&Kt.doLever();let i=Math.min(108-Rt.count,Math.max(1,Math.floor(Number(t)||1)));for(let s=0;s<i;s++){let a=(e?510:0)+s*130;a?m0.push(setTimeout(()=>{n===g0&&r()},a)):r()}function r(){if(Rt.count>=108)return;let s=Rt.count;Ai("count",s+1),Kt.addAt(s,e),Rt.sound&&_r.chime(s)}}function el(t){let e=td();Qc=(t%e.length+e.length)%e.length,jt.reader(e[Qc],Qc,e.length)}async function oT(t){if(!(t instanceof File)||!/^image\/(png|jpeg|webp|avif|gif)$/i.test(t.type))throw new Error("\u53EA\u80FD\u8F7D\u5165\u5E38\u89C1\u56FE\u7247\u683C\u5F0F");if(t.size>16*1024*1024)throw new Error("\u5355\u5F20\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 16 MB");let e=URL.createObjectURL(t),n=new Image;try{n.src=e,await n.decode();let i=n.naturalWidth,r=n.naturalHeight,s=Math.min(1,960/Math.max(i,r)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i*s)),a.height=Math.max(1,Math.round(r*s)),a.getContext("2d").drawImage(n,0,0,a.width,a.height);let o=new Rs(a);return o.colorSpace=wn,o}finally{URL.revokeObjectURL(e)}}async function cT(t){if(!Kt)return;let e=0,n=0;for(let i of[].concat(t||[]).slice(0,10))try{let r=await oT(i);kr.push(r),kr.length>10&&kr.shift().dispose(),n++}catch{e++}Kt.setPhotos(kr),Ai("imageCount",kr.length),n?(Ai("shape","constellation"),jt.toast("\u5DF2\u5C06 "+n+" \u5F20\u7167\u7247\u6302\u5165\u661F\u5EA7"+(e?"\uFF0C\u90E8\u5206\u56FE\u7247\u672A\u80FD\u8BFB\u53D6":""))):jt.toast("\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u56FE\u7247\uFF08\u652F\u6301 PNG\u3001JPG\u3001WebP\u3001AVIF\u3001GIF\uFF09\u3002")}async function lT(){if(Kt)try{let t=await Kt.snapshot();if(!t)throw Error();let e=await createImageBitmap(t),n=document.createElement("canvas");n.width=900,n.height=1125;let i=n.getContext("2d");i.fillStyle="#071810",i.fillRect(0,0,900,1125);let r=Math.min(900/e.width,900/e.height),s=e.width*r,a=e.height*r;i.drawImage(e,(900-s)/2,104+(910-a)/2,s,a),e.close?.(),i.textAlign="center",i.fillStyle="#ffe4b3",i.font="42px Georgia",i.fillText("MochiTree",450,77),i.font="24px sans-serif",i.fillText("\u8584\u8377\u613F\u671B\u6811 \xB7 "+Rt.count+" \u4E2A\u661F\u613F",450,1080),n.toBlob(o=>o&&jt.poster(o),"image/png")}catch{jt.toast("\u65E0\u6CD5\u751F\u6210\u6D77\u62A5\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}}function hT(){let t=Og(location.href,Rt);navigator.share&&matchMedia("(pointer: coarse)").matches?navigator.share({title:"MochiTree \xB7 \u8584\u8377\u613F\u671B\u6811",url:t}).catch(e=>{e.name!=="AbortError"&&r2(t)}):r2(t)}async function r2(t){try{await navigator.clipboard.writeText(t),jt.toast("\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u8F6C\u53D1")}catch{window.prompt("\u590D\u5236\u8FD9\u4E2A\u94FE\u63A5\u5373\u53EF\u5206\u4EAB\u5F53\u524D\u573A\u666F\uFF1A",t)}}function nd(t,e){switch(t!=="mic"&&t!=="camera"&&t!=="card-inspire"&&_r.unlock(),t){case"add":i2(e);break;case"lever":i2(1,!0);break;case"shake":Kt?.wave("shake",.86);break;case"domino":Kt?.wave("domino");break;case"gather":Ai("gathered",!Rt.gathered);break;case"seat-view":jt.toast(Kt?.seatView()?"\u5DF2\u5207\u6362\u4E3A\u5165\u5EA7\u89C6\u89D2":"\u5DF2\u8FD4\u56DE\u73AF\u7ED5\u89C6\u89D2");break;case"cheers":Kt?.wave("shake",.23),Rt.sound&&_r.chime(2,!0),jt.toast("\u53EE\uFF01\u5E72\u676F");break;case"mic":_r.toggleMic();break;case"camera":a2&&x0.toggle();break;case"zen":Ai("zen",!Rt.zen);break;case"image":cT(e);break;case"image-clear":for(let n of kr)n.dispose();kr=[],Kt?.setPhotos([]),Ai("imageCount",0),jt.toast("\u5DF2\u79FB\u9664\u573A\u666F\u7167\u7247");break;case"card-save":{let n=zs(Rt.card);if(!n||!n.message){jt.toast("\u5148\u5199\u4E0B\u4E00\u53E5\u795D\u798F");break}JSON.stringify(ps[0])!==JSON.stringify(n)&&(ps=[n,...ps].slice(0,18));try{localStorage.setItem("mochi-cards-v1",JSON.stringify(ps))}catch{}Kt?.setCards(td()),Ai("noteCount",td().length),jt.toast("\u661F\u613F\u5361\u5DF2\u6302\u4E0A\uFF0C\u53EF\u4EE5\u5206\u4EAB\u7ED9\u5BF9\u65B9");break}case"card-read":el(0);break;case"card-prev":el(Qc-1);break;case"card-next":el(Qc+1);break;case"card-inspire":{let i=["\u613F\u4F60\u603B\u6709\u4ECE\u5934\u5F00\u59CB\u7684\u52C7\u6C14\uFF0C\u4E5F\u6709\u505C\u4E0B\u4F11\u606F\u7684\u81EA\u7531\u3002","\u4ECA\u5929\u4E5F\u8BF7\u7ED9\u81EA\u5DF1\u7559\u4E00\u70B9\u751C\u3002","\u613F\u6BCF\u4E00\u76CF\u5F52\u5BB6\u7684\u706F\uFF0C\u90FD\u4E3A\u4F60\u4EAE\u7740\u3002","\u613F\u4F60\u6240\u7231\uFF0C\u6070\u597D\u4E5F\u5728\u5411\u4F60\u9760\u8FD1\u3002"].filter(r=>r!==Rt.card?.message);Ai("card",{...Rt.card,message:i[Math.floor(Math.random()*i.length)]});break}case"png":lT();break;case"share":hT();break;case"reset":o2(),x0.stop(),_r.music(!1),Rt.mic&&_r.toggleMic();for(let n of kr)n.dispose();kr=[],Kt?.setPhotos([]),Object.assign(Rt,{...Ac,imageCount:0}),Kt?.reset(),jt.sync(Rt),jt.toast("\u5DF2\u6062\u590D\u5230\u521D\u59CB\u573A\u666F");break}}var uT=["tree","heart","mirror","constellation","orbit"];document.addEventListener("keydown",t=>{if(sT(document.activeElement)||document.querySelector("dialog[open]")||t.altKey||t.ctrlKey||t.metaKey)return;let e=t.key.toLowerCase();e==="w"?(t.preventDefault(),nd("domino")):e===" "&&document.activeElement?.tagName!=="BUTTON"?(t.preventDefault(),nd("lever")):/^[1-5]$/.test(e)&&Ai("shape",uT[+e-1])});window.addEventListener("pagehide",()=>{x0.stop(),_r.close(),o2()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
