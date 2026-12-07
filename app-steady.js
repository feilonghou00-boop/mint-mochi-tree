var g2=Object.defineProperty;var x2=(t,e)=>()=>(t&&(e=t(t=0)),e);var _2=(t,e)=>{for(var n in e)g2(t,n,{get:e[n],enumerable:!0})};var $_={};_2($_,{DrawingUtils:()=>zn,FaceDetector:()=>gi,FaceLandmarker:()=>Gt,FilesetResolver:()=>Gs,GestureRecognizer:()=>Qn,HandLandmarker:()=>ei,HolisticLandmarker:()=>Bt,ImageClassifier:()=>xi,ImageEmbedder:()=>ti,ImageSegmenter:()=>Vn,ImageSegmenterResult:()=>Iu,InteractiveSegmenter:()=>Yi,InteractiveSegmenterResult:()=>Pu,MPImage:()=>_n,MPMask:()=>nn,ObjectDetector:()=>_i,PoseLandmarker:()=>ni,TaskRunner:()=>Ru,VisionTaskRunner:()=>ii});function Bc(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Xa,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Vs(){throw Error("Invalid UTF8")}function Wg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}function jx(t){if(vS)t=(yS||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}function Qx(t){Xa.setTimeout((()=>{throw t}),0)}function qg(){var t=Xa.navigator;return t&&(t=t.userAgent)?t:""}function Lu(t){return Lu[" "](t),t}function MS(t){let e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);let i=new Uint8Array(n),r=0;return(function(s,a){function o(l){for(;c<s.length;){let h=s.charAt(c++),u=Pc[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}t1();let c=0;for(;;){let l=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&l===-1)break;a(l<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,(function(s){i[r++]=s})),r!==n?i.subarray(0,r):i}function t1(){if(!Pc){Pc={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));e1[n]=i;for(let r=0;r<i.length;r++){let s=i[r];Pc[s]===void 0&&(Pc[s]=r)}}}}function TS(t){return wS[t]||""}function i1(t){if(!n1)return MS(t);t=Zg.test(t)?t.replace(Zg,TS):t,t=atob(t);let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function yp(t){return SS&&t!=null&&t instanceof Uint8Array}function $s(){return AS||=new ur(null,qa)}function vp(t){r1(qa);var e=t.g;return(e=e==null||yp(e)?e:typeof e=="string"?i1(e):null)==null?e:t.g=e}function r1(t){if(t!==qa)throw Error("illegal external caller")}function s1(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function ep(t){return s1(t=Error(t),"warning"),t}function Ya(t,e){if(t!=null){var n=ES??={},i=n[t]||0;i>=e||(n[t]=i+1,s1(t=Error(),"incident"),Qx(t))}}function ro(){return typeof BigInt=="function"}function dr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}function Wc(t,e){so||Fe in t||o1(t,a1),t[Fe]|=e}function fn(t,e){so||Fe in t||o1(t,a1),t[Fe]=e}function Xc(t){return Wc(t,34),t}function kc(t){return Wc(t,8192),t}function bi(t,e){return e===void 0?t.h!==Ks&&!!(2&(0|t.v[Fe])):!!(2&e)&&t.h!==Ks}function bp(t,e){if(t!=null){if(typeof t=="string")t=t?new ur(t,qa):$s();else if(t.constructor!==ur)if(yp(t))t=t.length?new ur(new Uint8Array(t),qa):$s();else{if(!e)throw Error();t=void 0}}return t}function c1(t,e,n){let i=128&e?0:-1,r=t.length;var s;(s=!!r)&&(s=(s=t[r-1])!=null&&typeof s=="object"&&s.constructor===Object);let a=r+(s?-1:0);for(e=128&e?1:0;e<a;e++)n(e-i,t[e]);if(s){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}function ao(t){return 128&t?l1:void 0}function Du(t){return t.Na=!0,t}function vi(t){var e=t;if(jg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(DS(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Uu?BigInt(t):t=US(t)?t?"1":"0":jg(t)?t.trim()||"0":String(t)}function Qg(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}function ex(t){let e=t>>>0;Ht=e,rn=(t-e)/4294967296>>>0}function $a(t){if(t<0){ex(-t);let[e,n]=Tp(Ht,rn);Ht=e>>>0,rn=n>>>0}else ex(t)}function Mp(t){let e=zS||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+t,!0),rn=0,Ht=e.getUint32(0,!0)}function ip(t,e){let n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:zc(t,e)}function VS(t,e){return vi(ro()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):zc(t,e))}function Sp(t,e){let n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=ip(t,e))=="number"?n?-t:t:n?"-"+t:t}function h1(t,e){return ro()?vi(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):vi(wp(t,e))}function zc(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else ro()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+tx(n)+tx(t));return n}function tx(t){return t=String(t),"0000000".slice(t.length)+t}function wp(t,e){if(2147483648&e)if(ro())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{let[n,i]=Tp(t,e);t="-"+zc(n,i)}else t=zc(t,e);return t}function Nu(t){if(t.length<16)$a(Number(t));else if(ro())t=BigInt(t),Ht=Number(t&BigInt(4294967295))>>>0,rn=Number(t>>BigInt(32)&BigInt(4294967295));else{let e=+(t[0]==="-");rn=Ht=0;let n=t.length;for(let i=e,r=(n-e)%6+e;r<=n;i=r,r+=6){let s=Number(t.slice(i,r));rn*=1e6,Ht=1e6*Ht+s,Ht>=4294967296&&(rn+=Math.trunc(Ht/4294967296),rn>>>=0,Ht>>>=0)}if(e){let[i,r]=Tp(Ht,rn);Ht=i,rn=r}}}function Tp(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function Zi(t){return Array.prototype.slice.call(t)}function Lc(t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function hr(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Vc(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function u1(t){return t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0}function Yc(t){switch(typeof t){case"bigint":return!0;case"number":return Fu(t);case"string":return WS.test(t);default:return!1}}function oo(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Fu(t)?0|t:void 0}function d1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Fu(t)?t>>>0:void 0}function f1(t){let e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(Nu(t),wp(Ht,rn))}function Ap(t){return t=Ka(t),js(t)||($a(t),t=Sp(Ht,rn)),t}function p1(t){var e=Ka(Number(t));return js(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),f1(t))}function m1(t){var e=Ka(Number(t));return js(e)?vi(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),ro()?vi(qc(64,BigInt(t))):vi(f1(t)))}function g1(t){return js(t)?t=vi(Ap(t)):(t=Ka(t),js(t)?t=String(t):($a(t),t=wp(Ht,rn)),t=vi(t)),t}function XS(t){return t==null?t:typeof t=="bigint"?(np(t)?t=Number(t):(t=qc(64,t),t=np(t)?Number(t):String(t)),t):Yc(t)?typeof t=="number"?Ap(t):p1(t):void 0}function Mu(t){let e=typeof t;return t==null?t:e==="bigint"?vi(qc(64,t)):Yc(t)?e==="string"?m1(t):g1(t):void 0}function x1(t){if(typeof t!="string")throw Error();return t}function Zc(t){if(t!=null&&typeof t!="string")throw Error();return t}function An(t){return t==null||typeof t=="string"?t:void 0}function Ep(t,e,n,i){return t!=null&&t[Za]===Ja?t:Array.isArray(t)?((i=(n=0|t[Fe])|32&i|2&i)!==n&&fn(t,i),new e(t)):(n?2&i?((t=e[Jg])||(Xc((t=new e).v),t=e[Jg]=t),e=t):e=new e:e=void 0,e)}function qS(t,e,n){if(e)e:{if(!Yc(e=t))throw ep("int64");switch(typeof e){case"string":e=m1(e);break e;case"bigint":e=vi(qc(64,e));break e;default:e=g1(e)}}else e=Mu(t);return(t=e)==null?n?HS:void 0:t}function nx(t){return t}function Xf(t){if(2&t.J)throw Error("Cannot mutate an immutable Map")}function $S(t,e,n,i,r,s){return t=Ep(t,i,n,s),r&&(t=Rp(t)),t}function KS(t){return[t,this.get(t)]}function ix(){return jS||=new Nr(Xc([]),void 0,void 0,void 0,YS)}function Ou(t){return yi?t[yi]:void 0}function Su(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}function ew(t,e){e<100||Ya(IS,1)}function Bu(t,e,n,i){let r=i!==void 0;i=!!i;var s,a=yi;!r&&so&&a&&(s=t[a])&&Su(s,ew),a=[];var o=t.length;let c;s=4294967295;let l=!1,h=!!(64&e),u=h?128&e?0:-1:void 0;1&e||(c=o&&t[o-1],c!=null&&typeof c=="object"&&c.constructor===Object?s=--o:c=void 0,!h||128&e||r||(l=!0,s=s-u+u)),e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(h&&d>=s){let m=d-u;(e??={})[m]=f}else a[d]=f}if(c)for(let f in c){if((o=c[f])==null||(o=n(o,i))==null)continue;let m;d=+f,h&&!Number.isNaN(d)&&(m=d+u)<s?a[m]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[s]=e),r&&yi&&(t=Ou(t))&&t instanceof rp&&(a[yi]=(function(f){let m=new rp;return Su(f,((x,g,p)=>{m[g]=Zi(p)})),m.da=f.da,m})(t)),a}function tw(t){return t[0]=Gc(t[0]),t[1]=Gc(t[1]),t}function Gc(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return np(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Fe];return t.length===0&&1&e?void 0:Bu(t,e,Gc)}if(t!=null&&t[Za]===Ja)return _1(t);if(t instanceof ur){if((e=t.g)==null)t="";else if(typeof e=="string")t=e;else{if(n1){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),t1(),n=e1[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let l=0,h=0;for(;l<e.length-2;l+=3){var s=e[l],a=e[l+1],o=e[l+2],c=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=c+s+a+o}switch(c=0,o=r,e.length-l){case 2:o=n[(15&(c=e[l+1]))<<2]||r;case 1:e=e[l],i[h]=n[e>>2]+n[(3&e)<<4|c>>4]+o+r}e=i.join("")}t=t.g=e}return t}return t instanceof Nr?t=t.size!==0?t.V(tw):void 0:void 0}return t}function _1(t){return Bu(t=t.v,0|t[Fe],Gc)}function Xs(t,e){return y1(t,e[0],e[1])}function y1(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Fe],Xg&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(Xg)throw Error("carr");Ya(PS,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&fn(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let c=n[a];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in c)(s=+o)<a&&(n[s+e]=c[o],delete c[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return fn(t,64|r|i),t}function rw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Fe];return t.length===0&&1&n?void 0:rx(t,n,e)}if(t!=null&&t[Za]===Ja)return sx(t);if(t instanceof Nr){if(2&(e=t.J))return t;if(!t.size)return;if(n=Xc(t.V()),t.K)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:r!=null&&r[Za]===Ja?sx(r):Array.isArray(r)?rx(r,0|r[Fe],!!(32&e)):void 0,i[1]=r}return n}return t instanceof ur?t:void 0}function rx(t,e,n){return 2&e||(!n||4096&e||16&e?t=co(t,e,!1,n&&!(16&e)):(Wc(t,34),4&e&&Object.freeze(t))),t}function Cp(t,e,n){return t=new t.constructor(e),n&&(t.h=Ks),t.m=Ks,t}function sx(t){let e=t.v,n=0|e[Fe];return bi(t,n)?t:Ip(t,e,n)?Cp(t,e):co(e,n)}function co(t,e,n,i){return i??=!!(34&e),t=Bu(t,e,rw,i),i=32,n&&(i|=2),fn(t,e=16769217&e|i),t}function Rp(t){let e=t.v,n=0|e[Fe];return bi(t,n)?Ip(t,e,n)?Cp(t,e,!0):new t.constructor(co(e,n,!1)):t}function lo(t){if(t.h!==Ks)return!1;var e=t.v;return Wc(e=co(e,0|e[Fe]),2048),t.v=e,t.h=void 0,t.m=void 0,!0}function ho(t){if(!lo(t)&&bi(t,0|t.v[Fe]))throw Error()}function ea(t,e){e===void 0&&(e=0|t[Fe]),32&e&&!(4096&e)&&fn(t,4096|e)}function Ip(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(fn(e,2|n),t.h=Ks,!0)}function kt(t,e,n,i,r){if((e=Fr(t.v,e,n,r))!==null||i&&t.m!==Ks)return e}function Fr(t,e,n,i){if(e===-1)return null;let r=e+(n?0:-1),s=t.length-1,a,o;if(!(s<1+(n?0:-1))){if(r>=s)if(a=t[s],a!=null&&typeof a=="object"&&a.constructor===Object)n=a[e],o=!0;else{if(r!==s)return;n=a}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function Lt(t,e,n,i){ho(t),un(t=t.v,0|t[Fe],e,n,i)}function un(t,e,n,i,r){let s=n+(r?0:-1);var a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Fe])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function Hs(){return LS===void 0?2:4}function Ws(t,e,n,i,r){let s=t.v,a=0|s[Fe];i=bi(t,a)?1:i,r=!!r||i===3,i===2&&lo(t)&&(s=t.v,a=0|s[Fe]);let o=(t=Pp(s,e))===Qs?7:0|t[Fe],c=Lp(o,a);var l=!(4&c);if(l){4&c&&(t=Zi(t),o=0,c=Ys(c,a),a=un(s,a,e,t));let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&(4|c),c=n&=-1025,c&=-4097}return c!==o&&(fn(t,c),2&c&&Object.freeze(t)),v1(t,c,s,a,e,i,l,r)}function v1(t,e,n,i,r,s,a,o){let c=e;return s===1||s===4&&(2&e||!(16&e)&&32&i)?qs(e)||((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==c&&fn(t,e),Object.freeze(t)):(s===2&&qs(e)&&(t=Zi(t),c=0,e=Ys(e,i),i=un(n,i,r,t)),qs(e)||(o||(e|=16),e!==c&&fn(t,e))),2&e||!(4096&e||16&e)||ea(n,i),t}function Pp(t,e,n){return t=Fr(t,e,n),Array.isArray(t)?t:Qs}function Lp(t,e){return 2&e&&(t|=2),1|t}function qs(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function b1(t){return bp(t,!0)}function M1(t){t=Zi(t);for(let e=0;e<t.length;e++){let n=t[e]=Zi(t[e]);Array.isArray(n[1])&&(n[1]=Xc(n[1]))}return kc(t)}function cs(t,e,n,i){ho(t),un(t=t.v,0|t[Fe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function uo(t,e,n){if(2&e)throw Error();let i=ao(e),r=Pp(t,n,i),s=r===Qs?7:0|r[Fe],a=Lp(s,e);return(2&a||qs(a)||16&a)&&(a===s||qs(a)||fn(r,a),r=Zi(r),s=0,a=Ys(a,e),un(t,e,n,r,i)),a&=-13,a!==s&&fn(r,a),r}function qf(t,e){var n=p_;return Up(Dp(t=t.v),t,void 0,n)===e?e:-1}function Dp(t){if(so)return t[Cc]??(t[Cc]=new Map);if(Cc in t)return t[Cc];let e=new Map;return Object.defineProperty(t,Cc,{value:e}),e}function S1(t,e,n,i,r){let s=Dp(t),a=Up(s,t,e,n,r);return a!==i&&(a&&(e=un(t,e,a,void 0,r)),s.set(n,i)),e}function Up(t,e,n,i,r){let s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];Fr(e,o,r)!=null&&(s!==0&&(n=un(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function Np(t,e,n){let i=0|t[Fe],r=ao(i),s=Fr(t,n,r),a;if(s!=null&&s[Za]===Ja){if(!bi(s))return lo(s),s.v;a=s.v}else Array.isArray(s)&&(a=s);if(a){let o=0|a[Fe];2&o&&(a=co(a,o))}return a=Xs(a,e),a!==s&&un(t,i,n,a,r),a}function w1(t,e,n,i,r){let s=!1;if((i=Fr(t,i,r,(a=>{let o=Ep(a,n,!1,e);return s=o!==a&&o!=null,o})))!=null)return s&&!bi(i)&&ea(t,e),i}function wt(t,e,n,i){let r=t.v,s=0|r[Fe];if((e=w1(r,s,e,n,i))==null)return e;if(s=0|r[Fe],!bi(t,s)){let a=Rp(e);a!==e&&(lo(t)&&(r=t.v,s=0|r[Fe]),s=un(r,s,n,e=a,i),ea(r,s))}return e}function T1(t,e,n,i,r,s,a,o){var c=bi(t,n);s=c?1:s,a=!!a||s===3,c=o&&!c,(s===2||c)&&lo(t)&&(n=0|(e=t.v)[Fe]);var l=(t=Pp(e,r))===Qs?7:0|t[Fe],h=Lp(l,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let m=!f,x=!0,g=0,p=0;for(;g<u.length;g++){let A=Ep(u[g],i,!1,d);if(A instanceof i){if(!f){let b=bi(A);m&&=!b,x&&=b}u[p++]=A}}p<g&&(u.length=p),h|=4,h=x?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==l&&(fn(t,h),2&h&&Object.freeze(t)),c&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(qs(h)&&(t=Zi(t),h=Ys(h,n),n=un(e,n,r,t)),i=t,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=Rp(u))&&(i[l]=h);c|=8,fn(t,h=c=i.length?4096|c:-4097&c)}return v1(t,h,e,n,r,s,o,a)}function Or(t,e,n){let i=t.v;return T1(t,i,0|i[Fe],e,n,Hs(),!1,!0)}function A1(t){return t==null&&(t=void 0),t}function Je(t,e,n,i,r){return Lt(t,n,i=A1(i),r),i&&!bi(i)&&ea(t.v),t}function Nc(t,e,n,i){e:{var r=i=A1(i);ho(t);let s=t.v,a=0|s[Fe];if(r==null){let o=Dp(s);if(Up(o,s,a,n)!==e)break e;o.set(n,0)}else a=S1(s,a,n,e);un(s,a,e,r)}i&&!bi(i)&&ea(t.v)}function Ys(t,e){return-273&(2&e?2|t:-3&t)}function Fp(t,e,n,i){var r=i;ho(t),t=T1(t,i=t.v,0|i[Fe],n,e,2,!0),r=r??new n,t.push(r),e=n=t===Qs?7:0|t[Fe],(r=bi(r))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&fn(t,n),r||ea(i)}function Di(t,e,n){return oo(kt(t,e,void 0,n))}function E1(t){return(_p?kt(t,2,void 0,void 0,Mu):Mu(kt(t,2)))??sw}function Jt(t,e){return kt(t,e,void 0,void 0,hr)??0}function Br(t,e,n){if(n!=null){if(typeof n!="number"||!Fu(n))throw ep("int32");n|=0}Lt(t,e,n)}function Ve(t,e,n){Lt(t,e,Lc(n))}function Mi(t,e,n){cs(t,e,Zc(n),"")}function wu(t,e,n){{ho(t);let a=t.v,o=0|a[Fe];if(n==null)un(a,o,e);else{var i=t=n===Qs?7:0|n[Fe],r=qs(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=Zi(n),i=0,t=Ys(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??(_p?1024:0),r=0;r<n.length;r++){let c=n[r],l=x1(c);Object.is(c,l)||(s&&(n=Zi(n),i=0,t=Ys(t,o),s=!1),n[r]=l)}t!==i&&(s&&(n=Zi(n),t=Ys(t,o)),fn(n,t)),un(a,o,e,n)}}}function ku(t,e,n){ho(t),Ws(t,e,An,2,!0).push(x1(n))}function Op(t,e){if(typeof t=="string")return new za(i1(t),e);if(Array.isArray(t))return new za(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new za(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new za(t,!1);if(t.constructor===ur)return e=vp(t)||new Uint8Array(0),new za(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new za(t,!1);throw Error()}function ja(t,e){let n,i=0,r=0,s=0,a=t.h,o=t.g;do n=a[o++],i|=(127&n)<<s,s+=7;while(s<32&&128&n);if(s>32)for(r|=(127&n)>>4,s=3;s<32&&128&n;s+=7)n=a[o++],r|=(127&n)<<s;if(Zs(t,o),!(128&n))return e(i>>>0,r>>>0);throw Error()}function Bp(t){let e=0,n=t.g,i=n+10,r=t.h;for(;n<i;){let s=r[n++];if(e|=s,(128&s)==0)return Zs(t,n),!!(127&e)}throw Error()}function hs(t){let e=t.h,n=t.g,i=e[n++],r=127&i;if(128&i&&(i=e[n++],r|=(127&i)<<7,128&i&&(i=e[n++],r|=(127&i)<<14,128&i&&(i=e[n++],r|=(127&i)<<21,128&i&&(i=e[n++],r|=i<<28,128&i&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return Zs(t,n),r}function kr(t){return hs(t)>>>0}function Tu(t){var e=t.h;let n=t.g;var i=e[n],r=e[n+1];let s=e[n+2];return e=e[n+3],Zs(t,t.g+4),t=2*((r=(i<<0|r<<8|s<<16|e<<24)>>>0)>>31)+1,i=r>>>23&255,r&=8388607,i==255?r?NaN:t*(1/0):i==0?1401298464324817e-60*t*r:t*Math.pow(2,i-150)*(r+8388608)}function aw(t){return hs(t)}function Zs(t,e){if(t.g=e,e>t.l)throw Error()}function C1(t,e){if(e<0)throw Error();let n=t.g;if((e=n+e)>t.l)throw Error();return t.g=e,n}function R1(t,e){if(e==0)return $s();var n=C1(t,e);return t.Y&&t.j?n=t.h.subarray(n,n+e):(t=t.h,n=n===(e=n+e)?new Uint8Array(0):kS?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?$s():new ur(n,qa)}function I1(t,e,n,i){if(Au.length){let r=Au.pop();return r.o(i),r.g.init(t,e,n,i),r}return new ow(t,e,n,i)}function P1(t){t.g.clear(),t.l=-1,t.h=-1,Au.length<100&&Au.push(t)}function L1(t){var e=t.g;if(e.g==e.l)return!1;t.m=t.g.g;var n=kr(t.g);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.h=n,!0}function xu(t){switch(t.h){case 0:t.h!=0?xu(t):Bp(t.g);break;case 1:Zs(t=t.g,t.g+8);break;case 2:if(t.h!=2)xu(t);else{var e=kr(t.g);Zs(t=t.g,t.g+e)}break;case 5:Zs(t=t.g,t.g+4);break;case 3:for(e=t.l;;){if(!L1(t))throw Error();if(t.h==4){if(t.l!=e)throw Error();break}xu(t)}break;default:throw Error()}}function Jc(t,e,n){let i=t.g.l;var r=kr(t.g);let s=(r=t.g.g+r)-i;if(s<=0&&(t.g.l=r,n(e,t,void 0,void 0,void 0),s=r-t.g.g),s)throw Error();return t.g.g=r,t.g.l=i,e}function kp(t){var e=kr(t.g),n=C1(t=t.g,e);if(t=t.h,_S){var i,r=t;(i=Wf)||(i=Wf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(fu===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),fu=!0}catch{fu=!1}}throw!fu&&(Wf=void 0),o}}else{e=(s=n)+e,n=[];let o,c=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?Vs():(o=t[s++],a<194||(192&o)!=128?(s--,Vs()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?Vs():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,Vs()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?Vs():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,Vs()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Vs(),n.length>=8192&&(c=Wg(c,n),n.length=0)}s=Wg(c,n)}return s}function D1(t){let e=kr(t.g);return R1(t.g,e)}function zu(t,e,n){var i=kr(t.g);for(i=t.g.g+i;t.g.g<i;)n.push(e(t.g))}function ox(t){return t?/^\d+$/.test(t)?(Nu(t),new sp(Ht,rn)):null:cw||=new sp(0,0)}function cx(t){return t?/^-?\d+$/.test(t)?(Nu(t),new ap(Ht,rn)):null:lw||=new ap(0,0)}function Ha(t,e,n){for(;n>0||e>127;)t.g.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.g.push(e)}function fo(t,e){for(;e>127;)t.g.push(127&e|128),e>>>=7;t.g.push(e)}function Vu(t,e){if(e>=0)fo(t,e);else{for(let n=0;n<9;n++)t.g.push(127&e|128),e>>=7;t.g.push(1)}}function zp(t){var e=Ht;t.g.push(e>>>0&255),t.g.push(e>>>8&255),t.g.push(e>>>16&255),t.g.push(e>>>24&255)}function Qa(t,e){e.length!==0&&(t.l.push(e),t.h+=e.length)}function Ui(t,e,n){fo(t.g,8*e+n)}function Vp(t,e){return Ui(t,e,2),e=t.g.end(),Qa(t,e),e.push(t.h),e}function Gp(t,e){var n=e.pop();for(n=t.h+t.g.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.h++;e.push(n),t.h++}function Gu(t,e,n){Ui(t,e,2),fo(t.g,n.length),Qa(t,t.g.end()),Qa(t,n)}function Eu(t,e,n,i){n!=null&&(e=Vp(t,e),i(n,t),Gp(t,e))}function fr(){let t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}function pr(t,e,n){var i=t.v;yi&&yi in i&&(i=i[yi])&&delete i[e.g],e.h?e.j(t,e.h,e.g,n,e.l):e.j(t,e.g,n,e.l)}function Wu(t,e){return new po(t,e,Hp)}function k1(t,e,n,i,r){Eu(t,n,H1(e,i),r)}function ta(t,e,n,i){var r=i[t];if(r)return r;(r={}).qa=i,r.T=(function(u){switch(typeof u){case"boolean":return nw||=[0,void 0,!0];case"number":return u>0?void 0:u===0?iw||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1];let a=1;s&&s.constructor===Object&&(r.ba=s,typeof(s=i[++a])=="function"&&(r.ma=!0,z1??=s,V1??=i[a+1],s=i[a+=2]));let o={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var c=0;c<s.length;c++)o[s[c]]=s;s=i[++a]}for(c=1;s!==void 0;){let u;typeof s=="number"&&(c+=s,s=i[++a]);var l=void 0;if(s instanceof po?u=s:(u=uw,a--),u?.l){s=i[++a],l=i;var h=a;typeof s=="function"&&(s=s(),l[h]=s),l=s}for(h=c+1,typeof(s=i[++a])=="number"&&s<0&&(h-=s,s=i[++a]);c<h;c++){let d=o[c];l?n(r,c,u,l,d):e(r,c,u,d)}}return i[t]=r}function G1(t){return Array.isArray(t)?t[0]instanceof po?t:[dw,t]:[t,void 0]}function H1(t,e){return t instanceof Oe?t.v:Array.isArray(t)?Xs(t,e):void 0}function qp(t,e,n,i){let r=n.g;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function Yp(t,e,n,i,r){let s=n.g,a,o;t[e]=(c,l,h)=>s(c,l,h,o||=ta(qu,qp,Yp,i).T,a||=Zp(i),r)}function Zp(t){let e=t[op];if(e!=null)return e;let n=ta(qu,qp,Yp,t);return e=n.ma?(i,r)=>z1(i,r,n):(i,r)=>{for(;L1(r)&&r.h!=4;){var s=r.l,a=n[s];if(a==null){var o=n.ba;o&&(o=o[s])&&(o=pw(o))!=null&&(a=n[s]=o)}if(a==null||!a(r,i,s)){if(a=(o=r).m,xu(o),o.ha)var c=void 0;else c=o.g.g-a,o.g.g=a,c=R1(o.g,c);a=void 0,o=i,c&&((a=o[yi]??(o[yi]=new rp))[s]??(a[s]=[])).push(c)}}return(i=Ou(i))&&(i.da=n.qa[hx]),!0},t[op]=e,t[hx]=fw.bind(t),e}function fw(t,e,n,i){var r=this[qu];let s=this[op],a=Xs(void 0,r.T),o=Ou(t);if(o){var c=!1,l=r.ba;if(l){if(r=(h,u,d)=>{if(d.length!==0)if(l[u])for(let f of d){h=I1(f);try{c=!0,s(a,h)}finally{P1(h)}}else i?.(t,u,d)},e==null)Su(o,r);else if(o!=null){let h=o[e];h&&r(o,e,h)}if(c){let h=0|t[Fe];if(2&h&&2048&h&&!n?.Ka)throw Error();let u=ao(h),d=(f,m)=>{if(Fr(t,f,u)!=null){if(n?.Qa===1)return;throw Error()}m!=null&&(h=un(t,h,f,m,u)),delete o[f]};e==null?c1(a,0|a[Fe],((f,m)=>{d(f,m)})):d(e,Fr(a,e,u))}}}}function pw(t){let e=(t=G1(t))[0].g;if(t=t[1]){let n=Zp(t),i=ta(qu,qp,Yp,t).T;return(r,s,a)=>e(r,s,a,i,n)}return e}function Yu(t,e,n){t[e]=n.h}function Zu(t,e,n,i){let r,s,a=n.h;t[e]=(o,c,l)=>a(o,c,l,s||=ta(Xu,Yu,Zu,i).T,r||=W1(i))}function W1(t){let e=t[lx];if(!e){let n=ta(Xu,Yu,Zu,t);e=(i,r)=>X1(i,r,n),t[lx]=e}return e}function X1(t,e,n){c1(t,0|t[Fe],((i,r)=>{if(r!=null){var s=(function(a,o){var c=a[o];if(c)return c;if((c=a.ba)&&(c=c[o])){var l=(c=G1(c))[0].h;if(c=c[1]){let h=W1(c),u=ta(Xu,Yu,Zu,c).T;c=a.ma?V1(u,h):(d,f,m)=>l(d,f,m,u,h)}else c=l;return a[o]=c}})(n,i);s?s(e,r,i):i<500||Ya(tp,3)}})),(t=Ou(t))&&Su(t,((i,r,s)=>{for(Qa(e,e.g.end()),i=0;i<s.length;i++)Qa(e,vp(s[i])||new Uint8Array(0))}))}function mo(t,e){if(Array.isArray(e)){var n=0|e[Fe];if(4&n)return e;for(var i=0,r=0;i<e.length;i++){let s=t(e[i]);s!=null&&(e[r++]=s)}return r<i&&(e.length=r),(t=-1537&(5|n))!==n&&fn(e,t),2&t&&Object.freeze(e),e}}function Hn(t,e,n){return new po(t,e,n)}function go(t,e,n){return new po(t,e,n)}function bn(t,e,n){un(t,0|t[Fe],e,n,ao(0|t[Fe]))}function q1(t,e,n){(e=hr(e))!=null&&(Ui(t,n,5),t=t.g,Mp(e),zp(t))}function Y1(t,e,n){if(e=(function(i){if(i==null)return i;let r=typeof i;if(r==="bigint")return String(qc(64,i));if(Yc(i)){if(r==="string")return p1(i);if(r==="number")return Ap(i)}})(e),e!=null&&(typeof e=="string"&&cx(e),e!=null))switch(Ui(t,n,0),typeof e){case"number":t=t.g,$a(e),Ha(t,Ht,rn);break;case"bigint":n=BigInt.asUintN(64,e),n=new ap(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Ha(t.g,n.h,n.g);break;default:n=cx(e),Ha(t.g,n.h,n.g)}}function Z1(t,e,n){(e=oo(e))!=null&&e!=null&&(Ui(t,n,0),Vu(t.g,e))}function J1(t,e,n){(e=u1(e))!=null&&(Ui(t,n,0),t.g.g.push(e?1:0))}function $1(t,e,n){(e=An(e))!=null&&Gu(t,n,jx(e))}function K1(t,e,n,i,r){Eu(t,n,H1(e,i),r)}function j1(t,e,n){(e=e==null||typeof e=="string"||e instanceof ur?e:void 0)!=null&&Gu(t,n,Op(e,!0).buffer)}function Q1(t,e,n){return(t.h===5||t.h===2)&&(e=uo(e,0|e[Fe],n),t.h==2?zu(t,Tu,e):e.push(Tu(t.g)),!0)}function mr(t,e){return new cp(t,e)}function fs(t,e){return(n,i)=>{{let s={ea:!0};i&&Object.assign(s,i),n=I1(n,void 0,void 0,s);try{let a=new t,o=a.v;Zp(e)(o,n);var r=a}finally{P1(n)}}return r}}function Ju(t){return function(){let e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let a=this.g;return this.g=[],a}}}};X1(this.v,e,ta(Xu,Yu,Zu,t)),Qa(e,e.g.end());let n=new Uint8Array(e.h),i=e.l,r=i.length,s=0;for(let a=0;a<r;a++){let o=i[a];n.set(o,s),s+=o.length}return e.l=[n],n}}function px(t){var e;return Zf===void 0&&(Zf=(function(){let n=null;if(!fx)return n;try{let i=r=>r;n=fx.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Zf)?e.createScriptURL(t):t,new class{constructor(n){this.g=n}toString(){return this.g+""}}(t)}function Mw(t,...e){if(e.length===0)return px(t[0]);let n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return px(n)}function zt(t,e){ku(t,3,e)}function gt(t,e){ku(t,4,e)}function Ni(t,e){Fp(t,1,ri,e)}function Wt(t,e){ku(t,10,e)}function At(t,e){ku(t,15,e)}function dp(t,e){return e=e?e.clone():new $p,t.displayNamesLocale!==void 0?Lt(e,1,Zc(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Lt(e,1),t.maxResults!==void 0?Br(e,2,t.maxResults):"maxResults"in t&&Lt(e,2),t.scoreThreshold!==void 0?Ve(e,3,t.scoreThreshold):"scoreThreshold"in t&&Lt(e,3),t.categoryAllowlist!==void 0?wu(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Lt(e,4),t.categoryDenylist!==void 0?wu(e,5,t.categoryDenylist):"categoryDenylist"in t&&Lt(e,5),e}function N_(t){let e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function i0(t,e=-1,n=""){return{categories:t.map((i=>({index:Di(i,1)??0??-1,score:Jt(i,2)??0,categoryName:An(kt(i,3))??""??"",displayName:An(kt(i,4))??""??""}))),headIndex:e,headName:n}}function Jw(t){let e={classifications:Or(t,Iw,1).map((n=>i0(wt(n,c_,4)?.g()??[],Di(n,2)??0,An(kt(n,3))??"")))};return(function(n){return XS(_p?kt(n,2,void 0,void 0,Mu):kt(n,2))})(t)!=null&&(e.timestampMs=N_(E1(t))),e}function F_(t){var e=Ws(t,3,hr,Hs()),n=Ws(t,2,oo,Hs()),i=Ws(t,1,An,Hs()),r=Ws(t,9,An,Hs());let s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=wt(t,Jf,4)?.l())&&(s.boundingBox={originX:Di(e,1,as)??0,originY:Di(e,2,as)??0,width:Di(e,3,as)??0,height:Di(e,4,as)??0,angle:0}),wt(t,Jf,4)?.g().length)for(let a of wt(t,Jf,4).g())s.keypoints.push({x:kt(a,1,void 0,as,hr)??0,y:kt(a,2,void 0,as,hr)??0,score:kt(a,4,void 0,as,hr)??0,label:An(kt(a,3,void 0,as))??""});return s}function ju(t){let e=[];for(let n of Or(t,d_,1))e.push({x:Jt(n,1)??0,y:Jt(n,2)??0,z:Jt(n,3)??0,visibility:Jt(n,4)??0});return e}function Oc(t){let e=[];for(let n of Or(t,u_,1))e.push({x:Jt(n,1)??0,y:Jt(n,2)??0,z:Jt(n,3)??0,visibility:Jt(n,4)??0});return e}function Tx(t){return Array.from(t,(e=>e>127?e-256:e))}function Ax(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);let n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}async function O_(){if(pu===void 0)try{await WebAssembly.instantiate($w),pu=!0}catch{pu=!1}return pu}async function Rc(t,e=Mw``){let n=await O_()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`}}function B_(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function Ex(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise(((n,i)=>{e.addEventListener("load",(()=>{n()}),!1),e.addEventListener("error",(r=>{i(r)}),!1),document.body.appendChild(e)}))}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;await self.import(t.toString())}}function k_(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Be(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.i.stringToNewUTF8(e)),t.i._free(e)}function Cx(t,e,n){if(!t.i.canvas)throw Error("No OpenGL canvas configured.");if(n?t.i._bindTextureToStream(n):t.i._bindTextureToCanvas(),!(n=t.i.canvas.getContext("webgl2")||t.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,r]=k_(e);return!t.l||i===t.i.canvas.width&&r===t.i.canvas.height||(t.i.canvas.width=i,t.i.canvas.height=r),[i,r]}function Rx(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.i.stringToNewUTF8(e[r]);e=t.i._malloc(4*i.length),t.i.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.i._free(r);t.i._free(e)}function cr(t,e,n){t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=n}function os(t,e,n){let i=[];t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}async function Kw(t,e,n,i){return t=await(async(r,s,a,o,c)=>{if(s&&await Ex(s),!self.ModuleFactory||a&&(await Ex(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((s=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new r(c,o)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),await t.o(i),t}function Kf(t,e){let n=wt(t.baseOptions,Cu,1)||new Cu;typeof e=="string"?(Lt(n,2,Zc(e)),Lt(n,1)):e instanceof Uint8Array&&(Lt(n,1,bp(e,!1)),Lt(n,2)),Je(t.baseOptions,0,1,n)}function Ix(t){try{let e=t.H.length;if(e===1)throw Error(t.H[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.H.map((n=>n.message)).join(", "))}finally{t.H=[]}}function Le(t,e){t.C=Math.max(t.C,e)}function Qu(t,e){t.B=new ri,Mi(t.B,2,"PassThroughCalculator"),zt(t.B,"free_memory"),gt(t.B,"free_memory_unused_out"),Wt(e,"free_memory"),Ni(e,t.B)}function eo(t,e){zt(t.B,e),gt(t.B,e+"_unused_out")}function ed(t){t.g.addBoolToStream(!0,"free_memory",t.C)}function Gn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}function Px(t,e,n){let i=t.g;if(n=Gn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.h,n),n}function Lx(t,e){let n=t.g,i=Gn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let r=Gn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.O),n.vertexAttribPointer(t.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let s=Gn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new fp(n,i,r,s)}function r0(t,e){if(t.g){if(e!==t.g)throw Error("Cannot change GL context once initialized")}else t.g=e}function jc(t,e,n,i){return r0(t,e),t.h||(t.m(),t.D()),n?(t.u||(t.u=Lx(t,!0)),n=t.u):(t.A||(t.A=Lx(t,!1)),n=t.A),e.useProgram(t.h),n.bind(),t.l(),t=i(),n.g.bindVertexArray(null),t}function ds(t,e,n){return r0(t,e),t=Gn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function td(t,e,n){r0(t,e),t.B||(t.B=Gn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function s0(t){t.g?.bindFramebuffer(t.g.FRAMEBUFFER,null)}function Ur(t,e){switch(e){case 0:return t.g.find((n=>n instanceof Uint8Array));case 1:return t.g.find((n=>n instanceof Float32Array));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function pp(t){var e=Ur(t,1);if(!e){if(e=Ur(t,0))e=new Float32Array(e).map((i=>i/255));else{e=new Float32Array(t.width*t.height);let i=to(t);var n=a0(t);if(td(n,i,z_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.g.push(e)}return e}function z_(t){let e=Ur(t,2);if(!e){let n=to(t);e=G_(t);let i=pp(t),r=V_(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),mp(t)}return e}function to(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Gn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function V_(t){if(t=to(t),!mu)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))mu=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");mu=t.R16F}return mu}function a0(t){return t.l||(t.l=new xo),t.l}function G_(t){let e=to(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=Ur(t,2);return n||(n=ds(a0(t),e,t.m?e.LINEAR:e.NEAREST),t.g.push(n),t.j=!0),e.bindTexture(e.TEXTURE_2D,n),n}function mp(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}function jf(t){return{...eT,fillColor:(t=t||{}).color,...t}}function Dr(t,e){return t instanceof Function?t(e):t}function Ux(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Ic(t){if(!t.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.l}function Hc(t){if(!t.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.j}function Nx(t,e,n){if(e.R())n(e.N());else{let i=e.ka()?e.ia():e.ja();t.m=t.m??new xo;let r=Hc(t);n((t=new nn([i],e.m,!1,r.canvas,t.m,e.width,e.height)).N()),t.close()}}function Fx(t,e,n,i){let r=(function(o){return o.g||(o.g=new jw),o.g})(t),s=Hc(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;jc(r,s,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.C),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.I&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[g,p]of f){f=g;let A=p;var x=m.next();if(x.done)return!1;let[b,w]=x.value;if(x=w,f!==b||A[0]!==x[0]||A[1]!==x[1]||A[2]!==x[2]||A[3]!==x[3])return!1}return!!m.next().done})(c.I,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.I=u;let f=Array(1024).fill(0);u.forEach(((m,x)=>{if(m.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=m[0],f[4*x+1]=m[1],f[4*x+2]=m[2],f[4*x+3]=m[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(r,e,a,i),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4);let o=r.g;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)}))}function Ox(t,e,n,i){let r=Hc(t),s=(function(c){return c.h||(c.h=new Qw),c.h})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;jc(s,r,!0,(()=>{var c=s.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,e),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,s.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,s.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),r.bindTexture(r.TEXTURE_2D,null),(c=s.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}function lr(t,e){switch(e){case 0:return t.g.find((n=>n instanceof ImageData));case 1:return t.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function H_(t){var e=lr(t,0);if(!e){e=no(t);let n=nd(t),i=new Uint8Array(t.width*t.height*4);td(n,e,yu(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),s0(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.g.push(e)}return e}function yu(t){let e=lr(t,2);if(!e){let n=no(t);e=vu(t);let i=lr(t,1)||H_(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Dc(t)}return e}function no(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Gn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function nd(t){return t.l||(t.l=new xo),t.l}function vu(t){let e=no(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=lr(t,2);return n||(n=ds(nd(t),e),t.g.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Dc(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}function Bx(t){let e=no(t);return jc(nd(t),e,!0,(()=>(function(n,i){let r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();let s=r.width,a=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=a,n})(t,(()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))))}function Ji(...t){return t.map((([e,n])=>({start:e,end:n})))}async function yt(t,e,n){return(async function(i,r,s,a){return Kw(i,r,s,a)})(t,n.canvas??(B_()?void 0:document.createElement("canvas")),e,n)}function W_(t,e,n,i){if(t.U){let s=new f_;if(n?.regionOfInterest){if(!t.oa)throw Error("This task doesn't support region-of-interest.");var r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ve(s,1,(r.left+r.right)/2),Ve(s,2,(r.top+r.bottom)/2),Ve(s,4,r.right-r.left),Ve(s,3,r.bottom-r.top)}else Ve(s,1,.5),Ve(s,2,.5),Ve(s,4,1),Ve(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ve(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[a,o]=k_(e);n=Jt(s,3)*o/a,r=Jt(s,4)*a/o,Ve(s,4,n),Ve(s,3,r)}}t.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",t.U,i)}t.g.pa(e,t.X,i??performance.now()),t.finishProcessing()}function Ki(t,e,n){if(t.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");W_(t,e,n,t.C+1)}function gr(t,e,n,i){if(!t.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");W_(t,e,n,i)}function io(t,e,n,i){var r=e.data;let s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new nn([r],n,!1,t.g.i.canvas,t.P,s,e),i?t.clone():t}function Vx(t){t.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Gx(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Hx(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function Wx(t,e=!0){let n=[];for(let r of t){var i=$u(r);t=[];for(let s of i.g())i=e&&Di(s,1)!=null?Di(s,1)??0:-1,t.push({score:Jt(s,2)??0,index:i,categoryName:An(kt(s,3))??""??"",displayName:An(kt(s,4))??""??""});n.push(t)}return n}function Xx(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}function qx(t){t.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Yx(t){try{if(!t.D)return t.h;t.D(t.h)}finally{ed(t)}}function gu(t,e){t=Kc(t),e.push(ju(t))}function nT(t){let e=(function(n){return Or(n,ri,1)})(t.ca()).filter((n=>(An(kt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(wt(e[0],wi,7)?.j()?.g()??new Map).forEach(((n,i)=>{t.u[Number(i)]=An(kt(n,1))??""}))}function Zx(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Jx(t){try{let e=new Iu(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.j)return e;t.j(e)}finally{ed(t)}}function $x(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Kx(t){try{let e=new gp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{ed(t)}}var Xa,fu,Wf,_S,yS,vS,Qf,bS,Xg,xp,_p,Yg,e1,Pc,SS,n1,Zg,wS,qa,ur,AS,ES,so,CS,Jg,Cc,yi,RS,IS,tp,PS,Za,$g,a1,o1,Fe,Qs,Kg,Ja,Ks,bu,LS,l1,DS,jg,US,Uu,np,NS,FS,OS,BS,kS,zS,Ht,rn,qc,GS,js,Fu,Ka,HS,WS,YS,ZS,Uc,JS,Nr,jS,rp,QS,nw,iw,sw,as,za,ax,ow,Au,sp,cw,ap,lw,Hp,U1,Wp,Xp,N1,F1,hw,Hu,O1,B1,Oe,po,uw,dw,Xu,qu,op,lx,hx,z1,V1,mw,gw,sn,xw,Jp,_w,us,Yf,yw,vn,$c,Ga,$t,Js,Un,ls,Nt,yn,Zt,e_,vw,bw,Si,cp,ux,dx,Zf,fx,t_,Sw,n_,i_,r_,mx,s_,a_,wi,dn,gx,ri,Fc,xx,_x,Ti,o_,ww,Tw,c_,l_,$u,Aw,Ew,Jf,h_,u_,Wa,d_,Kc,Cw,Rw,f_,Iw,Pw,yx,Lw,Dw,p_,Uw,$p,m_,vx,Nw,bx,_u,Cu,qt,g_,an,Ku,Kp,Fw,Ow,x_,__,lp,Bw,Va,y_,kw,v_,jp,Qp,b_,Mx,M_,e0,S_,zw,Vw,Gw,w_,T_,A_,t0,hp,E_,Hw,C_,Ww,R_,Sx,I_,Xw,n0,P_,$f,wx,qw,L_,up,D_,Yw,U_,Zw,pu,$w,Gs,Ru,fp,xo,jw,Qw,mu,nn,Dx,eT,zn,_n,kx,tT,zx,$i,ii,gi,o0,c0,l0,X_,h0,u0,q_,d0,Y_,Z_,Gt,f0,Qn,ei,J_,Bt,xi,ti,Iu,Vn,Pu,Yi,_i,gp,ni,K_=x2(()=>{Xa=typeof self<"u"?self:{};_S=typeof TextDecoder<"u",vS=typeof TextEncoder<"u";bS=Bc(610401301,!1),Xg=Bc(748402147,!0),xp=Bc(824648567,!0),_p=Bc(824656860,Bc(1,!0));Yg=Xa.navigator;Qf=Yg&&Yg.userAgentData||null,Lu[" "]=function(){};e1={},Pc=null;SS=typeof Uint8Array<"u",n1=!(!(bS&&Qf&&Qf.brands.length>0)&&(qg().indexOf("Trident")!=-1||qg().indexOf("MSIE")!=-1))&&typeof btoa=="function",Zg=/[-_.]/g,wS={"-":"+",_:"/",".":"="};qa={};ur=class{h(){return new Uint8Array(vp(this)||0)}constructor(t,e){if(r1(e),this.g=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};so=typeof Symbol=="function"&&typeof Symbol()=="symbol";CS=dr("jas",void 0,!0),Jg=dr(void 0,"0di"),Cc=dr(void 0,"1oa"),yi=dr(void 0,Symbol()),RS=dr(void 0,"0ub"),IS=dr(void 0,"0ubs"),tp=dr(void 0,"0ubsb"),PS=dr(void 0,"0actk"),Za=dr("m_m","Pa",!0),$g=dr(),a1={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},o1=Object.defineProperties,Fe=so?CS:"Ga",Kg=[];fn(Kg,7),Qs=Object.freeze(Kg);Ja={};Ks={};bu=class{constructor(e,n,i){this.g=e,this.h=n,this.l=i}next(){let e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}},LS=Object.freeze({});l1={};DS=Du((t=>typeof t=="number")),jg=Du((t=>typeof t=="string")),US=Du((t=>typeof t=="boolean")),Uu=typeof Xa.BigInt=="function"&&typeof Xa.BigInt(0)=="bigint";np=Du((t=>Uu?t>=FS&&t<=BS:t[0]==="-"?Qg(t,NS):Qg(t,OS))),NS=Number.MIN_SAFE_INTEGER.toString(),FS=Uu?BigInt(Number.MIN_SAFE_INTEGER):void 0,OS=Number.MAX_SAFE_INTEGER.toString(),BS=Uu?BigInt(Number.MAX_SAFE_INTEGER):void 0;kS=typeof Uint8Array.prototype.slice=="function",Ht=0,rn=0;qc=typeof BigInt=="function"?BigInt.asIntN:void 0,GS=typeof BigInt=="function"?BigInt.asUintN:void 0,js=Number.isSafeInteger,Fu=Number.isFinite,Ka=Math.trunc,HS=vi(0);WS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;YS={},ZS=(function(){try{return Lu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Uc=class{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,n){return this.g.set(e,n),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,n){return this.g.forEach(e,n)}[Symbol.iterator](){return this.entries()}},JS=ZS?(Object.setPrototypeOf(Uc.prototype,Map.prototype),Object.defineProperties(Uc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Uc):class extends Map{constructor(){super()}};Nr=class extends JS{constructor(t,e,n=nx,i=nx){super(),this.J=0|t[Fe],this.K=e,this.S=n,this.fa=this.K?$S:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(t){return kc(Array.from(super.entries(),t))}clear(){Xf(this),super.clear()}delete(t){return Xf(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new bu(t,KS,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new bu(t,Nr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.K?super.forEach(((n,i,r)=>{t.call(e,r.get(i),i,r)})):super.forEach(t,e)}set(t,e){return Xf(this),(t=this.S(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.fa(e,!0,!0,this.K,!1,this.J))}Ma(t){let e=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(e,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);let e=super.get(t);if(e!==void 0){var n=this.K;return n?((n=this.fa(e,!1,!0,n,this.ra,this.J))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};Nr.prototype.toJSON=void 0;rp=class{},QS={Ka:!0};sw=vi(0),as={};za=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.g=e}};ax=[];ow=class{constructor(t,e,n,i){if(ax.length){let r=ax.pop();r.init(t,e,n,i),t=r}else t=new class{constructor(r,s,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(r,s,a,o)}init(r,s,a,{Y:o=!1,ea:c=!1}={}){this.Y=o,this.ea=c,r&&(r=Op(r,this.ea),this.h=r.buffer,this.j=r.g,this.m=s||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(t,e,n,i);this.g=t,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:t=!1}={}){this.ha=t}},Au=[];sp=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};ap=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};Hp=fr(),U1=fr(),Wp=fr(),Xp=fr(),N1=fr(),F1=fr(),hw=fr(),Hu=fr(),O1=fr(),B1=fr();Oe=class{constructor(t,e){this.v=y1(t,e,void 0,2048)}toJSON(){return _1(this)}j(){var t=Xw,e=this.v,n=t.g,i=yi;if(so&&i&&e[i]?.[n]!=null&&Ya(RS,3),e=t.g,$g&&yi&&$g===void 0&&(i=(n=this.v)[yi])&&(i=i.da))try{i(n,e,QS)}catch(r){Qx(r)}return t.h?t.m(this,t.h,t.g,t.l):t.m(this,t.g,t.defaultValue,t.l)}clone(){let t=this.v,e=0|t[Fe];return Ip(this,t,e)?Cp(this,t,!0):new this.constructor(co(t,e,!1))}};Oe.prototype[Za]=Ja,Oe.prototype.toString=function(){return this.v.toString()};po=class{constructor(t,e,n){this.g=t,this.h=e,t=Hp,this.l=!!t&&n===t||!1}};uw=Wu((function(t,e,n,i,r){return t.h===2&&(Jc(t,Np(e,i,n),r),!0)}),k1),dw=Wu((function(t,e,n,i,r){return t.h===2&&(Jc(t,Np(e,i,n),r),!0)}),k1),Xu=Symbol(),qu=Symbol(),op=Symbol(),lx=Symbol(),hx=Symbol();mw=vi(0);gw=Wu((function(t,e,n,i,r){if(t.h!==2)return!1;if(t=Zi(t=Jc(t,Xs([void 0,void 0],i),r)),r=ao(i=0|e[Fe]),2&i)throw Error();let s=Fr(e,n,r);if(s instanceof Nr)(2&s.J)!=0?(s=s.V(),s.push(t),un(e,i,n,s,r)):s.Ma(t);else if(Array.isArray(s)){var a=0|s[Fe];8192&a||fn(s,a|=8192),2&a&&(s=M1(s),un(e,i,n,s,r)),s.push(t)}else un(e,i,n,kc([t]),r);return!0}),(function(t,e,n,i,r){if(e instanceof Nr)e.forEach(((s,a)=>{Eu(t,n,Xs([a,s],i),r)}));else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&Eu(t,n,Xs(a,i),r)}kc(e)}}));sn=Hn((function(t,e,n){return t.h===5&&(bn(e,n,Tu(t.g)),!0)}),q1,Hu),xw=go(Q1,(function(t,e,n){if((e=mo(hr,e))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Ui(i,r,5),i=i.g,Mp(s),zp(i))}}),Hu),Jp=go(Q1,(function(t,e,n){if((e=mo(hr,e))!=null&&e.length){Ui(t,n,2),fo(t.g,4*e.length);for(let i=0;i<e.length;i++)n=t.g,Mp(e[i]),zp(n)}}),Hu),_w=Hn((function(t,e,n){return t.h===5&&(bn(e,n,(t=Tu(t.g))===0?void 0:t),!0)}),q1,Hu),us=Hn((function(t,e,n){return xp?(t.h!==0?t=!1:(bn(e,n,ja(t.g,h1)),t=!0),t):t.h===0&&(bn(e,n,ja(t.g,Sp)),!0)}),Y1,F1),Yf=Hn((function(t,e,n){return xp?(t.h!==0?e=!1:(bn(e,n,(t=ja(t.g,h1))===mw?void 0:t),e=!0),e):t.h===0&&(bn(e,n,(t=ja(t.g,Sp))===0?void 0:t),!0)}),Y1,F1),yw=Hn((function(t,e,n){return xp?(t.h!==0?t=!1:(bn(e,n,ja(t.g,VS)),t=!0),t):t.h===0&&(bn(e,n,ja(t.g,ip)),!0)}),(function(t,e,n){if(e=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return String(GS(64,i));if(Yc(i)){if(r==="string")return r=Ka(Number(i)),js(r)&&r>=0?i=String(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),(r=i[0]!=="-"&&((r=i.length)<20||r===20&&i<="18446744073709551615"))||(Nu(i),i=zc(Ht,rn))),i;if(r==="number")return(i=Ka(i))>=0&&js(i)||($a(i),i=ip(Ht,rn)),i}})(e),e!=null&&(typeof e=="string"&&ox(e),e!=null))switch(Ui(t,n,0),typeof e){case"number":t=t.g,$a(e),Ha(t,Ht,rn);break;case"bigint":n=BigInt.asUintN(64,e),n=new sp(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Ha(t.g,n.h,n.g);break;default:n=ox(e),Ha(t.g,n.h,n.g)}}),hw),vn=Hn((function(t,e,n){return t.h===0&&(bn(e,n,hs(t.g)),!0)}),Z1,Xp),$c=go((function(t,e,n){return(t.h===0||t.h===2)&&(e=uo(e,0|e[Fe],n),t.h==2?zu(t,hs,e):e.push(hs(t.g)),!0)}),(function(t,e,n){if((e=mo(oo,e))!=null&&e.length){n=Vp(t,n);for(let i=0;i<e.length;i++)Vu(t.g,e[i]);Gp(t,n)}}),Xp),Ga=Hn((function(t,e,n){return t.h===0&&(bn(e,n,(t=hs(t.g))===0?void 0:t),!0)}),Z1,Xp),$t=Hn((function(t,e,n){return t.h===0&&(bn(e,n,Bp(t.g)),!0)}),J1,U1),Js=Hn((function(t,e,n){return t.h===0&&(bn(e,n,(t=Bp(t.g))===!1?void 0:t),!0)}),J1,U1),Un=go((function(t,e,n){return t.h===2&&(t=kp(t),uo(e,0|e[Fe],n).push(t),!0)}),(function(t,e,n){if((e=mo(An,e))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&Gu(i,r,jx(s))}}),Wp),ls=Hn((function(t,e,n){return t.h===2&&(bn(e,n,(t=kp(t))===""?void 0:t),!0)}),$1,Wp),Nt=Hn((function(t,e,n){return t.h===2&&(bn(e,n,kp(t)),!0)}),$1,Wp),yn=(function(t,e,n=Hp){return new po(t,e,n)})((function(t,e,n,i,r){return t.h===2&&(i=Xs(void 0,i),uo(e,0|e[Fe],n).push(i),Jc(t,i,r),!0)}),(function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)K1(t,e[s],n,i,r);1&(t=0|e[Fe])||fn(e,1|t)}})),Zt=Wu((function(t,e,n,i,r,s){if(t.h!==2)return!1;let a=0|e[Fe];return S1(e,a,s,n,ao(a)),Jc(t,e=Np(e,i,n),r),!0}),K1),e_=Hn((function(t,e,n){return t.h===2&&(bn(e,n,D1(t)),!0)}),j1,O1),vw=go((function(t,e,n){return(t.h===0||t.h===2)&&(e=uo(e,0|e[Fe],n),t.h==2?zu(t,kr,e):e.push(kr(t.g)),!0)}),(function(t,e,n){if((e=mo(d1,e))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Ui(i,r,0),fo(i.g,s))}}),N1),bw=Hn((function(t,e,n){return t.h===0&&(bn(e,n,(t=kr(t.g))===0?void 0:t),!0)}),(function(t,e,n){(e=d1(e))!=null&&e!=null&&(Ui(t,n,0),fo(t.g,e))}),N1),Si=Hn((function(t,e,n){return t.h===0&&(bn(e,n,hs(t.g)),!0)}),(function(t,e,n){(e=oo(e))!=null&&(e=parseInt(e,10),Ui(t,n,0),Vu(t.g,e))}),B1),cp=class{constructor(e,n){var i=wi;this.g=e,this.h=n,this.m=wt,this.j=Je,this.defaultValue=void 0,this.l=i.Oa!=null?l1:void 0}register(){Lu(this)}};ux=class extends Oe{constructor(t){super(t)}},dx=[0,ls,Hn((function(t,e,n){return t.h===2&&(bn(e,n,(t=D1(t))===$s()?void 0:t),!0)}),(function(t,e,n){if(e!=null){if(e instanceof Oe){let i=e.Ra;return void(i?(e=i(e),e!=null&&Gu(t,n,Op(e,!0).buffer)):Ya(tp,3))}if(Array.isArray(e))return void Ya(tp,3)}j1(t,e,n)}),O1)],fx=globalThis.trustedTypes;t_=[0,vn,Si,$t,-1,$c,Si,-1,$t],Sw=class extends Oe{constructor(t){super(t)}},n_=[0,$t,Nt,$t,Si,-1,go((function(t,e,n){return(t.h===0||t.h===2)&&(e=uo(e,0|e[Fe],n),t.h==2?zu(t,aw,e):e.push(hs(t.g)),!0)}),(function(t,e,n){if((e=mo(oo,e))!=null&&e.length){n=Vp(t,n);for(let i=0;i<e.length;i++)Vu(t.g,e[i]);Gp(t,n)}}),B1),Nt,-1,[0,$t,-1],Si,$t,-1],i_=[0,3,$t,-1,2,[0,vn],[0,Si,$t],[0,Nt,-1],[0]],r_=[0,Nt,-2],mx=class extends Oe{constructor(t){super(t)}},s_=[0],a_=[0,vn,$t,1,$t,-4],wi=class extends Oe{constructor(t){super(t,2)}},dn={};dn[336783863]=[0,Nt,$t,-1,vn,[0,[1,2,3,4,5,6,7,8,9],Zt,s_,Zt,n_,Zt,r_,Zt,a_,Zt,t_,Zt,[0,Nt,-2],Zt,[0,Nt,Si],Zt,i_,Zt,[0,Si,-1,$t]],[0,Nt],$t,[0,[1,3],[2,4],Zt,[0,$c],-1,Zt,[0,Un],-1,yn,[0,Nt,-1]],Nt];gx=[0,Yf,-1,Js,-3,Yf,$c,ls,Ga,Yf,-1,Js,Ga,Js,-2,ls];ri=class extends Oe{constructor(t){super(t,500)}o(t){return Je(this,0,7,t)}},Fc=[-1,{}],xx=[0,Nt,1,Fc],_x=[0,Nt,Un,Fc];Ti=class extends Oe{constructor(t){super(t,500)}o(t){return Je(this,0,1001,t)}},o_=[-500,yn,[-500,ls,-1,Un,-3,[-2,dn,$t],yn,dx,Ga,-1,xx,_x,yn,[0,ls,Js],ls,gx,Ga,Un,987,Un],4,yn,[-500,Nt,-1,[-1,{}],998,Nt],yn,[-500,Nt,Un,-1,[-2,{},$t],997,Un,-1],Ga,yn,[-500,Nt,Un,Fc,998,Un],Un,Ga,xx,_x,yn,[0,ls,-1,Fc],Un,-2,gx,ls,-1,Js,[0,Js,bw],978,Fc,yn,dx];Ti.prototype.g=Ju(o_);ww=fs(Ti,o_),Tw=class extends Oe{constructor(t){super(t)}},c_=class extends Oe{constructor(t){super(t)}g(){return Or(this,Tw,1)}},l_=[0,yn,[0,vn,sn,Nt,-1]],$u=fs(c_,l_),Aw=class extends Oe{constructor(t){super(t)}},Ew=class extends Oe{constructor(t){super(t)}},Jf=class extends Oe{constructor(t){super(t)}l(){return wt(this,Aw,2)}g(){return Or(this,Ew,5)}},h_=fs(class extends Oe{constructor(t){super(t)}},[0,Un,$c,Jp,[0,Si,[0,vn,-3],[0,sn,-3],[0,vn,-1,[0,yn,[0,vn,-2]]],yn,[0,sn,-1,Nt,sn]],Nt,-1,us,yn,[0,vn,sn],Un,us]),u_=class extends Oe{constructor(t){super(t)}},Wa=fs(class extends Oe{constructor(t){super(t)}},[0,yn,[0,sn,-4]]),d_=class extends Oe{constructor(t){super(t)}},Kc=fs(class extends Oe{constructor(t){super(t)}},[0,yn,[0,sn,-4]]),Cw=class extends Oe{constructor(t){super(t)}},Rw=[0,vn,-1,Jp,Si],f_=class extends Oe{constructor(t){super(t)}};f_.prototype.g=Ju([0,sn,-4,us]);Iw=class extends Oe{constructor(t){super(t)}},Pw=fs(class extends Oe{constructor(t){super(t)}},[0,yn,[0,1,vn,Nt,l_],us]),yx=class extends Oe{constructor(t){super(t)}},Lw=class extends Oe{constructor(t){super(t)}na(){let t=kt(this,1,void 0,void 0,b1);return t??$s()}},Dw=class extends Oe{constructor(t){super(t)}},p_=[1,2],Uw=fs(class extends Oe{constructor(t){super(t)}},[0,yn,[0,p_,Zt,[0,Jp],Zt,[0,e_],vn,Nt],us]),$p=class extends Oe{constructor(t){super(t)}},m_=[0,Nt,vn,sn,Un,-1],vx=class extends Oe{constructor(t){super(t)}},Nw=[0,$t,-1],bx=class extends Oe{constructor(t){super(t)}},_u=[1,2,3,4,5,6],Cu=class extends Oe{constructor(t){super(t)}g(){return kt(this,1,void 0,void 0,b1)!=null}l(){return An(kt(this,2))!=null}},qt=class extends Oe{constructor(t){super(t)}g(){return u1(kt(this,2))??!1}},g_=[0,e_,Nt,[0,vn,us,-1],[0,yw,us]],an=[0,g_,$t,[0,_u,Zt,a_,Zt,n_,Zt,t_,Zt,s_,Zt,r_,Zt,i_],Si],Ku=class extends Oe{constructor(t){super(t)}},Kp=[0,an,sn,-1,vn],Fw=mr(502141897,Ku);dn[502141897]=Kp;Ow=fs(class extends Oe{constructor(t){super(t)}},[0,[0,Si,-1,xw,vw],Rw]),x_=class extends Oe{constructor(t){super(t)}},__=class extends Oe{constructor(t){super(t)}},lp=[0,an,sn,[0,an],$t],Bw=mr(508968150,__);dn[508968150]=[0,an,Kp,lp,sn,[0,[0,g_]]],dn[508968149]=lp;Va=class extends Oe{constructor(t){super(t)}l(){return wt(this,$p,2)}g(){Lt(this,2)}},y_=[0,an,m_];dn[478825465]=y_;kw=class extends Oe{constructor(t){super(t)}},v_=class extends Oe{constructor(t){super(t)}},jp=class extends Oe{constructor(t){super(t)}},Qp=class extends Oe{constructor(t){super(t)}},b_=class extends Oe{constructor(t){super(t)}},Mx=[0,an,[0,an],y_,-1],M_=[0,an,sn,vn],e0=[0,an,sn],S_=[0,an,M_,e0,sn],zw=mr(479097054,b_);dn[479097054]=[0,an,S_,Mx],dn[463370452]=Mx,dn[464864288]=M_;Vw=mr(462713202,Qp);dn[462713202]=S_,dn[474472470]=e0;Gw=class extends Oe{constructor(t){super(t)}},w_=class extends Oe{constructor(t){super(t)}},T_=class extends Oe{constructor(t){super(t)}},A_=class extends Oe{constructor(t){super(t)}},t0=[0,an,sn,-1,vn],hp=[0,an,sn,$t];A_.prototype.g=Ju([0,an,e0,[0,an],Kp,lp,t0,hp]);E_=class extends Oe{constructor(t){super(t)}},Hw=mr(456383383,E_);dn[456383383]=[0,an,m_];C_=class extends Oe{constructor(t){super(t)}},Ww=mr(476348187,C_);dn[476348187]=[0,an,Nw];R_=class extends Oe{constructor(t){super(t)}},Sx=class extends Oe{constructor(t){super(t)}},I_=[0,Si,-1],Xw=mr(458105876,class extends Oe{constructor(t){super(t)}g(){let t;var e=this.v;let n=0|e[Fe];return t=bi(this,n),e=(function(i,r,s,a){var o=Sx;!a&&lo(i)&&(s=0|(r=i.v)[Fe]);var c=Fr(r,2);if(i=!1,c==null){if(a)return ix();c=[]}else if(c.constructor===Nr){if(!(2&c.J)||a)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Fe])):c=[];if(a){if(!c.length)return ix();i||(i=!0,Xc(c))}else i&&(i=!1,kc(c),c=M1(c));return!i&&32&s&&Wc(c,32),s=un(r,s,2,a=new Nr(c,o,qS,void 0)),i||ea(r,s),a})(this,e,n,t),!t&&Sx&&(e.ra=!0),e}});dn[458105876]=[0,I_,gw,[!0,us,[0,Nt,-1,Un]],[0,$c,$t,Si]];n0=class extends Oe{constructor(t){super(t)}},P_=mr(458105758,n0);dn[458105758]=[0,an,Nt,I_];$f=class extends Oe{constructor(t){super(t)}},wx=[0,_w,-1,Js],qw=class extends Oe{constructor(t){super(t)}},L_=class extends Oe{constructor(t){super(t)}},up=[1,2];L_.prototype.g=Ju([0,up,Zt,wx,Zt,[0,yn,wx]]);D_=class extends Oe{constructor(t){super(t)}},Yw=mr(443442058,D_);dn[443442058]=[0,an,Nt,vn,sn,Un,-1,$t,sn],dn[514774813]=t0;U_=class extends Oe{constructor(t){super(t)}},Zw=mr(516587230,U_);dn[516587230]=[0,an,t0,hp,sn],dn[518928384]=hp;$w=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Gs=class{};Gs.forVisionTasks=function(t){return Rc("vision",t)},Gs.forTextTasks=function(t){return Rc("text",t)},Gs.forGenAiExperimentalTasks=function(t){return Rc("genai_experimental",t)},Gs.forGenAiTasks=function(t){return Rc("genai",t)},Gs.forAudioTasks=function(t){return Rc("audio",t)},Gs.isSimdSupported=function(){return O_()};Ru=class{constructor(t){this.g=t,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(t,e=!0){if(e){let n=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(wt(this.baseOptions,Cu,1)?.g()||wt(this.baseOptions,Cu,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,r){let s=wt(i.baseOptions,bx,3);if(!s){var a=s=new bx,o=new mx;Nc(a,4,_u,o)}"delegate"in r&&(r.delegate==="GPU"?(r=s,a=new Sw,Nc(r,2,_u,a)):(r=s,a=new mx,Nc(r,4,_u,a))),Je(i.baseOptions,0,3,s)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Kf(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Kf(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let r=[];for(var s=0;;){let{done:a,value:o}=await i.read();if(a)break;r.push(o),s+=o.length}if(r.length===0)return new Uint8Array(0);if(r.length===1)return r[0];i=new Uint8Array(s),s=0;for(let a of r)i.set(a,s),s+=a.length;return i})(n.modelAssetBuffer).then((i=>{Kf(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let t;if(this.g.ca((e=>{t=ww(e)})),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(t,e),this.B=void 0,Ix(this)}finishProcessing(){this.g.finishProcessing(),Ix(this)}close(){this.B=void 0,this.g.closeGraph()}};Ru.prototype.close=Ru.prototype.close;fp=class{constructor(e,n,i,r){this.g=e,this.h=n,this.m=i,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};xo=class{H(){return`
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
  }`,t.VERTEX_SHADER),this.W=Px(this,this.H(),t.FRAGMENT_SHADER),t.linkProgram(this.h),!t.getProgramParameter(this.h,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.h)}`);this.O=t.getAttribLocation(this.h,"aVertex"),this.L=t.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let t=this.g;t.deleteProgram(this.h),t.deleteShader(this.X),t.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},jw=class extends xo{H(){return`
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
 `}D(){let t=this.g;t.activeTexture(t.TEXTURE1),this.C=ds(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.j=ds(this,t,t.NEAREST)}m(){super.m();let t=this.g;this.P=Gn(t.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Gn(t.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Gn(t.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let t=this.g;t.uniform1i(this.M,0),t.uniform1i(this.P,1),t.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},Qw=class extends xo{H(){return`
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
 `}D(){let t=this.g;t.activeTexture(t.TEXTURE1),this.j=ds(this,t),t.activeTexture(t.TEXTURE2),this.C=ds(this,t)}m(){super.m();let t=this.g;this.M=Gn(t.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Gn(t.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Gn(t.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let t=this.g;t.uniform1i(this.I,0),t.uniform1i(this.M,1),t.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};nn=class{constructor(t,e,n,i,r,s,a){this.g=t,this.m=e,this.j=n,this.canvas=i,this.l=r,this.width=s,this.height=a,this.j&&--Dx===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ur(this,0)}ka(){return!!Ur(this,1)}R(){return!!Ur(this,2)}ja(){return(e=Ur(t=this,0))||(e=pp(t),e=new Uint8Array(e.map((n=>Math.round(255*n)))),t.g.push(e)),e;var t,e}ia(){return pp(this)}N(){return z_(this)}clone(){let t=[];for(let e of this.g){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=to(this),r=a0(this);i.activeTexture(i.TEXTURE1),n=ds(r,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=V_(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),td(r,i,n),jc(r,i,!1,(()=>{G_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),mp(this)})),s0(r),mp(this)}}t.push(n)}return new nn(t,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&to(this).deleteTexture(Ur(this,2)),Dx=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.N,nn.prototype.getAsFloat32Array=nn.prototype.ia,nn.prototype.getAsUint8Array=nn.prototype.ja,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasFloat32Array=nn.prototype.ka,nn.prototype.hasUint8Array=nn.prototype.Fa;Dx=250,eT={color:"white",lineWidth:4,radius:6};zn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.l=t,this.j=e):this.j=t}ya(t,e){if(t){var n=Ic(this);e=jf(e),n.save();var i=n.canvas,r=0;for(let s of t)n.fillStyle=Dr(e.fillColor,{index:r,from:s}),n.strokeStyle=Dr(e.color,{index:r,from:s}),n.lineWidth=Dr(e.lineWidth,{index:r,from:s}),(t=new Path2D).arc(s.x*i.width,s.y*i.height,Dr(e.radius,{index:r,from:s}),0,2*Math.PI),n.fill(t),n.stroke(t),++r;n.restore()}}xa(t,e,n){if(t&&e){var i=Ic(this);n=jf(n),i.save();var r=i.canvas,s=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=Dr(n.color,{index:s,from:e,to:o}),i.lineWidth=Dr(n.lineWidth,{index:s,from:e,to:o}),i.moveTo(e.x*r.width,e.y*r.height),i.lineTo(o.x*r.width,o.y*r.height)),++s,i.stroke()}i.restore()}}ua(t,e){let n=Ic(this);e=jf(e),n.save(),n.beginPath(),n.lineWidth=Dr(e.lineWidth,{}),n.strokeStyle=Dr(e.color,{}),n.fillStyle=Dr(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}va(t,e,n=[0,0,0,255]){this.l?(function(i,r,s,a){let o=Hc(i);Nx(i,r,(c=>{Fx(i,c,s,a),(c=Ic(i)).drawImage(o.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,t,n,e):Fx(this,t.N(),n,e)}wa(t,e,n){this.l?(function(i,r,s,a){let o=Hc(i);Nx(i,r,(c=>{Ox(i,c,s,a),(c=Ic(i)).drawImage(o.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,t,e,n):Ox(this,t.N(),e,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};zn.prototype.close=zn.prototype.close,zn.prototype.drawConfidenceMask=zn.prototype.wa,zn.prototype.drawCategoryMask=zn.prototype.va,zn.prototype.drawBoundingBox=zn.prototype.ua,zn.prototype.drawConnectors=zn.prototype.xa,zn.prototype.drawLandmarks=zn.prototype.ya,zn.lerp=function(t,e,n,i,r){return Ux(i*(1-(t-e)/(n-e))+r*(1-(n-t)/(n-e)),i,r)},zn.clamp=Ux;_n=class{constructor(t,e,n,i,r,s,a){this.g=t,this.j=e,this.m=n,this.canvas=i,this.l=r,this.width=s,this.height=a,(this.j||this.m)&&--kx===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!lr(this,0)}la(){return!!lr(this,1)}R(){return!!lr(this,2)}Ca(){return H_(this)}Ba(){var t=lr(this,1);return t||(yu(this),vu(this),t=Bx(this),Dc(this),this.g.push(t),this.j=!0),t}N(){return yu(this)}clone(){let t=[];for(let e of this.g){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=no(this),r=nd(this);i.activeTexture(i.TEXTURE1),n=ds(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),td(r,i,n),jc(r,i,!1,(()=>{vu(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Dc(this)})),s0(r),Dc(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);yu(this),vu(this),n=Bx(this),Dc(this)}t.push(n)}return new _n(t,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&lr(this,1).close(),this.m&&no(this).deleteTexture(lr(this,2)),kx=-1}};_n.prototype.close=_n.prototype.close,_n.prototype.clone=_n.prototype.clone,_n.prototype.getAsWebGLTexture=_n.prototype.N,_n.prototype.getAsImageBitmap=_n.prototype.Ba,_n.prototype.getAsImageData=_n.prototype.Ca,_n.prototype.hasWebGLTexture=_n.prototype.R,_n.prototype.hasImageBitmap=_n.prototype.la,_n.prototype.hasImageData=_n.prototype.Ea;kx=250;tT=(function(t){return class extends t{Ja(){this.i._registerModelResourcesGraphService()}}})((zx=class{constructor(t,e){this.l=!0,this.i=t,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:B_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(t){let e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){let n=t.length,i=this.i._malloc(n);this.i.HEAPU8.set(t,i),e?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(t,e,n,i,r){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Be(this,i||"input_audio",(s=>{Be(this,r=r||"audio_header",(a=>{this.i._configureAudio(s,a,t,e??0,n)}))}))}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.i._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.i.gpuOriginForWebTexturesIsBottomLeft=t}ca(t){cr(this,"__graph_config__",(e=>{t(e)})),Be(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(t){this.i.errorListener=t}attachEmptyPacketListener(t,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){let s=4*t.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(t,this.g/4),Be(this,i,(a=>{this.i._addAudioToInputStream(this.g,e,n,a,r)}))}addGpuBufferToStream(t,e,n){Be(this,e,(i=>{let[r,s]=Cx(this,t,i);this.i._addBoundTextureToStream(i,r,s,n)}))}addBoolToStream(t,e,n){Be(this,e,(i=>{this.i._addBoolToInputStream(t,i,n)}))}addDoubleToStream(t,e,n){Be(this,e,(i=>{this.i._addDoubleToInputStream(t,i,n)}))}addFloatToStream(t,e,n){Be(this,e,(i=>{this.i._addFloatToInputStream(t,i,n)}))}addIntToStream(t,e,n){Be(this,e,(i=>{this.i._addIntToInputStream(t,i,n)}))}addUintToStream(t,e,n){Be(this,e,(i=>{this.i._addUintToInputStream(t,i,n)}))}addStringToStream(t,e,n){Be(this,e,(i=>{Be(this,t,(r=>{this.i._addStringToInputStream(r,i,n)}))}))}addStringRecordToStream(t,e,n){Be(this,e,(i=>{Rx(this,Object.keys(t),(r=>{Rx(this,Object.values(t),(s=>{this.i._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)}))}))}))}addProtoToStream(t,e,n,i){Be(this,n,(r=>{Be(this,e,(s=>{let a=this.i._malloc(t.length);this.i.HEAPU8.set(t,a),this.i._addProtoToInputStream(a,t.length,s,r,i),this.i._free(a)}))}))}addEmptyPacketToStream(t,e){Be(this,t,(n=>{this.i._addEmptyPacketToInputStream(n,e)}))}addBoolVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.i._addBoolVectorEntry(r,s);this.i._addBoolVectorToInputStream(r,i,n)}))}addDoubleVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.i._addDoubleVectorEntry(r,s);this.i._addDoubleVectorToInputStream(r,i,n)}))}addFloatVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.i._addFloatVectorEntry(r,s);this.i._addFloatVectorToInputStream(r,i,n)}))}addIntVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.i._addIntVectorEntry(r,s);this.i._addIntVectorToInputStream(r,i,n)}))}addUintVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.i._addUintVectorEntry(r,s);this.i._addUintVectorToInputStream(r,i,n)}))}addStringVectorToStream(t,e,n){Be(this,e,(i=>{let r=this.i._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Be(this,s,(a=>{this.i._addStringVectorEntry(r,a)}));this.i._addStringVectorToInputStream(r,i,n)}))}addBoolToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addBoolToInputSidePacket(t,n)}))}addDoubleToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addDoubleToInputSidePacket(t,n)}))}addFloatToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addFloatToInputSidePacket(t,n)}))}addIntToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addIntToInputSidePacket(t,n)}))}addUintToInputSidePacket(t,e){Be(this,e,(n=>{this.i._addUintToInputSidePacket(t,n)}))}addStringToInputSidePacket(t,e){Be(this,e,(n=>{Be(this,t,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(t,e,n){Be(this,n,(i=>{Be(this,e,(r=>{let s=this.i._malloc(t.length);this.i.HEAPU8.set(t,s),this.i._addProtoToInputSidePacket(s,t.length,r,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.i._addBoolVectorEntry(i,r);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.i._addDoubleVectorEntry(i,r);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.i._addFloatVectorEntry(i,r);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.i._addIntVectorEntry(i,r);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.i._addUintVectorEntry(i,r);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(t,e){Be(this,e,(n=>{let i=this.i._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Be(this,r,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(t,e){cr(this,t,e),Be(this,t,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(t,e){cr(this,t,e),Be(this,t,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(t,e){cr(this,t,e),Be(this,t,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(t,e){cr(this,t,e),Be(this,t,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(t,e){cr(this,t,e),Be(this,t,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(t,e){cr(this,t,e),Be(this,t,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(t,e){os(this,t,e),Be(this,t,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(t,e,n){cr(this,t,e),Be(this,t,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(t,e,n){os(this,t,e),Be(this,t,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(t,e,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),cr(this,t,((i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)})),Be(this,t,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends zx{get ga(){return this.i}pa(t,e,n){Be(this,e,(i=>{let[r,s]=Cx(this,t,i);this.ga._addBoundTextureAsImageToStream(i,r,s,n)}))}Z(t,e){cr(this,t,e),Be(this,t,(n=>{this.ga._attachImageListener(n)}))}aa(t,e){os(this,t,e),Be(this,t,(n=>{this.ga._attachImageVectorListener(n)}))}})),$i=class extends tT{};ii=class extends Ru{constructor(t,e,n,i){super(t),this.g=t,this.X=e,this.U=n,this.oa=i,this.P=new xo}l(t,e=!0){if("runningMode"in t&&Lt(this.baseOptions,2,Vc(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e)}close(){this.P.close(),super.close()}};ii.prototype.close=ii.prototype.close;gi=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect_in",!1),this.j={detections:[]},Je(t=this.h=new Ku,0,1,e=new qt),Ve(this.h,2,.5),Ve(this.h,3,.3)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"minDetectionConfidence"in t&&Ve(this.h,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ve(this.h,3,t.minSuppressionThreshold??.3),this.l(t)}F(t,e){return this.j={detections:[]},Ki(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},gr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect_in"),At(t,"detections");let e=new wi;pr(e,Fw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect_in"),gt(n,"DETECTIONS:detections"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(let s of i)i=h_(s),this.j.detections.push(F_(i));Le(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};gi.prototype.detectForVideo=gi.prototype.G,gi.prototype.detect=gi.prototype.F,gi.prototype.setOptions=gi.prototype.o,gi.createFromModelPath=async function(t,e){return yt(gi,t,{baseOptions:{modelAssetPath:e}})},gi.createFromModelBuffer=function(t,e){return yt(gi,t,{baseOptions:{modelAssetBuffer:e}})},gi.createFromOptions=function(t,e){return yt(gi,t,e)};o0=Ji([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),c0=Ji([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),l0=Ji([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),X_=Ji([474,475],[475,476],[476,477],[477,474]),h0=Ji([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),u0=Ji([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),q_=Ji([469,470],[470,471],[471,472],[472,469]),d0=Ji([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Y_=[...o0,...c0,...l0,...h0,...u0,...d0],Z_=Ji([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Gt=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Je(t=this.h=new __,0,1,e=new qt),this.A=new x_,Je(this.h,0,3,this.A),this.u=new Ku,Je(this.h,0,2,this.u),Br(this.u,4,1),Ve(this.u,2,.5),Ve(this.A,2,.5),Ve(this.h,4,.5)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"numFaces"in t&&Br(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ve(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.h,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ve(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,e){return Vx(this),Ki(this,t,e),this.j}G(t,e,n){return Vx(this),gr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),At(t,"face_landmarks");let e=new wi;pr(e,Bw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"NORM_LANDMARKS:face_landmarks"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("face_landmarks",((i,r)=>{for(let s of i)i=Kc(s),this.j.faceLandmarks.push(ju(i));Le(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Le(this,i)})),this.outputFaceBlendshapes&&(At(t,"blendshapes"),gt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=$u(s),this.j.faceBlendshapes.push(i0(i.g()??[]));Le(this,r)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Le(this,i)}))),this.outputFacialTransformationMatrixes&&(At(t,"face_geometry"),gt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=wt(i=Ow(s),Cw,2))&&this.j.facialTransformationMatrixes.push({rows:Di(i,1)??0??0,columns:Di(i,2)??0??0,data:Ws(i,3,hr,Hs()).slice()??[]});Le(this,r)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Le(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Gt.prototype.detectForVideo=Gt.prototype.G,Gt.prototype.detect=Gt.prototype.F,Gt.prototype.setOptions=Gt.prototype.o,Gt.createFromModelPath=function(t,e){return yt(Gt,t,{baseOptions:{modelAssetPath:e}})},Gt.createFromModelBuffer=function(t,e){return yt(Gt,t,{baseOptions:{modelAssetBuffer:e}})},Gt.createFromOptions=function(t,e){return yt(Gt,t,e)},Gt.FACE_LANDMARKS_LIPS=o0,Gt.FACE_LANDMARKS_LEFT_EYE=c0,Gt.FACE_LANDMARKS_LEFT_EYEBROW=l0,Gt.FACE_LANDMARKS_LEFT_IRIS=X_,Gt.FACE_LANDMARKS_RIGHT_EYE=h0,Gt.FACE_LANDMARKS_RIGHT_EYEBROW=u0,Gt.FACE_LANDMARKS_RIGHT_IRIS=q_,Gt.FACE_LANDMARKS_FACE_OVAL=d0,Gt.FACE_LANDMARKS_CONTOURS=Y_,Gt.FACE_LANDMARKS_TESSELATION=Z_;f0=Ji([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Qn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Je(t=this.j=new b_,0,1,e=new qt),this.u=new Qp,Je(this.j,0,2,this.u),this.D=new jp,Je(this.u,0,3,this.D),this.A=new v_,Je(this.u,0,2,this.A),this.h=new kw,Je(this.j,0,3,this.h),Ve(this.A,2,.5),Ve(this.u,4,.5),Ve(this.D,2,.5)}get baseOptions(){return wt(this.j,qt,1)}set baseOptions(t){Je(this.j,0,1,t)}o(t){if(Br(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ve(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.u,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ve(this.D,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Va,n=e,i=dp(t.cannedGesturesClassifierOptions,wt(this.h,Va,3)?.l());Je(n,0,2,i),Je(this.h,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&wt(this.h,Va,3)?.g();return t.customGesturesClassifierOptions?(Je(n=e=new Va,0,2,i=dp(t.customGesturesClassifierOptions,wt(this.h,Va,4)?.l())),Je(this.h,0,4,e)):t.customGesturesClassifierOptions===void 0&&wt(this.h,Va,4)?.g(),this.l(t)}Ha(t,e){return Gx(this),Ki(this,t,e),Hx(this)}Ia(t,e,n){return Gx(this),gr(this,t,n,e),Hx(this)}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),At(t,"hand_gestures"),At(t,"hand_landmarks"),At(t,"world_hand_landmarks"),At(t,"handedness");let e=new wi;pr(e,zw,this.j);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"HAND_GESTURES:hand_gestures"),gt(n,"LANDMARKS:hand_landmarks"),gt(n,"WORLD_LANDMARKS:world_hand_landmarks"),gt(n,"HANDEDNESS:handedness"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(let s of i){i=Kc(s);let a=[];for(let o of Or(i,d_,1))a.push({x:Jt(o,1)??0,y:Jt(o,2)??0,z:Jt(o,3)??0,visibility:Jt(o,4)??0});this.landmarks.push(a)}Le(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Le(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(let s of i){i=Wa(s);let a=[];for(let o of Or(i,u_,1))a.push({x:Jt(o,1)??0,y:Jt(o,2)??0,z:Jt(o,3)??0,visibility:Jt(o,4)??0});this.worldLandmarks.push(a)}Le(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Le(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,r)=>{this.gestures.push(...Wx(i,!1)),Le(this,r)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Le(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{this.handedness.push(...Wx(i)),Le(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Qn.prototype.recognizeForVideo=Qn.prototype.Ia,Qn.prototype.recognize=Qn.prototype.Ha,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=function(t,e){return yt(Qn,t,{baseOptions:{modelAssetPath:e}})},Qn.createFromModelBuffer=function(t,e){return yt(Qn,t,{baseOptions:{modelAssetBuffer:e}})},Qn.createFromOptions=function(t,e){return yt(Qn,t,e)},Qn.HAND_CONNECTIONS=f0;ei=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Je(t=this.h=new Qp,0,1,e=new qt),this.u=new jp,Je(this.h,0,3,this.u),this.j=new v_,Je(this.h,0,2,this.j),Br(this.j,3,1),Ve(this.j,2,.5),Ve(this.u,2,.5),Ve(this.h,4,.5)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"numHands"in t&&Br(this.j,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ve(this.j,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.h,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ve(this.u,2,t.minHandPresenceConfidence??.5),this.l(t)}F(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ki(this,t,e),Xx(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],gr(this,t,n,e),Xx(this)}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),At(t,"hand_landmarks"),At(t,"world_hand_landmarks"),At(t,"handedness");let e=new wi;pr(e,Vw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"LANDMARKS:hand_landmarks"),gt(n,"WORLD_LANDMARKS:world_hand_landmarks"),gt(n,"HANDEDNESS:handedness"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(let s of i)i=Kc(s),this.landmarks.push(ju(i));Le(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Le(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(let s of i)i=Wa(s),this.worldLandmarks.push(Oc(i));Le(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Le(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{var s=this.handedness,a=s.push;let o=[];for(let c of i){i=$u(c);let l=[];for(let h of i.g())l.push({score:Jt(h,2)??0,index:Di(h,1)??0??-1,categoryName:An(kt(h,3))??""??"",displayName:An(kt(h,4))??""??""});o.push(l)}a.call(s,...o),Le(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ei.prototype.detectForVideo=ei.prototype.G,ei.prototype.detect=ei.prototype.F,ei.prototype.setOptions=ei.prototype.o,ei.createFromModelPath=function(t,e){return yt(ei,t,{baseOptions:{modelAssetPath:e}})},ei.createFromModelBuffer=function(t,e){return yt(ei,t,{baseOptions:{modelAssetBuffer:e}})},ei.createFromOptions=function(t,e){return yt(ei,t,e)},ei.HAND_CONNECTIONS=f0;J_=Ji([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Bt=class extends ii{constructor(t,e){super(new $i(t,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Je(t=this.j=new A_,0,1,e=new qt),this.I=new jp,Je(this.j,0,2,this.I),this.W=new Gw,Je(this.j,0,3,this.W),this.u=new Ku,Je(this.j,0,4,this.u),this.O=new x_,Je(this.j,0,5,this.O),this.A=new w_,Je(this.j,0,6,this.A),this.M=new T_,Je(this.j,0,7,this.M),Ve(this.u,2,.5),Ve(this.u,3,.3),Ve(this.O,2,.5),Ve(this.A,2,.5),Ve(this.A,3,.3),Ve(this.M,2,.5),Ve(this.I,2,.5)}get baseOptions(){return wt(this.j,qt,1)}set baseOptions(t){Je(this.j,0,1,t)}o(t){return"minFaceDetectionConfidence"in t&&Ve(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ve(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ve(this.O,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ve(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ve(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ve(this.M,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ve(this.I,2,t.minHandLandmarksConfidence??.5),this.l(t)}F(t,e,n){let i=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:n,qx(this),Ki(this,t,i),Yx(this)}G(t,e,n,i){let r=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,qx(this),gr(this,t,r,e),Yx(this)}m(){var t=new Ti;Wt(t,"input_frames_image"),At(t,"pose_landmarks"),At(t,"pose_world_landmarks"),At(t,"face_landmarks"),At(t,"left_hand_landmarks"),At(t,"left_hand_world_landmarks"),At(t,"right_hand_landmarks"),At(t,"right_hand_world_landmarks");let e=new wi,n=new ux;Mi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))Lt(r,2,Bu(s,0,Gc));else{if(!(typeof s=="string"||s instanceof ur||yp(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");cs(r,2,bp(s,!1),$s())}})(n,this.j.g());let i=new ri;Mi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Fp(i,8,ux,n),zt(i,"IMAGE:input_frames_image"),gt(i,"POSE_LANDMARKS:pose_landmarks"),gt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),gt(i,"FACE_LANDMARKS:face_landmarks"),gt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),gt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),gt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),gt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(e),Ni(t,i),Qu(this,t),this.g.attachProtoListener("pose_landmarks",((r,s)=>{gu(r,this.h.poseLandmarks),Le(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(r=>{Le(this,r)})),this.g.attachProtoListener("pose_world_landmarks",((r,s)=>{var a=this.h.poseWorldLandmarks;r=Wa(r),a.push(Oc(r)),Le(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(r=>{Le(this,r)})),this.outputPoseSegmentationMasks&&(gt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),eo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((r,s)=>{this.h.poseSegmentationMasks=[io(this,r,!0,!this.D)],Le(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(r=>{this.h.poseSegmentationMasks=[],Le(this,r)}))),this.g.attachProtoListener("face_landmarks",((r,s)=>{gu(r,this.h.faceLandmarks),Le(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{Le(this,r)})),this.outputFaceBlendshapes&&(At(t,"extra_blendshapes"),gt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((r,s)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(r=$u(r),a.push(i0(r.g()??[]))),Le(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(r=>{Le(this,r)}))),this.g.attachProtoListener("left_hand_landmarks",((r,s)=>{gu(r,this.h.leftHandLandmarks),Le(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(r=>{Le(this,r)})),this.g.attachProtoListener("left_hand_world_landmarks",((r,s)=>{var a=this.h.leftHandWorldLandmarks;r=Wa(r),a.push(Oc(r)),Le(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(r=>{Le(this,r)})),this.g.attachProtoListener("right_hand_landmarks",((r,s)=>{gu(r,this.h.rightHandLandmarks),Le(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(r=>{Le(this,r)})),this.g.attachProtoListener("right_hand_world_landmarks",((r,s)=>{var a=this.h.rightHandWorldLandmarks;r=Wa(r),a.push(Oc(r)),Le(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(r=>{Le(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Bt.prototype.detectForVideo=Bt.prototype.G,Bt.prototype.detect=Bt.prototype.F,Bt.prototype.setOptions=Bt.prototype.o,Bt.createFromModelPath=function(t,e){return yt(Bt,t,{baseOptions:{modelAssetPath:e}})},Bt.createFromModelBuffer=function(t,e){return yt(Bt,t,{baseOptions:{modelAssetBuffer:e}})},Bt.createFromOptions=function(t,e){return yt(Bt,t,e)},Bt.HAND_CONNECTIONS=f0,Bt.POSE_CONNECTIONS=J_,Bt.FACE_LANDMARKS_LIPS=o0,Bt.FACE_LANDMARKS_LEFT_EYE=c0,Bt.FACE_LANDMARKS_LEFT_EYEBROW=l0,Bt.FACE_LANDMARKS_LEFT_IRIS=X_,Bt.FACE_LANDMARKS_RIGHT_EYE=h0,Bt.FACE_LANDMARKS_RIGHT_EYEBROW=u0,Bt.FACE_LANDMARKS_RIGHT_IRIS=q_,Bt.FACE_LANDMARKS_FACE_OVAL=d0,Bt.FACE_LANDMARKS_CONTOURS=Y_,Bt.FACE_LANDMARKS_TESSELATION=Z_;xi=class extends ii{constructor(t,e){super(new $i(t,e),"input_image","norm_rect",!0),this.j={classifications:[]},Je(t=this.h=new E_,0,1,e=new qt)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return Je(this.h,0,2,dp(t,wt(this.h,$p,2))),this.l(t)}sa(t,e){return this.j={classifications:[]},Ki(this,t,e),this.j}ta(t,e,n){return this.j={classifications:[]},gr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"input_image"),Wt(t,"norm_rect"),At(t,"classifications");let e=new wi;pr(e,Hw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),zt(n,"IMAGE:input_image"),zt(n,"NORM_RECT:norm_rect"),gt(n,"CLASSIFICATIONS:classifications"),n.o(e),Ni(t,n),this.g.attachProtoListener("classifications",((i,r)=>{this.j=Jw(Pw(i)),Le(this,r)})),this.g.attachEmptyPacketListener("classifications",(i=>{Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};xi.prototype.classifyForVideo=xi.prototype.ta,xi.prototype.classify=xi.prototype.sa,xi.prototype.setOptions=xi.prototype.o,xi.createFromModelPath=function(t,e){return yt(xi,t,{baseOptions:{modelAssetPath:e}})},xi.createFromModelBuffer=function(t,e){return yt(xi,t,{baseOptions:{modelAssetBuffer:e}})},xi.createFromOptions=function(t,e){return yt(xi,t,e)};ti=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!0),this.h=new C_,this.embeddings={embeddings:[]},Je(t=this.h,0,1,e=new qt)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){var e=this.h,n=wt(this.h,vx,2);return n=n?n.clone():new vx,t.l2Normalize!==void 0?Lt(n,1,Vc(t.l2Normalize)):"l2Normalize"in t&&Lt(n,1),t.quantize!==void 0?Lt(n,2,Vc(t.quantize)):"quantize"in t&&Lt(n,2),Je(e,0,2,n),this.l(t)}za(t,e){return Ki(this,t,e),this.embeddings}Aa(t,e,n){return gr(this,t,n,e),this.embeddings}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),At(t,"embeddings_out");let e=new wi;pr(e,Ww,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"EMBEDDINGS:embeddings_out"),n.o(e),Ni(t,n),this.g.attachProtoListener("embeddings_out",((i,r)=>{i=Uw(i),this.embeddings=(function(s){return{embeddings:Or(s,Dw,1).map((a=>{let o={headIndex:Di(a,3)??0??-1,headName:An(kt(a,4))??""??""};var c=a.v;return w1(c,0|c[Fe],yx,qf(a,1))!==void 0?(a=Ws(a=wt(a,yx,qf(a,1),void 0),1,hr,Hs()),o.floatEmbedding=a.slice()):(c=new Uint8Array(0),o.quantizedEmbedding=wt(a,Lw,qf(a,2),void 0)?.na()?.h()??c),o})),timestampMs:N_(E1(s))}})(i),Le(this,r)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ti.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=Ax(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=Ax(Tx(t.quantizedEmbedding),Tx(e.quantizedEmbedding))}return t},ti.prototype.embedForVideo=ti.prototype.Aa,ti.prototype.embed=ti.prototype.za,ti.prototype.setOptions=ti.prototype.o,ti.createFromModelPath=function(t,e){return yt(ti,t,{baseOptions:{modelAssetPath:e}})},ti.createFromModelBuffer=function(t,e){return yt(ti,t,{baseOptions:{modelAssetBuffer:e}})},ti.createFromOptions=function(t,e){return yt(ti,t,e)};Iu=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};Iu.prototype.close=Iu.prototype.close;Vn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new n0,this.A=new R_,Je(this.h,0,3,this.A),Je(t=this.h,0,1,e=new qt)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Lt(this.h,2,Zc(t.displayNamesLocale)):"displayNamesLocale"in t&&Lt(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}L(){nT(this)}segment(t,e,n){let i=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:n,Zx(this),Ki(this,t,i),Jx(this)}La(t,e,n,i){let r=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Zx(this),gr(this,t,r,e),Jx(this)}Da(){return this.u}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect");let e=new wi;pr(e,P_,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),n.o(e),Ni(t,n),Qu(this,t),this.outputConfidenceMasks&&(At(t,"confidence_masks"),gt(n,"CONFIDENCE_MASKS:confidence_masks"),eo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>io(this,s,!0,!this.j))),Le(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Le(this,i)}))),this.outputCategoryMask&&(At(t,"category_mask"),gt(n,"CATEGORY_MASK:category_mask"),eo(this,"category_mask"),this.g.Z("category_mask",((i,r)=>{this.categoryMask=io(this,i,!1,!this.j),Le(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Le(this,i)}))),At(t,"quality_scores"),gt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Le(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Vn.prototype.getLabels=Vn.prototype.Da,Vn.prototype.segmentForVideo=Vn.prototype.La,Vn.prototype.segment=Vn.prototype.segment,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(t,e){return yt(Vn,t,{baseOptions:{modelAssetPath:e}})},Vn.createFromModelBuffer=function(t,e){return yt(Vn,t,{baseOptions:{modelAssetBuffer:e}})},Vn.createFromOptions=function(t,e){return yt(Vn,t,e)};Pu=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};Pu.prototype.close=Pu.prototype.close;Yi=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new n0,this.u=new R_,Je(this.h,0,3,this.u),Je(t=this.h,0,1,e=new qt)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,i){let r=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new L_,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var s=new $f;cs(s,3,Vc(!0),!1),cs(s,1,Lc(e.keypoint.x),0),cs(s,2,Lc(e.keypoint.y),0),Nc(i,1,up,s)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new qw;for(s of e.scribble)cs(e=new $f,3,Vc(!0),!1),cs(e,1,Lc(s.x),0),cs(e,2,Lc(s.y),0),Fp(o,1,$f,e);Nc(i,2,up,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Ki(this,t,r);e:{try{let o=new Pu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break e}this.j(o)}finally{ed(this)}a=void 0}return a}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"roi_in"),Wt(t,"norm_rect_in");let e=new wi;pr(e,P_,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),zt(n,"IMAGE:image_in"),zt(n,"ROI:roi_in"),zt(n,"NORM_RECT:norm_rect_in"),n.o(e),Ni(t,n),Qu(this,t),this.outputConfidenceMasks&&(At(t,"confidence_masks"),gt(n,"CONFIDENCE_MASKS:confidence_masks"),eo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>io(this,s,!0,!this.j))),Le(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Le(this,i)}))),this.outputCategoryMask&&(At(t,"category_mask"),gt(n,"CATEGORY_MASK:category_mask"),eo(this,"category_mask"),this.g.Z("category_mask",((i,r)=>{this.categoryMask=io(this,i,!1,!this.j),Le(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Le(this,i)}))),At(t,"quality_scores"),gt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Le(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Yi.prototype.segment=Yi.prototype.segment,Yi.prototype.setOptions=Yi.prototype.o,Yi.createFromModelPath=function(t,e){return yt(Yi,t,{baseOptions:{modelAssetPath:e}})},Yi.createFromModelBuffer=function(t,e){return yt(Yi,t,{baseOptions:{modelAssetBuffer:e}})},Yi.createFromOptions=function(t,e){return yt(Yi,t,e)};_i=class extends ii{constructor(t,e){super(new $i(t,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Je(t=this.h=new D_,0,1,e=new qt)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Lt(this.h,2,Zc(t.displayNamesLocale)):"displayNamesLocale"in t&&Lt(this.h,2),t.maxResults!==void 0?Br(this.h,3,t.maxResults):"maxResults"in t&&Lt(this.h,3),t.scoreThreshold!==void 0?Ve(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&Lt(this.h,4),t.categoryAllowlist!==void 0?wu(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&Lt(this.h,5),t.categoryDenylist!==void 0?wu(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&Lt(this.h,6),this.l(t)}F(t,e){return this.j={detections:[]},Ki(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},gr(this,t,n,e),this.j}m(){var t=new Ti;Wt(t,"input_frame_gpu"),Wt(t,"norm_rect"),At(t,"detections");let e=new wi;pr(e,Yw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),zt(n,"IMAGE:input_frame_gpu"),zt(n,"NORM_RECT:norm_rect"),gt(n,"DETECTIONS:detections"),n.o(e),Ni(t,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(let s of i)i=h_(s),this.j.detections.push(F_(i));Le(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Le(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};_i.prototype.detectForVideo=_i.prototype.G,_i.prototype.detect=_i.prototype.F,_i.prototype.setOptions=_i.prototype.o,_i.createFromModelPath=async function(t,e){return yt(_i,t,{baseOptions:{modelAssetPath:e}})},_i.createFromModelBuffer=function(t,e){return yt(_i,t,{baseOptions:{modelAssetBuffer:e}})},_i.createFromOptions=function(t,e){return yt(_i,t,e)};gp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((t=>{t.close()}))}};gp.prototype.close=gp.prototype.close;ni=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Je(t=this.h=new U_,0,1,e=new qt),this.A=new T_,Je(this.h,0,3,this.A),this.j=new w_,Je(this.h,0,2,this.j),Br(this.j,4,1),Ve(this.j,2,.5),Ve(this.A,2,.5),Ve(this.h,4,.5)}get baseOptions(){return wt(this.h,qt,1)}set baseOptions(t){Je(this.h,0,1,t)}o(t){return"numPoses"in t&&Br(this.j,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ve(this.j,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.h,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ve(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}F(t,e,n){let i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,$x(this),Ki(this,t,i),Kx(this)}G(t,e,n,i){let r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,$x(this),gr(this,t,r,e),Kx(this)}m(){var t=new Ti;Wt(t,"image_in"),Wt(t,"norm_rect"),At(t,"normalized_landmarks"),At(t,"world_landmarks"),At(t,"segmentation_masks");let e=new wi;pr(e,Zw,this.h);let n=new ri;Mi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"NORM_LANDMARKS:normalized_landmarks"),gt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(e),Ni(t,n),Qu(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((i,r)=>{this.landmarks=[];for(let s of i)i=Kc(s),this.landmarks.push(ju(i));Le(this,r)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Le(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,r)=>{this.worldLandmarks=[];for(let s of i)i=Wa(s),this.worldLandmarks.push(Oc(i));Le(this,r)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Le(this,i)})),this.outputSegmentationMasks&&(gt(n,"SEGMENTATION_MASK:segmentation_masks"),eo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,r)=>{this.segmentationMasks=i.map((s=>io(this,s,!0,!this.u))),Le(this,r)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Le(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ni.prototype.detectForVideo=ni.prototype.G,ni.prototype.detect=ni.prototype.F,ni.prototype.setOptions=ni.prototype.o,ni.createFromModelPath=function(t,e){return yt(ni,t,{baseOptions:{modelAssetPath:e}})},ni.createFromModelBuffer=function(t,e){return yt(ni,t,{baseOptions:{modelAssetBuffer:e}})},ni.createFromOptions=function(t,e){return yt(ni,t,e)},ni.POSE_CONNECTIONS=J_});var sm=0,jd=1,am=2;var Qd=1,om=2,rr=3,Gi=0,Bn=1,pi=2,sr=0,Ss=1,Ds=2,ef=3,tf=4,cm=5,Zr=100,lm=101,hm=102,um=103,dm=104,fm=200,pm=201,mm=202,gm=203,Dl=204,Ul=205,xm=206,_m=207,ym=208,vm=209,bm=210,Mm=211,Sm=212,wm=213,Tm=214,hh=0,uh=1,dh=2,ws=3,fh=4,ph=5,mh=6,gh=7,nf=0,Am=1,Em=2,Rr=0,Cm=1,Rm=2,Im=3,xh=4,Pm=5,Lm=6,Dm=7;var rf=300,Us=301,Ns=302,_h=303,yh=304,pc=306,Nl=1e3,er=1001,Fl=1002,Zn=1003,Um=1004;var mc=1005;var li=1006,vh=1007;var ns=1008;var Xi=1009,sf=1010,af=1011,La=1012,bh=1013,is=1014,qi=1015,Ir=1016,Mh=1017,Sh=1018,Da=1020,of=35902,cf=35899,lf=1021,hf=1022,Ii=1023,_a=1026,Ua=1027,wh=1028,Th=1029,Ah=1030,Eh=1031;var Ch=1033,gc=33776,xc=33777,_c=33778,yc=33779,Rh=35840,Ih=35841,Ph=35842,Lh=35843,Dh=36196,Uh=37492,Nh=37496,Fh=37808,Oh=37809,Bh=37810,kh=37811,zh=37812,Vh=37813,Gh=37814,Hh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,Zh=37820,Jh=37821,$h=36492,Kh=36494,jh=36495,Qh=36283,eu=36284,tu=36285,nu=36286;var No=2300,Ol=2301,Ll=2302,kd=2400,zd=2401,Vd=2402;var Nm=3200,Fm=3201;var uf=0,Om=1,Pr="",Tn="srgb",Ts="srgb-linear",Fo="linear",Pt="srgb";var bs=7680;var Gd=519,Bm=512,km=513,zm=514,df=515,Vm=516,Gm=517,Hm=518,Wm=519,Hd=35044,ff=35048;var pf="300 es",Vi=2e3,Oo=2001;function mf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Bo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Xm(){let t=Bo("canvas");return t.style.display="block",t}var E0={},ya=null;function gf(...t){let e="THREE."+t.shift();ya?ya("log",e,...t):console.log(e,...t)}function Qe(...t){let e="THREE."+t.shift();ya?ya("warn",e,...t):console.warn(e,...t)}function ct(...t){let e="THREE."+t.shift();ya?ya("error",e,...t):console.error(e,...t)}function va(...t){let e=t.join(" ");e in E0||(E0[e]=!0,Qe(...t))}function qm(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var Ar=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hd=Math.PI/180,Bl=180/Math.PI;function Na(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[t&255]+In[t>>8&255]+In[t>>16&255]+In[t>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[n&63|128]+In[n>>8&255]+"-"+In[n>>16&255]+In[n>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function y2(t,e){return(t%e+e)%e}function ud(t,e,n){return(1-n)*t+n*e}function So(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Yn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var fe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Er=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(o<=0){e[n+0]=c,e[n+1]=l,e[n+2]=h,e[n+3]=u;return}if(o>=1){e[n+0]=d,e[n+1]=f,e[n+2]=m,e[n+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let A=Math.acos(g),b=Math.sin(A);p=Math.sin(p*A)/b,o=Math.sin(o*A)/b,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+x*o;let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[n]=c,e[n+1]=l,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[n]=o*m+h*u+c*f-l*d,e[n+1]=c*m+h*d+l*u-o*f,e[n+2]=l*m+h*f+o*d-c*u,e[n+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),f=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,n=Math.sin(n*l)/h,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(C0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(C0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dd=new N,C0=new Er,rt=class t{constructor(e,n,i,r,s,a,o,c,l){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],A=r[1],b=r[4],w=r[7],P=r[2],_=r[5],S=r[8];return s[0]=a*x+o*A+c*P,s[3]=a*g+o*b+c*_,s[6]=a*p+o*w+c*S,s[1]=l*x+h*A+u*P,s[4]=l*g+h*b+u*_,s[7]=l*p+h*w+u*S,s[2]=d*x+f*A+m*P,s[5]=d*g+f*b+m*_,s[8]=d*p+f*w+m*S,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return n*a*h-n*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,m=n*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*n-r*c)*x,e[5]=(r*s-o*n)*x,e[6]=f*x,e[7]=(i*c-l*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(fd.makeScale(e,n)),this}rotate(e){return this.premultiply(fd.makeRotation(-e)),this}translate(e,n){return this.premultiply(fd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fd=new rt,R0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v2(){let t={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(r.r=xa(r.r),r.g=xa(r.g),r.b=xa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?Fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return va("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return va("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ts]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:R0,fromXYZ:I0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:R0,fromXYZ:I0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),t}var xt=v2();function Tr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var ra,kl=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ra===void 0&&(ra=Bo("canvas")),ra.width=e.width,ra.height=e.height;let r=ra.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ra}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Bo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Tr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Tr(n[i]/255)*255):n[i]=Tr(n[i]);return{data:n,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b2=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(pd(r[a].image)):s.push(pd(r[a]))}else s=pd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function pd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?kl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var M2=0,md=new N,On=class t extends Ar{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=er,r=er,s=li,a=ns,o=Ii,c=Xi,l=t.DEFAULT_ANISOTROPY,h=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Na(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Qe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nl:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nl:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=rf;On.DEFAULT_ANISOTROPY=1;var Mt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(l+1)/2,w=(f+1)/2,P=(p+1)/2,_=(h+d)/4,S=(u+x)/4,R=(m+g)/4;return b>w&&b>P?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=_/i,s=S/i):w>P?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=_/r,s=R/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=S/s,r=R/s),this.set(i,r,s,n),this}let A=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Ar{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Mt(0,0,e,n),this.scissorTest=!1,this.viewport=new Mt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new On(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new ba(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends zl{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ko=class extends On{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends On{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Bi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Bi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Bi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(s,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),ol.subVectors(this.max,wo),sa.subVectors(e.a,wo),aa.subVectors(e.b,wo),oa.subVectors(e.c,wo),Vr.subVectors(aa,sa),Gr.subVectors(oa,aa),xs.subVectors(sa,oa);let n=[0,-Vr.z,Vr.y,0,-Gr.z,Gr.y,0,-xs.z,xs.y,Vr.z,0,-Vr.x,Gr.z,0,-Gr.x,xs.z,0,-xs.x,-Vr.y,Vr.x,0,-Gr.y,Gr.x,0,-xs.y,xs.x,0];return!gd(n,sa,aa,oa,ol)||(n=[1,0,0,0,1,0,0,0,1],!gd(n,sa,aa,oa,ol))?!1:(cl.crossVectors(Vr,Gr),n=[cl.x,cl.y,cl.z],gd(n,sa,aa,oa,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vr=[new N,new N,new N,new N,new N,new N,new N,new N],Bi=new N,al=new tr,sa=new N,aa=new N,oa=new N,Vr=new N,Gr=new N,xs=new N,wo=new N,ol=new N,cl=new N,_s=new N;function gd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){_s.fromArray(t,s);let o=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),c=e.dot(_s),l=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var S2=new tr,To=new N,xd=new N,Ri=class{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):S2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let n=To.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(To,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(xd)),this.expandByPoint(To.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},br=new N,_d=new N,ll=new N,Hr=new N,yd=new N,hl=new N,vd=new N,As=class{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=br.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,n),br.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){_d.copy(e).add(n).multiplyScalar(.5),ll.copy(n).sub(e).normalize(),Hr.copy(this.origin).sub(_d);let s=e.distanceTo(n)*.5,a=-this.direction.dot(ll),o=Hr.dot(this.direction),c=-Hr.dot(ll),l=Hr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_d).addScaledVector(ll,d),f}intersectSphere(e,n){br.subVectors(e.center,this.origin);let i=br.dot(this.direction),r=br.dot(br)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,n,i,r,s){yd.subVectors(n,e),hl.subVectors(i,e),vd.crossVectors(yd,hl);let a=this.direction.dot(vd),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hr.subVectors(this.origin,e);let c=o*this.direction.dot(hl.crossVectors(Hr,hl));if(c<0)return null;let l=o*this.direction.dot(yd.cross(Hr));if(l<0||c+l>a)return null;let h=-o*Hr.dot(vd);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class t{constructor(e,n,i,r,s,a,o,c,l,h,u,d,f,m,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,h,u,d,f,m,x,g)}set(e,n,i,r,s,a,o,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),s=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=f+m*l,n[5]=d-x*l,n[9]=-o*c,n[2]=x-d*l,n[6]=m+f*l,n[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;n[0]=d+x*o,n[4]=m*o-f,n[8]=a*l,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-m,n[6]=x+d*o,n[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;n[0]=d-x*o,n[4]=-a*u,n[8]=m+f*o,n[1]=f+m*o,n[5]=a*h,n[9]=x-d*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;n[0]=c*h,n[4]=m*l-f,n[8]=d*l+x,n[1]=c*u,n[5]=x*l+d,n[9]=f*l-m,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;n[0]=c*h,n[4]=x-d*u,n[8]=m*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-l*h,n[6]=f*u+m,n[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+x,n[5]=a*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=o*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w2,e,T2)}lookAt(e,n,i){let r=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Wr.crossVectors(i,oi),Wr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Wr.crossVectors(i,oi)),Wr.normalize(),ul.crossVectors(oi,Wr),r[0]=Wr.x,r[4]=ul.x,r[8]=oi.x,r[1]=Wr.y,r[5]=ul.y,r[9]=oi.y,r[2]=Wr.z,r[6]=ul.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],A=i[3],b=i[7],w=i[11],P=i[15],_=r[0],S=r[4],R=r[8],y=r[12],v=r[1],I=r[5],L=r[9],z=r[13],D=r[2],O=r[6],B=r[10],Z=r[14],H=r[3],Q=r[7],ce=r[11],Me=r[15];return s[0]=a*_+o*v+c*D+l*H,s[4]=a*S+o*I+c*O+l*Q,s[8]=a*R+o*L+c*B+l*ce,s[12]=a*y+o*z+c*Z+l*Me,s[1]=h*_+u*v+d*D+f*H,s[5]=h*S+u*I+d*O+f*Q,s[9]=h*R+u*L+d*B+f*ce,s[13]=h*y+u*z+d*Z+f*Me,s[2]=m*_+x*v+g*D+p*H,s[6]=m*S+x*I+g*O+p*Q,s[10]=m*R+x*L+g*B+p*ce,s[14]=m*y+x*z+g*Z+p*Me,s[3]=A*_+b*v+w*D+P*H,s[7]=A*S+b*I+w*O+P*Q,s[11]=A*R+b*L+w*B+P*ce,s[15]=A*y+b*z+w*Z+P*Me,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*f-i*c*f)+x*(+n*c*f-n*l*d+s*a*d-r*a*f+r*l*h-s*c*h)+g*(+n*l*u-n*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-r*o*h-n*c*u+n*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],A=u*g*l-x*d*l+x*c*f-o*g*f-u*c*p+o*d*p,b=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,w=h*x*l-m*u*l+m*o*f-a*x*f-h*o*p+a*u*p,P=m*u*c-h*x*c-m*o*d+a*x*d+h*o*g-a*u*g,_=n*A+i*b+r*w+s*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=A*S,e[1]=(x*d*s-u*g*s-x*r*f+i*g*f+u*r*p-i*d*p)*S,e[2]=(o*g*s-x*c*s+x*r*l-i*g*l-o*r*p+i*c*p)*S,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*f-i*c*f)*S,e[4]=b*S,e[5]=(h*g*s-m*d*s+m*r*f-n*g*f-h*r*p+n*d*p)*S,e[6]=(m*c*s-a*g*s-m*r*l+n*g*l+a*r*p-n*c*p)*S,e[7]=(a*d*s-h*c*s+h*r*l-n*d*l-a*r*f+n*c*f)*S,e[8]=w*S,e[9]=(m*u*s-h*x*s-m*i*f+n*x*f+h*i*p-n*u*p)*S,e[10]=(a*x*s-m*o*s+m*i*l-n*x*l-a*i*p+n*o*p)*S,e[11]=(h*o*s-a*u*s-h*i*l+n*u*l+a*i*f-n*o*f)*S,e[12]=P*S,e[13]=(h*x*r-m*u*r+m*i*d-n*x*d-h*i*g+n*u*g)*S,e[14]=(m*o*r-a*x*r-m*i*c+n*x*c+a*i*g-n*o*g)*S,e[15]=(a*u*r-h*o*r+h*i*c-n*u*c-a*i*d+n*o*d)*S,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,m=s*u,x=a*h,g=a*u,p=o*u,A=c*l,b=c*h,w=c*u,P=i.x,_=i.y,S=i.z;return r[0]=(1-(x+p))*P,r[1]=(f+w)*P,r[2]=(m-b)*P,r[3]=0,r[4]=(f-w)*_,r[5]=(1-(d+p))*_,r[6]=(g+A)*_,r[7]=0,r[8]=(m+b)*S,r[9]=(g-A)*S,r[10]=(1-(d+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=ca.set(r[0],r[1],r[2]).length(),a=ca.set(r[4],r[5],r[6]).length(),o=ca.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ki.copy(this);let l=1/s,h=1/a,u=1/o;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,n.setFromRotationMatrix(ki),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Vi,c=!1){let l=this.elements,h=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(o===Vi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Oo)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Vi,c=!1){let l=this.elements,h=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),m,x;if(c)m=1/(a-s),x=a/(a-s);else if(o===Vi)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Oo)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ca=new N,ki=new St,w2=new N(0,0,0),T2=new N(1,1,1),Wr=new N,ul=new N,oi=new N,P0=new St,L0=new Er,Hi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return L0.setFromEuler(this),this.setFromQuaternion(L0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A2=0,D0=new N,la=new Er,Mr=new St,dl=new N,Ao=new N,E2=new N,C2=new Er,U0=new N(1,0,0),N0=new N(0,1,0),F0=new N(0,0,1),O0={type:"added"},R2={type:"removed"},ha={type:"childadded",child:null},bd={type:"childremoved",child:null},tn=class t extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A2++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new N,n=new Hi,i=new Er,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new rt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return la.setFromAxisAngle(e,n),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,n){return la.setFromAxisAngle(e,n),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(U0,e)}rotateY(e){return this.rotateOnAxis(N0,e)}rotateZ(e){return this.rotateOnAxis(F0,e)}translateOnAxis(e,n){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(U0,e)}translateY(e){return this.translateOnAxis(N0,e)}translateZ(e){return this.translateOnAxis(F0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?dl.copy(e):dl.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Ao,dl,this.up):Mr.lookAt(dl,Ao,this.up),this.quaternion.setFromRotationMatrix(Mr),r&&(Mr.extractRotation(r.matrixWorld),la.setFromRotationMatrix(Mr),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(O0),ha.child=e,this.dispatchEvent(ha),ha.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(R2),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(O0),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,E2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,C2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};tn.DEFAULT_UP=new N(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new N,Sr=new N,Md=new N,wr=new N,ua=new N,da=new N,B0=new N,Sd=new N,wd=new N,Td=new N,Ad=new Mt,Ed=new Mt,Cd=new Mt,Yr=class t{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),zi.subVectors(e,n),r.cross(zi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){zi.subVectors(r,n),Sr.subVectors(i,n),Md.subVectors(e,n);let a=zi.dot(zi),o=zi.dot(Sr),c=zi.dot(Md),l=Sr.dot(Sr),h=Sr.dot(Md),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,wr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wr.x),c.addScaledVector(a,wr.y),c.addScaledVector(o,wr.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ad.setScalar(0),Ed.setScalar(0),Cd.setScalar(0),Ad.fromBufferAttribute(e,n),Ed.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ad,s.x),a.addScaledVector(Ed,s.y),a.addScaledVector(Cd,s.z),a}static isFrontFacing(e,n,i,r){return zi.subVectors(i,n),Sr.subVectors(e,n),zi.cross(Sr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),zi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;ua.subVectors(r,i),da.subVectors(s,i),Sd.subVectors(e,i);let c=ua.dot(Sd),l=da.dot(Sd);if(c<=0&&l<=0)return n.copy(i);wd.subVectors(e,r);let h=ua.dot(wd),u=da.dot(wd);if(h>=0&&u<=h)return n.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),n.copy(i).addScaledVector(ua,a);Td.subVectors(e,s);let f=ua.dot(Td),m=da.dot(Td);if(m>=0&&f<=m)return n.copy(s);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),n.copy(i).addScaledVector(da,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return B0.subVectors(s,r),o=(u-h)/(u-h+(f-m)),n.copy(r).addScaledVector(B0,o);let p=1/(g+x+d);return a=x*p,o=d*p,n.copy(i).addScaledVector(ua,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Rd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ze=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=xt.workingColorSpace){return this.r=e,this.g=n,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=xt.workingColorSpace){if(e=y2(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Rd(a,s,e+1/3),this.g=Rd(a,s,e),this.b=Rd(a,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,n=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Tn){let i=Ym[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return xt.workingToColorSpace(Pn.copy(this),e),Math.round(lt(Pn.r*255,0,255))*65536+Math.round(lt(Pn.g*255,0,255))*256+Math.round(lt(Pn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=xt.workingColorSpace){xt.workingToColorSpace(Pn.copy(this),n);let i=Pn.r,r=Pn.g,s=Pn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,n=xt.workingColorSpace){return xt.workingToColorSpace(Pn.copy(this),n),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Tn){xt.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,i=Pn.g,r=Pn.b;return e!==Tn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Xr),this.setHSL(Xr.h+e,Xr.s+n,Xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Xr),e.getHSL(fl);let i=ud(Xr.h,fl.h,n),r=ud(Xr.s,fl.s,n),s=ud(Xr.l,fl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ze;ze.NAMES=Ym;var I2=0,nr=class extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Ss,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ul,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Qe(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ul&&(i.blendDst=this.blendDst),this.blendEquation!==Zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new N,pl=new fe,P2=0,Yt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P2++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pl.fromBufferAttribute(this,n),pl.applyMatrix3(e),this.setXY(n,pl.x,pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(e),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(e),this.setXYZ(n,en.x,en.y,en.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=So(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=So(n,this.array)),n}setX(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=So(n,this.array)),n}setY(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=So(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=So(n,this.array)),n}setW(e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Yn(n,this.array),i=Yn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array),s=Yn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hd&&(e.usage=this.usage),e}};var zo=class extends Yt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Vo=class extends Yt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var at=class extends Yt{constructor(e,n,i){super(new Float32Array(e),n,i)}},L2=0,Ei=new St,Id=new tn,fa=new N,ci=new tr,Eo=new tr,xn=new N,Ct=class t extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Vo:zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,n,i){return Ei.makeTranslation(e,n,i),this.applyMatrix4(Ei),this}scale(e,n,i){return Ei.makeScale(e,n,i),this.applyMatrix4(Ei),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(ci.min,Eo.min),ci.expandByPoint(xn),xn.addVectors(ci.max,Eo.max),ci.expandByPoint(xn)):(ci.expandByPoint(Eo.min),ci.expandByPoint(Eo.max))}ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xn));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xn.fromBufferAttribute(o,l),c&&(fa.fromBufferAttribute(e,l),xn.add(fa)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new N,c[R]=new N;let l=new N,h=new N,u=new N,d=new fe,f=new fe,m=new fe,x=new N,g=new N;function p(R,y,v){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,y),m.fromBufferAttribute(s,v),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[R].add(x),o[y].add(x),o[v].add(x),c[R].add(g),c[y].add(g),c[v].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let R=0,y=A.length;R<y;++R){let v=A[R],I=v.start,L=v.count;for(let z=I,D=I+L;z<D;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new N,w=new N,P=new N,_=new N;function S(R){P.fromBufferAttribute(r,R),_.copy(P);let y=o[R];b.copy(y),b.sub(P.multiplyScalar(P.dot(y))).normalize(),w.crossVectors(_,y);let I=w.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,y=A.length;R<y;++R){let v=A[R],I=v.start,L=v.count;for(let z=I,D=I+L;z<D;z+=3)S(e.getX(z+0)),S(e.getX(z+1)),S(e.getX(z+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new N,s=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)xn.fromBufferAttribute(e,n),xn.normalize(),e.setXYZ(n,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Yt(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(n))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},k0=new St,ys=new As,ml=new Ri,z0=new N,gl=new N,xl=new N,_l=new N,Pd=new N,yl=new N,V0=new N,vl=new N,ht=class extends tn{constructor(e=new Ct,n=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){yl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Pd.fromBufferAttribute(u,e),a?yl.addScaledVector(Pd,h):yl.addScaledVector(Pd.sub(n),h))}n.add(yl)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ys.copy(e.ray).recast(e.near),!(ml.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ml,z0)===null||ys.origin.distanceToSquared(z0)>(e.far-e.near)**2))&&(k0.copy(s).invert(),ys.copy(e.ray).applyMatrix4(k0),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ys)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],A=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=A,P=b;w<P;w+=3){let _=o.getX(w),S=o.getX(w+1),R=o.getX(w+2);r=bl(this,p,e,i,l,h,u,_,S,R),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let A=o.getX(g),b=o.getX(g+1),w=o.getX(g+2);r=bl(this,a,e,i,l,h,u,A,b,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],A=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=A,P=b;w<P;w+=3){let _=w,S=w+1,R=w+2;r=bl(this,p,e,i,l,h,u,_,S,R),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let A=g,b=g+1,w=g+2;r=bl(this,a,e,i,l,h,u,A,b,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function D2(t,e,n,i,r,s,a,o){let c;if(e.side===Bn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Gi,o),c===null)return null;vl.copy(o),vl.applyMatrix4(t.matrixWorld);let l=n.ray.origin.distanceTo(vl);return l<n.near||l>n.far?null:{distance:l,point:vl.clone(),object:t}}function bl(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,gl),t.getVertexPosition(c,xl),t.getVertexPosition(l,_l);let h=D2(t,e,n,i,gl,xl,_l,V0);if(h){let u=new N;Yr.getBarycoord(V0,gl,xl,_l,u),r&&(h.uv=Yr.getInterpolatedAttribute(r,o,c,l,u,new fe)),s&&(h.uv1=Yr.getInterpolatedAttribute(s,o,c,l,u,new fe)),a&&(h.normal=Yr.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};Yr.getNormal(gl,xl,_l,d.normal),h.face=d,h.barycoord=u}return h}var Cr=class t extends Ct{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,g,p,A,b,w,P,_,S,R,y){let v=w/S,I=P/R,L=w/2,z=P/2,D=_/2,O=S+1,B=R+1,Z=0,H=0,Q=new N;for(let ce=0;ce<B;ce++){let Me=ce*I-z;for(let $e=0;$e<O;$e++){let Ke=$e*v-L;Q[x]=Ke*A,Q[g]=Me*b,Q[p]=D,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=_>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push($e/S),u.push(1-ce/R),Z+=1}}for(let ce=0;ce<R;ce++)for(let Me=0;Me<S;Me++){let $e=d+Me+O*ce,Ke=d+Me+O*(ce+1),ft=d+(Me+1)+O*(ce+1),ut=d+(Me+1)+O*ce;c.push($e,Ke,ut),c.push(Ke,ft,ut),H+=6}o.addGroup(f,H,y),f+=H,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Dn(t){let e={};for(let n=0;n<t.length;n++){let i=Fs(t[n]);for(let r in i)e[r]=i[r]}return e}function U2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function xf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var iu={clone:Fs,merge:Dn},N2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N2,this.fragmentShader=F2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=U2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Go=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qr=new N,G0=new fe,H0=new fe,on=class extends Go{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Bl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,n){return this.getViewBounds(e,G0,H0),n.subVectors(H0,G0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(hd*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},pa=-90,ma=1,Gl=class extends tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(pa,ma,e,n);r.layers=this.layers,this.add(r);let s=new on(pa,ma,e,n);s.layers=this.layers,this.add(s);let a=new on(pa,ma,e,n);a.layers=this.layers,this.add(a);let o=new on(pa,ma,e,n);o.layers=this.layers,this.add(o);let c=new on(pa,ma,e,n);c.layers=this.layers,this.add(c);let l=new on(pa,ma,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(let l of n)this.remove(l);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ho=class extends On{constructor(e=[],n=Us,i,r,s,a,o,c,l,h){super(e,n,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hl=class extends Ci{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ho(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cr(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:sr});s.uniforms.tEquirect.value=n;let a=new ht(r,s),o=n.minFilter;return n.minFilter===ns&&(n.minFilter=li),new Gl(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},cn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},O2={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O2)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Wo=class t{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xo=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var qo=class extends On{constructor(e=null,n=1,i=1,r,s,a,o,c,l=Zn,h=Zn,u,d){super(null,a,o,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends Yt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ga=new St,W0=new St,Ml=[],X0=new tr,B2=new St,Co=new ht,Ro=new Ri,Yo=class extends ht{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,B2)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ga),X0.copy(e.boundingBox).applyMatrix4(ga),this.boundingBox.union(X0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ga),Ro.copy(e.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(Ro)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ga),W0.multiplyMatrices(i,ga),Co.matrixWorld=W0,Co.raycast(e,Ml);for(let a=0,o=Ml.length;a<o;a++){let c=Ml[a];c.instanceId=s,c.object=this,n.push(c)}Ml.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(r*this.count),r,this.count,wh,qi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ld=new N,k2=new N,z2=new rt,Ln=class{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Ld.subVectors(i,n).cross(k2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Ld),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||z2.getNormalMatrix(e),r=this.coplanarPoint(Ld).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Ri,V2=new fe(.5,.5),Sl=new N,wa=class{constructor(e=new Ln,n=new Ln,i=new Ln,r=new Ln,s=new Ln,a=new Ln){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Vi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],A=s[12],b=s[13],w=s[14],P=s[15];if(r[0].setComponents(l-a,f-h,p-m,P-A).normalize(),r[1].setComponents(l+a,f+h,p+m,P+A).normalize(),r[2].setComponents(l+o,f+u,p+x,P+b).normalize(),r[3].setComponents(l-o,f-u,p-x,P-b).normalize(),i)r[4].setComponents(c,d,g,w).normalize(),r[5].setComponents(l-c,f-d,p-g,P-w).normalize();else if(r[4].setComponents(l-c,f-d,p-g,P-w).normalize(),n===Vi)r[5].setComponents(l+c,f+d,p+g,P+w).normalize();else if(n===Oo)r[5].setComponents(c,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let n=V2.distanceTo(e.center);return vs.radius=.7071067811865476+n,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wl=new N,Xl=new N,q0=new St,Io=new As,wl=new Ri,Dd=new N,Y0=new N,Ta=class extends tn{constructor(e=new Ct,n=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Wl.fromBufferAttribute(n,r-1),Xl.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new at(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),wl.radius+=s,e.ray.intersectsSphere(wl)===!1)return;q0.copy(r).invert(),Io.copy(e.ray).applyMatrix4(q0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),A=h.getX(x+1),b=Tl(this,e,Io,c,p,A,x);b&&n.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Tl(this,e,Io,c,x,g,m-1);p&&n.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=Tl(this,e,Io,c,x,x+1,x);p&&n.push(p)}if(this.isLineLoop){let x=Tl(this,e,Io,c,m-1,f,m-1);x&&n.push(x)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Tl(t,e,n,i,r,s,a){let o=t.geometry.attributes.position;if(Wl.fromBufferAttribute(o,r),Xl.fromBufferAttribute(o,s),n.distanceSqToSegment(Wl,Xl,Dd,Y0)>i)return;Dd.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(Dd);if(!(l<e.near||l>e.far))return{distance:l,point:Y0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Zo=class extends Ta{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends nr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Z0=new St,Wd=new As,Al=new Ri,El=new N,Cs=class extends tn{constructor(e=new Ct,n=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;Z0.copy(r).invert(),Wd.copy(e.ray).applyMatrix4(Z0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);El.fromBufferAttribute(u,g),J0(El,g,c,r,e,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)El.fromBufferAttribute(u,m),J0(El,m,c,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function J0(t,e,n,i,r,s,a){let o=Wd.distanceSqToPoint(t);if(o<n){let c=new N;Wd.closestPointToPoint(t,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rs=class extends On{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jo=class extends On{constructor(e,n,i=is,r,s,a,o=Zn,c=Zn,l,h=_a,u=1){if(h!==_a&&h!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},$o=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ko=class t extends Ct{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],c=[],l=new N,h=new fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class t extends Ct{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;A(),a===!1&&(e>0&&b(!0),n>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function A(){let w=new N,P=new N,_=0,S=(n-e)/i;for(let R=0;R<=s;R++){let y=[],v=R/s,I=v*(n-e)+e;for(let L=0;L<=r;L++){let z=L/r,D=z*c+o,O=Math.sin(D),B=Math.cos(D);P.x=I*O,P.y=-v*i+g,P.z=I*B,u.push(P.x,P.y,P.z),w.set(O,S,B).normalize(),d.push(w.x,w.y,w.z),f.push(z,1-v),y.push(m++)}x.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){let v=x[y][R],I=x[y+1][R],L=x[y+1][R+1],z=x[y][R+1];(e>0||y!==0)&&(h.push(v,I,z),_+=3),(n>0||y!==s-1)&&(h.push(I,L,z),_+=3)}l.addGroup(p,_,0),p+=_}function b(w){let P=m,_=new fe,S=new N,R=0,y=w===!0?e:n,v=w===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=r;L++){let D=L/r*c+o,O=Math.cos(D),B=Math.sin(D);S.x=y*B,S.y=g*v,S.z=y*O,u.push(S.x,S.y,S.z),d.push(0,v,0),_.x=O*.5+.5,_.y=B*.5*v+.5,f.push(_.x,_.y),m++}for(let L=0;L<r;L++){let z=P+L,D=I+L;w===!0?h.push(D,D+1,z):h.push(D+1,D,z),R+=3}l.addGroup(p,R,w===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class t extends ui{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=n||(a.isVector2?new fe:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new N,r=[],s=[],a=[],o=new N,c=new St;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new N)}s[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends di{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,n=new fe){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Aa{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _f(){let t=0,e=0,n=0,i=0;function r(s,a,o,c){t=s,e=o,n=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var Cl=new N,Ud=new _f,Nd=new _f,Fd=new _f,ir=class extends di{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new N){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(Cl.subVectors(r[0],r[1]).add(r[0]),l=Cl);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Cl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ud.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Nd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Fd.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Nd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Fd.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ud.calc(c),Nd.calc(c),Fd.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $0(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,c=t*o;return(2*n-2*i+s+a)*c+(-3*n+3*i-2*s-a)*o+s*t+n}function G2(t,e){let n=1-t;return n*n*e}function H2(t,e){return 2*(1-t)*t*e}function W2(t,e){return t*t*e}function Do(t,e,n,i){return G2(t,e)+H2(t,n)+W2(t,i)}function X2(t,e){let n=1-t;return n*n*n*e}function q2(t,e){let n=1-t;return 3*n*n*t*e}function Y2(t,e){return 3*(1-t)*t*t*e}function Z2(t,e){return t*t*t*e}function Uo(t,e,n,i,r){return X2(t,e)+q2(t,n)+Y2(t,i)+Z2(t,r)}var Qo=class extends di{constructor(e=new fe,n=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new fe){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Uo(e,r.x,s.x,a.x,o.x),Uo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends di{constructor(e=new N,n=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new N){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Uo(e,r.x,s.x,a.x,o.x),Uo(e,r.y,s.y,a.y,o.y),Uo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends di{constructor(e=new fe,n=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new fe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new fe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends di{constructor(e=new N,n=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new N){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new N){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends di{constructor(e=new fe,n=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new fe){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Do(e,r.x,s.x,a.x),Do(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends di{constructor(e=new N,n=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new N){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Do(e,r.x,s.x,a.x),Do(e,r.y,s.y,a.y),Do(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new fe){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set($0(o,c.x,l.x,h.x,u.x),$0(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new fe().fromArray(r))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:ir,CubicBezierCurve:Qo,CubicBezierCurve3:Yl,EllipseCurve:Aa,LineCurve:ec,LineCurve3:Zl,QuadraticBezierCurve:tc,QuadraticBezierCurve3:nc,SplineCurve:ic}),$l=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new Jl[r.type]().fromJSON(r))}return this}},rc=class extends $l{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new ec(this.currentPoint.clone(),new fe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new tc(this.currentPoint.clone(),new fe(e,n),new fe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Qo(this.currentPoint.clone(),new fe(e,n),new fe(i,r),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new ic(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,n+c,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,n+h,i,r,s,a,o,c),this}absellipse(e,n,i,r,s,a,o,c){let l=new Aa(e,n,i,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ea=class extends rc{constructor(e){super(e),this.uuid=Na(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new rc().fromJSON(r))}return this}};function J2(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=Zm(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=e3(t,e,s,n)),t.length>80*n){o=t[0],c=t[1];let h=o,u=c;for(let d=n;d<r;d+=n){let f=t[d],m=t[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return sc(s,a,n,o,c,l,0),a}function Zm(t,e,n,i,r){let s;if(r===u3(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=K0(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=K0(a/i|0,t[a],t[a+1],s);return s&&Ca(s,s.next)&&(oc(s),s=s.next),s}function Is(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ca(n,n.next)||Vt(n.prev,n,n.next)===0)){if(oc(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function sc(t,e,n,i,r,s,a){if(!t)return;!a&&s&&s3(t,i,r,s);let o=t;for(;t.prev!==t.next;){let c=t.prev,l=t.next;if(s?K2(t,i,r,s):$2(t)){e.push(c.i,t.i,l.i),oc(t),t=l.next,o=l.next;continue}if(t=l,t===o){a?a===1?(t=j2(Is(t),e),sc(t,e,n,i,r,s,2)):a===2&&Q2(t,e,n,i,r,s):sc(Is(t),e,n,i,r,s,1);break}}}function $2(t){let e=t.prev,n=t,i=t.next;if(Vt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,c=n.y,l=i.y,h=Math.min(r,s,a),u=Math.min(o,c,l),d=Math.max(r,s,a),f=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Lo(r,o,s,c,a,l,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function K2(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Vt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),p=Xd(f,m,e,n,i),A=Xd(x,g,e,n,i),b=t.prevZ,w=t.nextZ;for(;b&&b.z>=p&&w&&w.z<=A;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&Lo(o,h,c,u,l,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&w!==r&&w!==a&&Lo(o,h,c,u,l,d,w.x,w.y)&&Vt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&Lo(o,h,c,u,l,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=A;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&w!==r&&w!==a&&Lo(o,h,c,u,l,d,w.x,w.y)&&Vt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function j2(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Ca(i,r)&&$m(i,n,n.next,r)&&ac(i,r)&&ac(r,i)&&(e.push(i.i,n.i,r.i),oc(n),oc(n.next),n=t=r),n=n.next}while(n!==t);return Is(n)}function Q2(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c3(a,o)){let c=Km(a,o);a=Is(a,a.next),c=Is(c,c.next),sc(a,e,n,i,r,s,0),sc(c,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function e3(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,c=s<a-1?e[s+1]*i:t.length,l=Zm(t,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(o3(l))}r.sort(t3);for(let s=0;s<r.length;s++)n=n3(r[s],n);return n}function t3(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function n3(t,e){let n=i3(t,e);if(!n)return e;let i=Km(n,t);return Is(i,i.next),Is(n,n.next)}function i3(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(Ca(t,n))return n;do{if(Ca(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&Jm(r<l?i:s,r,c,l,r<l?s:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);ac(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&r3(a,n)))&&(a=n,h=u)}n=n.next}while(n!==o);return a}function r3(t,e){return Vt(t.prev,t,e.prev)<0&&Vt(e.next,t,t.next)<0}function s3(t,e,n,i){let r=t;do r.z===0&&(r.z=Xd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,a3(r)}function a3(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<n&&(o++,a=a.nextZ,!!a);l++);let c=n;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Xd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function o3(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Jm(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Lo(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Jm(t,e,n,i,r,s,a,o)}function c3(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!l3(t,e)&&(ac(t,e)&&ac(e,t)&&h3(t,e)&&(Vt(t.prev,t,e.prev)||Vt(t,e.prev,e))||Ca(t,e)&&Vt(t.prev,t,t.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ca(t,e){return t.x===e.x&&t.y===e.y}function $m(t,e,n,i){let r=Il(Vt(t,e,n)),s=Il(Vt(t,e,i)),a=Il(Vt(n,i,t)),o=Il(Vt(n,i,e));return!!(r!==s&&a!==o||r===0&&Rl(t,n,e)||s===0&&Rl(t,i,e)||a===0&&Rl(n,t,i)||o===0&&Rl(n,e,i))}function Rl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Il(t){return t>0?1:t<0?-1:0}function l3(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&$m(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ac(t,e){return Vt(t.prev,t,t.next)<0?Vt(t,e,t.next)>=0&&Vt(t,t.prev,e)>=0:Vt(t,e,t.prev)<0||Vt(t,t.next,e)<0}function h3(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Km(t,e){let n=qd(t.i,t.x,t.y),i=qd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function K0(t,e,n,i){let r=qd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function qd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u3(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var Yd=class{static triangulate(e,n,i=2){return J2(e,n,i)}},Ms=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];j0(e),Q0(i,e);let a=e.length;n.forEach(j0);for(let c=0;c<n.length;c++)r.push(a),a+=n[c].length,Q0(i,n[c]);let o=Yd.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function j0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Q0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var cc=class t extends Ct{constructor(e=new Ea([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function a(o){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,A=n.UVGenerator!==void 0?n.UVGenerator:d3,b,w=!1,P,_,S,R;p&&(b=p.getSpacedPoints(h),w=!0,d=!1,P=p.computeFrenetFrames(h,!1),_=new N,S=new N,R=new N),d||(g=0,f=0,m=0,x=0);let y=o.extractPoints(l),v=y.shape,I=y.holes;if(!Ms.isClockWise(v)){v=v.reverse();for(let ie=0,C=I.length;ie<C;ie++){let ne=I[ie];Ms.isClockWise(ne)&&(I[ie]=ne.reverse())}}function z(ie){let ne=10000000000000001e-36,ae=ie[0];for(let he=1;he<=ie.length;he++){let se=he%ie.length,Se=ie[se],pe=Se.x-ae.x,Te=Se.y-ae.y,E=pe*pe+Te*Te,M=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ae.x),Math.abs(ae.y)),G=ne*M*M;if(E<=G){ie.splice(se,1),he--;continue}ae=Se}}z(v),I.forEach(z);let D=I.length,O=v;for(let ie=0;ie<D;ie++){let C=I[ie];v=v.concat(C)}function B(ie,C,ne){return C||ct("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(C,ne)}let Z=v.length;function H(ie,C,ne){let ae,he,se,Se=ie.x-C.x,pe=ie.y-C.y,Te=ne.x-ie.x,E=ne.y-ie.y,M=Se*Se+pe*pe,G=Se*E-pe*Te;if(Math.abs(G)>Number.EPSILON){let Y=Math.sqrt(M),ee=Math.sqrt(Te*Te+E*E),q=C.x-pe/Y,Ue=C.y+Se/Y,ge=ne.x-E/ee,Ne=ne.y+Te/ee,Re=((ge-q)*E-(Ne-Ue)*Te)/(Se*E-pe*Te);ae=q+Se*Re-ie.x,he=Ue+pe*Re-ie.y;let re=ae*ae+he*he;if(re<=2)return new fe(ae,he);se=Math.sqrt(re/2)}else{let Y=!1;Se>Number.EPSILON?Te>Number.EPSILON&&(Y=!0):Se<-Number.EPSILON?Te<-Number.EPSILON&&(Y=!0):Math.sign(pe)===Math.sign(E)&&(Y=!0),Y?(ae=-pe,he=Se,se=Math.sqrt(M)):(ae=Se,he=pe,se=Math.sqrt(M/2))}return new fe(ae/se,he/se)}let Q=[];for(let ie=0,C=O.length,ne=C-1,ae=ie+1;ie<C;ie++,ne++,ae++)ne===C&&(ne=0),ae===C&&(ae=0),Q[ie]=H(O[ie],O[ne],O[ae]);let ce=[],Me,$e=Q.concat();for(let ie=0,C=D;ie<C;ie++){let ne=I[ie];Me=[];for(let ae=0,he=ne.length,se=he-1,Se=ae+1;ae<he;ae++,se++,Se++)se===he&&(se=0),Se===he&&(Se=0),Me[ae]=H(ne[ae],ne[se],ne[Se]);ce.push(Me),$e=$e.concat(Me)}let Ke;if(g===0)Ke=Ms.triangulateShape(O,I);else{let ie=[],C=[];for(let ne=0;ne<g;ne++){let ae=ne/g,he=f*Math.cos(ae*Math.PI/2),se=m*Math.sin(ae*Math.PI/2)+x;for(let Se=0,pe=O.length;Se<pe;Se++){let Te=B(O[Se],Q[Se],se);ke(Te.x,Te.y,-he),ae===0&&ie.push(Te)}for(let Se=0,pe=D;Se<pe;Se++){let Te=I[Se];Me=ce[Se];let E=[];for(let M=0,G=Te.length;M<G;M++){let Y=B(Te[M],Me[M],se);ke(Y.x,Y.y,-he),ae===0&&E.push(Y)}ae===0&&C.push(E)}}Ke=Ms.triangulateShape(ie,C)}let ft=Ke.length,ut=m+x;for(let ie=0;ie<Z;ie++){let C=d?B(v[ie],$e[ie],ut):v[ie];w?(S.copy(P.normals[0]).multiplyScalar(C.x),_.copy(P.binormals[0]).multiplyScalar(C.y),R.copy(b[0]).add(S).add(_),ke(R.x,R.y,R.z)):ke(C.x,C.y,0)}for(let ie=1;ie<=h;ie++)for(let C=0;C<Z;C++){let ne=d?B(v[C],$e[C],ut):v[C];w?(S.copy(P.normals[ie]).multiplyScalar(ne.x),_.copy(P.binormals[ie]).multiplyScalar(ne.y),R.copy(b[ie]).add(S).add(_),ke(R.x,R.y,R.z)):ke(ne.x,ne.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let C=ie/g,ne=f*Math.cos(C*Math.PI/2),ae=m*Math.sin(C*Math.PI/2)+x;for(let he=0,se=O.length;he<se;he++){let Se=B(O[he],Q[he],ae);ke(Se.x,Se.y,u+ne)}for(let he=0,se=I.length;he<se;he++){let Se=I[he];Me=ce[he];for(let pe=0,Te=Se.length;pe<Te;pe++){let E=B(Se[pe],Me[pe],ae);w?ke(E.x,E.y+b[h-1].y,b[h-1].x+ne):ke(E.x,E.y,u+ne)}}}K(),te();function K(){let ie=r.length/3;if(d){let C=0,ne=Z*C;for(let ae=0;ae<ft;ae++){let he=Ke[ae];De(he[2]+ne,he[1]+ne,he[0]+ne)}C=h+g*2,ne=Z*C;for(let ae=0;ae<ft;ae++){let he=Ke[ae];De(he[0]+ne,he[1]+ne,he[2]+ne)}}else{for(let C=0;C<ft;C++){let ne=Ke[C];De(ne[2],ne[1],ne[0])}for(let C=0;C<ft;C++){let ne=Ke[C];De(ne[0]+Z*h,ne[1]+Z*h,ne[2]+Z*h)}}i.addGroup(ie,r.length/3-ie,0)}function te(){let ie=r.length/3,C=0;we(O,C),C+=O.length;for(let ne=0,ae=I.length;ne<ae;ne++){let he=I[ne];we(he,C),C+=he.length}i.addGroup(ie,r.length/3-ie,1)}function we(ie,C){let ne=ie.length;for(;--ne>=0;){let ae=ne,he=ne-1;he<0&&(he=ie.length-1);for(let se=0,Se=h+g*2;se<Se;se++){let pe=Z*se,Te=Z*(se+1),E=C+ae+pe,M=C+he+pe,G=C+he+Te,Y=C+ae+Te;st(E,M,G,Y)}}}function ke(ie,C,ne){c.push(ie),c.push(C),c.push(ne)}function De(ie,C,ne){vt(ie),vt(C),vt(ne);let ae=r.length/3,he=A.generateTopUV(i,r,ae-3,ae-2,ae-1);Xe(he[0]),Xe(he[1]),Xe(he[2])}function st(ie,C,ne,ae){vt(ie),vt(C),vt(ae),vt(C),vt(ne),vt(ae);let he=r.length/3,se=A.generateSideWallUV(i,r,he-6,he-3,he-2,he-1);Xe(se[0]),Xe(se[1]),Xe(se[3]),Xe(se[1]),Xe(se[2]),Xe(se[3])}function vt(ie){r.push(c[ie*3+0]),r.push(c[ie*3+1]),r.push(c[ie*3+2])}function Xe(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return f3(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Jl[r.type]().fromJSON(r)),new t(i,e.options)}},d3={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new fe(s,a),new fe(o,c),new fe(l,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],c=e[n*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new fe(a,1-c),new fe(l,1-u),new fe(d,1-m),new fe(x,1-p)]:[new fe(o,1-c),new fe(h,1-u),new fe(f,1-m),new fe(g,1-p)]}};function f3(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var Kr=class t extends Ct{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=n/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let A=p*d-a;for(let b=0;b<l;b++){let w=b*u-s;m.push(w,-A,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let b=A+l*p,w=A+l*(p+1),P=A+1+l*(p+1),_=A+1+l*p;f.push(b,w,_),f.push(w,P,_)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},lc=class t extends Ct{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],h=[],u=e,d=(n-e)/r,f=new N,m=new fe;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/n+1)/2,m.y=(f.y/n+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let A=p+g,b=A,w=A+i+1,P=A+i+2,_=A+1;o.push(b,w,_),o.push(w,P,_)}}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var jr=class t extends Ct{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,d=new N,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let A=[],b=p/i,w=0;p===0&&a===0?w=.5/n:p===i&&c===Math.PI&&(w=-.5/n);for(let P=0;P<=n;P++){let _=P/n;u.x=-e*Math.cos(r+_*s)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(r+_*s)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(_+w,1-b),A.push(l++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<n;A++){let b=h[p][A+1],w=h[p][A],P=h[p+1][A],_=h[p+1][A+1];(p!==0||a>0)&&f.push(b,w,_),(p!==i-1||c<Math.PI)&&f.push(w,P,_)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qr=class t extends Ct{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let x=m/r*s,g=f/i*Math.PI*2;u.x=(e+n*Math.cos(g))*Math.cos(x),u.y=(e+n*Math.cos(g))*Math.sin(x),u.z=n*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let x=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,A=(r+1)*f+m;a.push(x,g,A),a.push(g,p,A)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ps=class t extends Ct{constructor(e=new nc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new fe,h=new N,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function x(){for(let b=0;b<n;b++)g(b);g(s===!1?n:0),A(),p()}function g(b){h=e.getPointAt(b/n,h);let w=a.normals[b],P=a.binormals[b];for(let _=0;_<=r;_++){let S=_/r*Math.PI*2,R=Math.sin(S),y=-Math.cos(S);c.x=y*w.x+R*P.x,c.y=y*w.y+R*P.y,c.z=y*w.z+R*P.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=n;b++)for(let w=1;w<=r;w++){let P=(r+1)*(b-1)+(w-1),_=(r+1)*b+(w-1),S=(r+1)*b+w,R=(r+1)*(b-1)+w;m.push(P,_,R),m.push(_,S,R)}}function A(){for(let b=0;b<=n;b++)for(let w=0;w<=r;w++)l.x=b/n,l.y=w/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new Jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $n=class extends nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wi=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kl=class extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pl(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function p3(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ls=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends Ls{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kd,endingEnd:kd}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zd:s=e,o=2*n-i;break;case Vd:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zd:a=e,c=2*i-n;break;case Vd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-n)/(r-n),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,A=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,w=f*g-f*x;for(let P=0;P!==o;++P)s[P]=p*a[h+P]+A*a[l+P]+b*a[c+P]+w*a[u+P];return s}},eh=class extends Ls{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},th=class extends Ls{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pl(n,this.TimeBufferType),this.values=Pl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Pl(e.times,Array),values:Pl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case No:n=this.InterpolantFactoryMethodDiscrete;break;case Ol:n=this.InterpolantFactoryMethodLinear;break;case Ll:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&p3(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ll,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=n[u+m];if(x!==n[d+m]||x!==n[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ol;var es=class extends fi{constructor(e,n,i){super(e,n,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=No;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}};nh.prototype.ValueTypeName="color";var ih=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}};ih.prototype.ValueTypeName="number";var rh=class extends Ls{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(r-n),l=e*o;for(let h=l+o;l!==h;l+=4)Er.slerpFlat(s,0,a,l-o,a,l,c);return s}},hc=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};hc.prototype.ValueTypeName="quaternion";hc.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends fi{constructor(e,n,i){super(e,n,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=No;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends fi{constructor(e,n,i,r){super(e,n,i,r)}};sh.prototype.ValueTypeName="vector";var ah=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new ah,oh=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=class extends tn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},uc=class extends Ra{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Od=new St,em=new N,tm=new N,ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;em.setFromMatrixPosition(e.matrixWorld),n.position.copy(em),tm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(tm),n.updateMatrixWorld(),Od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nm=new St,Po=new N,Bd=new N,Zd=class extends ch{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),Bd.copy(i.position),Bd.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Bd),i.updateMatrixWorld(),r.makeTranslation(-Po.x,-Po.y,-Po.z),nm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nm,i.coordinateSystem,i.reversedDepth)}},Ia=class extends Ra{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},dc=class extends Go{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Jd=class extends ch{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends Ra{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Jd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lh=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yf="\\[\\]\\.:\\/",m3=new RegExp("["+yf+"]","g"),vf="[^"+yf+"]",g3="[^"+yf.replace("\\.","")+"]",x3=/((?:WC+[\/:])*)/.source.replace("WC",vf),_3=/(WCOD+)?/.source.replace("WCOD",g3),y3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),v3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),b3=new RegExp("^"+x3+_3+y3+v3+"$"),M3=["material","materials","bones","map"],$d=class{constructor(e,n,i){let r=i||Ot.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ot=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m3,"")}static parseTrackName(e){let n=b3.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);M3.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=n.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=$d;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pT=new Float32Array(1);var im=new St,fc=class{constructor(e,n,i=0,r=1/0){this.ray=new As(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):ct("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return im.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(im),this}intersectObject(e,n=!0,i=[]){return Kd(e,this,i,n),i.sort(rm),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Kd(e[r],this,i,n);return i.sort(rm),i}};function rm(t,e){return t.distance-e.distance}function Kd(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){let s=t.children;for(let a=0,o=s.length;a<o;a++)Kd(s[a],e,n,!0)}}function bf(t,e,n,i){let r=S3(i);switch(n){case lf:return t*e;case wh:return t*e/r.components*r.byteLength;case Th:return t*e/r.components*r.byteLength;case Ah:return t*e*2/r.components*r.byteLength;case Eh:return t*e*2/r.components*r.byteLength;case hf:return t*e*3/r.components*r.byteLength;case Ii:return t*e*4/r.components*r.byteLength;case Ch:return t*e*4/r.components*r.byteLength;case gc:case xc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _c:case yc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Lh:return Math.max(t,16)*Math.max(e,8)/4;case Rh:case Ph:return Math.max(t,8)*Math.max(e,8)/2;case Dh:case Uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Nh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case kh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case $h:case Kh:case jh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Qh:case eu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case tu:case nu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function S3(t){switch(t){case Xi:case sf:return{byteLength:1,components:1};case La:case af:case Ir:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case is:case bh:case qi:return{byteLength:4,components:1};case of:case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function bg(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function I3(t){let e=new WeakMap;function n(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(t.bindBuffer(l,o),u.length===0)t.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];t.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var P3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L3=`#ifdef USE_ALPHAHASH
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
#endif`,D3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O3=`#ifdef USE_AOMAP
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
#endif`,B3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k3=`#ifdef USE_BATCHING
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
#endif`,z3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W3=`#ifdef USE_IRIDESCENCE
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
#endif`,X3=`#ifdef USE_BUMPMAP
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
#endif`,q3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ey=`#define PI 3.141592653589793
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
} // validated`,ty=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ny=`vec3 transformedNormal = objectNormal;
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
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,my=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,My=`uniform bool receiveShadow;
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
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cy=`PhysicalMaterial material;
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
#endif`,Ry=`uniform sampler2D dfgLUT;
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
}`,Iy=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,By=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,Vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Ov=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,eb=`#define STANDARD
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
}`,tb=`#define STANDARD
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,rb=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ab=`#include <common>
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
}`,ob=`uniform vec3 color;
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
}`,cb=`uniform float rotation;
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
}`,lb=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:P3,alphahash_pars_fragment:L3,alphamap_fragment:D3,alphamap_pars_fragment:U3,alphatest_fragment:N3,alphatest_pars_fragment:F3,aomap_fragment:O3,aomap_pars_fragment:B3,batching_pars_vertex:k3,batching_vertex:z3,begin_vertex:V3,beginnormal_vertex:G3,bsdfs:H3,iridescence_fragment:W3,bumpmap_pars_fragment:X3,clipping_planes_fragment:q3,clipping_planes_pars_fragment:Y3,clipping_planes_pars_vertex:Z3,clipping_planes_vertex:J3,color_fragment:$3,color_pars_fragment:K3,color_pars_vertex:j3,color_vertex:Q3,common:ey,cube_uv_reflection_fragment:ty,defaultnormal_vertex:ny,displacementmap_pars_vertex:iy,displacementmap_vertex:ry,emissivemap_fragment:sy,emissivemap_pars_fragment:ay,colorspace_fragment:oy,colorspace_pars_fragment:cy,envmap_fragment:ly,envmap_common_pars_fragment:hy,envmap_pars_fragment:uy,envmap_pars_vertex:dy,envmap_physical_pars_fragment:Sy,envmap_vertex:fy,fog_vertex:py,fog_pars_vertex:my,fog_fragment:gy,fog_pars_fragment:xy,gradientmap_pars_fragment:_y,lightmap_pars_fragment:yy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:by,lights_pars_begin:My,lights_toon_fragment:wy,lights_toon_pars_fragment:Ty,lights_phong_fragment:Ay,lights_phong_pars_fragment:Ey,lights_physical_fragment:Cy,lights_physical_pars_fragment:Ry,lights_fragment_begin:Iy,lights_fragment_maps:Py,lights_fragment_end:Ly,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Fy,map_fragment:Oy,map_pars_fragment:By,map_particle_fragment:ky,map_particle_pars_fragment:zy,metalnessmap_fragment:Vy,metalnessmap_pars_fragment:Gy,morphinstance_vertex:Hy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:qy,morphtarget_vertex:Yy,normal_fragment_begin:Zy,normal_fragment_maps:Jy,normal_pars_fragment:$y,normal_pars_vertex:Ky,normal_vertex:jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:rv,packing:sv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:cv,dithering_pars_fragment:lv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:fv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:xv,skinning_vertex:_v,skinnormal_vertex:yv,specularmap_fragment:vv,specularmap_pars_fragment:bv,tonemapping_fragment:Mv,tonemapping_pars_fragment:Sv,transmission_fragment:wv,transmission_pars_fragment:Tv,uv_pars_fragment:Av,uv_pars_vertex:Ev,uv_vertex:Cv,worldpos_vertex:Rv,background_vert:Iv,background_frag:Pv,backgroundCube_vert:Lv,backgroundCube_frag:Dv,cube_vert:Uv,cube_frag:Nv,depth_vert:Fv,depth_frag:Ov,distanceRGBA_vert:Bv,distanceRGBA_frag:kv,equirect_vert:zv,equirect_frag:Vv,linedashed_vert:Gv,linedashed_frag:Hv,meshbasic_vert:Wv,meshbasic_frag:Xv,meshlambert_vert:qv,meshlambert_frag:Yv,meshmatcap_vert:Zv,meshmatcap_frag:Jv,meshnormal_vert:$v,meshnormal_frag:Kv,meshphong_vert:jv,meshphong_frag:Qv,meshphysical_vert:eb,meshphysical_frag:tb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:rb,points_frag:sb,shadow_vert:ab,shadow_frag:ob,sprite_vert:cb,sprite_frag:lb},ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ar={basic:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Dn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Dn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Dn([ve.points,ve.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Dn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Dn([ve.common,ve.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Dn([ve.sprite,ve.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Dn([ve.common,ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Dn([ve.lights,ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ar.physical={uniforms:Dn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ru={r:0,b:0,g:0},Os=new Hi,hb=new St;function ub(t,e,n,i,r,s,a){let o=new ze(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?n:e).get(w)),w}function x(b){let w=!1,P=m(b);P===null?p(o,c):P&&P.isColor&&(p(P,1),w=!0);let _=t.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(b,w){let P=m(w);P&&(P.isCubeTexture||P.mapping===pc)?(h===void 0&&(h=new ht(new Cr(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Fs(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Os.copy(w.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(Os)),h.material.toneMapped=xt.getTransfer(P.colorSpace)!==Pt,(u!==P||d!==P.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=t.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new ht(new Kr(2,2),new Jn({name:"BackgroundMaterial",uniforms:Fs(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xt.getTransfer(P.colorSpace)!==Pt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,f=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,w){b.getRGB(ru,xf(t)),i.buffers.color.setClear(ru.r,ru.g,ru.b,w,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),c=w,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:g,dispose:A}}function db(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(v,I,L,z,D){let O=!1,B=u(z,L,I);s!==B&&(s=B,l(s.object)),O=f(v,z,L,D),O&&m(v,z,L,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(v,I,L,z),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return t.createVertexArray()}function l(v){return t.bindVertexArray(v)}function h(v){return t.deleteVertexArray(v)}function u(v,I,L){let z=L.wireframe===!0,D=i[v.id];D===void 0&&(D={},i[v.id]=D);let O=D[I.id];O===void 0&&(O={},D[I.id]=O);let B=O[z];return B===void 0&&(B=d(c()),O[z]=B),B}function d(v){let I=[],L=[],z=[];for(let D=0;D<n;D++)I[D]=0,L[D]=0,z[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,I,L,z){let D=s.attributes,O=I.attributes,B=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let ce=D[H],Me=O[H];if(Me===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Me=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Me=v.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;B++}return s.attributesNum!==B||s.index!==z}function m(v,I,L,z){let D={},O=I.attributes,B=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let ce=O[H];ce===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),D[H]=Me,B++}s.attributes=D,s.attributesNum=B,s.index=z}function x(){let v=s.newAttributes;for(let I=0,L=v.length;I<L;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){let L=s.newAttributes,z=s.enabledAttributes,D=s.attributeDivisors;L[v]=1,z[v]===0&&(t.enableVertexAttribArray(v),z[v]=1),D[v]!==I&&(t.vertexAttribDivisor(v,I),D[v]=I)}function A(){let v=s.newAttributes,I=s.enabledAttributes;for(let L=0,z=I.length;L<z;L++)I[L]!==v[L]&&(t.disableVertexAttribArray(L),I[L]=0)}function b(v,I,L,z,D,O,B){B===!0?t.vertexAttribIPointer(v,I,L,D,O):t.vertexAttribPointer(v,I,L,z,D,O)}function w(v,I,L,z){x();let D=z.attributes,O=L.getAttributes(),B=I.defaultAttributeValues;for(let Z in O){let H=O[Z];if(H.location>=0){let Q=D[Z];if(Q===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let ce=Q.normalized,Me=Q.itemSize,$e=e.get(Q);if($e===void 0)continue;let Ke=$e.buffer,ft=$e.type,ut=$e.bytesPerElement,K=ft===t.INT||ft===t.UNSIGNED_INT||Q.gpuType===bh;if(Q.isInterleavedBufferAttribute){let te=Q.data,we=te.stride,ke=Q.offset;if(te.isInstancedInterleavedBuffer){for(let De=0;De<H.locationSize;De++)p(H.location+De,te.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let De=0;De<H.locationSize;De++)g(H.location+De);t.bindBuffer(t.ARRAY_BUFFER,Ke);for(let De=0;De<H.locationSize;De++)b(H.location+De,Me/H.locationSize,ft,ce,we*ut,(ke+Me/H.locationSize*De)*ut,K)}else{if(Q.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)p(H.location+te,Q.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let te=0;te<H.locationSize;te++)g(H.location+te);t.bindBuffer(t.ARRAY_BUFFER,Ke);for(let te=0;te<H.locationSize;te++)b(H.location+te,Me/H.locationSize,ft,ce,Me*ut,Me/H.locationSize*te*ut,K)}}else if(B!==void 0){let ce=B[Z];if(ce!==void 0)switch(ce.length){case 2:t.vertexAttrib2fv(H.location,ce);break;case 3:t.vertexAttrib3fv(H.location,ce);break;case 4:t.vertexAttrib4fv(H.location,ce);break;default:t.vertexAttrib1fv(H.location,ce)}}}}A()}function P(){R();for(let v in i){let I=i[v];for(let L in I){let z=I[L];for(let D in z)h(z[D].object),delete z[D];delete I[L]}delete i[v]}}function _(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let L in I){let z=I[L];for(let D in z)h(z[D].object),delete z[D];delete I[L]}delete i[v.id]}function S(v){for(let I in i){let L=i[I];if(L[v.id]===void 0)continue;let z=L[v.id];for(let D in z)h(z[D].object),delete z[D];delete L[v.id]}}function R(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function fb(t,e,n){let i;function r(l){i=l}function s(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){u!==0&&(t.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];n.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function pb(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Ii&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let R=S===Ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Xi&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==qi&&!R)}function c(S){if(S==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);h!==l&&(Qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,_=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:P,maxSamples:_}}function mb(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Ln,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let A=s?0:i,b=A*4,w=p.clippingState||null;c.value=w,w=h(m,d,b,f);for(let P=0;P!==b;++P)w[P]=n[P];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,w=f;b!==x;++b,w+=4)a.copy(u[b]).applyMatrix4(A,o),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function gb(t){let e=new WeakMap;function n(a,o){return o===_h?a.mapping=Us:o===yh&&(a.mapping=Ns),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===_h||o===yh)if(e.has(a)){let c=e.get(a).texture;return n(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Hl(c.height);return l.fromEquirectangularTexture(t,a),e.set(a,l),a.addEventListener("dispose",r),n(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var rs=4,Qm=[.125,.215,.35,.446,.526,.582],ks=20,xb=256,vc=new dc,eg=new ze,Mf=null,Sf=0,wf=0,Tf=!1,_b=new N,au=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=_b}=s;Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mf,Sf,wf),this._renderer.xr.enabled=Tf,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Ir,format:Ii,colorSpace:Ts,depthBuffer:!1},r=tg(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tg(e,n,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yb(s)),this._blurMaterial=bb(s,e,n),this._ggxMaterial=vb(s,e,n)}return r}_compileMaterial(e){let n=new ht(new Ct,e);this._renderer.compile(n,vc)}_sceneToCubeUV(e,n,i,r,s){let c=new on(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(eg),u.toneMapping=Rr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Cr,new hi({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,p=!0):(g.color.copy(eg),p=!0);for(let b=0;b<6;b++){let w=b%3;w===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):w===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let P=this._cubeSize;Fa(r,w*P,b>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=A}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Us||e.mapping===Ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ng());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Fa(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,vc)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-rs?i-m+rs:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-n,Fa(s,g,p,3*x,2*x),r.setRenderTarget(s),r.render(o,vc),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-i,Fa(e,g,p,3*x,2*x),r.setRenderTarget(e),r.render(o,vc)}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ct("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=l;let d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ks-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):ks;g>ks&&Qe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let p=[],A=0;for(let S=0;S<ks;++S){let R=S/x,y=Math.exp(-R*R/2);p.push(y),S===0?A+=y:S<g&&(A+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/A;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let w=this._sizeLods[r],P=3*w*(r>b-rs?r-b+rs:0),_=4*(this._cubeSize-w);Fa(n,P,_,3*w,2*w),c.setRenderTarget(n),c.render(u,vc)}};function yb(t){let e=[],n=[],i=[],r=t,s=t-rs+1+Qm.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let c=1/o;a>t-rs?c=Qm[a-t+rs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,A=new Float32Array(x*m*f),b=new Float32Array(g*m*f),w=new Float32Array(p*m*f);for(let _=0;_<f;_++){let S=_%3*2/3-1,R=_>2?0:-1,y=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];A.set(y,x*m*_),b.set(d,g*m*_);let v=[_,_,_,_,_,_];w.set(v,p*m*_)}let P=new Ct;P.setAttribute("position",new Yt(A,x)),P.setAttribute("uv",new Yt(b,g)),P.setAttribute("faceIndex",new Yt(w,p)),i.push(new ht(P,null)),r>rs&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function tg(t,e,n){let i=new Ci(t,e,n);return i.texture.mapping=pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function vb(t,e,n){return new Jn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cu(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function bb(t,e,n){let i=new Float32Array(ks),r=new N(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cu(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function ng(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function ig(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function Mb(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===_h||c===yh,h=c===Us||c===Ns;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new au(t)),u=l?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(n===null&&(n=new au(t)),u=l?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Sb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&va("WebGLRenderer: "+i+" extension not supported."),r}}}function wb(t,e,n,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],t.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let b=0,w=A.length;b<w;b+=3){let P=A[b+0],_=A[b+1],S=A[b+2];d.push(P,_,_,S,S,P)}}else if(m!==void 0){let A=m.array;x=m.version;for(let b=0,w=A.length/3-1;b<w;b+=3){let P=b+0,_=b+1,S=b+2;d.push(P,_,_,S,S,P)}}else return;let g=new(mf(d)?Vo:zo)(d,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Tb(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){t.drawElements(i,f,s,d*a),n.update(f,i,1)}function l(d,f,m){m!==0&&(t.drawElementsInstanced(i,f,s,d*a,m),n.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];n.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let A=0;A<m;A++)p+=f[A]*x[A];n.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ab(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Eb(t,e,n){let i=new WeakMap,r=new Mt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let y=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let w=o.attributes.position.count*b,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let _=new Float32Array(w*P*4*u),S=new ko(_,w,P,u);S.type=qi,S.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let I=g[v],L=p[v],z=A[v],D=w*P*4*v;for(let O=0;O<I.count;O++){let B=O*R;f===!0&&(r.fromBufferAttribute(I,O),_[D+B+0]=r.x,_[D+B+1]=r.y,_[D+B+2]=r.z,_[D+B+3]=0),m===!0&&(r.fromBufferAttribute(L,O),_[D+B+4]=r.x,_[D+B+5]=r.y,_[D+B+6]=r.z,_[D+B+7]=0),x===!0&&(r.fromBufferAttribute(z,O),_[D+B+8]=r.x,_[D+B+9]=r.y,_[D+B+10]=r.z,_[D+B+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new fe(w,P)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(t,"morphTargetBaseInfluence",m),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function Cb(t,e,n,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:a}}var Mg=new On,rg=new Jo(1,1),Sg=new ko,wg=new Vl,Tg=new Ho,sg=[],ag=[],og=new Float32Array(16),cg=new Float32Array(9),lg=new Float32Array(4);function Ba(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=sg[r];if(s===void 0&&(s=new Float32Array(r),sg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function ln(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function hn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function lu(t,e){let n=ag[e];n===void 0&&(n=new Int32Array(e),ag[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Rb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Ib(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2fv(this.addr,e),hn(n,e)}}function Pb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ln(n,e))return;t.uniform3fv(this.addr,e),hn(n,e)}}function Lb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4fv(this.addr,e),hn(n,e)}}function Db(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),hn(n,e)}else{if(ln(n,i))return;lg.set(i),t.uniformMatrix2fv(this.addr,!1,lg),hn(n,i)}}function Ub(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),hn(n,e)}else{if(ln(n,i))return;cg.set(i),t.uniformMatrix3fv(this.addr,!1,cg),hn(n,i)}}function Nb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),hn(n,e)}else{if(ln(n,i))return;og.set(i),t.uniformMatrix4fv(this.addr,!1,og),hn(n,i)}}function Fb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Ob(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2iv(this.addr,e),hn(n,e)}}function Bb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3iv(this.addr,e),hn(n,e)}}function kb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4iv(this.addr,e),hn(n,e)}}function zb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Vb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2uiv(this.addr,e),hn(n,e)}}function Gb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3uiv(this.addr,e),hn(n,e)}}function Hb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4uiv(this.addr,e),hn(n,e)}}function Wb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(rg.compareFunction=df,s=rg):s=Mg,n.setTexture2D(e||s,r)}function Xb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||wg,r)}function qb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Tg,r)}function Yb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Sg,r)}function Zb(t){switch(t){case 5126:return Rb;case 35664:return Ib;case 35665:return Pb;case 35666:return Lb;case 35674:return Db;case 35675:return Ub;case 35676:return Nb;case 5124:case 35670:return Fb;case 35667:case 35671:return Ob;case 35668:case 35672:return Bb;case 35669:case 35673:return kb;case 5125:return zb;case 36294:return Vb;case 36295:return Gb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}function Jb(t,e){t.uniform1fv(this.addr,e)}function $b(t,e){let n=Ba(e,this.size,2);t.uniform2fv(this.addr,n)}function Kb(t,e){let n=Ba(e,this.size,3);t.uniform3fv(this.addr,n)}function jb(t,e){let n=Ba(e,this.size,4);t.uniform4fv(this.addr,n)}function Qb(t,e){let n=Ba(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function eM(t,e){let n=Ba(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function tM(t,e){let n=Ba(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function nM(t,e){t.uniform1iv(this.addr,e)}function iM(t,e){t.uniform2iv(this.addr,e)}function rM(t,e){t.uniform3iv(this.addr,e)}function sM(t,e){t.uniform4iv(this.addr,e)}function aM(t,e){t.uniform1uiv(this.addr,e)}function oM(t,e){t.uniform2uiv(this.addr,e)}function cM(t,e){t.uniform3uiv(this.addr,e)}function lM(t,e){t.uniform4uiv(this.addr,e)}function hM(t,e,n){let i=this.cache,r=e.length,s=lu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Mg,s[a])}function uM(t,e,n){let i=this.cache,r=e.length,s=lu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||wg,s[a])}function dM(t,e,n){let i=this.cache,r=e.length,s=lu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Tg,s[a])}function fM(t,e,n){let i=this.cache,r=e.length,s=lu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Sg,s[a])}function pM(t){switch(t){case 5126:return Jb;case 35664:return $b;case 35665:return Kb;case 35666:return jb;case 35674:return Qb;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return aM;case 36294:return oM;case 36295:return cM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return fM}}var Ef=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Zb(n.type)}},Cf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=pM(n.type)}},Rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Af=/(\w+)(\])?(\[|\.)?/g;function hg(t,e){t.seq.push(e),t.map[e.id]=e}function mM(t,e,n){let i=t.name,r=i.length;for(Af.lastIndex=0;;){let s=Af.exec(i),a=Af.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){hg(n,l===void 0?new Ef(o,t,e):new Cf(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new Rf(o),hg(n,u)),n=u}}}var Oa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);mM(s,a,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function ug(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var gM=37297,xM=0;function _M(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var dg=new rt;function yM(t){xt._getMatrix(dg,xt.workingColorSpace,t);let e=`mat3( ${dg.elements.map(n=>n.toFixed(4))} )`;switch(xt.getTransfer(t)){case Fo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function fg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+_M(t.getShaderSource(e),o)}else return s}function vM(t,e){let n=yM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function bM(t,e){let n;switch(e){case Cm:n="Linear";break;case Rm:n="Reinhard";break;case Im:n="Cineon";break;case xh:n="ACESFilmic";break;case Lm:n="AgX";break;case Dm:n="Neutral";break;case Pm:n="Custom";break;default:Qe("WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var su=new N;function MM(){xt.getLuminanceCoefficients(su);let t=su.x.toFixed(4),e=su.y.toFixed(4),n=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bc).join(`
`)}function wM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function TM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function bc(t){return t!==""}function pg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(t){return t.replace(AM,CM)}var EM=new Map;function CM(t,e){let n=ot[e];if(n===void 0){let i=EM.get(e);if(i!==void 0)n=ot[i],Qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return If(n)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gg(t){return t.replace(RM,IM)}function IM(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function PM(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===om?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===rr&&(e="SHADOWMAP_TYPE_VSM"),e}function LM(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DM(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function UM(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case nf:e="ENVMAP_BLENDING_MULTIPLY";break;case Am:e="ENVMAP_BLENDING_MIX";break;case Em:e="ENVMAP_BLENDING_ADD";break}return e}function NM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function FM(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,c=PM(n),l=LM(n),h=DM(n),u=UM(n),d=NM(n),f=SM(n),m=wM(s),x=r.createProgram(),g,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(bc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(bc).join(`
`),p.length>0&&(p+=`
`)):(g=[xg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bc).join(`
`),p=[xg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rr?"#define TONE_MAPPING":"",n.toneMapping!==Rr?ot.tonemapping_pars_fragment:"",n.toneMapping!==Rr?bM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,vM("linearToOutputTexel",n.outputColorSpace),MM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bc).join(`
`)),a=If(a),a=pg(a,n),a=mg(a,n),o=If(o),o=pg(o,n),o=mg(o,n),a=gg(a),o=gg(o),n.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=A+g+a,w=A+p+o,P=ug(r,r.VERTEX_SHADER,b),_=ug(r,r.FRAGMENT_SHADER,w);r.attachShader(x,P),r.attachShader(x,_),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(I){if(t.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(P)||"",D=r.getShaderInfoLog(_)||"",O=L.trim(),B=z.trim(),Z=D.trim(),H=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,P,_);else{let ce=fg(r,P,"vertex"),Me=fg(r,_,"fragment");ct("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ce+`
`+Me)}else O!==""?Qe("WebGLProgram: Program Info Log:",O):(B===""||Z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:H,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(P),r.deleteShader(_),R=new Oa(r,x),y=TM(r,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,gM)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=_,this}var OM=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Lf(e),n.set(e,i)),i}},Lf=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function BM(t,e,n,i,r,s,a){let o=new Ma,c=new Pf,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,v,I,L,z){let D=L.fog,O=z.geometry,B=y.isMeshStandardMaterial?L.environment:null,Z=(y.isMeshStandardMaterial?n:e).get(y.envMap||B),H=Z&&Z.mapping===pc?Z.image.height:null,Q=m[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&Qe("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ce=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Me=ce!==void 0?ce.length:0,$e=0;O.morphAttributes.position!==void 0&&($e=1),O.morphAttributes.normal!==void 0&&($e=2),O.morphAttributes.color!==void 0&&($e=3);let Ke,ft,ut,K;if(Q){let bt=ar[Q];Ke=bt.vertexShader,ft=bt.fragmentShader}else Ke=y.vertexShader,ft=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);let te=t.getRenderTarget(),we=t.state.buffers.depth.getReversed(),ke=z.isInstancedMesh===!0,De=z.isBatchedMesh===!0,st=!!y.map,vt=!!y.matcap,Xe=!!Z,ie=!!y.aoMap,C=!!y.lightMap,ne=!!y.bumpMap,ae=!!y.normalMap,he=!!y.displacementMap,se=!!y.emissiveMap,Se=!!y.metalnessMap,pe=!!y.roughnessMap,Te=y.anisotropy>0,E=y.clearcoat>0,M=y.dispersion>0,G=y.iridescence>0,Y=y.sheen>0,ee=y.transmission>0,q=Te&&!!y.anisotropyMap,Ue=E&&!!y.clearcoatMap,ge=E&&!!y.clearcoatNormalMap,Ne=E&&!!y.clearcoatRoughnessMap,Re=G&&!!y.iridescenceMap,re=G&&!!y.iridescenceThicknessMap,ue=Y&&!!y.sheenColorMap,Ge=Y&&!!y.sheenRoughnessMap,He=!!y.specularMap,ye=!!y.specularColorMap,Ye=!!y.specularIntensityMap,U=ee&&!!y.transmissionMap,xe=ee&&!!y.thicknessMap,me=!!y.gradientMap,de=!!y.alphaMap,oe=y.alphaTest>0,j=!!y.alphaHash,Ie=!!y.extensions,Ze=Rr;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ze=t.toneMapping);let tt={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Ke,fragmentShader:ft,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:De,batchingColor:De&&z._colorsTexture!==null,instancing:ke,instancingColor:ke&&z.instanceColor!==null,instancingMorph:ke&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?t.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ts,alphaToCoverage:!!y.alphaToCoverage,map:st,matcap:vt,envMap:Xe,envMapMode:Xe&&Z.mapping,envMapCubeUVHeight:H,aoMap:ie,lightMap:C,bumpMap:ne,normalMap:ae,displacementMap:d&&he,emissiveMap:se,normalMapObjectSpace:ae&&y.normalMapType===Om,normalMapTangentSpace:ae&&y.normalMapType===uf,metalnessMap:Se,roughnessMap:pe,anisotropy:Te,anisotropyMap:q,clearcoat:E,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ne,dispersion:M,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:re,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:Ge,specularMap:He,specularColorMap:ye,specularIntensityMap:Ye,transmission:ee,transmissionMap:U,thicknessMap:xe,gradientMap:me,opaque:y.transparent===!1&&y.blending===Ss&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:oe,alphaHash:j,combine:y.combine,mapUv:st&&x(y.map.channel),aoMapUv:ie&&x(y.aoMap.channel),lightMapUv:C&&x(y.lightMap.channel),bumpMapUv:ne&&x(y.bumpMap.channel),normalMapUv:ae&&x(y.normalMap.channel),displacementMapUv:he&&x(y.displacementMap.channel),emissiveMapUv:se&&x(y.emissiveMap.channel),metalnessMapUv:Se&&x(y.metalnessMap.channel),roughnessMapUv:pe&&x(y.roughnessMap.channel),anisotropyMapUv:q&&x(y.anisotropyMap.channel),clearcoatMapUv:Ue&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(y.sheenRoughnessMap.channel),specularMapUv:He&&x(y.specularMap.channel),specularColorMapUv:ye&&x(y.specularColorMap.channel),specularIntensityMapUv:Ye&&x(y.specularIntensityMap.channel),transmissionMapUv:U&&x(y.transmissionMap.channel),thicknessMapUv:xe&&x(y.thicknessMap.channel),alphaMapUv:de&&x(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ae||Te),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(st||de),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:$e,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ze,decodeVideoTexture:st&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pi,flipSided:y.side===Bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ie&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&y.extensions.multiDraw===!0||De)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)v.push(I),v.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(A(v,y),b(v,y),v.push(t.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function A(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function w(y){let v=m[y.type],I;if(v){let L=ar[v];I=iu.clone(L.uniforms)}else I=y.uniforms;return I}function P(y,v){let I;for(let L=0,z=h.length;L<z;L++){let D=h[L];if(D.cacheKey===v){I=D,++I.usedTimes;break}}return I===void 0&&(I=new FM(t,v,y,s),h.push(I)),I}function _(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function S(y){c.remove(y)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:P,releaseProgram:_,releaseShaderCache:S,programs:h,dispose:R}}function kM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function zM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function _g(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function yg(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u,d,f,m,x,g){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},t[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):n.push(p)}function c(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):n.unshift(p)}function l(u,d){n.length>1&&n.sort(u||zM),i.length>1&&i.sort(d||_g),r.length>1&&r.sort(d||_g)}function h(){for(let u=e,d=t.length;u<d;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function VM(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new yg,t.set(i,[a])):r>=s.length?(a=new yg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function GM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new ze};break;case"SpotLight":n={position:new N,direction:new N,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":n={color:new ze,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function HM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var WM=0;function XM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function qM(t){let e=new GM,n=HM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let r=new N,s=new St,a=new St;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,A=0,b=0,w=0,P=0,_=0,S=0;l.sort(XM);for(let y=0,v=l.length;y<v;y++){let I=l[y],L=I.color,z=I.intensity,D=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*z,u+=L.g*z,d+=L.b*z;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],z);S++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,H=n.get(I);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=I.shadow.matrix,A++}i.directional[f]=B,f++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(L).multiplyScalar(z),B.distance=D,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[x]=B;let Z=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,Z.updateMatrices(I),I.castShadow&&_++),i.spotLightMatrix[x]=Z.matrix,I.castShadow){let H=n.get(I);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=O,w++}x++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(L).multiplyScalar(z),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=B,g++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let Z=I.shadow,H=n.get(I);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=B,m++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(z),B.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[p]=B,p++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==w||R.numSpotMaps!==P||R.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+P-_,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=w,R.numSpotMaps=P,R.numLightProbes=S,i.version=WM++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let b=l[p];if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function vg(t){let e=new qM(t),n=[],i=[];function r(h){l.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function c(h){e.setupView(n,h)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function YM(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new vg(t),e.set(r,[o])):s>=a.length?(o=new vg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`;function $M(t,e,n){let i=new wa,r=new fe,s=new fe,a=new Mt,o=new Kl({depthPacking:Fm}),c=new jl,l={},h=n.maxTextureSize,u={[Gi]:Bn,[Bn]:Gi,[pi]:pi},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:ZM,fragmentShader:JM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let p=this.type;this.render=function(_,S,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let y=t.getRenderTarget(),v=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),L=t.state;L.setBlending(sr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=p!==rr&&this.type===rr,D=p===rr&&this.type!==rr;for(let O=0,B=_.length;O<B;O++){let Z=_[O],H=Z.shadow;if(H===void 0){Qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Q=H.getFrameExtents();if(r.multiply(Q),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||z===!0||D===!0){let Me=this.type!==rr?{minFilter:Zn,magFilter:Zn}:{};H.map!==null&&H.map.dispose(),H.map=new Ci(r.x,r.y,Me),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let ce=H.getViewportCount();for(let Me=0;Me<ce;Me++){let $e=H.getViewport(Me);a.set(s.x*$e.x,s.y*$e.y,s.x*$e.z,s.y*$e.w),L.viewport(a),H.updateMatrices(Z,Me),i=H.getFrustum(),w(S,R,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===rr&&A(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(y,v,I)};function A(_,S){let R=e.update(x);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ci(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,t.setRenderTarget(_.mapPass),t.clear(),t.renderBufferDirect(S,null,R,d,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,t.setRenderTarget(_.map),t.clear(),t.renderBufferDirect(S,null,R,f,x,null)}function b(_,S,R,y){let v=null,I=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?c:o,t.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=v.uuid,z=S.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let O=D[z];O===void 0&&(O=v.clone(),D[z]=O,S.addEventListener("dispose",P)),v=O}if(v.visible=S.visible,v.wireframe=S.wireframe,y===rr?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=t.properties.get(v);L.light=R}return v}function w(_,S,R,y,v){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&v===rr)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let z=e.update(_),D=_.material;if(Array.isArray(D)){let O=z.groups;for(let B=0,Z=O.length;B<Z;B++){let H=O[B],Q=D[H.materialIndex];if(Q&&Q.visible){let ce=b(_,Q,y,v);_.onBeforeShadow(t,_,S,R,z,ce,H),t.renderBufferDirect(R,null,z,ce,_,H),_.onAfterShadow(t,_,S,R,z,ce,H)}}}else if(D.visible){let O=b(_,D,y,v);_.onBeforeShadow(t,_,S,R,z,O,null),t.renderBufferDirect(R,null,z,O,_,null),_.onAfterShadow(t,_,S,R,z,O,null)}}let L=_.children;for(let z=0,D=L.length;z<D;z++)w(L[z],S,R,y,v)}function P(_){_.target.removeEventListener("dispose",P);for(let R in l){let y=l[R],v=_.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var KM={[hh]:uh,[dh]:mh,[fh]:gh,[ws]:ph,[uh]:hh,[mh]:dh,[gh]:fh,[ph]:ws};function jM(t,e){function n(){let U=!1,xe=new Mt,me=null,de=new Mt(0,0,0,0);return{setMask:function(oe){me!==oe&&!U&&(t.colorMask(oe,oe,oe,oe),me=oe)},setLocked:function(oe){U=oe},setClear:function(oe,j,Ie,Ze,tt){tt===!0&&(oe*=Ze,j*=Ze,Ie*=Ze),xe.set(oe,j,Ie,Ze),de.equals(xe)===!1&&(t.clearColor(oe,j,Ie,Ze),de.copy(xe))},reset:function(){U=!1,me=null,de.set(-1,0,0,0)}}}function i(){let U=!1,xe=!1,me=null,de=null,oe=null;return{setReversed:function(j){if(xe!==j){let Ie=e.get("EXT_clip_control");j?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),xe=j;let Ze=oe;oe=null,this.setClear(Ze)}},getReversed:function(){return xe},setTest:function(j){j?te(t.DEPTH_TEST):we(t.DEPTH_TEST)},setMask:function(j){me!==j&&!U&&(t.depthMask(j),me=j)},setFunc:function(j){if(xe&&(j=KM[j]),de!==j){switch(j){case hh:t.depthFunc(t.NEVER);break;case uh:t.depthFunc(t.ALWAYS);break;case dh:t.depthFunc(t.LESS);break;case ws:t.depthFunc(t.LEQUAL);break;case fh:t.depthFunc(t.EQUAL);break;case ph:t.depthFunc(t.GEQUAL);break;case mh:t.depthFunc(t.GREATER);break;case gh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}de=j}},setLocked:function(j){U=j},setClear:function(j){oe!==j&&(xe&&(j=1-j),t.clearDepth(j),oe=j)},reset:function(){U=!1,me=null,de=null,oe=null,xe=!1}}}function r(){let U=!1,xe=null,me=null,de=null,oe=null,j=null,Ie=null,Ze=null,tt=null;return{setTest:function(bt){U||(bt?te(t.STENCIL_TEST):we(t.STENCIL_TEST))},setMask:function(bt){xe!==bt&&!U&&(t.stencilMask(bt),xe=bt)},setFunc:function(bt,Nn,En){(me!==bt||de!==Nn||oe!==En)&&(t.stencilFunc(bt,Nn,En),me=bt,de=Nn,oe=En)},setOp:function(bt,Nn,En){(j!==bt||Ie!==Nn||Ze!==En)&&(t.stencilOp(bt,Nn,En),j=bt,Ie=Nn,Ze=En)},setLocked:function(bt){U=bt},setClear:function(bt){tt!==bt&&(t.clearStencil(bt),tt=bt)},reset:function(){U=!1,xe=null,me=null,de=null,oe=null,j=null,Ie=null,Ze=null,tt=null}}}let s=new n,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,A=null,b=null,w=null,P=null,_=null,S=new ze(0,0,0),R=0,y=!1,v=null,I=null,L=null,z=null,D=null,O=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Z>=2);let Q=null,ce={},Me=t.getParameter(t.SCISSOR_BOX),$e=t.getParameter(t.VIEWPORT),Ke=new Mt().fromArray(Me),ft=new Mt().fromArray($e);function ut(U,xe,me,de){let oe=new Uint8Array(4),j=t.createTexture();t.bindTexture(U,j),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ie=0;Ie<me;Ie++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(xe,0,t.RGBA,1,1,de,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(xe+Ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return j}let K={};K[t.TEXTURE_2D]=ut(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=ut(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=ut(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=ut(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(t.DEPTH_TEST),a.setFunc(ws),ne(!1),ae(jd),te(t.CULL_FACE),ie(sr);function te(U){h[U]!==!0&&(t.enable(U),h[U]=!0)}function we(U){h[U]!==!1&&(t.disable(U),h[U]=!1)}function ke(U,xe){return u[U]!==xe?(t.bindFramebuffer(U,xe),u[U]=xe,U===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=xe),U===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=xe),!0):!1}function De(U,xe){let me=f,de=!1;if(U){me=d.get(xe),me===void 0&&(me=[],d.set(xe,me));let oe=U.textures;if(me.length!==oe.length||me[0]!==t.COLOR_ATTACHMENT0){for(let j=0,Ie=oe.length;j<Ie;j++)me[j]=t.COLOR_ATTACHMENT0+j;me.length=oe.length,de=!0}}else me[0]!==t.BACK&&(me[0]=t.BACK,de=!0);de&&t.drawBuffers(me)}function st(U){return m!==U?(t.useProgram(U),m=U,!0):!1}let vt={[Zr]:t.FUNC_ADD,[lm]:t.FUNC_SUBTRACT,[hm]:t.FUNC_REVERSE_SUBTRACT};vt[um]=t.MIN,vt[dm]=t.MAX;let Xe={[fm]:t.ZERO,[pm]:t.ONE,[mm]:t.SRC_COLOR,[Dl]:t.SRC_ALPHA,[bm]:t.SRC_ALPHA_SATURATE,[ym]:t.DST_COLOR,[xm]:t.DST_ALPHA,[gm]:t.ONE_MINUS_SRC_COLOR,[Ul]:t.ONE_MINUS_SRC_ALPHA,[vm]:t.ONE_MINUS_DST_COLOR,[_m]:t.ONE_MINUS_DST_ALPHA,[Mm]:t.CONSTANT_COLOR,[Sm]:t.ONE_MINUS_CONSTANT_COLOR,[wm]:t.CONSTANT_ALPHA,[Tm]:t.ONE_MINUS_CONSTANT_ALPHA};function ie(U,xe,me,de,oe,j,Ie,Ze,tt,bt){if(U===sr){x===!0&&(we(t.BLEND),x=!1);return}if(x===!1&&(te(t.BLEND),x=!0),U!==cm){if(U!==g||bt!==y){if((p!==Zr||w!==Zr)&&(t.blendEquation(t.FUNC_ADD),p=Zr,w=Zr),bt)switch(U){case Ss:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ds:t.blendFunc(t.ONE,t.ONE);break;case ef:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case tf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ct("WebGLState: Invalid blending: ",U);break}else switch(U){case Ss:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ds:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ef:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",U);break}A=null,b=null,P=null,_=null,S.set(0,0,0),R=0,g=U,y=bt}return}oe=oe||xe,j=j||me,Ie=Ie||de,(xe!==p||oe!==w)&&(t.blendEquationSeparate(vt[xe],vt[oe]),p=xe,w=oe),(me!==A||de!==b||j!==P||Ie!==_)&&(t.blendFuncSeparate(Xe[me],Xe[de],Xe[j],Xe[Ie]),A=me,b=de,P=j,_=Ie),(Ze.equals(S)===!1||tt!==R)&&(t.blendColor(Ze.r,Ze.g,Ze.b,tt),S.copy(Ze),R=tt),g=U,y=!1}function C(U,xe){U.side===pi?we(t.CULL_FACE):te(t.CULL_FACE);let me=U.side===Bn;xe&&(me=!me),ne(me),U.blending===Ss&&U.transparent===!1?ie(sr):ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let de=U.stencilWrite;o.setTest(de),de&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(t.SAMPLE_ALPHA_TO_COVERAGE):we(t.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){v!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),v=U)}function ae(U){U!==sm?(te(t.CULL_FACE),U!==I&&(U===jd?t.cullFace(t.BACK):U===am?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):we(t.CULL_FACE),I=U}function he(U){U!==L&&(B&&t.lineWidth(U),L=U)}function se(U,xe,me){U?(te(t.POLYGON_OFFSET_FILL),(z!==xe||D!==me)&&(t.polygonOffset(xe,me),z=xe,D=me)):we(t.POLYGON_OFFSET_FILL)}function Se(U){U?te(t.SCISSOR_TEST):we(t.SCISSOR_TEST)}function pe(U){U===void 0&&(U=t.TEXTURE0+O-1),Q!==U&&(t.activeTexture(U),Q=U)}function Te(U,xe,me){me===void 0&&(Q===null?me=t.TEXTURE0+O-1:me=Q);let de=ce[me];de===void 0&&(de={type:void 0,texture:void 0},ce[me]=de),(de.type!==U||de.texture!==xe)&&(Q!==me&&(t.activeTexture(me),Q=me),t.bindTexture(U,xe||K[U]),de.type=U,de.texture=xe)}function E(){let U=ce[Q];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{t.compressedTexImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function G(){try{t.compressedTexImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Y(){try{t.texSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function ee(){try{t.texSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function ge(){try{t.texStorage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Ne(){try{t.texStorage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Re(){try{t.texImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function re(){try{t.texImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function ue(U){Ke.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function Ge(U){ft.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function He(U,xe){let me=l.get(xe);me===void 0&&(me=new WeakMap,l.set(xe,me));let de=me.get(U);de===void 0&&(de=t.getUniformBlockIndex(xe,U.name),me.set(U,de))}function ye(U,xe){let de=l.get(xe).get(U);c.get(xe)!==de&&(t.uniformBlockBinding(xe,de,U.__bindingPointIndex),c.set(xe,de))}function Ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},Q=null,ce={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,A=null,b=null,w=null,P=null,_=null,S=new ze(0,0,0),R=0,y=!1,v=null,I=null,L=null,z=null,D=null,Ke.set(0,0,t.canvas.width,t.canvas.height),ft.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:we,bindFramebuffer:ke,drawBuffers:De,useProgram:st,setBlending:ie,setMaterial:C,setFlipSided:ne,setCullFace:ae,setLineWidth:he,setPolygonOffset:se,setScissorTest:Se,activeTexture:pe,bindTexture:Te,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Re,texImage3D:re,updateUBOMapping:He,uniformBlockBinding:ye,texStorage2D:ge,texStorage3D:Ne,texSubImage2D:Y,texSubImage3D:ee,compressedTexSubImage2D:q,compressedTexSubImage3D:Ue,scissor:ue,viewport:Ge,reset:Ye}}function QM(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return f?new OffscreenCanvas(E,M):Bo("canvas")}function x(E,M,G){let Y=1,ee=Te(E);if((ee.width>G||ee.height>G)&&(Y=G/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(Y*ee.width),Ue=Math.floor(Y*ee.height);u===void 0&&(u=m(q,Ue));let ge=M?m(q,Ue):u;return ge.width=q,ge.height=Ue,ge.getContext("2d").drawImage(E,0,0,q,Ue),Qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Ue+")."),ge}else return"data"in E&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){t.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(E,M,G,Y,ee=!1){if(E!==null){if(t[E]!==void 0)return t[E];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=M;if(M===t.RED&&(G===t.FLOAT&&(q=t.R32F),G===t.HALF_FLOAT&&(q=t.R16F),G===t.UNSIGNED_BYTE&&(q=t.R8)),M===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.R8UI),G===t.UNSIGNED_SHORT&&(q=t.R16UI),G===t.UNSIGNED_INT&&(q=t.R32UI),G===t.BYTE&&(q=t.R8I),G===t.SHORT&&(q=t.R16I),G===t.INT&&(q=t.R32I)),M===t.RG&&(G===t.FLOAT&&(q=t.RG32F),G===t.HALF_FLOAT&&(q=t.RG16F),G===t.UNSIGNED_BYTE&&(q=t.RG8)),M===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.RG8UI),G===t.UNSIGNED_SHORT&&(q=t.RG16UI),G===t.UNSIGNED_INT&&(q=t.RG32UI),G===t.BYTE&&(q=t.RG8I),G===t.SHORT&&(q=t.RG16I),G===t.INT&&(q=t.RG32I)),M===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.RGB8UI),G===t.UNSIGNED_SHORT&&(q=t.RGB16UI),G===t.UNSIGNED_INT&&(q=t.RGB32UI),G===t.BYTE&&(q=t.RGB8I),G===t.SHORT&&(q=t.RGB16I),G===t.INT&&(q=t.RGB32I)),M===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),G===t.UNSIGNED_INT&&(q=t.RGBA32UI),G===t.BYTE&&(q=t.RGBA8I),G===t.SHORT&&(q=t.RGBA16I),G===t.INT&&(q=t.RGBA32I)),M===t.RGB&&(G===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),M===t.RGBA){let Ue=ee?Fo:xt.getTransfer(Y);G===t.FLOAT&&(q=t.RGBA32F),G===t.HALF_FLOAT&&(q=t.RGBA16F),G===t.UNSIGNED_BYTE&&(q=Ue===Pt?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function w(E,M){let G;return E?M===null||M===is||M===Da?G=t.DEPTH24_STENCIL8:M===qi?G=t.DEPTH32F_STENCIL8:M===La&&(G=t.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===is||M===Da?G=t.DEPTH_COMPONENT24:M===qi?G=t.DEPTH_COMPONENT32F:M===La&&(G=t.DEPTH_COMPONENT16),G}function P(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zn&&E.minFilter!==li?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function _(E){let M=E.target;M.removeEventListener("dispose",_),R(M),M.isVideoTexture&&h.delete(M)}function S(E){let M=E.target;M.removeEventListener("dispose",S),v(M)}function R(E){let M=i.get(E);if(M.__webglInit===void 0)return;let G=E.source,Y=d.get(G);if(Y){let ee=Y[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(E),Object.keys(Y).length===0&&d.delete(G)}i.remove(E)}function y(E){let M=i.get(E);t.deleteTexture(M.__webglTexture);let G=E.source,Y=d.get(G);delete Y[M.__cacheKey],a.memory.textures--}function v(E){let M=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ee=0;ee<M.__webglFramebuffer[Y].length;ee++)t.deleteFramebuffer(M.__webglFramebuffer[Y][ee]);else t.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)t.deleteFramebuffer(M.__webglFramebuffer[Y]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=E.textures;for(let Y=0,ee=G.length;Y<ee;Y++){let q=i.get(G[Y]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(E)}let I=0;function L(){I=0}function z(){let E=I;return E>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function D(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function O(E,M){let G=i.get(E);if(E.isVideoTexture&&Se(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let Y=E.image;if(Y===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,E,M);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+M)}function B(E,M){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){K(G,E,M);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+M)}function Z(E,M){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){K(G,E,M);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+M)}function H(E,M){let G=i.get(E);if(E.version>0&&G.__version!==E.version){te(G,E,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+M)}let Q={[Nl]:t.REPEAT,[er]:t.CLAMP_TO_EDGE,[Fl]:t.MIRRORED_REPEAT},ce={[Zn]:t.NEAREST,[Um]:t.NEAREST_MIPMAP_NEAREST,[mc]:t.NEAREST_MIPMAP_LINEAR,[li]:t.LINEAR,[vh]:t.LINEAR_MIPMAP_NEAREST,[ns]:t.LINEAR_MIPMAP_LINEAR},Me={[Bm]:t.NEVER,[Wm]:t.ALWAYS,[km]:t.LESS,[df]:t.LEQUAL,[zm]:t.EQUAL,[Hm]:t.GEQUAL,[Vm]:t.GREATER,[Gm]:t.NOTEQUAL};function $e(E,M){if(M.type===qi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===li||M.magFilter===vh||M.magFilter===mc||M.magFilter===ns||M.minFilter===li||M.minFilter===vh||M.minFilter===mc||M.minFilter===ns)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(E,t.TEXTURE_WRAP_S,Q[M.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,Q[M.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,Q[M.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,ce[M.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zn||M.minFilter!==mc&&M.minFilter!==ns||M.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ke(E,M){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",_));let Y=M.source,ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));let q=D(M);if(q!==E.__cacheKey){ee[q]===void 0&&(ee[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[q].usedTimes++;let Ue=ee[E.__cacheKey];Ue!==void 0&&(ee[E.__cacheKey].usedTimes--,Ue.usedTimes===0&&y(M)),E.__cacheKey=q,E.__webglTexture=ee[q].texture}return G}function ft(E,M,G){return Math.floor(Math.floor(E/G)/M)}function ut(E,M,G,Y){let q=E.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,G,Y,M.data);else{q.sort((re,ue)=>re.start-ue.start);let Ue=0;for(let re=1;re<q.length;re++){let ue=q[Ue],Ge=q[re],He=ue.start+ue.count,ye=ft(Ge.start,M.width,4),Ye=ft(ue.start,M.width,4);Ge.start<=He+1&&ye===Ye&&ft(Ge.start+Ge.count-1,M.width,4)===ye?ue.count=Math.max(ue.count,Ge.start+Ge.count-ue.start):(++Ue,q[Ue]=Ge)}q.length=Ue+1;let ge=t.getParameter(t.UNPACK_ROW_LENGTH),Ne=t.getParameter(t.UNPACK_SKIP_PIXELS),Re=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let re=0,ue=q.length;re<ue;re++){let Ge=q[re],He=Math.floor(Ge.start/4),ye=Math.ceil(Ge.count/4),Ye=He%M.width,U=Math.floor(He/M.width),xe=ye,me=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,Ye,U,xe,me,G,Y,M.data)}E.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ge),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(t.UNPACK_SKIP_ROWS,Re)}}function K(E,M,G){let Y=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=t.TEXTURE_3D);let ee=Ke(E,M),q=M.source;n.bindTexture(Y,E.__webglTexture,t.TEXTURE0+G);let Ue=i.get(q);if(q.version!==Ue.__version||ee===!0){n.activeTexture(t.TEXTURE0+G);let ge=xt.getPrimaries(xt.workingColorSpace),Ne=M.colorSpace===Pr?null:xt.getPrimaries(M.colorSpace),Re=M.colorSpace===Pr||ge===Ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let re=x(M.image,!1,r.maxTextureSize);re=pe(M,re);let ue=s.convert(M.format,M.colorSpace),Ge=s.convert(M.type),He=b(M.internalFormat,ue,Ge,M.colorSpace,M.isVideoTexture);$e(Y,M);let ye,Ye=M.mipmaps,U=M.isVideoTexture!==!0,xe=Ue.__version===void 0||ee===!0,me=q.dataReady,de=P(M,re);if(M.isDepthTexture)He=w(M.format===Ua,M.type),xe&&(U?n.texStorage2D(t.TEXTURE_2D,1,He,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,He,re.width,re.height,0,ue,Ge,null));else if(M.isDataTexture)if(Ye.length>0){U&&xe&&n.texStorage2D(t.TEXTURE_2D,de,He,Ye[0].width,Ye[0].height);for(let oe=0,j=Ye.length;oe<j;oe++)ye=Ye[oe],U?me&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ye.width,ye.height,ue,Ge,ye.data):n.texImage2D(t.TEXTURE_2D,oe,He,ye.width,ye.height,0,ue,Ge,ye.data);M.generateMipmaps=!1}else U?(xe&&n.texStorage2D(t.TEXTURE_2D,de,He,re.width,re.height),me&&ut(M,re,ue,Ge)):n.texImage2D(t.TEXTURE_2D,0,He,re.width,re.height,0,ue,Ge,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,He,Ye[0].width,Ye[0].height,re.depth);for(let oe=0,j=Ye.length;oe<j;oe++)if(ye=Ye[oe],M.format!==Ii)if(ue!==null)if(U){if(me)if(M.layerUpdates.size>0){let Ie=bf(ye.width,ye.height,M.format,M.type);for(let Ze of M.layerUpdates){let tt=ye.data.subarray(Ze*Ie/ye.data.BYTES_PER_ELEMENT,(Ze+1)*Ie/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Ze,ye.width,ye.height,1,ue,tt)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,ue,ye.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,He,ye.width,ye.height,re.depth,0,ye.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,ue,Ge,ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,He,ye.width,ye.height,re.depth,0,ue,Ge,ye.data)}else{U&&xe&&n.texStorage2D(t.TEXTURE_2D,de,He,Ye[0].width,Ye[0].height);for(let oe=0,j=Ye.length;oe<j;oe++)ye=Ye[oe],M.format!==Ii?ue!==null?U?me&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,ye.width,ye.height,ue,ye.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,He,ye.width,ye.height,0,ye.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?me&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ye.width,ye.height,ue,Ge,ye.data):n.texImage2D(t.TEXTURE_2D,oe,He,ye.width,ye.height,0,ue,Ge,ye.data)}else if(M.isDataArrayTexture)if(U){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,He,re.width,re.height,re.depth),me)if(M.layerUpdates.size>0){let oe=bf(re.width,re.height,M.format,M.type);for(let j of M.layerUpdates){let Ie=re.data.subarray(j*oe/re.data.BYTES_PER_ELEMENT,(j+1)*oe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,j,re.width,re.height,1,ue,Ge,Ie)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ue,Ge,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,He,re.width,re.height,re.depth,0,ue,Ge,re.data);else if(M.isData3DTexture)U?(xe&&n.texStorage3D(t.TEXTURE_3D,de,He,re.width,re.height,re.depth),me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ue,Ge,re.data)):n.texImage3D(t.TEXTURE_3D,0,He,re.width,re.height,re.depth,0,ue,Ge,re.data);else if(M.isFramebufferTexture){if(xe)if(U)n.texStorage2D(t.TEXTURE_2D,de,He,re.width,re.height);else{let oe=re.width,j=re.height;for(let Ie=0;Ie<de;Ie++)n.texImage2D(t.TEXTURE_2D,Ie,He,oe,j,0,ue,Ge,null),oe>>=1,j>>=1}}else if(Ye.length>0){if(U&&xe){let oe=Te(Ye[0]);n.texStorage2D(t.TEXTURE_2D,de,He,oe.width,oe.height)}for(let oe=0,j=Ye.length;oe<j;oe++)ye=Ye[oe],U?me&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ue,Ge,ye):n.texImage2D(t.TEXTURE_2D,oe,He,ue,Ge,ye);M.generateMipmaps=!1}else if(U){if(xe){let oe=Te(re);n.texStorage2D(t.TEXTURE_2D,de,He,oe.width,oe.height)}me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,Ge,re)}else n.texImage2D(t.TEXTURE_2D,0,He,ue,Ge,re);g(M)&&p(Y),Ue.__version=q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function te(E,M,G){if(M.image.length!==6)return;let Y=Ke(E,M),ee=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+G);let q=i.get(ee);if(ee.version!==q.__version||Y===!0){n.activeTexture(t.TEXTURE0+G);let Ue=xt.getPrimaries(xt.workingColorSpace),ge=M.colorSpace===Pr?null:xt.getPrimaries(M.colorSpace),Ne=M.colorSpace===Pr||Ue===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let j=0;j<6;j++)!Re&&!re?ue[j]=x(M.image[j],!0,r.maxCubemapSize):ue[j]=re?M.image[j].image:M.image[j],ue[j]=pe(M,ue[j]);let Ge=ue[0],He=s.convert(M.format,M.colorSpace),ye=s.convert(M.type),Ye=b(M.internalFormat,He,ye,M.colorSpace),U=M.isVideoTexture!==!0,xe=q.__version===void 0||Y===!0,me=ee.dataReady,de=P(M,Ge);$e(t.TEXTURE_CUBE_MAP,M);let oe;if(Re){U&&xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,de,Ye,Ge.width,Ge.height);for(let j=0;j<6;j++){oe=ue[j].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let Ze=oe[Ie];M.format!==Ii?He!==null?U?me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,0,0,Ze.width,Ze.height,He,Ze.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,Ye,Ze.width,Ze.height,0,Ze.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,0,0,Ze.width,Ze.height,He,ye,Ze.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,Ye,Ze.width,Ze.height,0,He,ye,Ze.data)}}}else{if(oe=M.mipmaps,U&&xe){oe.length>0&&de++;let j=Te(ue[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(re){U?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ue[j].width,ue[j].height,He,ye,ue[j].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,ue[j].width,ue[j].height,0,He,ye,ue[j].data);for(let Ie=0;Ie<oe.length;Ie++){let tt=oe[Ie].image[j].image;U?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,0,0,tt.width,tt.height,He,ye,tt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,Ye,tt.width,tt.height,0,He,ye,tt.data)}}else{U?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,He,ye,ue[j]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,He,ye,ue[j]);for(let Ie=0;Ie<oe.length;Ie++){let Ze=oe[Ie];U?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,0,0,He,ye,Ze.image[j]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,Ye,He,ye,Ze.image[j])}}}g(M)&&p(t.TEXTURE_CUBE_MAP),q.__version=ee.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function we(E,M,G,Y,ee,q){let Ue=s.convert(G.format,G.colorSpace),ge=s.convert(G.type),Ne=b(G.internalFormat,Ue,ge,G.colorSpace),Re=i.get(M),re=i.get(G);if(re.__renderTarget=M,!Re.__hasExternalTextures){let ue=Math.max(1,M.width>>q),Ge=Math.max(1,M.height>>q);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,q,Ne,ue,Ge,M.depth,0,Ue,ge,null):n.texImage2D(ee,q,Ne,ue,Ge,0,Ue,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,ee,re.__webglTexture,0,he(M)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Y,ee,re.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ke(E,M,G){if(t.bindRenderbuffer(t.RENDERBUFFER,E),M.depthBuffer){let Y=M.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,q=w(M.stencilBuffer,ee),Ue=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=he(M);se(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ge,q,M.width,M.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,ge,q,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,q,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ue,t.RENDERBUFFER,E)}else{let Y=M.textures;for(let ee=0;ee<Y.length;ee++){let q=Y[ee],Ue=s.convert(q.format,q.colorSpace),ge=s.convert(q.type),Ne=b(q.internalFormat,Ue,ge,q.colorSpace),Re=he(M);G&&se(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Re,Ne,M.width,M.height):se(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Re,Ne,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,Ne,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function De(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let ee=Y.__webglTexture,q=he(M);if(M.depthTexture.format===_a)se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Ua)se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function st(E){let M=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Y}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Y=E.texture.mipmaps;Y&&Y.length>0?De(M.__webglFramebuffer[0],E):De(M.__webglFramebuffer,E)}else if(G){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=t.createRenderbuffer(),ke(M.__webglDepthbuffer[Y],E,!1);else{let ee=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Y];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,q)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),ke(M.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function vt(E,M,G){let Y=i.get(E);M!==void 0&&we(Y.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&st(E)}function Xe(E){let M=E.texture,G=i.get(E),Y=i.get(M);E.addEventListener("dispose",S);let ee=E.textures,q=E.isWebGLCubeRenderTarget===!0,Ue=ee.length>1;if(Ue||(Y.__webglTexture===void 0&&(Y.__webglTexture=t.createTexture()),Y.__version=M.version,a.memory.textures++),q){G.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[ge]=[];for(let Ne=0;Ne<M.mipmaps.length;Ne++)G.__webglFramebuffer[ge][Ne]=t.createFramebuffer()}else G.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)G.__webglFramebuffer[ge]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Ue)for(let ge=0,Ne=ee.length;ge<Ne;ge++){let Re=i.get(ee[ge]);Re.__webglTexture===void 0&&(Re.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&se(E)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ge=0;ge<ee.length;ge++){let Ne=ee[ge];G.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[ge]);let Re=s.convert(Ne.format,Ne.colorSpace),re=s.convert(Ne.type),ue=b(Ne.internalFormat,Re,re,Ne.colorSpace,E.isXRRenderTarget===!0),Ge=he(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,ue,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,G.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),ke(G.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture),$e(t.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ne=0;Ne<M.mipmaps.length;Ne++)we(G.__webglFramebuffer[ge][Ne],E,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne);else we(G.__webglFramebuffer[ge],E,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(M)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ue){for(let ge=0,Ne=ee.length;ge<Ne;ge++){let Re=ee[ge],re=i.get(Re),ue=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,re.__webglTexture),$e(ue,Re),we(G.__webglFramebuffer,E,Re,t.COLOR_ATTACHMENT0+ge,ue,0),g(Re)&&p(ue)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,Y.__webglTexture),$e(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let Ne=0;Ne<M.mipmaps.length;Ne++)we(G.__webglFramebuffer[Ne],E,M,t.COLOR_ATTACHMENT0,ge,Ne);else we(G.__webglFramebuffer,E,M,t.COLOR_ATTACHMENT0,ge,0);g(M)&&p(ge),n.unbindTexture()}E.depthBuffer&&st(E)}function ie(E){let M=E.textures;for(let G=0,Y=M.length;G<Y;G++){let ee=M[G];if(g(ee)){let q=A(E),Ue=i.get(ee).__webglTexture;n.bindTexture(q,Ue),p(q),n.unbindTexture()}}}let C=[],ne=[];function ae(E){if(E.samples>0){if(se(E)===!1){let M=E.textures,G=E.width,Y=E.height,ee=t.COLOR_BUFFER_BIT,q=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ue=i.get(E),ge=M.length>1;if(ge)for(let Re=0;Re<M.length;Re++)n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ne=E.texture.mipmaps;Ne&&Ne.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Re]);let re=i.get(M[Re]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,re,0)}t.blitFramebuffer(0,0,G,Y,0,0,G,Y,ee,t.NEAREST),c===!0&&(C.length=0,ne.length=0,C.push(t.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.resolveDepthBuffer===!1&&(C.push(q),ne.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ne)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,C))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let Re=0;Re<M.length;Re++){n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Re]);let re=i.get(M[Re]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,re,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let M=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function he(E){return Math.min(r.maxSamples,E.samples)}function se(E){let M=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function pe(E,M){let G=E.colorSpace,Y=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Ts&&G!==Pr&&(xt.getTransfer(G)===Pt?(Y!==Ii||ee!==Xi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),M}function Te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=vt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=we,this.useMultisampledRTT=se}function eS(t,e){function n(i,r=Pr){let s,a=xt.getTransfer(r);if(i===Xi)return t.UNSIGNED_BYTE;if(i===Mh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Sh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===of)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return t.BYTE;if(i===af)return t.SHORT;if(i===La)return t.UNSIGNED_SHORT;if(i===bh)return t.INT;if(i===is)return t.UNSIGNED_INT;if(i===qi)return t.FLOAT;if(i===Ir)return t.HALF_FLOAT;if(i===lf)return t.ALPHA;if(i===hf)return t.RGB;if(i===Ii)return t.RGBA;if(i===_a)return t.DEPTH_COMPONENT;if(i===Ua)return t.DEPTH_STENCIL;if(i===wh)return t.RED;if(i===Th)return t.RED_INTEGER;if(i===Ah)return t.RG;if(i===Eh)return t.RG_INTEGER;if(i===Ch)return t.RGBA_INTEGER;if(i===gc||i===xc||i===_c||i===yc)if(a===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rh||i===Ih||i===Ph||i===Lh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dh||i===Uh||i===Nh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dh||i===Uh)return a===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===Jh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===Kh||i===jh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$h)return a===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qh||i===eu||i===tu||i===nu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Da?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Jn({vertexShader:tS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ht(new Kr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Ar{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Df,p={},A=n.getContextAttributes(),b=null,w=null,P=[],_=[],S=new fe,R=null,y=new on;y.viewport=new Mt;let v=new on;v.viewport=new Mt;let I=[y,v],L=new lh,z=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=P[K];return te===void 0&&(te=new Sa,P[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=P[K];return te===void 0&&(te=new Sa,P[K]=te),te.getGripSpace()},this.getHand=function(K){let te=P[K];return te===void 0&&(te=new Sa,P[K]=te),te.getHandSpace()};function O(K){let te=_.indexOf(K.inputSource);if(te===-1)return;let we=P[te];we!==void 0&&(we.update(K.inputSource,K.frame,l||a),we.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<P.length;K++){let te=_[K];te!==null&&(_[K]=null,P[K].disconnect(te))}z=null,D=null,g.reset();for(let K in p)delete p[K];e.setRenderTarget(b),f=null,d=null,u=null,r=null,w=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Z),A.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ke=null,De=null;A.depth&&(De=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,we=A.stencil?Ua:_a,ke=A.stencil?Da:is);let st={colorFormat:n.RGBA8,depthFormat:De,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(st),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Ci(d.textureWidth,d.textureHeight,{format:Ii,type:Xi,depthTexture:new Jo(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,we),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ci(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ut.setContext(r),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let te=0;te<K.removed.length;te++){let we=K.removed[te],ke=_.indexOf(we);ke>=0&&(_[ke]=null,P[ke].disconnect(we))}for(let te=0;te<K.added.length;te++){let we=K.added[te],ke=_.indexOf(we);if(ke===-1){for(let st=0;st<P.length;st++)if(st>=_.length){_.push(we),ke=st;break}else if(_[st]===null){_[st]=we,ke=st;break}if(ke===-1)break}let De=P[ke];De&&De.connect(we)}}let H=new N,Q=new N;function ce(K,te,we){H.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(we.matrixWorld);let ke=H.distanceTo(Q),De=te.projectionMatrix.elements,st=we.projectionMatrix.elements,vt=De[14]/(De[10]-1),Xe=De[14]/(De[10]+1),ie=(De[9]+1)/De[5],C=(De[9]-1)/De[5],ne=(De[8]-1)/De[0],ae=(st[8]+1)/st[0],he=vt*ne,se=vt*ae,Se=ke/(-ne+ae),pe=Se*-ne;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(pe),K.translateZ(Se),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),De[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Te=vt+Se,E=Xe+Se,M=he-pe,G=se+(ke-pe),Y=ie*Xe/E*Te,ee=C*Xe/E*Te;K.projectionMatrix.makePerspective(M,G,Y,ee,Te,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Me(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let te=K.near,we=K.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(we=g.depthFar)),L.near=v.near=y.near=te,L.far=v.far=y.far=we,(z!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,D=L.far),L.layers.mask=K.layers.mask|6,y.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let ke=K.parent,De=L.cameras;Me(L,ke);for(let st=0;st<De.length;st++)Me(De[st],ke);De.length===2?ce(L,y,v):L.projectionMatrix.copy(y.projectionMatrix),$e(K,L,ke)};function $e(K,te,we){we===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let Ke=null;function ft(K,te){if(h=te.getViewerPose(l||a),m=te,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ke=!1;we.length!==L.cameras.length&&(L.cameras.length=0,ke=!0);for(let Xe=0;Xe<we.length;Xe++){let ie=we[Xe],C=null;if(f!==null)C=f.getViewport(ie);else{let ae=u.getViewSubImage(d,ie);C=ae.viewport,Xe===0&&(e.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(w))}let ne=I[Xe];ne===void 0&&(ne=new on,ne.layers.enable(Xe),ne.viewport=new Mt,I[Xe]=ne),ne.matrix.fromArray(ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(C.x,C.y,C.width,C.height),Xe===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ke===!0&&L.cameras.push(ne)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Xe=u.getDepthInformation(we[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,r.renderState)}if(De&&De.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Xe=0;Xe<we.length;Xe++){let ie=we[Xe].camera;if(ie){let C=p[ie];C||(C=new $o,p[ie]=C);let ne=u.getCameraImage(ie);C.sourceTexture=ne}}}}for(let we=0;we<P.length;we++){let ke=_[we],De=P[we];ke!==null&&De!==void 0&&De.update(ke,te,l||a)}Ke&&Ke(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let ut=new bg;ut.setAnimationLoop(ft),this.setAnimationLoop=function(K){Ke=K},this.dispose=function(){}}},Bs=new Hi,iS=new St;function rS(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,xf(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,A,b,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,A,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),b=A.envMap,w=A.envMapRotation;b&&(g.envMap.value=b,Bs.copy(w),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),g.envMapRotation.value.setFromMatrix4(iS.makeRotationFromEuler(Bs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=b*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sS(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,b){let w=b.program;i.uniformBlockBinding(A,w)}function l(A,b){let w=r[A.id];w===void 0&&(m(A),w=h(A),r[A.id]=w,A.addEventListener("dispose",g));let P=b.program;i.updateUBOMapping(A,P);let _=e.render.frame;s[A.id]!==_&&(d(A),s[A.id]=_)}function h(A){let b=u();A.__bindingPointIndex=b;let w=t.createBuffer(),P=A.__size,_=A.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,P,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let b=r[A.id],w=A.uniforms,P=A.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let _=0,S=w.length;_<S;_++){let R=Array.isArray(w[_])?w[_]:[w[_]];for(let y=0,v=R.length;y<v;y++){let I=R[y];if(f(I,_,y,P)===!0){let L=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],D=0;for(let O=0;O<z.length;O++){let B=z[O],Z=x(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,t.bufferSubData(t.UNIFORM_BUFFER,L+D,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(A,b,w,P){let _=A.value,S=b+"_"+w;if(P[S]===void 0)return typeof _=="number"||typeof _=="boolean"?P[S]=_:P[S]=_.clone(),!0;{let R=P[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return P[S]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function m(A){let b=A.uniforms,w=0,P=16;for(let S=0,R=b.length;S<R;S++){let y=Array.isArray(b[S])?b[S]:[b[S]];for(let v=0,I=y.length;v<I;v++){let L=y[v],z=Array.isArray(L.value)?L.value:[L.value];for(let D=0,O=z.length;D<O;D++){let B=z[D],Z=x(B),H=w%P,Q=H%Z.boundary,ce=H+Q;w+=Q,ce!==0&&P-ce<Z.storage&&(w+=P-ce),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=Z.storage}}}let _=w%P;return _>0&&(w+=P-_),A.__size=w,A.__cache={},this}function x(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Qe("WebGLRenderer: Unsupported uniform value type.",A),b}function g(A){let b=A.target;b.removeEventListener("dispose",g);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),t.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let A in r)t.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var aS=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Lr=null;function oS(){return Lr===null&&(Lr=new qo(aS,32,32,Ah,Ir),Lr.minFilter=li,Lr.magFilter=li,Lr.wrapS=er,Lr.wrapT=er,Lr.generateMipmaps=!1,Lr.needsUpdate=!0),Lr}var ou=class{constructor(e={}){let{canvas:n=Xm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Set([Ch,Eh,Th]),x=new Set([Xi,is,La,Da,Mh,Sh]),g=new Uint32Array(4),p=new Int32Array(4),A=null,b=null,w=[],P=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Tn;let R=0,y=0,v=null,I=-1,L=null,z=new Mt,D=new Mt,O=null,B=new ze(0),Z=0,H=n.width,Q=n.height,ce=1,Me=null,$e=null,Ke=new Mt(0,0,H,Q),ft=new Mt(0,0,H,Q),ut=!1,K=new wa,te=!1,we=!1,ke=new St,De=new N,st=new Mt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ie(){return v===null?ce:1}let C=i;function ne(T,k){return n.getContext(T,k)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"181"}`),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",j,!1),n.addEventListener("webglcontextcreationerror",Ie,!1),C===null){let k="webgl2";if(C=ne(k,T),C===null)throw ne(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let ae,he,se,Se,pe,Te,E,M,G,Y,ee,q,Ue,ge,Ne,Re,re,ue,Ge,He,ye,Ye,U,xe;function me(){ae=new Sb(C),ae.init(),Ye=new eS(C,ae),he=new pb(C,ae,e,Ye),se=new jM(C,ae),he.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),Se=new Ab(C),pe=new kM,Te=new QM(C,ae,se,pe,he,Ye,Se),E=new gb(_),M=new Mb(_),G=new I3(C),U=new db(C,G),Y=new wb(C,G,Se,U),ee=new Cb(C,Y,G,Se),Ge=new Eb(C,he,Te),Re=new mb(pe),q=new BM(_,E,M,ae,he,U,Re),Ue=new rS(_,pe),ge=new VM,Ne=new YM(ae),ue=new ub(_,E,M,se,ee,f,c),re=new $M(_,ee,he),xe=new sS(C,Se,he,se),He=new fb(C,ae,Se),ye=new Tb(C,ae,Se),Se.programs=q.programs,_.capabilities=he,_.extensions=ae,_.properties=pe,_.renderLists=ge,_.shadowMap=re,_.state=se,_.info=Se}me();let de=new Uf(_,C);this.xr=de,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T!==void 0&&(ce=T,this.setSize(H,Q,!1))},this.getSize=function(T){return T.set(H,Q)},this.setSize=function(T,k,W=!0){if(de.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,Q=k,n.width=Math.floor(T*ce),n.height=Math.floor(k*ce),W===!0&&(n.style.width=T+"px",n.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(H*ce,Q*ce).floor()},this.setDrawingBufferSize=function(T,k,W){H=T,Q=k,ce=W,n.width=Math.floor(T*W),n.height=Math.floor(k*W),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(Ke)},this.setViewport=function(T,k,W,X){T.isVector4?Ke.set(T.x,T.y,T.z,T.w):Ke.set(T,k,W,X),se.viewport(z.copy(Ke).multiplyScalar(ce).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,k,W,X){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,k,W,X),se.scissor(D.copy(ft).multiplyScalar(ce).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(T){se.setScissorTest(ut=T)},this.setOpaqueSort=function(T){Me=T},this.setTransparentSort=function(T){$e=T},this.getClearColor=function(T){return T.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,W=!0){let X=0;if(T){let V=!1;if(v!==null){let le=v.texture.format;V=m.has(le)}if(V){let le=v.texture.type,_e=x.has(le),Ce=ue.getClearColor(),Ee=ue.getClearAlpha(),Ae=Ce.r,qe=Ce.g,Pe=Ce.b;_e?(g[0]=Ae,g[1]=qe,g[2]=Pe,g[3]=Ee,C.clearBufferuiv(C.COLOR,0,g)):(p[0]=Ae,p[1]=qe,p[2]=Pe,p[3]=Ee,C.clearBufferiv(C.COLOR,0,p))}else X|=C.COLOR_BUFFER_BIT}k&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",j,!1),n.removeEventListener("webglcontextcreationerror",Ie,!1),ue.dispose(),ge.dispose(),Ne.dispose(),pe.dispose(),E.dispose(),M.dispose(),ee.dispose(),U.dispose(),xe.dispose(),q.dispose(),de.dispose(),de.removeEventListener("sessionstart",_o),de.removeEventListener("sessionend",nl),Wn.stop()};function oe(T){T.preventDefault(),gf("WebGLRenderer: Context Lost."),S=!0}function j(){gf("WebGLRenderer: Context Restored."),S=!1;let T=Se.autoReset,k=re.enabled,W=re.autoUpdate,X=re.needsUpdate,V=re.type;me(),Se.autoReset=T,re.enabled=k,re.autoUpdate=W,re.needsUpdate=X,re.type=V}function Ie(T){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ze(T){let k=T.target;k.removeEventListener("dispose",Ze),tt(k)}function tt(T){bt(T),pe.remove(T)}function bt(T){let k=pe.get(T).programs;k!==void 0&&(k.forEach(function(W){q.releaseProgram(W)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,W,X,V,le){k===null&&(k=vt);let _e=V.isMesh&&V.matrixWorld.determinant()<0,Ce=vo(T,k,W,X,V);se.setMaterial(X,_e);let Ee=W.index,Ae=1;if(X.wireframe===!0){if(Ee=Y.getWireframeAttribute(W),Ee===void 0)return;Ae=2}let qe=W.drawRange,Pe=W.attributes.position,nt=qe.start*Ae,pt=(qe.start+qe.count)*Ae;le!==null&&(nt=Math.max(nt,le.start*Ae),pt=Math.min(pt,(le.start+le.count)*Ae)),Ee!==null?(nt=Math.max(nt,0),pt=Math.min(pt,Ee.count)):Pe!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,Pe.count));let Ft=pt-nt;if(Ft<0||Ft===1/0)return;U.setup(V,X,Ce,W,Ee);let Tt,Et=He;if(Ee!==null&&(Tt=G.get(Ee),Et=ye,Et.setIndex(Tt)),V.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*ie()),Et.setMode(C.LINES)):Et.setMode(C.TRIANGLES);else if(V.isLine){let We=X.linewidth;We===void 0&&(We=1),se.setLineWidth(We*ie()),V.isLineSegments?Et.setMode(C.LINES):V.isLineLoop?Et.setMode(C.LINE_LOOP):Et.setMode(C.LINE_STRIP)}else V.isPoints?Et.setMode(C.POINTS):V.isSprite&&Et.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)va("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let We=V._multiDrawStarts,Dt=V._multiDrawCounts,dt=V._multiDrawCount,Sn=Ee?G.get(Ee).bytesPerElement:1,Fi=pe.get(X).currentProgram.getUniforms();for(let mn=0;mn<dt;mn++)Fi.setValue(C,"_gl_DrawID",mn),Et.render(We[mn]/Sn,Dt[mn])}else if(V.isInstancedMesh)Et.renderInstances(nt,Ft,V.count);else if(W.isInstancedBufferGeometry){let We=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Dt=Math.min(W.instanceCount,We);Et.renderInstances(nt,Ft,Dt)}else Et.render(nt,Ft)};function Nn(T,k,W){T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=Bn,T.needsUpdate=!0,gs(T,k,W),T.side=Gi,T.needsUpdate=!0,gs(T,k,W),T.side=pi):gs(T,k,W)}this.compile=function(T,k,W=null){W===null&&(W=T),b=Ne.get(W),b.init(k),P.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),T!==W&&T.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights();let X=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let le=V.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let Ce=le[_e];Nn(Ce,W,V),X.add(Ce)}else Nn(le,W,V),X.add(le)}),b=P.pop(),X},this.compileAsync=function(T,k,W=null){let X=this.compile(T,k,W);return new Promise(V=>{function le(){if(X.forEach(function(_e){pe.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){V(T);return}setTimeout(le,10)}ae.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let En=null;function tl(T){En&&En(T)}function _o(){Wn.stop()}function nl(){Wn.start()}let Wn=new bg;Wn.setAnimationLoop(tl),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(T){En=T,de.setAnimationLoop(T),T===null?Wn.stop():Wn.start()},de.addEventListener("sessionstart",_o),de.addEventListener("sessionend",nl),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,v),b=Ne.get(T,P.length),b.init(k),P.push(b),ke.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(ke,Vi,k.reversedDepth),we=this.localClippingEnabled,te=Re.init(this.clippingPlanes,we),A=ge.get(T,w.length),A.init(),w.push(A),de.enabled===!0&&de.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&pn(le,k,-1/0,_.sortObjects)}pn(T,k,0,_.sortObjects),A.finish(),_.sortObjects===!0&&A.sort(Me,$e),Xe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Xe&&ue.addToRenderList(A,T),this.info.render.frame++,te===!0&&Re.beginShadows();let W=b.state.shadowsArray;re.render(W,T,k),te===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=A.opaque,V=A.transmissive;if(b.setupLights(),k.isArrayCamera){let le=k.cameras;if(V.length>0)for(let _e=0,Ce=le.length;_e<Ce;_e++){let Ee=le[_e];yo(X,V,T,Ee)}Xe&&ue.render(T);for(let _e=0,Ce=le.length;_e<Ce;_e++){let Ee=le[_e];ms(A,T,Ee,Ee.viewport)}}else V.length>0&&yo(X,V,T,k),Xe&&ue.render(T),ms(A,T,k);v!==null&&y===0&&(Te.updateMultisampleRenderTarget(v),Te.updateRenderTargetMipmap(v)),T.isScene===!0&&T.onAfterRender(_,T,k),U.resetDefaultState(),I=-1,L=null,P.pop(),P.length>0?(b=P[P.length-1],te===!0&&Re.setGlobalState(_.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?A=w[w.length-1]:A=null};function pn(T,k,W,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){X&&st.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ke);let _e=ee.update(T),Ce=T.material;Ce.visible&&A.push(T,_e,Ce,W,st.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let _e=ee.update(T),Ce=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),st.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),st.copy(_e.boundingSphere.center)),st.applyMatrix4(T.matrixWorld).applyMatrix4(ke)),Array.isArray(Ce)){let Ee=_e.groups;for(let Ae=0,qe=Ee.length;Ae<qe;Ae++){let Pe=Ee[Ae],nt=Ce[Pe.materialIndex];nt&&nt.visible&&A.push(T,_e,nt,W,st.z,Pe)}}else Ce.visible&&A.push(T,_e,Ce,W,st.z,null)}}let le=T.children;for(let _e=0,Ce=le.length;_e<Ce;_e++)pn(le[_e],k,W,X)}function ms(T,k,W,X){let{opaque:V,transmissive:le,transparent:_e}=T;b.setupLightsView(W),te===!0&&Re.setGlobalState(_.clippingPlanes,W),X&&se.viewport(z.copy(X)),V.length>0&&Qt(V,k,W),le.length>0&&Qt(le,k,W),_e.length>0&&Qt(_e,k,W),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function yo(T,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[X.id]===void 0&&(b.state.transmissionRenderTarget[X.id]=new Ci(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Ir:Xi,minFilter:ns,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let le=b.state.transmissionRenderTarget[X.id],_e=X.viewport||z;le.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);let Ce=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ae=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(B),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Xe&&ue.render(W);let qe=_.toneMapping;_.toneMapping=Rr;let Pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),te===!0&&Re.setGlobalState(_.clippingPlanes,X),Qt(T,W,X),Te.updateMultisampleRenderTarget(le),Te.updateRenderTargetMipmap(le),ae.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,Ft=k.length;pt<Ft;pt++){let Tt=k[pt],{object:Et,geometry:We,material:Dt,group:dt}=Tt;if(Dt.side===pi&&Et.layers.test(X.layers)){let Sn=Dt.side;Dt.side=Bn,Dt.needsUpdate=!0,si(Et,W,X,We,Dt,dt),Dt.side=Sn,Dt.needsUpdate=!0,nt=!0}}nt===!0&&(Te.updateMultisampleRenderTarget(le),Te.updateRenderTargetMipmap(le))}_.setRenderTarget(Ce,Ee,Ae),_.setClearColor(B,Z),Pe!==void 0&&(X.viewport=Pe),_.toneMapping=qe}function Qt(T,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let V=0,le=T.length;V<le;V++){let _e=T[V],{object:Ce,geometry:Ee,group:Ae}=_e,qe=_e.material;qe.allowOverride===!0&&X!==null&&(qe=X),Ce.layers.test(W.layers)&&si(Ce,k,W,Ee,qe,Ae)}}function si(T,k,W,X,V,le){T.onBeforeRender(_,k,W,X,V,le),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(_,k,W,X,T,le),V.transparent===!0&&V.side===pi&&V.forceSinglePass===!1?(V.side=Bn,V.needsUpdate=!0,_.renderBufferDirect(W,k,X,V,T,le),V.side=Gi,V.needsUpdate=!0,_.renderBufferDirect(W,k,X,V,T,le),V.side=pi):_.renderBufferDirect(W,k,X,V,T,le),T.onAfterRender(_,k,W,X,V,le)}function gs(T,k,W){k.isScene!==!0&&(k=vt);let X=pe.get(T),V=b.state.lights,le=b.state.shadowsArray,_e=V.state.version,Ce=q.getParameters(T,V.state,le,k,W),Ee=q.getProgramCacheKey(Ce),Ae=X.programs;X.environment=T.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(T.isMeshStandardMaterial?M:E).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",Ze),Ae=new Map,X.programs=Ae);let qe=Ae.get(Ee);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===_e)return ai(T,Ce),qe}else Ce.uniforms=q.getUniforms(T),T.onBeforeCompile(Ce,_),qe=q.acquireProgram(Ce,Ee),Ae.set(Ee,qe),X.uniforms=Ce.uniforms;let Pe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=Re.uniform),ai(T,Ce),X.needsLights=bo(T),X.lightsStateVersion=_e,X.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.lightProbe.value=V.state.probe,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.directionalShadowMap.value=V.state.directionalShadowMap,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotShadowMap.value=V.state.spotShadowMap,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMap.value=V.state.pointShadowMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function na(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Oa.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ai(T,k){let W=pe.get(T);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function vo(T,k,W,X,V){k.isScene!==!0&&(k=vt),Te.resetTextureUnits();let le=k.fog,_e=X.isMeshStandardMaterial?k.environment:null,Ce=v===null?_.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Ts,Ee=(X.isMeshStandardMaterial?M:E).get(X.envMap||_e),Ae=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,pt=!!W.morphAttributes.color,Ft=Rr;X.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Ft=_.toneMapping);let Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Et=Tt!==void 0?Tt.length:0,We=pe.get(X),Dt=b.state.lights;if(te===!0&&(we===!0||T!==L)){let gn=T===L&&X.id===I;Re.setState(X,T,gn)}let dt=!1;X.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Dt.state.version||We.outputColorSpace!==Ce||V.isBatchedMesh&&We.batching===!1||!V.isBatchedMesh&&We.batching===!0||V.isBatchedMesh&&We.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&We.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&We.instancing===!1||!V.isInstancedMesh&&We.instancing===!0||V.isSkinnedMesh&&We.skinning===!1||!V.isSkinnedMesh&&We.skinning===!0||V.isInstancedMesh&&We.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&We.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&We.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&We.instancingMorph===!1&&V.morphTexture!==null||We.envMap!==Ee||X.fog===!0&&We.fog!==le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Re.numPlanes||We.numIntersection!==Re.numIntersection)||We.vertexAlphas!==Ae||We.vertexTangents!==qe||We.morphTargets!==Pe||We.morphNormals!==nt||We.morphColors!==pt||We.toneMapping!==Ft||We.morphTargetsCount!==Et)&&(dt=!0):(dt=!0,We.__version=X.version);let Sn=We.currentProgram;dt===!0&&(Sn=gs(X,k,V));let Fi=!1,mn=!1,_r=!1,Ut=Sn.getUniforms(),Cn=We.uniforms;if(se.useProgram(Sn.program)&&(Fi=!0,mn=!0,_r=!0),X.id!==I&&(I=X.id,mn=!0),Fi||L!==T){se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ut.setValue(C,"projectionMatrix",T.projectionMatrix),Ut.setValue(C,"viewMatrix",T.matrixWorldInverse);let Rn=Ut.map.cameraPosition;Rn!==void 0&&Rn.setValue(C,De.setFromMatrixPosition(T.matrixWorld)),he.logarithmicDepthBuffer&&Ut.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ut.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,mn=!0,_r=!0)}if(V.isSkinnedMesh){Ut.setOptional(C,V,"bindMatrix"),Ut.setOptional(C,V,"bindMatrixInverse");let gn=V.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ut.setValue(C,"boneTexture",gn.boneTexture,Te))}V.isBatchedMesh&&(Ut.setOptional(C,V,"batchingTexture"),Ut.setValue(C,"batchingTexture",V._matricesTexture,Te),Ut.setOptional(C,V,"batchingIdTexture"),Ut.setValue(C,"batchingIdTexture",V._indirectTexture,Te),Ut.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&Ut.setValue(C,"batchingColorTexture",V._colorsTexture,Te));let Xn=W.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Ge.update(V,W,Sn),(mn||We.receiveShadow!==V.receiveShadow)&&(We.receiveShadow=V.receiveShadow,Ut.setValue(C,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Cn.envMap.value=Ee,Cn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Cn.envMapIntensity.value=k.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=oS()),mn&&(Ut.setValue(C,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&il(Cn,_r),le&&X.fog===!0&&Ue.refreshFogUniforms(Cn,le),Ue.refreshMaterialUniforms(Cn,X,ce,Q,b.state.transmissionRenderTarget[T.id]),Oa.upload(C,na(We),Cn,Te)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Oa.upload(C,na(We),Cn,Te),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ut.setValue(C,"center",V.center),Ut.setValue(C,"modelViewMatrix",V.modelViewMatrix),Ut.setValue(C,"normalMatrix",V.normalMatrix),Ut.setValue(C,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let gn=X.uniformsGroups;for(let Rn=0,Mo=gn.length;Rn<Mo;Rn++){let yr=gn[Rn];xe.update(yr,Sn),xe.bind(yr,Sn)}}return Sn}function il(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function bo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(T,k,W){let X=pe.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pe.get(T.texture).__webglTexture=k,pe.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let W=pe.get(T);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let Mn=C.createFramebuffer();this.setRenderTarget=function(T,k=0,W=0){v=T,R=k,y=W;let X=!0,V=null,le=!1,_e=!1;if(T){let Ee=pe.get(T);if(Ee.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)Te.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Te.rebindTextures(T,pe.get(T.texture).__webglTexture,pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Pe=T.depthTexture;if(Ee.__boundDepthTexture!==Pe){if(Pe!==null&&pe.has(Pe)&&(T.width!==Pe.image.width||T.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let qe=pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?V=qe[k][W]:V=qe[k],le=!0):T.samples>0&&Te.useMultisampledRTT(T)===!1?V=pe.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[W]:V=qe,z.copy(T.viewport),D.copy(T.scissor),O=T.scissorTest}else z.copy(Ke).multiplyScalar(ce).floor(),D.copy(ft).multiplyScalar(ce).floor(),O=ut;if(W!==0&&(V=Mn),se.bindFramebuffer(C.FRAMEBUFFER,V)&&X&&se.drawBuffers(T,V),se.viewport(z),se.scissor(D),se.setScissorTest(O),le){let Ee=pe.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,W)}else if(_e){let Ee=k;for(let Ae=0;Ae<T.textures.length;Ae++){let qe=pe.get(T.textures[Ae]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ae,qe.__webglTexture,W,Ee)}}else if(T!==null&&W!==0){let Ee=pe.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ee.__webglTexture,W)}I=-1},this.readRenderTargetPixels=function(T,k,W,X,V,le,_e,Ce=0){if(!(T&&T.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){se.bindFramebuffer(C.FRAMEBUFFER,Ee);try{let Ae=T.textures[Ce],qe=Ae.format,Pe=Ae.type;if(!he.textureFormatReadable(qe)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Pe)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&W>=0&&W<=T.height-V&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(k,W,X,V,Ye.convert(qe),Ye.convert(Pe),le))}finally{let Ae=v!==null?pe.get(v).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,k,W,X,V,le,_e,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(k>=0&&k<=T.width-X&&W>=0&&W<=T.height-V){se.bindFramebuffer(C.FRAMEBUFFER,Ee);let Ae=T.textures[Ce],qe=Ae.format,Pe=Ae.type;if(!he.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,nt),C.bufferData(C.PIXEL_PACK_BUFFER,le.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(k,W,X,V,Ye.convert(qe),Ye.convert(Pe),0);let pt=v!==null?pe.get(v).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,pt);let Ft=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await qm(C,Ft,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,nt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,le),C.deleteBuffer(nt),C.deleteSync(Ft),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,W=0){let X=Math.pow(2,-W),V=Math.floor(T.image.width*X),le=Math.floor(T.image.height*X),_e=k!==null?k.x:0,Ce=k!==null?k.y:0;Te.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,_e,Ce,V,le),se.unbindTexture()};let ji=C.createFramebuffer(),ia=C.createFramebuffer();this.copyTextureToTexture=function(T,k,W=null,X=null,V=0,le=null){le===null&&(V!==0?(va("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let _e,Ce,Ee,Ae,qe,Pe,nt,pt,Ft,Tt=T.isCompressedTexture?T.mipmaps[le]:T.image;if(W!==null)_e=W.max.x-W.min.x,Ce=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,qe=W.min.y,Pe=W.isBox3?W.min.z:0;else{let Xn=Math.pow(2,-V);_e=Math.floor(Tt.width*Xn),Ce=Math.floor(Tt.height*Xn),T.isDataArrayTexture?Ee=Tt.depth:T.isData3DTexture?Ee=Math.floor(Tt.depth*Xn):Ee=1,Ae=0,qe=0,Pe=0}X!==null?(nt=X.x,pt=X.y,Ft=X.z):(nt=0,pt=0,Ft=0);let Et=Ye.convert(k.format),We=Ye.convert(k.type),Dt;k.isData3DTexture?(Te.setTexture3D(k,0),Dt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Te.setTexture2DArray(k,0),Dt=C.TEXTURE_2D_ARRAY):(Te.setTexture2D(k,0),Dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let dt=C.getParameter(C.UNPACK_ROW_LENGTH),Sn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Fi=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),_r=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Tt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ae),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pe);let Ut=T.isDataArrayTexture||T.isData3DTexture,Cn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Xn=pe.get(T),gn=pe.get(k),Rn=pe.get(Xn.__renderTarget),Mo=pe.get(gn.__renderTarget);se.bindFramebuffer(C.READ_FRAMEBUFFER,Rn.__webglFramebuffer),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let yr=0;yr<Ee;yr++)Ut&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(T).__webglTexture,V,Pe+yr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(k).__webglTexture,le,Ft+yr)),C.blitFramebuffer(Ae,qe,_e,Ce,nt,pt,_e,Ce,C.DEPTH_BUFFER_BIT,C.NEAREST);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||pe.has(T)){let Xn=pe.get(T),gn=pe.get(k);se.bindFramebuffer(C.READ_FRAMEBUFFER,ji),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,ia);for(let Rn=0;Rn<Ee;Rn++)Ut?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xn.__webglTexture,V,Pe+Rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xn.__webglTexture,V),Cn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gn.__webglTexture,le,Ft+Rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gn.__webglTexture,le),V!==0?C.blitFramebuffer(Ae,qe,_e,Ce,nt,pt,_e,Ce,C.COLOR_BUFFER_BIT,C.NEAREST):Cn?C.copyTexSubImage3D(Dt,le,nt,pt,Ft+Rn,Ae,qe,_e,Ce):C.copyTexSubImage2D(Dt,le,nt,pt,Ae,qe,_e,Ce);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Cn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Dt,le,nt,pt,Ft,_e,Ce,Ee,Et,We,Tt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,le,nt,pt,Ft,_e,Ce,Ee,Et,Tt.data):C.texSubImage3D(Dt,le,nt,pt,Ft,_e,Ce,Ee,Et,We,Tt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,le,nt,pt,_e,Ce,Et,We,Tt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,le,nt,pt,Tt.width,Tt.height,Et,Tt.data):C.texSubImage2D(C.TEXTURE_2D,le,nt,pt,_e,Ce,Et,We,Tt);C.pixelStorei(C.UNPACK_ROW_LENGTH,dt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Sn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fi),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,_r),le===0&&k.generateMipmaps&&C.generateMipmap(Dt),se.unbindTexture()},this.initRenderTarget=function(T){pe.get(T).__webglFramebuffer===void 0&&Te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Te.setTextureCube(T,0):T.isData3DTexture?Te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Te.setTexture2DArray(T,0):Te.setTexture2D(T,0),se.unbindTexture()},this.resetState=function(){R=0,y=0,v=null,se.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),n.unpackColorSpace=xt._getUnpackColorSpace()}};var Mc=class t extends ht{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new on;let i=this,r=n.color!==void 0?new ze(n.color):new ze(8355711),s=n.textureWidth||512,a=n.textureHeight||512,o=n.clipBias||0,c=n.shader||t.ReflectorShader,l=n.multisample!==void 0?n.multisample:4,h=new Ln,u=new N,d=new N,f=new N,m=new St,x=new N(0,0,-1),g=new Mt,p=new N,A=new N,b=new Mt,w=new St,P=this.camera,_=new Ci(s,a,{samples:l,type:Ir}),S=new Jn({name:c.name!==void 0?c.name:"unspecified",uniforms:iu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=_.texture,S.uniforms.color.value=r,S.uniforms.textureMatrix.value=w,this.material=S,this.onBeforeRender=function(R,y,v){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),A.subVectors(d,x),A.reflect(u).negate(),A.add(d),P.position.copy(p),P.up.set(0,1,0),P.up.applyMatrix4(m),P.up.reflect(u),P.lookAt(A),P.far=v.far,P.updateMatrixWorld(),P.projectionMatrix.copy(v.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(P.projectionMatrix),w.multiply(P.matrixWorldInverse),w.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(P.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=P.projectionMatrix;b.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],b.z=-1,b.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(b)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-o,L.elements[14]=g.w,i.visible=!1;let z=R.getRenderTarget(),D=R.xr.enabled,O=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(_),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(y,P),R.xr.enabled=D,R.shadowMap.autoUpdate=O,R.setRenderTarget(z);let B=v.viewport;B!==void 0&&R.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),i.material.dispose()}}};Mc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function uu(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,c=new Ct,l=0;for(let h=0;h<t.length;++h){let u=t[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(n){let h=0,u=[];for(let d=0;d<t.length;++d){let f=t[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=t[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Ag(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=Ag(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Ag(t){let e,n,i,r=-1,s=0;for(let l=0;l<t.length;++l){let h=t[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let a=new e(s),o=new Yt(a,n,i),c=0;for(let l=0;l<t.length;++l){let h=t[l];if(h.isInterleavedBufferAttribute){let u=c/n;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<n;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,c);c+=h.count*n}return r!==void 0&&(o.gpuType=r),o}var Sc=(t,e,n)=>new N(t,e,n),Xt=Math.sin,jn=Math.cos,wc=2*Math.PI,Cg=[[-.109,.014,.022,.09],[-.094,.125,.115,.078],[-.068,.245,.175,.055],[-.011,.333,.217,.025],[.078,.369,.252,.006],[.178,.366,.266,-.005],[.275,.349,.259,-.015],[.365,.32,.23,-.025],[.445,.253,.183,-.031],[.512,.144,.115,-.033],[.549,.012,.016,-.029]];function cS(t,e){let n=1;for(;n<t.length-1&&t[n][0]<e;)n++;let i=t[n-1],r=t[n],s=Math.max(0,Math.min(1,(e-i[0])/(r[0]-i[0])));return[i[1]+(r[1]-i[1])*s,i[2]+(r[2]-i[2])*s,i[3]+(r[3]-i[3])*s]}function Kn(t,e){let[n,i,r]=cS(Cg,e);return r+i*Math.pow(Math.max(.012,1-Math.pow(Math.min(.998,Math.abs(t)/n),2.6)),.5)}function lS(t,e=20,n=1,i=0){let r=[],s=[];t.forEach(([o,c,l,h],u)=>{for(let d=0;d<e;d++){let f=d/e*wc,m=1+i*(u/(t.length-1))*(.65*jn(9*f)+.35*jn(17*f)),x=Xt(f),g=jn(f);r.push(m*c*Math.sign(x)*Math.pow(Math.abs(x),n),o+i*.042*jn(12*f)*(u/(t.length-1)),h+l*m*g)}});for(let o=0;o<t.length-1;o++)for(let c=0;c<e;c++){let l=o*e+c,h=o*e+(c+1)%e;s.push(l,h,h+e,l,h+e,l+e)}let a=new Ct;return a.setAttribute("position",new at(r,3)),a.setIndex(s),a.computeVertexNormals(),a}function hS(t,e,n,i,r,s,a=0,o=0,c=14,l=8){let h=new jr(1,c,l);return h.scale(i,r,s),a&&h.rotateZ(a),o&&h.rotateY(o),h.translate(t,e,n)}function uS(t,e=11,n=.009,i=6){return new Ps(new ir(t.map(r=>Sc(...r))),e,n,i,!1)}function dS(t,e,n=13,i=10){let r=new ir(t.map(d=>Sc(...d))),s=[],a=[];for(let d=0;d<=n;d++){let f=d/n,m=r.getPoint(f),x=r.getTangent(f).normalize(),g=Sc(0,0,1).addScaledVector(x,-x.z).normalize();g.lengthSq()<.1&&g.set(0,1,0).addScaledVector(x,-x.y).normalize();let p=new N().crossVectors(g,x).normalize(),[A,b]=e(f);for(let w=0;w<i;w++){let P=w/i*wc,_=m.clone().addScaledVector(p,A*jn(P)).addScaledVector(g,b*Xt(P));s.push(_.x,_.y,_.z)}}for(let d=0;d<n;d++)for(let f=0;f<i;f++){let m=d*i+f,x=d*i+(f+1)%i;a.push(m,m+i,x,m+i,x+i,x)}let o=new Ct;o.setAttribute("position",new at(s,3)),o.setIndex(a),o.computeVertexNormals();let c=o.getAttribute("position"),l=o.getAttribute("normal"),h=Math.floor(n/2)*i;if(new N().fromBufferAttribute(c,h).sub(r.getPoint(Math.floor(n/2)/n)).dot(new N().fromBufferAttribute(l,h))<0){for(let d=0;d<a.length;d+=3)[a[d+1],a[d+2]]=[a[d+2],a[d+1]];o.setIndex(a),o.computeVertexNormals()}return o}function fS(t=32,e=15){let n=[],i=[];for(let s=0;s<=e;s++)for(let a=0;a<t;a++){let o=a/t*wc,c=(1+jn(o))/2,h=.006+(1.68+.96*(1-Math.pow(c,2.7))-.006)*s/e,u=.013*Xt(3*o+5*h)*Math.pow(Xt(h),2)+.007*jn(9*o+.8*Xt(h)),d=(.415+u)*Xt(h)*Xt(o)+.015*jn(h),f=(.305+u)*Xt(h)*jn(o)-.045,m=.239+.385*jn(h)+.006*Xt(5*o)*Xt(h)**3;n.push(d,m,f)}for(let s=0;s<e;s++)for(let a=0;a<t;a++){let o=s*t+a,c=s*t+(a+1)%t;i.push(o,c+t,c,o,o+t,c+t)}let r=new Ct;return r.setAttribute("position",new at(n,3)),r.setIndex(i),r.computeVertexNormals(),r}var pS=(t,e,n)=>n<t?0:n>e?1:(n-t)/(e-t),mS={skin:[16766651,.66],ear:[16231057,.73],hair:[7029040,.58],lock:[8409658,.57],lock2:[9264964,.61],detail:[10579537,.7],eye:[2168595,.33],glint:[16773852,.53],lip:[10049860,.71],cloth:[11132114,.87],rib:[8239792,.88],dress:[16314852,.88],lace:[16775403,.88],waist:[9226687,.83],button:[16772819,.66],flower:[12312534,.89],shoe:[11258816,.83]};function Eg([t,e]){return new Wi({color:t,roughness:e,metalness:0,clearcoat:e>.78?.025:.09,clearcoatRoughness:.53,sheen:e>.78?.27:0,sheenRoughness:.81,sheenColor:new ze(16775401)})}function Rg(t="balanced"){let e=t==="full"?1:t==="compact"?.51:t==="viewport"?.38:.68,n=(_,S)=>Math.max(S,Math.round(e*_)),i=(_,S,R,y)=>dS(_,S,n(R,6),n(y,6)),r=(_,S,R,y)=>lS(_,n(S,14),R,y),s=new Map,a=(_,S,R="")=>{S.hasAttribute("uv")&&S.deleteAttribute("uv");let y=_+"|"+R;s.has(y)||s.set(y,[]),s.get(y).push(S)},o=(_,S,R,y,v,I,L,z=0,D=0,O=14,B=8,Z="")=>a(_,hS(S,R,y,v,I,L,z,D,n(O,6),n(B,4)),Z),c=(_,S,R,y,v=6,I="")=>a(_,uS(S,n(R,2),y,n(v,4)),I),l=r(Cg,36,.77);l.computeBoundingBox();let h=[],u=l.getAttribute("position"),d=new ze(16766651),f=new ze(15964297),m=Sc(0,0,0);for(let _=0;_<u.count;_++){m.fromBufferAttribute(u,_);let S=Math.abs(m.x),R=m.y,y=m.z,v=pS(.04,.24,y)*(.88*Math.exp(-((S-.239)**2/.0062+(R-.031)**2/.00145))+.19*Math.exp(-(S*S/.0047+(R-.082)**2/.006))),I=d.clone().lerp(f,Math.min(.9,v));h.push(I.r,I.g,I.b)}l.setAttribute("color",new at(h,3));let x=Eg([16777215,.66]);x.vertexColors=!0;let g=[{geometry:l,material:x}];o("skin",0,-.123,.012,.083,.078,.077),o("skin",0,-.151,.132,.087,.071,.023,0,0,12,7);for(let _ of[-1,1])o("skin",_*.39,.059,.15,.053,.07,.053,-_*.13,0,12,8),o("ear",_*.407,.061,.19,.022,.044,.017,-_*.09,_*.24,10,6);a("hair",fS(n(32,18),n(15,9)));for(let _ of[-1,1])for(let S=0;S<4;S++){let R=.17+.064*S,y=-.21+.039*S,v=[[_*R,.376,-.099],[_*(R+.026),.19,y-.031],[_*(R+.022),-.001,y-.046],[_*(R-.019),-.204,y],[_*(R+.056),-.312-.017*(3-S),y+.048]];a(S%2?"lock":"hair",i(v,I=>[.042+.071*Xt(Math.PI*I)**.63*(1-.5*I),.039+.061*Xt(Math.PI*I)**.82].map(L=>L*(1-I**6)+.002),15,9))}let p=[{coords:[[.034,.598,-.026],[.146,.547,.107],[.244,.402,.178],[.32,.251,.181],[.348,.097,.163],[.347,-.075,.087],[.288,-.218,.091]],w:.064,d:.03,mat:"lock"},{coords:[[.026,.602,-.014],[-.095,.557,.089],[-.213,.416,.179],[-.316,.272,.177],[-.357,.106,.161],[-.345,-.068,.107],[-.274,-.216,.102]],w:.068,d:.029,mat:"lock"},{coords:[[-.02,.58,.06],[-.163,.503,.151],[-.281,.342,.213],[-.316,.192,.207],[-.291,.032,.173],[-.238,-.131,.13]],w:.04,d:.021,mat:"lock2"},{coords:[[.075,.579,.061],[.202,.508,.141],[.299,.35,.219],[.34,.183,.19],[.318,.019,.162],[.275,-.122,.153]],w:.041,d:.024,mat:"lock2"}];for(let _ of p)a(_.mat,i(_.coords,S=>[(.017+_.w*Xt(Math.PI*S)**.57)*(1-S**7)+.001,(.014+_.d*Xt(Math.PI*S)**.59)*(1-S**6)+.001],17,10));let A=[{xy:[[.052,.556],[.019,.494],[-.053,.372],[-.132,.267],[-.205,.181]],w:.058,m:"hair"},{xy:[[.073,.555],[.048,.483],[.006,.373],[-.047,.271],[-.107,.19]],w:.033,m:"lock"},{xy:[[.083,.548],[.084,.472],[.067,.365],[.043,.275],[.007,.185]],w:.025,m:"lock2"},{xy:[[.062,.56],[.139,.483],[.192,.389],[.245,.286],[.29,.206],[.323,.157]],w:.068,m:"hair"},{xy:[[.073,.553],[.174,.491],[.237,.393],[.287,.298],[.327,.226]],w:.046,m:"lock"},{xy:[[-.006,.552],[-.094,.477],[-.176,.386],[-.248,.282],[-.3,.193],[-.305,.143]],w:.072,m:"hair"},{xy:[[.002,.547],[-.064,.481],[-.135,.38],[-.195,.294],[-.258,.229]],w:.038,m:"lock2"}];for(let _=0;_<A.length;_++){let S=A[_],R=S.xy.map(([y,v],I,L)=>[y,v,Kn(y,v)+.028+.054*(1-I/L.length)+_%3*.003]);a(S.m,i(R,y=>[(.017+S.w*Xt(Math.PI*y)**.62)*(1-y**8)+.001,(.014+.017*Xt(Math.PI*y)**.55)*(1-y**8)+.001],13,9))}for(let _ of[-1,1]){let S=_*.151,R=.123,y=Kn(S,R);o("eye",S,R,y+.006,.032,.055,.012,_*.025,_*.17,16,10,"eyes-default"),o("glint",S-.008,R+.018,y+.017,.0055,.008,.0025,0,0,8,6,"eyes-default"),c("eye",[[S-.035,.111,Kn(S-.035,.111)+.007],[S-.018,.135,Kn(S-.018,.135)+.018],[S+.006,.143,Kn(S+.006,.143)+.018],[S+.033,.119,Kn(S+.033,.119)+.005]],10,.0084,7,"eyes-happy"),c("eye",[[S-.036,.108,Kn(S-.036,.108)+.008],[S-.012,.096,Kn(S-.012,.096)+.011],[S+.014,.096,Kn(S+.014,.096)+.01],[S+.034,.109,Kn(S+.034,.109)+.005]],10,.006,7,"eyes-calm");let v=[[S-.024,.234],[S-.008,.242],[S+.011,.241],[S+.023,.233]].map(([I,L])=>[I,L,Kn(I,L)+.004]);c("detail",v,7,.0058,5);for(let I=0;I<2;I++){let L=_*(.224+I*.017),z=.029+I*.005;c("ear",[[L-.004,z-.009,Kn(L-.004,z-.009)+.002],[L+.004,z+.009,Kn(L+.004,z+.009)+.002]],3,.003,5)}}let b=Kn(0,-.018);o("lip",0,-.015,b+.005,.011,.004,.004,0,0,10,6,"mouth-default"),o("lip",0,-.017,b+.004,.02,.012,.006,0,0,12,7,"mouth-happy"),o("ear",0,-.023,b+.01,.011,.0037,.0025,0,0,10,5,"mouth-happy"),c("lip",[[-.01,-.018,b+.008],[0,-.021,b+.009],[.009,-.018,b+.008]],6,.0032,6,"mouth-calm"),a("dress",r([[-.529,.014,.01,.006],[-.514,.18,.113,.008],[-.499,.203,.124,.009],[-.459,.208,.126,.007],[-.368,.16,.106,.014],[-.307,.124,.103,.018],[-.234,.123,.108,.022],[-.173,.119,.094,.016],[-.145,.054,.048,.019]],30,.83,.06)),a("lace",r([[-.522,.161,.1,.007],[-.515,.19,.119,.009],[-.501,.206,.128,.01],[-.487,.203,.126,.008]],24,.84,.071));let w=t==="viewport"?12:21;for(let _=0;_<w;_++){let S=_/w*wc,R=.189*Xt(S),y=.011+.113*jn(S);o("lace",R,-.518-.002*jn(_*2),y,.018,.007,.011,0,S,8,5)}for(let _ of[-1,1]){let S=[[_*.077,-.124,.022],[_*.124,-.168,.022],[_*.153,-.254,.021],[_*.167,-.354,.015],[_*.188,-.471,.007]];a("cloth",i(S,L=>[(.036+.025*Xt(Math.PI*L))*(1-.21*L),(.052+.047*Xt(Math.PI*L)**.58)*(1-.09*L)],12,12),"cloth");let R=[[_*.119,-.167,.001],[_*.156,-.228,.003],[_*.196,-.317,.01],[_*.223,-.397,.023],[_*.235,-.437,.033]];a("cloth",i(R,L=>[.044+.014*Xt(Math.PI*L)**.66,.048+.013*Xt(Math.PI*L)**.75],11,10),"cloth"),o("rib",_*.234,-.43,.034,.048,.027,.048,_*.28,0,12,7),o("skin",_*.242,-.46,.04,.037,.031,.034,_*.18,0,12,8),o("skin",_*.225,-.458,.061,.013,.02,.015,-_*.32,0,9,6);let y=[[_*.057,-.127,.084],[_*.078,-.187,.126],[_*.083,-.285,.128],[_*.104,-.385,.124],[_*.135,-.472,.119]];c("rib",y,13,.009,7);let v=new ir(y.map(L=>Sc(...L))),I=t==="viewport"?5:12;for(let L=0;L<I;L++){let z=v.getPoint(.06+.9*L/(I-1));c("waist",[[z.x-_*.005,z.y,z.z+.007],[z.x+_*.011,z.y-.001,z.z+.006]],2,.0027,4)}c("rib",[[_*.135,-.472,.118],[_*.165,-.475,.112],[_*.196,-.464,.083],[_*.202,-.466,.017]],9,.007,6);for(let L=0;L<2;L++){let z=_*(.179+L*.019);c("waist",[[_*.141+L*_*.009,-.236,.054],[z,-.325,.061],[z+_*.017,-.401,.07]],7,.0025,5)}}for(let _=0;_<6;_++){let S=-.065+.026*_;o("lace",S,-.195-.008*jn(S*19),.126,.016,.01,.011,0,0,8,6)}for(let _=0;_<3;_++){let S=-.239-_*.075,R=.095+_*.015;o("button",R,S,.134,.0087,.009,.0052,0,0,9,5),c("rib",[[R-.003,S-.001,.139],[R+.003,S+.001,.139]],2,.0014,4)}for(let _=0;_<2;_++)o("button",0,-.234-_*.032,.139,.0058,.0065,.0035,0,0,8,5);c("waist",[[-.103,-.313,.088],[-.058,-.319,.124],[0,-.323,.139],[.063,-.319,.123],[.102,-.31,.088]],11,.0058,7);function P(_,S,R,y){o("waist",_,S,R+.003,.009*y,.008*y,.006*y,0,0,10,6);for(let v of[-1,1])c("waist",[[_,S,R],[_+v*.026*y,S+.02*y,R+.004],[_+v*.041*y,S+.016*y,R+.008],[_+v*.037*y,S-.007*y,R+.01],[_,S,R]],10,.0042*y,6),c("waist",[[_,S-.003,R],[_+v*.017*y,S-.03*y,R+.001],[_+v*.021*y,S-.06*y,R-.002]],7,.0045*y,6)}P(0,-.323,.14,1.1),P(.121,-.22,.139,.77);for(let[_,S,R,y]of[[-.056,-.394,.118,1],[.071,-.432,.12,.76],[-.092,-.467,.113,.78],[.018,-.473,.133,1],[.05,-.373,.118,.8],[-.047,-.276,.128,.74],[.038,-.219,.13,.63]]){o("button",_,S,R+.003,.0032*y,.0032*y,.002,0,0,7,4);let v=t==="viewport"?2:4;for(let I=0;I<v;I++){let L=I*wc/v;o("flower",_+jn(L)*.007*y,S+Xt(L)*.007*y,R+.003,.005*y,.0031*y,.002,L,0,7,4)}}for(let _ of[-1,1])o("lace",_*.061,-.533,.02,.036,.034,.036,0,0,12,7),o("shoe",_*.063,-.552,.042,.045,.02,.054,-_*.04,0,12,7);for(let[_,S]of s){let[R,y]=_.split("|"),v=S.length===1?S[0]:uu(S);if(!v)throw new Error("Cannot combine character group: "+_);v.computeBoundingBox();let I={geometry:v,material:Eg(mS[R])};y&&(I.tag=y),g.push(I)}return g}function Ig(t="viewport"){let e=new Map;for(let n of Rg(t)){let i=n.tag==="cloth"?"cloth":n.tag?.split("-")[1],r=i==="cloth"?"cloth":i?"face-"+i:"body",s=n.geometry;if(!s.hasAttribute("color")){let o=n.material.color,c=s.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c*3;h+=3)l[h]=o.r,l[h+1]=o.g,l[h+2]=o.b;s.setAttribute("color",new Yt(l,3))}let a=e.get(r)||[];a.push(s),e.set(r,a)}return[...e].map(([n,i])=>{let r=uu(i);if(!r)throw Error("Failed to batch character mesh "+n);return{tag:n,geometry:r,material:new $n({color:16777215,vertexColors:!0,roughness:n.startsWith("face-")?.44:.68})}})}var Ec={christmas:{bg:465169,floor:1060898,glow:16765320,colors:[11727065,10279626,9226431,13036505,11131844]},sakura:{bg:2430242,floor:5648459,glow:16756693,colors:[16367072,15438778,15644636,16106961,15114430]},ice:{bg:465196,floor:1783382,glow:12184575,colors:[11788025,10674159,11913464,13692415,10338268]},mint:{bg:334359,floor:1260852,glow:12124133,colors:[10280657,11136736,8505538,9950378,12186072]},gold:{bg:2560521,floor:5319184,glow:16768920,colors:[16106625,15248248,15978654,16309676,14265702]},twilight:{bg:1119013,floor:3024980,glow:13352191,colors:[13218555,12699132,13867207,10267903,14990315]}},Ac=Object.freeze({shape:"tree",arrangement:"natural",theme:"christmas",expression:"default",material:"soft",camera:"standard",elasticity:.82,rhythm:.72,gloss:.86,wave:"bounce",effect:"snow",count:64,music:!1,sound:!0,dome:!1,gathered:!1,mic:!1,zen:!1,card:null}),gS={shape:["tree","heart","mirror","constellation","orbit"],arrangement:["natural","grid","stack"],theme:[...Object.keys(Ec),"auto"],expression:["default","happy","calm"],material:["soft","ceramic","amber","velvet"],camera:["standard","low","macro"],effect:["off","snow","fireflies","gold","storm"],wave:["sine","pulse","ripple","square","triangle","saw","bounce","wiggle","shimmer"]};function Nf(t={}){(!t||typeof t!="object")&&(t={});let e={...Ac};for(let[n,i]of Object.entries(gS))i.includes(t[n])&&(e[n]=t[n]);for(let n of["elasticity","rhythm","gloss"])typeof t[n]=="number"&&Number.isFinite(t[n])&&(e[n]=Math.min(1,Math.max(0,t[n])));typeof t.count=="number"&&Number.isFinite(t.count)&&(e.count=Math.max(1,Math.min(108,Math.floor(t.count))));for(let n of["dome","sound"])typeof t[n]=="boolean"&&(e[n]=t[n]);return t.card&&(e.card=zs(t.card)),e}function zs(t={}){if(!t||typeof t!="object")return null;let e=(i,r)=>Array.from(String(i??"").trim()).slice(0,r).join(""),n={to:e(t.to,28),message:e(t.message,160),from:e(t.from,24),paper:["ivory","mint","midnight","rose","classic","noir","gold","custard","blush","night"].includes(t.paper)?t.paper:"ivory"};return n.to||n.message||n.from?n:null}function Dg(t){try{let e=new URLSearchParams(t.slice(1)),n=e.get("scene"),i=e.get("card");if(n)return{...Nf(JSON.parse(n)),card:i?zs(JSON.parse(i)):Nf(JSON.parse(n)).card};if(i)return{...Ac,card:zs(JSON.parse(i))}}catch{}return{...Ac}}function Ug(t,e){let n=new URL(t),i=Nf(e);delete i.card;let r=zs(e.card);return n.hash=new URLSearchParams({scene:JSON.stringify(i),...r&&{card:JSON.stringify(r)}}),n.href}var Pg=Math.PI*2,Tc=2.39996322972865,Lg=[[0,2.25],[.45,.83],[1.86,.72],[.78,-.12],[1.2,-1.62],[0,-.84],[-1.2,-1.62],[-.78,-.12],[-1.86,.72],[-.45,.83]];function Ff(t,e,n,i=!1){let r=[];if(i){for(let s=0;s<t;s++){let a=s*Pg/12,o=s<12?2.55:3.55+.45*Math.floor((s-12)/22);s>=12&&(a=(s-12)*Tc),r.push([Math.cos(a)*o,-.45+Math.floor(Math.max(0,s-12)/22)*.52,Math.sin(a)*o])}return r}for(let s=0;s<t;s++){let a,o,c,l=s/Math.max(t-1,1);if(e==="tree"){let h=n==="stack"?Math.max(3,Math.round(Math.sqrt(t))):9,u=Math.min(h-1,Math.floor((1-Math.sqrt(1-l))*(h-1)+.01)),d=n==="grid"?s%10*Pg/10+u%2*.17:s*Tc;o=-1.52+u*3.95/(h-1)+(n==="natural"?Math.sin(s*4)*.09:0);let f=2.1*(1-u/(h-.35))+.045;a=Math.cos(d)*f,c=Math.sin(d)*f}else if(e==="heart"){let h=s*Tc,u=s%4===0?1:.52+s*23%100/180;a=u*.15*16*Math.sin(h)**3,o=u*.15*(13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h))+.42,c=n==="grid"?0:(s%4-1.5)*.28}else if(e==="mirror"){let h=s*Tc,u=Math.sqrt(l)*2.86;a=Math.cos(h)*u,c=Math.sin(h)*u,o=-.84+.25*Math.sin(s*2.47)+(n==="stack"?s%3*.38:0)}else if(e==="constellation"){let h=Math.floor(l*9.9999),u=Lg[h],d=Lg[(h+1)%10],f=l*10-h,m=n==="grid"?1:.78+s*23%7/25;a=(u[0]+(d[0]-u[0])*f)*m,o=(u[1]+(d[1]-u[1])*f)*m+.42,c=(s%5-2)*(n==="grid"?.06:.3)}else{let h=s*Tc,u=1.25+s%3*.68;a=Math.cos(h)*u,o=Math.sin(h)*u*.61+.46,c=Math.sin(h)*u*.59+(s%3-1)*.23,n==="stack"&&(o+=(s%3-1)*.28)}r.push([a,o,c])}return r}function Of(t,e){return({tree:.58,heart:.56,mirror:.54,constellation:.5,orbit:.54}[t]??.54)*(e>90?.87:e<25?1.12:1)}function du(t){return{rad:t*.69,height:t*.76}}function Bf(t,e,n,{floor:i=-1.68,ceiling:r=8,core:s=0,fixed:a=-1,passes:o=16}={}){let c=du(n),l=c.rad*2,h=c.height*2,u=l*l,d=()=>{for(let f=0;f<e;f++){let m=t[f];if(m.y=Math.max(i+c.height,Math.min(r-c.height,m.y)),s&&m.y<2.87){let x=Math.hypot(m.x,m.z),g=c.rad+s;if(x<g){let p=x>1e-5?Math.atan2(m.z,m.x):f*2.39996;m.x=Math.cos(p)*g,m.z=Math.sin(p)*g}}}};d();for(let f=0;f<o;f++){let m=0;for(let x=0;x<e;x++)for(let g=x+1;g<e;g++){let p=t[x],A=t[g],b=A.y-p.y,w=h-Math.abs(b);if(w<=0)continue;let P=A.x-p.x,_=A.z-p.z,S=P*P+_*_;if(S>=u)continue;let R=Math.sqrt(S),y=l-R,v=x===a?.075:g===a?.925:.5,I;if(w<y*.89&&(p.y>i+c.height+.013||A.y>i+c.height+.013)){if(I=(b<0?-1:1)*(w+.0012),I>0){let L=Math.min(I*v,p.y-(i+c.height));p.y-=L,A.y+=I-L}else{let L=-I,z=Math.min(L*(1-v),A.y-(i+c.height));A.y-=z,p.y+=L-z}m=Math.max(m,w)}else{let L,z;if(R>1e-5)L=P/R,z=_/R;else{let D=(g*17+x*11)*2.399963;L=Math.cos(D),z=Math.sin(D)}I=y+.0012,p.x-=L*I*v,p.z-=z*I*v,A.x+=L*I*(1-v),A.z+=z*I*(1-v),m=Math.max(m,y)}}if(d(),m<5e-4)break}if(xS(t,e,n)>1e-5){let f=Array.from({length:e},(x,g)=>g);a>=0&&(f.splice(a,1),f.unshift(a));let m=[];for(let x of f){let g=t[x],p=[];if(s&&g.y<2.87&&Math.abs(g.x)<s+c.rad){let A=Math.sqrt((s+c.rad)**2-g.x*g.x);p.push([-A-.0013,A+.0013])}for(let A of m){let b=t[A],w=g.x-b.x;if(Math.abs(g.y-b.y)>=h||Math.abs(w)>=l)continue;let P=Math.sqrt(Math.max(0,u-w*w))+.0013;p.push([b.z-P,b.z+P])}if(p.length){p.sort((b,w)=>b[0]-w[0]);let A=[];for(let b of p){let w=A.at(-1);w&&w[1]>=b[0]?w[1]=Math.max(w[1],b[1]):A.push(b)}for(let[b,w]of A)if(g.z>b&&g.z<w){g.z=g.z-b<=w-g.z?b:w;break}}m.push(x)}}return t}function xS(t,e,n){let{rad:i,height:r}=du(n),s=0;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++){let c=t[a],l=t[o],h=Math.min(2*i-Math.hypot(c.x-l.x,c.z-l.z),2*r-Math.abs(c.y-l.y));s=Math.max(s,h)}return s}function kf(t,e,n,i,r,{floor:s=-1.68,ceiling:a=8,core:o=0}={},c=.28){let l=t[n],{rad:h,height:u}=du(r),d=2*h,f=2*u,m=i.x,x=Math.max(s+u,Math.min(a-u,i.y)),g=i.z,p=Math.hypot(m-l.x,x-l.y,g-l.z);if(p>c){let b=c/p;m=l.x+(m-l.x)*b,x=l.y+(x-l.y)*b,g=l.z+(g-l.z)*b}function A(b,w,P){let _=Math.hypot(b,w,P);if(_<1e-6)return;let S=1,R=b*b+P*P;function y(v,I,L,z,D){let O=l.y-I,B=0,Z=S;if(w===0){if(Math.abs(O)>=D)return}else{let Me=(-D-O)/w,$e=(D-O)/w;Me>$e&&([Me,$e]=[$e,Me]),B=Math.max(B,Me),Z=Math.min(Z,$e)}if(B>=Z)return;let H=l.x-v,Q=l.z-L,ce=H*H+Q*Q-z*z;if(R<1e-14){if(ce>=0)return}else{let Me=H*b+Q*P,$e=Me*Me-R*ce;if($e<=0)return;let Ke=Math.sqrt($e);B=Math.max(B,(-Me-Ke)/R),Z=Math.min(Z,(-Me+Ke)/R)}B<Z&&(S=Math.max(0,B-1e-5/_))}o&&y(0,-50,0,o+h,52.87);for(let v=0;v<e&&S>0;v++)if(v!==n){let I=t[v];if(Math.abs(l.x-I.x)>d+Math.abs(b)||Math.abs(l.z-I.z)>d+Math.abs(P)||Math.abs(l.y-I.y)>f+Math.abs(w))continue;y(I.x,I.y,I.z,d,f)}l.x+=b*S,l.y+=w*S,l.z+=P*S}A(m-l.x,x-l.y,g-l.z),A(0,x-l.y,0),Math.abs(m-l.x)>=Math.abs(g-l.z)?(A(m-l.x,0,0),A(0,0,g-l.z)):(A(0,0,g-l.z),A(m-l.x,0,0))}function Ng(t,e,n,{floor:i=-1.68,ceiling:r=8,core:s=0}={}){let a=t[e],{rad:o,height:c}=du(n),l=o*2,h=[];if(a.y=Math.max(i+c,Math.min(r-c,a.y)),s&&a.y<2.87&&Math.abs(a.x)<s+o){let f=Math.sqrt((s+o)**2-a.x*a.x)+.0013;h.push([-f,f])}for(let f=0;f<e;f++){let m=t[f],x=a.x-m.x;if(Math.abs(a.y-m.y)>=2*c||Math.abs(x)>=l)continue;let g=Math.sqrt(l*l-x*x)+.0013;h.push([m.z-g,m.z+g])}h.sort((f,m)=>f[0]-m[0]);let u=1/0,d=-1/0;for(let[f,m]of h)if(f<=d)d=Math.max(d,m);else{if(a.z>u&&a.z<d){a.z=a.z-u<=d-a.z?u:d;return}u=f,d=m}a.z>u&&a.z<d&&(a.z=a.z-u<=d-a.z?u:d)}var ka=(t,e)=>Math.max(-e,Math.min(e,t));function Fg(t){t.hopV=ka(t.hopV+.045,.059),t.turnV=ka(t.turnV+(t.turn>.2?-.036:.061),.078)}function Og(t,e){let n=Math.max(1,Math.ceil(e)),i=e/n;for(let r=0;r<n;r++)t.hopV=ka((t.hopV-t.hop*.125*i)*Math.pow(.83,i),.061),t.hop=ka(t.hop+t.hopV*i,.14),t.turnV=ka((t.turnV-t.turn*.095*i)*Math.pow(.86,i),.078),t.turn=ka(t.turn+t.turnV*i,.29)}var ss=(t,e,n)=>Math.max(e,Math.min(n,t)),kn=t=>(Math.sin(t*127.1+311.7)*43758.5453123%1+1)%1;function Bg(t,e,{onHit:n,onPhoto:i,onCard:r,onSeat:s,onLever:a}={}){t.style.setProperty("-webkit-tap-highlight-color","transparent");let o=new ou({canvas:t,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),c=o.getContext(),l=c.getExtension("WEBGL_debug_renderer_info"),h=!!l&&/swiftshader|llvmpipe|software/i.test(c.getParameter(l.UNMASKED_RENDERER_WEBGL)),u=innerWidth<760||matchMedia("(pointer:coarse)").matches,d=h?.66:Math.min(devicePixelRatio,u?.88:1.06),f=d;o.setPixelRatio(f),o.outputColorSpace=Tn,o.toneMapping=xh,o.toneMappingExposure=1.28;let m=new Xo,x=new N(0,.37,0),g=new on(40,1,.35,70);m.background=new ze(465169),m.fog=new Wo(465169,.058);let p=new cn;m.add(p);let A=new uc(15073267,5786447,2),b=new Pa(16771793,2.4),w=new Pa(10024413,1.55),P=new Ia(16763529,18,22);b.position.set(3,6,7),w.position.set(-4,3,-4),P.position.set(-4,2,3),m.add(A,b,w,P);let _={texture:null},S=.2,R=.16,y=10.9,v=10.9,I=!1,L=null,z=-1,D=new cn;m.add(D);let O=new ht(new Ko(38,96),new $n({color:1324841,roughness:.82,metalness:.12}));O.rotation.x=-Math.PI/2,O.position.y=-1.9,D.add(O);let B=new Mc(new Kr(22,22),{clipBias:.004,textureWidth:h||u?192:320,textureHeight:h||u?192:320,color:8554382,multisample:0});B.rotation.x=-Math.PI/2,B.position.y=-1.87,D.add(B);let Z=B.onBeforeRender.bind(B),H=-999;B.onBeforeRender=(...F)=>{let J=performance.now();J-H>=(h||u?48:22)&&(H=J,Z(...F))};let Q=[];for(let F=0;F<6;F++){let J=new ht(new lc(.96,1,64),new hi({color:12121064,transparent:!0,opacity:0,side:pi,depthWrite:!1}));J.rotation.x=-Math.PI/2,J.visible=!1,J.position.y=-1.84,D.add(J),Q.push({g:J,t:1})}let ce=new ht(new ui(2.66,2.81,.2,96),new $n({color:1321766,roughness:.43,metalness:.55}));ce.position.y=-1.82,D.add(ce);for(let F=0;F<4;F++){let J=new ht(new Qr(2.66+.12*F,.009+(F===1?.009:0),6,100),new hi({color:16764550,transparent:!0,opacity:.41-.065*F}));J.rotation.x=Math.PI/2,J.position.y=-1.706+.003*F,D.add(J)}function Me(){let F=new Ea;for(let $=0;$<10;$++){let it=Math.PI/2+$*Math.PI/5,et=$%2?.23:.51,mt=Math.cos(it)*et,It=Math.sin(it)*et;$?F.lineTo(mt,It):F.moveTo(mt,It)}F.closePath();let J=new cc(F,{depth:.13,bevelEnabled:!0,bevelSize:.037,bevelThickness:.038,bevelSegments:3,steps:1});return J.translate(0,0,-.065),J}let $e=new Wi({color:16766862,roughness:.26,metalness:.42,emissive:14853708,emissiveIntensity:.3}),Ke=new ht(Me(),$e);m.add(Ke);let ft=new ht(new Qr(.65,.009,5,72),new hi({color:16769957,transparent:!0,opacity:.39}));Ke.add(ft);let ut=new cn;m.add(ut);let K=new ht(new ui(.07,.19,3.78,24),new $n({color:13013841,metalness:.55,roughness:.4,emissive:4796439,emissiveIntensity:.45}));K.position.y=.27,ut.add(K);for(let F=0;F<3;F++){let J=[];for(let It=0;It<=128;It++){let wn=It/128,Qi=wn*Math.PI*5.75+F*2.094,Oi=3.08*(1-wn)**.88+.19;J.push(new N(Math.cos(Qi)*Oi,-1.58+wn*4.32,Math.sin(Qi)*Oi))}let $=new ir(J),it=new Ps($,130,.009+F*.002,4,!1);ut.add(new ht(it,new hi({color:[12450797,16242818,12054783][F],transparent:!0,opacity:.48,depthWrite:!1})));let et=[];for(let It=0;It<126;It++){let wn=$.getPoint((It+.7)/127);wn.x+=kn(It+F*5)*.22-.11,wn.y+=kn(It+F*15)*.2-.1,et.push(wn.x,wn.y,wn.z)}let mt=new Ct;mt.setAttribute("position",new at(et,3)),ut.add(new Cs(mt,new $r({color:[12122861,16767907,15858943][F],size:.039,transparent:!0,opacity:.84,depthWrite:!1,blending:Ds})))}let te=new ht(new jr(3.36,38,24),new Wi({color:11987455,transparent:!0,opacity:.105,roughness:.14,metalness:.15,side:Gi,depthWrite:!1,clearcoat:1}));te.position.y=.53,m.add(te);let we=new ht(new Qr(3.28,.028,8,100),$e);we.rotation.x=Math.PI/2,we.position.y=-1.58,m.add(we);let ke=new cn;m.add(ke);for(let F=0;F<3;F++){let J=new ht(new Qr(1.32+F*.67,.009,6,80),new hi({color:12903641,transparent:!0,opacity:.27}));J.rotation.set(.66,0,F*.42),J.position.y=.48,ke.add(J)}let De=new Zo(new Ct,new Es({color:12445940,transparent:!0,opacity:.31}));De.geometry.setFromPoints(Ff(70,"constellation","grid").map(([F,J,$])=>new N(F,J,$))),De.position.z=-.4,m.add(De);let st=new ze,vt=h||u?150:300,Xe=new Ct,ie=new Float32Array(vt*3),C=new Float32Array(vt*3);for(let F=0;F<vt;F++){let J=F*3;ie[J]=(kn(F*3+1)-.5)*17,ie[J+1]=(kn(F*3+2)-.5)*12,ie[J+2]=(kn(F*3+3)-.5)*15,C[J]=.62+kn(F*3)*.37,C[J+1]=.56+kn(F*4)*.32,C[J+2]=.28+kn(F*5)*.25}Xe.setAttribute("position",new Yt(ie,3)),Xe.setAttribute("color",new Yt(C,3));let ne=document.createElement("canvas");ne.width=ne.height=32;let ae=ne.getContext("2d"),he=ae.createRadialGradient(16,16,0,16,16,16);he.addColorStop(0,"rgba(255,255,255,1)"),he.addColorStop(.44,"rgba(255,255,255,.8)"),he.addColorStop(1,"rgba(255,255,255,0)"),ae.fillStyle=he,ae.fillRect(0,0,32,32);let se=new Rs(ne),Se=new Cs(Xe,new $r({size:.048,opacity:.8,transparent:!0,map:se,vertexColors:!0,color:16769453,depthWrite:!1,blending:Ds}));Se.frustumCulled=!1,m.add(Se);let pe=new Ct,Te=[];for(let F=0;F<165;F++)Te.push((kn(F*7)-.5)*48,kn(F*7+1)*18-1,-12-kn(F*7+2)*17);pe.setAttribute("position",new at(Te,3)),m.add(new Cs(pe,new $r({size:.077,color:11656657,transparent:!0,opacity:.55,depthWrite:!1})));let E=new cn;m.add(E);let M=new ht(new ui(.69,.84,.22,40),new $n({color:4271401,roughness:.79,metalness:.26}));M.position.y=-1.43,E.add(M);let G=[];for(let F=0;F<12;F++){let J=new ht(new jo(.13+kn(F)*.12,.65+kn(F+15)*.54,7),new hi({color:F%2?16747829:16763500,transparent:!0,opacity:.67,blending:Ds,depthWrite:!1}));J.position.set((kn(F+45)-.5)*.8,-.95,(kn(F+17)-.5)*.85),G.push(J),E.add(J)}let Y=new Ia(16747585,5,9);Y.position.y=-.7,E.add(Y);let ee=[];for(let F=0;F<12;F++){let J=F*Math.PI/6,$=new ht(new ui(.14,.107,.18,18),new Wi({color:12707288,metalness:.17,roughness:.29}));$.position.set(Math.cos(J)*2.57,-1.36,Math.sin(J)*2.57),E.add($),$.userData.seat=F,ee.push($)}let q=new cn;q.position.set(3,-1.31,.15),m.add(q);let Ue=new $n({color:11502672,roughness:.3,metalness:.75}),ge=new ht(new ui(.36,.45,.15,28),Ue);ge.position.y=-.31,q.add(ge);let Ne=new cn;q.add(Ne);let Re=new ht(new ui(.041,.062,.62,16),Ue);Re.position.y=.22,Ne.add(Re);let re=new ht(new jr(.13,20,16),new Wi({color:13271134,roughness:.26,clearcoat:.6}));re.position.y=.58,Ne.add(re);let ue=new ht(new ui(.13,.23,.18,16),Ue);ue.position.set(-.17,.08,0),q.add(ue);let Ge=new cn;m.add(Ge);let He=new cn;m.add(He);let ye=[],Ye=[],U=-1,xe=[],me="",de="",oe=-999,j="normal",Ie={at:0},Ze=new tn,tt=(F,J,$)=>new N(F,J,$),bt=new Jr(new Float32Array(1728),16).setUsage(ff),Nn=Array.from({length:108},()=>tt(0,0,0)),En=Array.from({length:108},()=>tt(0,0,0)),tl=F=>Ig(F).map(J=>{let $=new Yo(J.geometry,J.material,108);return $.instanceMatrix=bt,$.frustumCulled=!1,p.add($),{...J,instance:$,base:J.material.color.clone()}}),_o=tl("viewport"),nl=null,Wn=_o,pn=Array.from({length:108},()=>tt(0,0,0)),ms=Array.from({length:108},()=>tt()),yo=tt(),Qt=Array.from({length:108},(F,J)=>({pos:tt(0,-1.4,0),goal:tt(0,-1.4,0),vel:tt(0,0,0),offset:tt(0,0,0),imp:tt(0,0,0),xrot:0,turn:0,turnV:0,hop:0,hopV:0,pop:0,hide:!1})),si=new fc,gs=new fe,na=new Ln,ai=new N,vo=null,il=0,bo=!1,Mn=new Map,ji=!1,ia=0,T=0,k=0,W=0,X=0,V=0,le=-1,_e=!1,Ce=performance.now(),Ee=0,Ae=0,qe=0,Pe,nt="",pt=performance.now(),Ft=15.5,Tt=Array(12).fill(!0),Et=0,We=0,Dt=0;function dt(){let F=t.getBoundingClientRect(),J=Math.max(1,F.width|0),$=Math.max(1,F.height|0),it=Math.min(d,Math.sqrt((h?62e4:115e4)/(J*$)));J===Et&&$===We&&Dt===it||(Et=J,We=$,Dt=it,f!==it&&(f=it,o.setPixelRatio(it)),o.setSize(J,$,!1),g.aspect=J/$,g.fov=g.aspect<.66?53:g.aspect<.9?46:40,g.updateProjectionMatrix())}new ResizeObserver(dt).observe(t),dt();function Sn(){let F=e.theme==="auto"?Object.keys(Ec)[Math.floor(Ae/10)%6]:e.theme;if(F==="christmas"&&e.paletteExact&&(F=e.paletteExact),F!==nt){nt=F,Pe=Ec[F]||Ec.christmas,m.background=_.texture||new ze(Pe.bg),m.fog.color.set(Pe.bg),O.material.color.set(Pe.floor),ce.material.color.set(Pe.floor).multiplyScalar(1.23),ft.material.color.set(Pe.glow),w.color.set(Pe.glow).lerp(new ze(10484223),.52),P.color.set(Pe.glow),te.material.color.set(Pe.glow);for(let J of Wn)if(J.tag==="cloth"){for(let $=0;$<108;$++)J.instance.setColorAt($,st.set(Pe.colors[$*7%5]).lerp(new ze(13760747),.25));J.instance.instanceColor.needsUpdate=!0}}}function Fi(){let F={soft:[.67,.03,.12,.08],ceramic:[.19,.1,1,.16],amber:[.25,.26,.85,.26],velvet:[.96,0,.03,1]}[e.material]||[.67,.03,.12,.08];for(let J of Wn){let $=J.material;$.color.copy(J.base),e.material==="amber"&&J.tag==="cloth"&&$.color.lerp(new ze(16763268),.56),J.tag.startsWith("face-")||($.roughness=ss(F[0]+.2*(.6-e.gloss),.08,1),$.metalness=F[1],"clearcoat"in $&&($.clearcoat=F[2]*e.gloss,$.sheen=F[3],$.sheenColor.set(15202285),$.clearcoatRoughness=.21))}}function mn(F=!1){let J=[e.shape,e.arrangement,e.count,e.gathered].join("/");if(J===de&&!F)return;de=J;let $=Ff(e.count,e.shape,e.arrangement,e.gathered).map(et=>tt(...et)),it=Of(e.shape,e.count);Bf($,e.count,it,{floor:e.shape==="mirror"?-1.85:-1.69,ceiling:e.shape==="tree"&&!e.gathered?2.78:8,core:e.shape==="tree"&&!e.gathered?.18:e.gathered?.68:0,passes:95});for(let et=0;et<e.count;et++)Qt[et].goal.copy($[et]),F&&Qt[et].pos.copy(Qt[et].goal);_r()}function _r(){for(let F=0;F<ye.length;F++){let J=ye[F],$=F/Math.max(1,ye.length)*Math.PI*2;J.position.set(Math.sin($)*3.6,.38+Math.cos(F*2.34)*.78,Math.cos($)*3.48),e.shape==="constellation"&&U===F?(J.position.set(0,.56,2.64),J.scale.setScalar(1.62)):J.scale.setScalar(.93)}}function Ut(F,J){for(let $ of J)F.remove($),$.traverse(it=>{it.geometry&&it.geometry.dispose(),it.material&&it.material.dispose()});J.length=0}function Cn(F){xe=F,U=xe.length?0:-1,Ut(Ge,ye),xe.forEach((J,$)=>{let it=new cn,et=ss(J.image.width/J.image.height,.6,1.65),mt=.78*Math.sqrt(et),It=.78/Math.sqrt(et),wn=new ht(new Cr(mt+.065,It+.065,.065),new $n({color:15055992,roughness:.38,metalness:.46}));it.add(wn);let Qi=new ht(new Kr(mt,It),new hi({map:J,toneMapped:!1,side:pi}));Qi.position.z=.036,it.add(Qi),it.userData.index=$,Ge.add(it),ye.push(it)}),_r()}function Xn(F){Ut(He,Ye),F.forEach((J,$)=>{let it={ivory:16181194,mint:11069653,rose:16034237,midnight:7106733,custard:16181194,blush:16034237,night:7106733}[J.paper]||15062981,et=new cn,mt=new ht(new Cr(.52,.37,.07),new Wi({color:it,roughness:.64}));et.add(mt);let It=new Ct().setFromPoints([tt(-.249,.16,.042),tt(0,-.046,.044),tt(.249,.16,.042)]);et.add(new Ta(It,new Es({color:9726820,opacity:.91,transparent:!0})));let wn=new ht(new ui(.046,.046,.012,16),new $n({color:12733544,roughness:.5}));wn.rotation.x=Math.PI/2,wn.position.set(0,-.048,.048),et.add(wn);let Qi=$*2.4;et.position.set(Math.cos(Qi)*3.48,.7+Math.sin($*1.8)*1.17,Math.sin(Qi)*3.38),et.userData.index=$,He.add(et),Ye.push(et)})}function gn(F="normal",J=1){oe=Ae,j=F,qe=Math.max(qe,F==="shake"?J:0),e.sound&&n?.(4,!0)}function Rn(F){if(F<0||F>=e.count)return;let J=Qt[F];Fg(J);for(let $=0;$<e.count;$++){let it=Qt[$],et=pn[$].distanceTo(pn[F]);et<.85&&$!==F&&(it.imp.y=Math.min(.052,it.imp.y+.02*(1-et/.85)))}e.sound&&n?.(F,!0)}function Mo(F,J=!0){let $=Qt[F];$&&($.hide=!1,$.pos.set(J?2.88:.08,J?-1.2:3.27,J?.15:.1),$.vel.set(J?-.015:0,.02,0),$.pop=1)}function yr(){Ie.at=Ae+.5}function x0(F){let J=Q.find($=>$.t>=1)||Q[0];J.t=0,J.g.position.x=F.x,J.g.position.z=F.z,J.g.visible=!0}function sd(F,J){let $=t.getBoundingClientRect();gs.set((F-$.left)/$.width*2-1,-(J-$.top)/$.height*2+1),si.setFromCamera(gs,g)}function _0(F,J){sd(F,J);let $=-1,it=1/0,et=new Ri;for(let mt=0;mt<e.count;mt++)if(!Qt[mt].hide&&(et.center.copy(pn[mt]),et.radius=.34,si.ray.intersectSphere(et,ai))){let It=g.position.distanceToSquared(ai);It<it&&($=mt,it=It)}return $}function y0(F){let J=si.intersectObjects(F,!0);if(!J.length)return-1;let $=J[0].object;for(;$&&$.userData.index===void 0;)$=$.parent;return $?.userData.index??-1}function c2(F,J){let $=t.getBoundingClientRect();return[$.left+F*$.width,$.top+J*$.height]}function v0(F,J,$){if(pt=performance.now(),X=ia=F,V=T=J,ji=!1,W=performance.now(),le=_0(F,J),Ke.visible&&si.intersectObject(Ke,!1).length){gn("domino");return}if(q.visible&&si.intersectObjects([re,Re],!1).length){_e=!0;return}let it=y0(Ye);if(it>=0){r?.(it),le=-1;return}let et=Ge.visible?y0(ye):-1;if(et>=0){U=U===et&&e.shape==="constellation"?-1:et,_r(),i?.(U),le=-1;return}if(E.visible){let mt=si.intersectObjects(ee,!1);if(mt.length){let It=mt[0].object.userData.seat;Tt[It]=!Tt[It],s?.(Tt.filter(Boolean).length);return}}if(le>=0){L={id:le,pid:$,anchor:pn[le].clone().sub(Qt[le].pos),at:tt(0,0,0)};let mt=g.getWorldDirection(tt());na.setFromNormalAndCoplanarPoint(mt,pn[le]),si.ray.intersectPlane(na,ai)&&L.at.copy(ai)}else e.shape==="mirror"&&si.ray.intersectPlane(new Ln(tt(0,1,0),1.85),ai)&&x0(ai)}function ad(F,J,$){if(pt=performance.now(),!$){if(performance.now()-k>105){k=performance.now();let mt=_0(F,J);mt!==z&&mt>=0&&(Qt[mt].imp.y+=.019,e.sound&&n?.(mt,!1)),z=mt}return}if(!ji&&Math.hypot(F-X,J-V)<4)return;let it=F-ia,et=J-T;if(ia=F,T=J,ji=!0,_e){Math.abs(et)>3&&(Ne.rotation.z=ss(Ne.rotation.z-et*.018,-1.1,.15));return}if(L){if(sd(F,J),si.ray.intersectPlane(na,ai)){let mt=Qt[L.id];yo.copy(ai).sub(L.at).clampLength(0,1.75).add(L.anchor),mt.offset.copy(yo),mt.imp.set(0,0,0)}}else S-=it*.007,R=ss(R+et*.004,-.19,1.1)}function b0(){if(_e){_e=!1,a?.();return}if(L){if(!ji&&performance.now()-W<620)Rn(L.id);else if(ji){let F=L.id;Qt[F].offset.copy(pn[F]).sub(Qt[F].pos),Nn[F].set(0,0,0)}}L=null,le=-1}function M0(){let F=[...Mn.values()];return Math.hypot(F[0][0]-F[1][0],F[0][1]-F[1][1])}t.addEventListener("pointerdown",F=>{if(!(F.button!==0&&F.pointerType==="mouse")){try{t.setPointerCapture(F.pointerId)}catch{}Mn.set(F.pointerId,[F.clientX,F.clientY]),Mn.size===1?v0(F.clientX,F.clientY,F.pointerId):(L=null,ji=!0)}}),t.addEventListener("pointermove",F=>{if(Mn.has(F.pointerId)){let J=Mn.size===2?M0():0;Mn.set(F.pointerId,[F.clientX,F.clientY]),Mn.size===2?(pt=performance.now(),y=ss(y-(M0()-J)*.017,3.1,Ft)):ad(F.clientX,F.clientY,!0)}else F.pointerType==="mouse"&&ad(F.clientX,F.clientY,!1)});function l2(F){if(!Mn.has(F.pointerId))return;let J=Mn.size===1;if(Mn.delete(F.pointerId),J)b0();else{L=null;let $=Mn.values().next().value;$&&([ia,T]=$,ji=!0)}}t.addEventListener("pointerup",l2),t.addEventListener("lostpointercapture",F=>{Mn.has(F.pointerId)&&(Mn.delete(F.pointerId),L=null,_e=!1)}),t.addEventListener("pointercancel",F=>{Mn.delete(F.pointerId),L=null,_e=!1}),t.addEventListener("wheel",F=>{F.preventDefault(),pt=performance.now(),y=ss(y+Math.sign(F.deltaY)*.48,3.1,Ft)},{passive:!1});function rl(F){I=!1;let J=F==="macro"?nl??=tl("compact"):_o;if(Wn!==J){for(let $ of Wn)$.instance.visible=!1;Wn=J,nt="",Sn(),Fi()}y={standard:10.9,low:11.3,macro:4.85}[F]??10.9,R={standard:.16,low:-.1,macro:.11}[F]??.16,innerWidth<680&&(y*=1.11)}function h2(F){F==="count"?bo=!0:["shape","arrangement","gathered"].includes(F)&&mn(),F==="camera"&&rl(e.camera),(F==="material"||F==="gloss")&&Fi(),F==="theme"&&(nt=""),F==="gathered"&&(I=!1,Tt.fill(!0),e.gathered?(y=12.25,R=.42):rl(e.camera))}function od(F){if(document.hidden){Ce=F,requestAnimationFrame(od);return}let J=F-Ce,$=ss(J/16.667,.1,3);Ce=F,Ae=F/1e3,bo&&(mn(),bo=!1),Sn(),(F-pt>9e3||e.zen)&&!e.gathered&&!L&&Mn.size===0&&(S+=.00135*$),v+=(y-v)*(1-Math.pow(.89,$));let et=e.gathered?I?-.81:-.66:e.shape==="mirror"?-.45:e.camera==="macro"?.75:g.aspect<.68?.63:.32;x.y+=(et-x.y)*(1-Math.pow(.915,$));let mt=I?3.1:v;g.position.set(Math.sin(S)*Math.cos(R)*mt,x.y+Math.sin(R)*mt,Math.cos(S)*Math.cos(R)*mt),g.lookAt(x);let It=e.shape==="mirror"&&!e.gathered;B.visible=It,O.visible=!It,ce.visible=!It,Ke.visible=e.shape==="tree"&&!e.gathered,Ke.position.set(0,3.08+Math.sin(Ae*1.4)*.055,0),Ke.rotation.y=S+.34+Math.sin(Ae*.5)*.23,te.visible=we.visible=!!e.dome,ke.visible=e.shape==="orbit"&&!e.gathered,De.visible=e.shape==="constellation"&&!e.gathered,ut.visible=Ke.visible,ut.rotation.y=Math.sin(Ae*.31)*.12,E.visible=!!e.gathered,q.visible=e.shape==="tree"&&!e.gathered,Ne.rotation.z+=((Ie.at>Ae?-.97:-.23)-Ne.rotation.z)*.15*$;for(let be=0;be<12;be++){let je=G[be];je.scale.set(1+Math.sin(Ae*7+be)*.19,1+Math.sin(Ae*10+be*2)*.35,1),je.rotation.z=Math.sin(Ae*6+be)*.21,ee[be].material.opacity=Tt[be]?1:.35,ee[be].material.transparent=!Tt[be]}if(e.effect!=="off"){let be=Xe.attributes.position.array,je=e.effect==="storm";Se.material.color.set({snow:16777215,fireflies:14286749,gold:16766113,storm:14807551}[e.effect]||16772300),Se.material.vertexColors!==(e.effect==="gold")&&(Se.material.vertexColors=e.effect==="gold",Se.material.needsUpdate=!0),Se.material.size=je?.07:e.effect==="snow"?.078:.05;for(let qn=0;qn<vt;qn++){let Fn=qn*3;be[Fn]+=(je?.055:Math.sin(Ae*.7+qn)*.003)*$,be[Fn+1]+=(je?-.059:e.effect==="snow"?-.024:Math.sin(qn*2+Ae*1.5)*.005+.002)*$,be[Fn]>8.5&&(be[Fn]=-8.5),be[Fn+1]<-4&&(be[Fn+1]=7),be[Fn+1]>7&&(be[Fn+1]=-3)}Xe.attributes.position.needsUpdate=!0}Se.visible=e.effect!=="off";for(let be of Q)be.t<1&&(be.t+=.021*$,be.g.scale.setScalar(.12+be.t*2.9),be.g.material.opacity=(1-be.t)*.4,be.g.visible=It&&be.t<1);for(let be of ye)be.quaternion.copy(g.quaternion);for(let be of Ye)be.quaternion.copy(g.quaternion),be.rotation.z+=Math.sin(Ae*.9+be.userData.index)*.085;qe*=.94;let wn=Ae-oe,Qi=e.shape==="constellation"||e.shape==="tree";Ge.visible=Qi;let Oi=Of(e.shape,e.count),u2=1,S0=[e.shape,e.arrangement,e.gathered,Oi].join("/"),d2=L&&ji,f2=S0===vo,sl={floor:It?-1.85:-1.69,ceiling:Ke.visible?2.78:8,core:Ke.visible?.18:e.gathered?.68:0,fixed:L?.id??-1};for(let be=0;be<e.count;be++){let je=Qt[be];if(je.pos.lerp(je.goal,1-Math.pow(.925,$)),L?.id!==be){let T0=Math.ceil($),ld=$/T0;for(let A0=0;A0<T0;A0++)je.imp.addScaledVector(je.offset,-(.028+.09*e.elasticity)*ld).multiplyScalar(Math.pow(.84+.075*e.elasticity,ld)),je.offset.addScaledVector(je.imp,ld)}let qn=wn-(j==="domino"?be*.024:be%10*.036),Fn=Ae*(1.55+e.rhythm*2.1)+be*.61,cd=e.wave==="shimmer"?Math.sin(Fn*2.7)*.56:e.wave==="bounce"?Math.abs(Math.sin(Fn))*1.3-.45:e.wave==="pulse"||e.wave==="square"?Math.sign(Math.sin(Fn)):e.wave==="triangle"?Math.asin(Math.sin(Fn))*.637:e.wave==="saw"?Fn/(Math.PI*2)%1*2-1:Math.sin(Fn),w0=qn>0&&qn<1.3?Math.sin(Math.PI*qn/1.3)*Math.sin(qn*8)*.44:0;Og(je,Math.min($,1.7)),je.pop*=Math.pow(.88,$);let p2=je.pos.y+je.offset.y+.03*cd+Math.max(0,je.hop)+w0+qe*Math.sin(be*2.3+Ae*14)*.27,m2=je.pos.x+je.offset.x+qe*Math.cos(be*.4+Ae*10)*.19;En[be].set(m2,p2,je.pos.z+je.offset.z),ms[be].copy(En[be]).addScaledVector(Nn[be],Math.pow(.92,$)),je.rot=[(e.wave==="wiggle"?.062:.03)*cd,S*.29+Math.atan2(je.pos.x,je.pos.z)*.16+je.turn,.026*cd+w0*.13+je.offset.x*.085],je.squish=ss(Math.abs(je.imp.y)*.7+Math.abs(je.hop)*.48+je.pop*.2,0,.23)}if(f2){for(let je=il;je<e.count;je++)pn[je].copy(ms[je]),Ng(pn,je,Oi,sl);let be=d2?L.id:-1;be>=0&&kf(pn,e.count,be,En[be],Oi,sl,.24*Math.min($,1.5));for(let je=0;je<e.count;je++)je!==be&&kf(pn,e.count,je,ms[je],Oi,sl,.14*Math.min($,1.5))}else{for(let be=0;be<e.count;be++)pn[be].copy(ms[be]);Bf(pn,e.count,Oi,{...sl,passes:L?8:5})}vo=S0,il=e.count;for(let be=0;be<e.count;be++){let je=Qt[be],qn=je.squish;Nn[be].copy(pn[be]).sub(En[be]).clampLength(0,1.15),Ze.position.copy(pn[be]),Ze.rotation.set(...je.rot),Ze.scale.set(Oi*(1+qn*.36),Oi*u2*(1-qn*.52),Oi*(1+qn*.36)),(je.hide||e.gathered&&be<12&&!Tt[be])&&Ze.scale.setScalar(0),Ze.updateMatrix(),Ze.matrix.toArray(bt.array,be*16)}bt.needsUpdate=!0;for(let be of Wn)be.instance.visible=!be.tag.startsWith("face-")||be.tag==="face-"+e.expression,be.instance.count=e.count;o.render(m,g),requestAnimationFrame(od)}return Sn(),Fi(),mn(!0),rl(e.camera),v=y,requestAnimationFrame(od),{update:h2,wave:gn,doLever:yr,addAt:Mo,setPhotos:Cn,setCards:Xn,reset(){S=.2,rl(e.camera);for(let F of Qt)F.offset.set(0,0,0),F.imp.set(0,0,0),F.hop=F.hopV=F.turn=F.turnV=0,F.hide=!1;vo=null,Tt.fill(!0);for(let F of Nn)F.set(0,0,0);U=-1,mn(!0),nt="",Fi()},seatView(){return I=!I,R=I?.1:.44,I},gesture({type:F,x:J,y:$}){if(!Number.isFinite(J)||!Number.isFinite($))return;let[it,et]=c2(J,$);F==="pinch"&&v0(it,et,"camera"),F==="move"&&ad(it,et,!!L),F==="release"&&b0(),F==="open"&&e.shape==="mirror"&&(sd(it,et),si.ray.intersectPlane(new Ln(tt(0,1,0),1.85),ai)&&x0(ai))},snapshot(){return o.render(m,g),new Promise(F=>t.toBlob(F,"image/png"))}}}var Gg={shape:[["tree","\u5723\u8BDE\u6811","\u2667"],["heart","\u7231\u5FC3","\u2661"],["mirror","\u955C\u9762\u6E56","\u2248"],["constellation","\u661F\u5EA7","\u2727"],["orbit","\u73AF\u5F62\u8F68\u9053","\u25CE"]],arrangement:[["natural","\u81EA\u7136\u60AC\u5782","\u22F0"],["grid","\u5BF9\u79F0\u7F51\u683C","\u25A6"],["stack","\u5C42\u53E0","\u2261"]],theme:[["christmas","\u51AC\u9752","#6a9c75"],["sakura","\u6A31\u82B1","#fa9eb6"],["ice","\u51B0\u5DDD","#84d3ff"],["mint","\u8584\u8377","#8ee4ba"],["gold","\u7425\u73C0","#f1cb79"],["twilight","\u66AE\u8272","#ad98e3"],["auto","\u81EA\u52A8","linear-gradient(130deg,#f8c48e,#c1ebb3,#8ed6fc,#dcacf0)"]],expression:[["default","\u9ED8\u8BA4","\xB7"],["happy","\u5F00\u5FC3","\u2323"],["calm","\u5B81\u9759","\u2013"]],material:[["soft","\u8F6F\u4F53","\u25EF"],["ceramic","\u9752\u74F7","\u2662"],["amber","\u7425\u73C0","\u25C8"],["velvet","\u4E1D\u7ED2","\u25CD"]],camera:[["standard","\u6807\u51C6","\u25A1"],["low","\u4F4E\u89D2\u5EA6","\u2315"],["macro","\u5FAE\u8DDD","\u2299"]],wave:[["bounce","\u5F39\u8DF3","\u223F"],["wiggle","\u6447\u66F3","\u224B"],["shimmer","\u5FAE\u5149","\u22EF"]],effect:[["off","\u5173\u95ED","\xB7"],["snow","\u96EA\u82B1","\u2744"],["gold","\u91D1\u8272\u7C92\u5B50","\u2726"],["fireflies","\u8424\u706B\u866B","\u2727"],["storm","\u66B4\u98CE\u96EA","\u2248"]],paper:[["custard","\u6696\u9EC4","#faecb8"],["blush","\u6D45\u7C89","#f7d6e2"],["mint","\u8584\u8377","#d4f0df"],["night","\u591C\u8272","#9283be"]]},Hf={shape:"\u573A\u666F\u5F62\u6001",arrangement:"\u6392\u5217\u65B9\u5F0F",theme:"\u4E3B\u9898\u914D\u8272",expression:"\u4EBA\u7269\u795E\u6001",material:"\u89D2\u8272\u6750\u8D28",camera:"\u955C\u5934",wave:"\u6446\u52A8\u6A21\u5F0F",effect:"\u7A7A\u6C14\u7C92\u5B50",paper:"\u4FE1\u7EB8"},kg={shape:["\u6811","\u7231\u5FC3","\u6E56","\u661F\u5EA7","\u8F68\u9053"],arrangement:["\u60AC\u5782","\u7F51\u683C","\u5806\u53E0"],camera:["\u6807\u51C6","\u4F4E\u89D2","\u5FAE\u8DDD"]},_t=t=>document.getElementById(t),Gf=(t,e="grid")=>Gg[t].map(([n,i,r],s)=>{let a=t==="theme"||t==="paper"?' style="--sample:'+r+'"':"",o=e==="orb"?n==="auto"?"<span>\u21BB</span>":"":a?'<i class="swatch" aria-hidden="true"></i>':'<span class="symbol" aria-hidden="true">'+r+"</span>",c=e==="orb"?"":e==="tray"&&kg[t]?kg[t][s]:i;return'<button type="button" class="'+(e==="orb"?"palette-orb":"choice")+'" title="'+i+'" aria-label="'+Hf[t]+"\uFF1A"+i+'" data-choice="'+t+'" data-value="'+n+'" aria-pressed="false"'+a+">"+o+c+"</button>"}).join(""),or=(t,e=3)=>'<div class="grid" style="--cols:'+e+'" role="group" aria-label="'+Hf[t]+'">'+Gf(t)+"</div>",Li=(t,e,n="")=>'<div class="field '+n+'"><h3>'+t+"</h3>"+e+"</div>",zf=(t,e)=>'<label class="range-line"><span class="label-row"><span>'+e+'</span><output data-output="'+t+'"></output></span><input type="range" min="0" max="1" step=".01" data-state="'+t+'"></label>',Vf=(t,e)=>'<label class="toggle-row"><span>'+e+'</span><input type="checkbox" data-state="'+t+'"></label>',mi=(t,e,n=" quiet")=>'<button class="button'+n+'" type="button" data-action="'+e+'">'+t+"</button>",zg=(t="")=>'<div class="wish-card" id="wish-card'+t+'"><div class="wish-stars" aria-hidden="true">\u2726 &nbsp; \u661F \u613F &nbsp; \u2726</div><div class="wish-to"></div><div class="wish-body"></div><div class="wish-from"></div></div>';function Vg(t,e={}){t.dataset.paper={ivory:"custard",rose:"blush",midnight:"night"}[e.paper]||e.paper||"custard",t.querySelector(".wish-to").textContent=e.to?"\u81F4 "+e.to:"\u81F4 \u4F60",t.querySelector(".wish-body").textContent=e.message||"\u613F\u4ECA\u5929\u7684\u4F60\uFF0C\u9047\u89C1\u4E00\u70B9\u6E29\u67D4\u7684\u5149\u3002",t.querySelector(".wish-from").textContent=e.from?"\u2014\u2014 "+e.from:""}function Hg({state:t,onChange:e,onAction:n}){let i=t,r,s="scene",a,o=0,c=0,l,h=_t("app"),u=_t("studio"),d=_t("open-panel"),f=_t("toast"),m=(D,O)=>n(D,O),x=h.querySelector(".lever"),g=null,p=0;_t("panel-scene").innerHTML=Li("\u573A\u666F\u5F62\u6001",or("shape",2))+Li("\u6392\u5217\u65B9\u5F0F",or("arrangement"))+Li("\u4E3B\u9898\u914D\u8272",or("theme",3))+Li("\u955C\u5934",or("camera"))+Li("\u573A\u666F\u56FE\u7247",'<div class="control-row">'+mi("\u4E0A\u4F20\u56FE\u7247","image-open")+mi("\u6E05\u9664\u56FE\u7247","image-clear")+'</div><p id="image-status" class="upload-state">\u56FE\u7247\u4EE5\u72EC\u7ACB\u753B\u6846\u5448\u73B0\uFF0C\u4E0D\u4F1A\u66FF\u4EE3 3D \u4EBA\u7269\u3002</p>',"upload"),_t("panel-character").innerHTML=Li("\u4EBA\u7269\u795E\u6001",or("expression"))+Li("\u89D2\u8272\u6750\u8D28",or("material",2))+Li("\u6DFB\u52A0\u4EBA\u7269",'<div class="control-row">'+mi("\u6DFB\u52A0 1 \u4E2A","add-one")+'<label><span class="sr-only">\u6279\u91CF\u6DFB\u52A0\u7684\u6570\u91CF</span><input aria-label="\u6279\u91CF\u6DFB\u52A0\u7684\u6570\u91CF" class="input" id="bulk-count" type="number" min="1" max="108" step="1" value="10"></label>'+mi("\u6279\u91CF\u6DFB\u52A0","add-bulk")+"</div><p>\u573A\u666F\u6700\u591A\u5BB9\u7EB3 108 \u4E2A\u5C0F\u5973\u5B69\u3002</p>"),_t("panel-motion").innerHTML=Li("\u8F6F\u4F53\u52A8\u4F5C",or("wave")+'<svg class="wave-preview" viewBox="0 0 240 38" aria-hidden="true"><path class="wave-guide" d="M0 19H240"/><path id="wave-shape" d=""/></svg>'+zf("elasticity","\u5F39\u6027")+zf("rhythm","\u8282\u594F")+zf("gloss","\u5149\u6CFD"))+Li("\u7A7A\u6C14\u7C92\u5B50",or("effect",3))+Li("\u6C1B\u56F4\u8BBE\u7F6E",Vf("dome","\u900F\u660E\u6C34\u6676\u7A79\u9876")+Vf("music","\u97F3\u4E50\u76D2")+Vf("sound","\u70B9\u51FB\u97F3\u6548")+'<div class="control-row">'+mi("\u6643\u4E00\u6643","shake")+mi("\u591A\u7C73\u8BFA","domino")+"</div>"),_t("panel-card").innerHTML=Li("\u5199\u4E00\u5F20\u661F\u613F\u5361",or("paper",2)+'<div class="card-inputs"><label class="card-control">\u6536\u4EF6\u4EBA<input class="input" data-card="to" maxlength="28" autocomplete="off" placeholder="\u60F3\u5199\u7ED9\u8C01\uFF1F"></label><label class="card-control">\u795D\u798F\u7559\u8A00<textarea class="input" data-card="message" maxlength="160" rows="3" placeholder="\u7559\u4E0B\u4E00\u53E5\u795D\u798F\u2026"></textarea></label><label class="card-control">\u7F72\u540D<input class="input" data-card="from" maxlength="24" autocomplete="off" placeholder="\u4F60\u7684\u540D\u5B57"></label></div><div class="control-row">'+mi("\u7075\u611F","card-inspire")+mi("\u5B58\u5165\u661F\u613F","card-save"," primary")+mi("\u9884\u89C8","card-preview")+"</div>"+zg(),"card-edit"),_t("island-layout").innerHTML=or("arrangement"),_t("side-palette").innerHTML=Gf("theme","orb"),_t("bottom-tray").innerHTML=["shape","expression","material","camera"].map(D=>'<div class="tray-group" role="group" aria-label="'+Hf[D]+'">'+Gf(D,"tray")+"</div>").join(""),a=document.createElement("input"),a.type="file",a.accept="image/png,image/jpeg,image/webp,image/avif,image/gif",a.multiple=!0,a.hidden=!0,a.id="art-files",h.append(a),a.addEventListener("change",()=>{if(a.files.length){let D=Array.from(a.files);m("image",D)}a.value=""}),h.insertAdjacentHTML("beforeend",'<dialog class="wish-dialog" id="reader-dialog" aria-label="\u8BFB\u795D\u798F"><header><h2 id="reader-title">\u661F\u613F\u5361\u7247</h2>'+mi("\u5173\u95ED","dialog-close")+"</header>"+zg("-reader")+'<footer class="dialog-pagination">'+mi("\u4E0A\u4E00\u5F20","card-prev")+'<span id="reader-position"></span>'+mi("\u4E0B\u4E00\u5F20","card-next")+'</footer></dialog><dialog class="wish-dialog poster-dialog" id="poster-dialog" aria-label="\u6D77\u62A5\u9884\u89C8"><header><h2>\u661F\u613F\u6D77\u62A5</h2>'+mi("\u5173\u95ED","dialog-close")+'</header><img alt="\u5F85\u4FDD\u5B58\u7684\u661F\u613F\u6D77\u62A5" id="poster-image"><footer><button type="button" class="button primary" data-action="poster-download">\u4FDD\u5B58 PNG</button></footer></dialog>');function A(D){D.open||(typeof D.showModal=="function"?D.showModal():D.setAttribute("open",""))}function b(D){D.open&&(typeof D.close=="function"?D.close():D.removeAttribute("open"))}function w(D){f.textContent=D,f.hidden=!1,clearTimeout(r),r=setTimeout(()=>{f.hidden=!0},2800)}function P(D,O=!1){s=D;for(let B of h.querySelectorAll("[data-tab]")){let Z=B.dataset.tab===D;B.setAttribute("aria-selected",String(Z)),B.tabIndex=Z?0:-1,_t("panel-"+B.dataset.tab).hidden=!Z,Z&&O&&B.focus()}u.querySelector(".studio-body").scrollTop=0}function _(D){u.dataset.open=String(D),d.setAttribute("aria-expanded",String(D)),d.setAttribute("aria-pressed",String(D))}d.addEventListener("click",()=>_(u.dataset.open!=="true"));function S(D){D.classList.remove("is-pulling"),D.offsetWidth,D.classList.add("is-pulling"),setTimeout(()=>D.classList.remove("is-pulling"),360)}x.addEventListener("pointerdown",D=>{D.pointerType==="mouse"&&D.button!==0||g||(g={id:D.pointerId,top:D.clientY,distance:0},x.setPointerCapture?.(D.pointerId),x.dataset.dragging="true")}),x.addEventListener("pointermove",D=>{if(g?.id!==D.pointerId)return;g.distance=Math.max(0,D.clientY-g.top);let O=Math.min(x.clientHeight*.45,g.distance);x.style.setProperty("--pull",O+"px"),x.style.setProperty("--stem-pull",O*.55+"px")});let R=D=>{if(g?.id!==D.pointerId)return;let O=D.type==="pointerup"&&g.distance>=12;g=null,delete x.dataset.dragging,x.style.removeProperty("--pull"),x.style.removeProperty("--stem-pull"),O&&(p=Date.now()+350,S(x),m("lever"))};x.addEventListener("pointerup",R),x.addEventListener("pointercancel",R),document.addEventListener("keydown",D=>{D.key==="Escape"&&u.dataset.open==="true"&&!h.querySelector("dialog[open]")&&(_(!1),d.focus())}),_t("close-panel").addEventListener("click",()=>{_(!1),d.focus()}),h.addEventListener("click",D=>{let O=D.target.closest("button");if(!O||O.disabled)return;if(O.dataset.tab){P(O.dataset.tab);return}if(O.dataset.choice){let Z=O.dataset.choice;Z==="paper"?e("card",{...i.card,paper:O.dataset.value}):e(Z,O.dataset.value);return}let B=O.dataset.action;if(B){if(B==="dialog-close"){b(O.closest("dialog"));return}if(B==="image-open"){a.click();return}if(B==="card-compose"){P("card"),_(!0),_t("panel-card").querySelector("input").focus();return}if(B==="card-preview"){L(i.card,0,1,!0);return}if(B==="poster-download"){if(!l)return;let Z=document.createElement("a");Z.href=l,Z.download="MochiTree-\u661F\u613F\u6D77\u62A5.png",document.body.append(Z),Z.click(),Z.remove();return}if(B==="sound-toggle"){e("sound",!i.sound);return}if(B==="add-one"||B==="add"||B==="add-bulk"){let Z=B==="add-bulk"?Math.max(1,Math.min(108,parseInt(_t("bulk-count").value,10)||1)):parseInt(O.dataset.amount,10)||1;m("add",Z);return}if(B==="lever"){if(D.detail!==0&&Date.now()<p)return;S(O)}m(B)}}),h.addEventListener("input",D=>{let O=D.target,B=O.dataset.state;if(O.dataset.card){e("card",{...i.card,[O.dataset.card]:O.value});return}B&&e(B,O.type==="checkbox"?O.checked:Number(O.value))}),h.querySelector("[role=tablist]").addEventListener("keydown",D=>{let O=["scene","character","motion","card"],B=O.indexOf(s);if(D.key==="ArrowLeft")B=(B+O.length-1)%O.length;else if(D.key==="ArrowRight")B=(B+1)%O.length;else if(D.key==="Home")B=0;else if(D.key==="End")B=O.length-1;else return;D.preventDefault(),P(O[B],!0)});for(let D of h.querySelectorAll("dialog"))D.addEventListener("click",O=>{if(O.target===D){let B=D.getBoundingClientRect();(O.clientX<B.left||O.clientX>B.right||O.clientY<B.top||O.clientY>B.bottom)&&b(D)}});let y={bounce:"M0 19 Q15 -2 30 19 T60 19 T90 19 T120 19 T150 19 T180 19 T210 19 T240 19",wiggle:"M0 19 C12 3 18 35 30 19 S48 3 60 19 S78 35 90 19 S108 3 120 19 S138 35 150 19 S168 3 180 19 S198 35 210 19 S228 3 240 19",shimmer:"M0 20 L12 16 L24 25 L36 11 L48 22 L60 17 L72 20 L84 28 L96 9 L108 20 L120 16 L132 25 L144 17 L156 29 L168 15 L180 20 L192 14 L204 23 L216 13 L228 19 L240 20"};function v(D){i=D||i;let O=i.card||{};for(let H of h.querySelectorAll("[data-choice]")){let Q=H.dataset.choice,ce=Q==="paper"?{ivory:"custard",rose:"blush",midnight:"night"}[O[Q]]||O[Q]||"custard":i[Q];H.setAttribute("aria-pressed",String(ce===H.dataset.value))}for(let H of h.querySelectorAll("[data-state]")){let Q=H.dataset.state;if(H.type==="checkbox"){H.checked=!!i[Q];continue}Number.isFinite(i[Q])&&(H.value=i[Q],h.querySelector('[data-output="'+Q+'"]').textContent=Math.round(Number(H.value)*100)+"%")}for(let H of h.querySelectorAll("[data-card]")){let Q=O[H.dataset.card]||"";H.value!==Q&&(H.value=Q)}for(let[H,Q]of[["mic",i.mic],["gather",i.gathered],["zen",i.zen],["sound-toggle",i.sound]])for(let ce of h.querySelectorAll('[data-action="'+H+'"]'))ce.setAttribute("aria-pressed",String(!!Q));h.dataset.zen=String(!!i.zen);let B=h.querySelector('[data-action="zen"]');B.textContent=i.zen?"+":"\u2212",B.setAttribute("aria-label",i.zen?"\u663E\u793A\u88C5\u7F6E\u754C\u9762":"\u6298\u53E0\u88C5\u7F6E\u754C\u9762"),B.title=B.getAttribute("aria-label"),_t("stage-count").textContent=i.count??64,Number.isFinite(i.noteCount)&&(_t("notes-badge").textContent=i.noteCount),_t("scene-name").textContent=Gg.shape.find(([H])=>H===i.shape)?.[1]||"\u5723\u8BDE\u6811",_t("hearth").hidden=!i.gathered,_t("hearth-seats").textContent=Math.min(12,Number(i.count??64)),_t("wave-shape").setAttribute("d",y[i.wave]||y.bounce);let Z=i.images?.length??i.imageCount??0;_t("image-status").textContent=Z>0?"\u5DF2\u8F7D\u5165 "+Z+" \u5F20\u573A\u666F\u56FE\uFF1B\u539F\u56FE\u53EA\u5728\u672C\u673A\u5904\u7406\u3002":"\u56FE\u7247\u4EE5\u72EC\u7ACB\u753B\u6846\u5448\u73B0\uFF0C\u4E0D\u4F1A\u66FF\u4EE3 3D \u4EBA\u7269\u3002",Vg(_t("wish-card"),O)}function I(D,O){_t("gesture-monitor").hidden=!D,_t("gesture-status").textContent=O||"";for(let B of h.querySelectorAll('[data-action="camera"]'))B.setAttribute("aria-pressed",String(D))}function L(D={},O=o,B=c,Z=!1){o=Number(O)||0,c=Number(B)||0,!Z&&c>0&&(_t("notes-badge").textContent=c),_t("reader-title").textContent=Z?"\u795D\u798F\u5361\u9884\u89C8":"\u661F\u613F\u5361\u7247",Vg(_t("wish-card-reader"),D),_t("reader-position").textContent=c>1?o+1+" / "+c:"",_t("reader-dialog").querySelector("footer").hidden=Z||c<2,A(_t("reader-dialog"))}function z(D){l?.startsWith("blob:")&&URL.revokeObjectURL(l),l=typeof D=="string"?D:URL.createObjectURL(D),_t("poster-image").src=l,A(_t("poster-dialog"))}return v(i),{sync:v,toast:w,camera:I,reader:L,poster:z,openStudio:_}}var j_=t=>Math.min(1,Math.max(0,t)),iT=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function rT(t,e={},n=1){if(!Array.isArray(t)||t.length<21)return null;let[i,r,s,a,o]=[0,4,8,9,17].map(f=>t[f]);if(![i,r,s,a,o].every(f=>f&&Number.isFinite(f.x)&&Number.isFinite(f.y)))return null;let c=(f,m)=>Math.hypot((f.x-m.x)*n,f.y-m.y),l=Math.max(.02,c(i,a),c(t[5]||a,o)),h=c(r,s)/l<(e.pinching?.33:.23),u=iT(i,s),d=e.extensionMode??null;return u>.36?d="expand":u<.19&&(d="fold"),{x:j_(1-s.x),y:j_(s.y),pinching:h,extensionMode:d}}function Q_({video:t,onGesture:e=()=>{},onState:n=()=>{}}={}){let i=null,r=null,s=null,a=0,o=!1,c=!1,l={},h=-1,u=-1/0,d=0,f=null,m=S=>new URL("./gesture/"+S,document.baseURI).href,x=()=>m("hand_landmarker.task"),g=(S,R)=>{R&&e({type:S,x:R.x,y:R.y})},p=()=>{if(s!==null&&cancelAnimationFrame(s),s=null,l.pinching&&g("release",f),l={},f=null,i)for(let S of i.getTracks())S.stop();if(i=null,t&&(t.pause(),t.srcObject=null),r){try{r.close()}catch{}r=null}window.removeEventListener("pagehide",b)};function A(S="\u6444\u50CF\u5934\u5DF2\u5173\u95ED"){a++,o=!1,c=!1,p(),n(!1,S)}function b(){A()}function w(S){if(!o||(s=requestAnimationFrame(w),t.readyState<2||t.currentTime===h||S-u<45))return;h=t.currentTime,u=S;let R;try{let v=r.detectForVideo(t,S);R=rT(v.landmarks?.[0],l,t.videoWidth/t.videoHeight||1)}catch(v){console.warn("Local gesture detection stopped:",v),A("\u624B\u52BF\u8BC6\u522B\u5DF2\u505C\u6B62\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F\u6444\u50CF\u5934\u3002");return}if(!R){d||(d=S),S-d>190&&l.pinching&&(g("release",f),l.pinching=!1),S-d>300&&(f=null);return}d=0;let y=f?{x:f.x*.32+R.x*.68,y:f.y*.32+R.y*.68}:{x:R.x,y:R.y};R.extensionMode&&R.extensionMode!==l.extensionMode&&g(R.extensionMode,y),R.pinching&&!l.pinching?g("pinch",y):!R.pinching&&l.pinching&&(g("release",y),g("open",y)),g("move",y),l=R,f=y}function P(S){switch(S?.name){case"NotAllowedError":case"SecurityError":return"\u672A\u53D6\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u5141\u8BB8\u540E\u91CD\u8BD5\uFF0C\u6216\u7EE7\u7EED\u7528\u624B\u6307\u64CD\u4F5C\u3002";case"NotFoundError":return"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\uFF0C\u89E6\u5C4F\u548C\u9F20\u6807\u4ECD\u53EF\u64CD\u4F5C\u3002";case"NotReadableError":case"AbortError":return"\u6444\u50CF\u5934\u65E0\u6CD5\u542F\u52A8\uFF0C\u53EF\u80FD\u6B63\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528\u3002";default:return"\u624B\u52BF\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u7EE7\u7EED\u7528\u89E6\u5C4F\u64CD\u4F5C\u3002"}}async function _(){if(o||c)return A(),!1;if(!t||!navigator.mediaDevices?.getUserMedia)return n(!1,"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u80FD\u8BBF\u95EE\u6444\u50CF\u5934\uFF1B\u8BF7\u5728\u652F\u6301\u6444\u50CF\u5934\u7684 HTTPS \u9875\u9762\u6216\u6D4F\u89C8\u5668\u6253\u5F00\u3002"),!1;c=!0;let S=++a;n(!1,"\u6B63\u5728\u8BF7\u6C42\u6444\u50CF\u5934\u6743\u9650\u2026"),window.addEventListener("pagehide",b);try{let R=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1});if(S!==a){for(let D of R.getTracks())D.stop();return!1}if(i=R,t.muted=!0,t.autoplay=!0,t.playsInline=!0,t.srcObject=i,await t.play(),S!==a)return!1;n(!1,"\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u624B\u52BF\u6A21\u578B\u2026");let{FilesetResolver:y,HandLandmarker:v}=await Promise.resolve().then(()=>(K_(),$_));if(S!==a)return!1;let I=m(""),L=await y.forVisionTasks(I.replace(/\/$/,""));if(S!==a)return!1;let z=await v.createFromOptions(L,{baseOptions:{modelAssetPath:x(),delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.52,minHandPresenceConfidence:.52,minTrackingConfidence:.48});return S!==a?(z.close(),!1):(r=z,i.getVideoTracks().forEach(D=>{D.addEventListener("ended",()=>{a===S&&A("\u76F8\u673A\u8FDE\u63A5\u5DF2\u7ED3\u675F\u3002")},{once:!0})}),c=!1,o=!0,h=-1,u=-1/0,d=0,n(!0,"\u6444\u50CF\u5934\u5DF2\u5F00\u542F \xB7 \u98DF\u6307\u79FB\u52A8\uFF0C\u634F\u5408\u62D6\u52A8\uFF0C\u5F20\u5F00\u624B\u638C\u5207\u6362\u5F62\u6001"),s=requestAnimationFrame(w),!0)}catch(R){return S!==a||(console.warn("Local camera hand tracking unavailable:",R),A(P(R))),!1}}return{toggle:_,stop:A,get active(){return o}}}var e2=[76,79,83,81,79,76,74,71,72,76,79,76,74,71,69,74,76,79,83,88,83,81,79,76,72,76,79,81,76,74,71,67];function t2({onMic:t,onBreeze:e}){let n,i,r,s,a,o,c=0,l=375,h=0,u=0;function d(){try{if(!n){n=new(window.AudioContext||window.webkitAudioContext),o=n.createGain(),o.gain.value=.55;let A=n.createDynamicsCompressor();o.connect(A).connect(n.destination)}return n.state==="suspended"&&n.resume().catch(()=>{}),n}catch{return null}}function f(A,b=.08,w=.85,P=0){if(!d())return;let _=n.currentTime+P,S=440*2**((A-69)/12);for(let[R,y,v]of[[1,1,w],[2.001,.28,.51],[3.03,.12,.19]]){let I=n.createOscillator(),L=n.createGain();I.type="sine",I.frequency.value=S*R,L.gain.setValueAtTime(1e-4,_),L.gain.exponentialRampToValueAtTime(Math.max(2e-4,b*y),_+.009),L.gain.exponentialRampToValueAtTime(12e-5,_+v),I.connect(L).connect(o),I.start(_),I.stop(_+v+.03)}}function m(A=0,b=!1){performance.now()-h<65&&!b||(h=performance.now(),f([72,74,76,79,81,84][A%6],b?.12:.033),b&&f(91,.064,.7,.09))}function x(A,b=.72){if(clearInterval(i),l=590-b*290,!A)return;d();function w(){let P=c++%e2.length;f(e2[P],.044,.9),P%4===0&&f(48+[0,7,5,7][Math.floor(P/4)%4],.032,1.35,.08)}w(),i=setInterval(w,l)}function g(A=!1){++u,cancelAnimationFrame(a),r?.getTracks().forEach(b=>b.stop()),r=null,s?.disconnect(),s=null,A||t(!1,"")}async function p(){if(r){g();return}let A=++u;if(!navigator.mediaDevices?.getUserMedia||!d())return t(!1,"\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u4F7F\u7528\u9EA6\u514B\u98CE\uFF0C\u8BF7\u5728\u72EC\u7ACB HTTPS \u9875\u9762\u6253\u5F00\u3002");try{let S=function(){w.getByteFrequencyData(P);let R=P.slice(0,32).reduce((y,v)=>y+v,0)/32;R>70&&performance.now()-_>230&&(e(Math.min(1,R/160)),_=performance.now()),a=requestAnimationFrame(S)},b=await navigator.mediaDevices.getUserMedia({audio:!0});if(S!==u){b.getTracks().forEach(R=>R.stop());return}r=b,s=n.createMediaStreamSource(r);let w=n.createAnalyser();w.fftSize=256,s.connect(w);let P=new Uint8Array(w.frequencyBinCount);t(!0,"\u5439\u4E00\u53E3\u6C14\uFF0C\u88C5\u7F6E\u4F1A\u968F\u58F0\u97F3\u6446\u52A8");let _=0;S()}catch(b){A===u&&t(!1,"\u9EA6\u514B\u98CE\u672A\u5F00\u542F\uFF1A"+(b.name==="NotAllowedError"?"\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5141\u8BB8\u6743\u9650\u3002":"\u672A\u627E\u5230\u53EF\u7528\u8BBE\u5907\u3002"))}}return{unlock:d,chime:m,music:x,toggleMic:p,close(){x(!1),g(!0),n?.close().catch(()=>{})}}}var n2=document.querySelector("#app"),sT=document.querySelector("#stage"),aT=t=>t?.matches?.("input,textarea,[contenteditable=true],select"),Rt={...Dg(location.hash)},oT=[{to:"\u4F60",message:"\u613F\u811A\u4E0B\u6709\u8DEF\uFF0C\u773C\u91CC\u6709\u5149\u3002",from:"\u8584\u8377\u613F\u671B\u6811",paper:"custard"},{to:"\u770B\u89C1\u8FD9\u5C01\u4FE1\u7684\u4EBA",message:"\u5FD9\u788C\u65F6\u4E5F\u53EF\u4EE5\u505C\u4E00\u505C\uFF0C\u559D\u53E3\u70ED\u8336\u3002",from:"\u56F4\u7089\u7684\u670B\u53CB",paper:"mint"},{to:"\u591C\u665A",message:"\u628A\u96BE\u8FC7\u7559\u7ED9\u4ECA\u5929\uFF0C\u628A\u661F\u661F\u7559\u7ED9\u660E\u5929\u3002",from:"\u4E00\u76CF\u5C0F\u706F",paper:"night"},{to:"\u8DDF\u6211\u4E00\u8D77\u8BB8\u613F\u5427",message:"\u613F\u597D\u4E8B\u50CF\u96EA\u4E00\u6837\uFF0C\u6084\u6084\u843D\u5230\u4F60\u8EAB\u8FB9\u3002",from:"\u51AC\u65E5\u4FE1\u5DEE",paper:"blush"}],ps=[];try{ps=JSON.parse(localStorage.getItem("mochi-cards-v1")||"[]").map(zs).filter(Boolean).slice(0,20)}catch{}var Qc=0,p0=[],m0=0,s2=!!Rt.card;s2&&(ps=[Rt.card,...ps.filter(t=>JSON.stringify(t)!==JSON.stringify(Rt.card))]);var bR=document.querySelector('[data-action="camera"]'),a2=document.getElementById("gesture-video"),id=()=>[...ps,...oT],MR=document.getElementById("gesture-status"),Kt,zr=[],jt=Hg({state:Rt,onChange:Ai,onAction:rd}),xr=t2({onMic(t,e){Rt.mic=t,jt.sync(),e&&jt.toast(e)},onBreeze:t=>Kt?.wave("shake",t)}),g0=Q_({video:a2,onGesture(t){t.type==="expand"&&Rt.shape==="tree"&&Ai("shape","constellation"),t.type==="fold"&&Rt.shape==="constellation"&&Ai("shape","tree"),Kt?.gesture(t)},onState(t,e){jt.camera(t,e),e&&!t&&jt.toast(e)}});try{Kt=Bg(sT,Rt,{onHit:xr.chime,onPhoto:t=>jt.toast(t<0?"\u5DF2\u53D6\u6D88\u7167\u7247\u805A\u7126":"\u7167\u7247 "+(t+1)),onCard:el,onSeat:t=>{let e=document.querySelector("#hearth-seats");e&&(e.textContent=t)},onLever:()=>rd("lever")}),Kt.setCards(id())}catch(t){console.error(t),n2.dataset.webgl="unavailable";let e=document.createElement("div");e.className="stage-error",e.setAttribute("role","alert"),e.textContent="\u6CA1\u80FD\u542F\u52A8 WebGL\u3002\u8BF7\u5728\u7CFB\u7EDF Chrome\u3001Edge \u6216 Safari \u4E2D\u6253\u5F00\uFF0C\u5E76\u786E\u8BA4\u6D4F\u89C8\u5668\u5141\u8BB8\u786C\u4EF6\u52A0\u901F\u3002",e.style.cssText="position:absolute;left:15%;right:15%;top:45%;z-index:9;padding:1.2rem;text-align:center;background:#20272c;color:#fff",n2.append(e),jt.toast("\u5F53\u524D\u8BBE\u5907\u6CA1\u6709\u53EF\u7528\u7684 3D \u6E32\u67D3\u3002")}s2&&Rt.card&&setTimeout(()=>el(0),430);function Ai(t,e){Rt[t]=e,t==="music"&&xr.music(e,Rt.rhythm),t==="rhythm"&&Rt.music&&xr.music(!0,e),Kt?.update(t),jt.sync(Rt)}var o2=()=>{for(let t of p0)clearTimeout(t);p0=[],m0++};function i2(t,e=!1){if(!Kt)return;if(Rt.count>=108)return Kt.wave("domino"),jt.toast("\u5DF2\u7ECF\u6EE1\u5458\uFF0C\u9001\u4F60\u4E00\u9053\u56DE\u5F39\u6CE2\uFF01");let n=m0;Rt.shape!=="tree"&&Ai("shape","tree"),e&&Kt.doLever();let i=Math.min(108-Rt.count,Math.max(1,Math.floor(Number(t)||1)));for(let s=0;s<i;s++){let a=(e?510:0)+s*130;a?p0.push(setTimeout(()=>{n===m0&&r()},a)):r()}function r(){if(Rt.count>=108)return;let s=Rt.count;Ai("count",s+1),Kt.addAt(s,e),Rt.sound&&xr.chime(s)}}function el(t){let e=id();Qc=(t%e.length+e.length)%e.length,jt.reader(e[Qc],Qc,e.length)}async function cT(t){if(!(t instanceof File)||!/^image\/(png|jpeg|webp|avif|gif)$/i.test(t.type))throw new Error("\u53EA\u80FD\u8F7D\u5165\u5E38\u89C1\u56FE\u7247\u683C\u5F0F");if(t.size>16*1024*1024)throw new Error("\u5355\u5F20\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 16 MB");let e=URL.createObjectURL(t),n=new Image;try{n.src=e,await n.decode();let i=n.naturalWidth,r=n.naturalHeight,s=Math.min(1,960/Math.max(i,r)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i*s)),a.height=Math.max(1,Math.round(r*s)),a.getContext("2d").drawImage(n,0,0,a.width,a.height);let o=new Rs(a);return o.colorSpace=Tn,o}finally{URL.revokeObjectURL(e)}}async function lT(t){if(!Kt)return;let e=0,n=0;for(let i of[].concat(t||[]).slice(0,10))try{let r=await cT(i);zr.push(r),zr.length>10&&zr.shift().dispose(),n++}catch{e++}Kt.setPhotos(zr),Ai("imageCount",zr.length),n?(Ai("shape","constellation"),jt.toast("\u5DF2\u5C06 "+n+" \u5F20\u7167\u7247\u6302\u5165\u661F\u5EA7"+(e?"\uFF0C\u90E8\u5206\u56FE\u7247\u672A\u80FD\u8BFB\u53D6":""))):jt.toast("\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u56FE\u7247\uFF08\u652F\u6301 PNG\u3001JPG\u3001WebP\u3001AVIF\u3001GIF\uFF09\u3002")}async function hT(){if(Kt)try{let t=await Kt.snapshot();if(!t)throw Error();let e=await createImageBitmap(t),n=document.createElement("canvas");n.width=900,n.height=1125;let i=n.getContext("2d");i.fillStyle="#071810",i.fillRect(0,0,900,1125);let r=Math.min(900/e.width,900/e.height),s=e.width*r,a=e.height*r;i.drawImage(e,(900-s)/2,104+(910-a)/2,s,a),e.close?.(),i.textAlign="center",i.fillStyle="#ffe4b3",i.font="42px Georgia",i.fillText("MochiTree",450,77),i.font="24px sans-serif",i.fillText("\u8584\u8377\u613F\u671B\u6811 \xB7 "+Rt.count+" \u4E2A\u661F\u613F",450,1080),n.toBlob(o=>o&&jt.poster(o),"image/png")}catch{jt.toast("\u65E0\u6CD5\u751F\u6210\u6D77\u62A5\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}}function uT(){let t=Ug(location.href,Rt);navigator.share&&matchMedia("(pointer: coarse)").matches?navigator.share({title:"MochiTree \xB7 \u8584\u8377\u613F\u671B\u6811",url:t}).catch(e=>{e.name!=="AbortError"&&r2(t)}):r2(t)}async function r2(t){try{await navigator.clipboard.writeText(t),jt.toast("\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u8F6C\u53D1")}catch{window.prompt("\u590D\u5236\u8FD9\u4E2A\u94FE\u63A5\u5373\u53EF\u5206\u4EAB\u5F53\u524D\u573A\u666F\uFF1A",t)}}function rd(t,e){switch(t!=="mic"&&t!=="camera"&&t!=="card-inspire"&&xr.unlock(),t){case"add":i2(e);break;case"lever":i2(1,!0);break;case"shake":Kt?.wave("shake",.86);break;case"domino":Kt?.wave("domino");break;case"gather":Ai("gathered",!Rt.gathered);break;case"seat-view":jt.toast(Kt?.seatView()?"\u5DF2\u5207\u6362\u4E3A\u5165\u5EA7\u89C6\u89D2":"\u5DF2\u8FD4\u56DE\u73AF\u7ED5\u89C6\u89D2");break;case"cheers":Kt?.wave("shake",.23),Rt.sound&&xr.chime(2,!0),jt.toast("\u53EE\uFF01\u5E72\u676F");break;case"mic":xr.toggleMic();break;case"camera":a2&&g0.toggle();break;case"zen":Ai("zen",!Rt.zen);break;case"image":lT(e);break;case"image-clear":for(let n of zr)n.dispose();zr=[],Kt?.setPhotos([]),Ai("imageCount",0),jt.toast("\u5DF2\u79FB\u9664\u573A\u666F\u7167\u7247");break;case"card-save":{let n=zs(Rt.card);if(!n||!n.message){jt.toast("\u5148\u5199\u4E0B\u4E00\u53E5\u795D\u798F");break}JSON.stringify(ps[0])!==JSON.stringify(n)&&(ps=[n,...ps].slice(0,18));try{localStorage.setItem("mochi-cards-v1",JSON.stringify(ps))}catch{}Kt?.setCards(id()),Ai("noteCount",id().length),jt.toast("\u661F\u613F\u5361\u5DF2\u6302\u4E0A\uFF0C\u53EF\u4EE5\u5206\u4EAB\u7ED9\u5BF9\u65B9");break}case"card-read":el(0);break;case"card-prev":el(Qc-1);break;case"card-next":el(Qc+1);break;case"card-inspire":{let i=["\u613F\u4F60\u603B\u6709\u4ECE\u5934\u5F00\u59CB\u7684\u52C7\u6C14\uFF0C\u4E5F\u6709\u505C\u4E0B\u4F11\u606F\u7684\u81EA\u7531\u3002","\u4ECA\u5929\u4E5F\u8BF7\u7ED9\u81EA\u5DF1\u7559\u4E00\u70B9\u751C\u3002","\u613F\u6BCF\u4E00\u76CF\u5F52\u5BB6\u7684\u706F\uFF0C\u90FD\u4E3A\u4F60\u4EAE\u7740\u3002","\u613F\u4F60\u6240\u7231\uFF0C\u6070\u597D\u4E5F\u5728\u5411\u4F60\u9760\u8FD1\u3002"].filter(r=>r!==Rt.card?.message);Ai("card",{...Rt.card,message:i[Math.floor(Math.random()*i.length)]});break}case"png":hT();break;case"share":uT();break;case"reset":o2(),g0.stop(),xr.music(!1),Rt.mic&&xr.toggleMic();for(let n of zr)n.dispose();zr=[],Kt?.setPhotos([]),Object.assign(Rt,{...Ac,imageCount:0}),Kt?.reset(),jt.sync(Rt),jt.toast("\u5DF2\u6062\u590D\u5230\u521D\u59CB\u573A\u666F");break}}var dT=["tree","heart","mirror","constellation","orbit"];document.addEventListener("keydown",t=>{if(aT(document.activeElement)||document.querySelector("dialog[open]")||t.altKey||t.ctrlKey||t.metaKey)return;let e=t.key.toLowerCase();e==="w"?(t.preventDefault(),rd("domino")):e===" "&&document.activeElement?.tagName!=="BUTTON"?(t.preventDefault(),rd("lever")):/^[1-5]$/.test(e)&&Ai("shape",dT[+e-1])});window.addEventListener("pagehide",()=>{g0.stop(),xr.close(),o2()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
