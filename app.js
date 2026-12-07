var O_=Object.defineProperty;var B_=(t,e)=>()=>(t&&(e=t(t=0)),e);var k_=(t,e)=>{for(var n in e)O_(t,n,{get:e[n],enumerable:!0})};var S_={};k_(S_,{DrawingUtils:()=>Fn,FaceDetector:()=>oi,FaceLandmarker:()=>Wt,FilesetResolver:()=>Fr,GestureRecognizer:()=>Xn,HandLandmarker:()=>qn,HolisticLandmarker:()=>Ot,ImageClassifier:()=>ci,ImageEmbedder:()=>Yn,ImageSegmenter:()=>On,ImageSegmenterResult:()=>_u,InteractiveSegmenter:()=>Oi,InteractiveSegmenterResult:()=>yu,MPImage:()=>yn,MPMask:()=>rn,ObjectDetector:()=>li,PoseLandmarker:()=>Zn,TaskRunner:()=>xu,VisionTaskRunner:()=>Jn});function Rc(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=za,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Nr(){throw Error("Invalid UTF8")}function xg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}function Tx(t){if(zM)t=(kM||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}function Ax(t){za.setTimeout((()=>{throw t}),0)}function yg(){var t=za.navigator;return t&&(t=t.userAgent)?t:""}function vu(t){return vu[" "](t),t}function GM(t){let e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);let i=new Uint8Array(n),s=0;return(function(r,a){function o(l){for(;c<r.length;){let h=r.charAt(c++),u=Mc[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}Cx();let c=0;for(;;){let l=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&l===-1)break;a(l<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Cx(){if(!Mc){Mc={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));Ex[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Mc[r]===void 0&&(Mc[r]=s)}}}}function XM(t){return WM[t]||""}function Ix(t){if(!Rx)return GM(t);t=bg.test(t)?t.replace(bg,XM):t,t=atob(t);let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function ip(t){return HM&&t!=null&&t instanceof Uint8Array}function Wr(){return qM||=new ts(null,Va)}function sp(t){Px(Va);var e=t.g;return(e=e==null||ip(e)?e:typeof e=="string"?Ix(e):null)==null?e:t.g=e}function Px(t){if(t!==Va)throw Error("illegal external caller")}function Lx(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function Bf(t){return Lx(t=Error(t),"warning"),t}function Ga(t,e){if(t!=null){var n=YM??={},i=n[t]||0;i>=e||(n[t]=i+1,Lx(t=Error(),"incident"),Ax(t))}}function Qa(){return typeof BigInt=="function"}function ns(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}function Nc(t,e){eo||Ne in t||Ux(t,Dx),t[Ne]|=e}function gn(t,e){eo||Ne in t||Ux(t,Dx),t[Ne]=e}function Fc(t){return Nc(t,34),t}function Ic(t){return Nc(t,8192),t}function di(t,e){return e===void 0?t.h!==Xr&&!!(2&(0|t.v[Ne])):!!(2&e)&&t.h!==Xr}function rp(t,e){if(t!=null){if(typeof t=="string")t=t?new ts(t,Va):Wr();else if(t.constructor!==ts)if(ip(t))t=t.length?new ts(new Uint8Array(t),Va):Wr();else{if(!e)throw Error();t=void 0}}return t}function Nx(t,e,n){let i=128&e?0:-1,s=t.length;var r;(r=!!s)&&(r=(r=t[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let a=s+(r?-1:0);for(e=128&e?1:0;e<a;e++)n(e-i,t[e]);if(r){t=t[s-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}function to(t){return 128&t?Fx:void 0}function bu(t){return t.Na=!0,t}function ui(t){var e=t;if(Tg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(QM(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Mu?BigInt(t):t=eS(t)?t?"1":"0":Tg(t)?t.trim()||"0":String(t)}function Ag(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}function Eg(t){let e=t>>>0;Xt=e,an=(t-e)/4294967296>>>0}function Xa(t){if(t<0){Eg(-t);let[e,n]=lp(Xt,an);Xt=e>>>0,an=n>>>0}else Eg(t)}function ap(t){let e=aS||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+t,!0),an=0,Xt=e.getUint32(0,!0)}function Vf(t,e){let n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Pc(t,e)}function oS(t,e){return ui(Qa()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Pc(t,e))}function op(t,e){let n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=Vf(t,e))=="number"?n?-t:t:n?"-"+t:t}function Ox(t,e){return Qa()?ui(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):ui(cp(t,e))}function Pc(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Qa()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Cg(n)+Cg(t));return n}function Cg(t){return t=String(t),"0000000".slice(t.length)+t}function cp(t,e){if(2147483648&e)if(Qa())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{let[n,i]=lp(t,e);t="-"+Pc(n,i)}else t=Pc(t,e);return t}function Su(t){if(t.length<16)Xa(Number(t));else if(Qa())t=BigInt(t),Xt=Number(t&BigInt(4294967295))>>>0,an=Number(t>>BigInt(32)&BigInt(4294967295));else{let e=+(t[0]==="-");an=Xt=0;let n=t.length;for(let i=e,s=(n-e)%6+e;s<=n;i=s,s+=6){let r=Number(t.slice(i,s));an*=1e6,Xt=1e6*Xt+r,Xt>=4294967296&&(an+=Math.trunc(Xt/4294967296),an>>>=0,Xt>>>=0)}if(e){let[i,s]=lp(Xt,an);Xt=i,an=s}}}function lp(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function Bi(t){return Array.prototype.slice.call(t)}function Sc(t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function es(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Lc(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function Bx(t){return t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0}function Bc(t){switch(typeof t){case"bigint":return!0;case"number":return wu(t);case"string":return hS.test(t);default:return!1}}function no(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return wu(t)?0|t:void 0}function kx(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return wu(t)?t>>>0:void 0}function zx(t){let e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(Su(t),cp(Xt,an))}function hp(t){return t=qa(t),qr(t)||(Xa(t),t=op(Xt,an)),t}function Vx(t){var e=qa(Number(t));return qr(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),zx(t))}function Gx(t){var e=qa(Number(t));return qr(e)?ui(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Qa()?ui(Oc(64,BigInt(t))):ui(zx(t)))}function Hx(t){return qr(t)?t=ui(hp(t)):(t=qa(t),qr(t)?t=String(t):(Xa(t),t=cp(Xt,an)),t=ui(t)),t}function uS(t){return t==null?t:typeof t=="bigint"?(zf(t)?t=Number(t):(t=Oc(64,t),t=zf(t)?Number(t):String(t)),t):Bc(t)?typeof t=="number"?hp(t):Vx(t):void 0}function hu(t){let e=typeof t;return t==null?t:e==="bigint"?ui(Oc(64,t)):Bc(t)?e==="string"?Gx(t):Hx(t):void 0}function Wx(t){if(typeof t!="string")throw Error();return t}function kc(t){if(t!=null&&typeof t!="string")throw Error();return t}function Tn(t){return t==null||typeof t=="string"?t:void 0}function up(t,e,n,i){return t!=null&&t[Ha]===Wa?t:Array.isArray(t)?((i=(n=0|t[Ne])|32&i|2&i)!==n&&gn(t,i),new e(t)):(n?2&i?((t=e[Mg])||(Fc((t=new e).v),t=e[Mg]=t),e=t):e=new e:e=void 0,e)}function dS(t,e,n){if(e)e:{if(!Bc(e=t))throw Bf("int64");switch(typeof e){case"string":e=Gx(e);break e;case"bigint":e=ui(Oc(64,e));break e;default:e=Hx(e)}}else e=hu(t);return(t=e)==null?n?lS:void 0:t}function Rg(t){return t}function Rf(t){if(2&t.J)throw Error("Cannot mutate an immutable Map")}function gS(t,e,n,i,s,r){return t=up(t,i,n,r),s&&(t=fp(t)),t}function xS(t){return[t,this.get(t)]}function Ig(){return _S||=new ws(Fc([]),void 0,void 0,void 0,fS)}function Tu(t){return hi?t[hi]:void 0}function uu(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}function vS(t,e){e<100||Ga($M,1)}function Au(t,e,n,i){let s=i!==void 0;i=!!i;var r,a=hi;!s&&eo&&a&&(r=t[a])&&uu(r,vS),a=[];var o=t.length;let c;r=4294967295;let l=!1,h=!!(64&e),u=h?128&e?0:-1:void 0;1&e||(c=o&&t[o-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--o:c=void 0,!h||128&e||s||(l=!0,r=r-u+u)),e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(h&&d>=r){let g=d-u;(e??={})[g]=f}else a[d]=f}if(c)for(let f in c){if((o=c[f])==null||(o=n(o,i))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<r?a[g]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[r]=e),s&&hi&&(t=Tu(t))&&t instanceof Gf&&(a[hi]=(function(f){let g=new Gf;return uu(f,((x,m,p)=>{g[m]=Bi(p)})),g.da=f.da,g})(t)),a}function bS(t){return t[0]=Dc(t[0]),t[1]=Dc(t[1]),t}function Dc(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return zf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Ne];return t.length===0&&1&e?void 0:Au(t,e,Dc)}if(t!=null&&t[Ha]===Wa)return Xx(t);if(t instanceof ts){if((e=t.g)==null)t="";else if(typeof e=="string")t=e;else{if(Rx){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),Cx(),n=Ex[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let l=0,h=0;for(;l<e.length-2;l+=3){var r=e[l],a=e[l+1],o=e[l+2],c=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=c+r+a+o}switch(c=0,o=s,e.length-l){case 2:o=n[(15&(c=e[l+1]))<<2]||s;case 1:e=e[l],i[h]=n[e>>2]+n[(3&e)<<4|c>>4]+o+s}e=i.join("")}t=t.g=e}return t}return t instanceof ws?t=t.size!==0?t.V(bS):void 0:void 0}return t}function Xx(t){return Au(t=t.v,0|t[Ne],Dc)}function kr(t,e){return qx(t,e[0],e[1])}function qx(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Ne],_g&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(_g)throw Error("carr");Ga(KM,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&gn(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let c=n[a];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in c)(r=+o)<a&&(n[r+e]=c[o],delete c[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return gn(t,64|s|i),t}function wS(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Ne];return t.length===0&&1&n?void 0:Pg(t,n,e)}if(t!=null&&t[Ha]===Wa)return Lg(t);if(t instanceof ws){if(2&(e=t.J))return t;if(!t.size)return;if(n=Fc(t.V()),t.K)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Ha]===Wa?Lg(s):Array.isArray(s)?Pg(s,0|s[Ne],!!(32&e)):void 0,i[1]=s}return n}return t instanceof ts?t:void 0}function Pg(t,e,n){return 2&e||(!n||4096&e||16&e?t=io(t,e,!1,n&&!(16&e)):(Nc(t,34),4&e&&Object.freeze(t))),t}function dp(t,e,n){return t=new t.constructor(e),n&&(t.h=Xr),t.m=Xr,t}function Lg(t){let e=t.v,n=0|e[Ne];return di(t,n)?t:pp(t,e,n)?dp(t,e):io(e,n)}function io(t,e,n,i){return i??=!!(34&e),t=Au(t,e,wS,i),i=32,n&&(i|=2),gn(t,e=16769217&e|i),t}function fp(t){let e=t.v,n=0|e[Ne];return di(t,n)?pp(t,e,n)?dp(t,e,!0):new t.constructor(io(e,n,!1)):t}function so(t){if(t.h!==Xr)return!1;var e=t.v;return Nc(e=io(e,0|e[Ne]),2048),t.v=e,t.h=void 0,t.m=void 0,!0}function ro(t){if(!so(t)&&di(t,0|t.v[Ne]))throw Error()}function Zr(t,e){e===void 0&&(e=0|t[Ne]),32&e&&!(4096&e)&&gn(t,4096|e)}function pp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(gn(e,2|n),t.h=Xr,!0)}function kt(t,e,n,i,s){if((e=Ts(t.v,e,n,s))!==null||i&&t.m!==Xr)return e}function Ts(t,e,n,i){if(e===-1)return null;let s=e+(n?0:-1),r=t.length-1,a,o;if(!(r<1+(n?0:-1))){if(s>=r)if(a=t[r],a!=null&&typeof a=="object"&&a.constructor===Object)n=a[e],o=!0;else{if(s!==r)return;n=a}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function Pt(t,e,n,i){ro(t),pn(t=t.v,0|t[Ne],e,n,i)}function pn(t,e,n,i,s){let r=n+(s?0:-1);var a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Ne])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function Or(){return jM===void 0?2:4}function Br(t,e,n,i,s){let r=t.v,a=0|r[Ne];i=di(t,a)?1:i,s=!!s||i===3,i===2&&so(t)&&(r=t.v,a=0|r[Ne]);let o=(t=mp(r,e))===Yr?7:0|t[Ne],c=gp(o,a);var l=!(4&c);if(l){4&c&&(t=Bi(t),o=0,c=Vr(c,a),a=pn(r,a,e,t));let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&(4|c),c=n&=-1025,c&=-4097}return c!==o&&(gn(t,c),2&c&&Object.freeze(t)),Yx(t,c,r,a,e,i,l,s)}function Yx(t,e,n,i,s,r,a,o){let c=e;return r===1||r===4&&(2&e||!(16&e)&&32&i)?zr(e)||((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==c&&gn(t,e),Object.freeze(t)):(r===2&&zr(e)&&(t=Bi(t),c=0,e=Vr(e,i),i=pn(n,i,s,t)),zr(e)||(o||(e|=16),e!==c&&gn(t,e))),2&e||!(4096&e||16&e)||Zr(n,i),t}function mp(t,e,n){return t=Ts(t,e,n),Array.isArray(t)?t:Yr}function gp(t,e){return 2&e&&(t|=2),1|t}function zr(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Zx(t){return rp(t,!0)}function Jx(t){t=Bi(t);for(let e=0;e<t.length;e++){let n=t[e]=Bi(t[e]);Array.isArray(n[1])&&(n[1]=Fc(n[1]))}return Ic(t)}function tr(t,e,n,i){ro(t),pn(t=t.v,0|t[Ne],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function ao(t,e,n){if(2&e)throw Error();let i=to(e),s=mp(t,n,i),r=s===Yr?7:0|s[Ne],a=gp(r,e);return(2&a||zr(a)||16&a)&&(a===r||zr(a)||gn(s,a),s=Bi(s),r=0,a=Vr(a,e),pn(t,e,n,s,i)),a&=-13,a!==r&&gn(s,a),s}function If(t,e){var n=V1;return _p(xp(t=t.v),t,void 0,n)===e?e:-1}function xp(t){if(eo)return t[yc]??(t[yc]=new Map);if(yc in t)return t[yc];let e=new Map;return Object.defineProperty(t,yc,{value:e}),e}function $x(t,e,n,i,s){let r=xp(t),a=_p(r,t,e,n,s);return a!==i&&(a&&(e=pn(t,e,a,void 0,s)),r.set(n,i)),e}function _p(t,e,n,i,s){let r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Ts(e,o,s)!=null&&(r!==0&&(n=pn(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function yp(t,e,n){let i=0|t[Ne],s=to(i),r=Ts(t,n,s),a;if(r!=null&&r[Ha]===Wa){if(!di(r))return so(r),r.v;a=r.v}else Array.isArray(r)&&(a=r);if(a){let o=0|a[Ne];2&o&&(a=io(a,o))}return a=kr(a,e),a!==r&&pn(t,i,n,a,s),a}function Kx(t,e,n,i,s){let r=!1;if((i=Ts(t,i,s,(a=>{let o=up(a,n,!1,e);return r=o!==a&&o!=null,o})))!=null)return r&&!di(i)&&Zr(t,e),i}function Mt(t,e,n,i){let s=t.v,r=0|s[Ne];if((e=Kx(s,r,e,n,i))==null)return e;if(r=0|s[Ne],!di(t,r)){let a=fp(e);a!==e&&(so(t)&&(s=t.v,r=0|s[Ne]),r=pn(s,r,n,e=a,i),Zr(s,r))}return e}function jx(t,e,n,i,s,r,a,o){var c=di(t,n);r=c?1:r,a=!!a||r===3,c=o&&!c,(r===2||c)&&so(t)&&(n=0|(e=t.v)[Ne]);var l=(t=mp(e,s))===Yr?7:0|t[Ne],h=gp(l,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let g=!f,x=!0,m=0,p=0;for(;m<u.length;m++){let A=up(u[m],i,!1,d);if(A instanceof i){if(!f){let M=di(A);g&&=!M,x&&=M}u[p++]=A}}p<m&&(u.length=p),h|=4,h=x?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==l&&(gn(t,h),2&h&&Object.freeze(t)),c&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(zr(h)&&(t=Bi(t),h=Vr(h,n),n=pn(e,n,s,t)),i=t,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=fp(u))&&(i[l]=h);c|=8,gn(t,h=c=i.length?4096|c:-4097&c)}return Yx(t,h,e,n,s,r,o,a)}function As(t,e,n){let i=t.v;return jx(t,i,0|i[Ne],e,n,Or(),!1,!0)}function Qx(t){return t==null&&(t=void 0),t}function $e(t,e,n,i,s){return Pt(t,n,i=Qx(i),s),i&&!di(i)&&Zr(t.v),t}function Ac(t,e,n,i){e:{var s=i=Qx(i);ro(t);let r=t.v,a=0|r[Ne];if(s==null){let o=xp(r);if(_p(o,r,a,n)!==e)break e;o.set(n,0)}else a=$x(r,a,n,e);pn(r,a,e,s)}i&&!di(i)&&Zr(t.v)}function Vr(t,e){return-273&(2&e?2|t:-3&t)}function vp(t,e,n,i){var s=i;ro(t),t=jx(t,i=t.v,0|i[Ne],n,e,2,!0),s=s??new n,t.push(s),e=n=t===Yr?7:0|t[Ne],(s=di(s))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&gn(t,n),s||Zr(i)}function wi(t,e,n){return no(kt(t,e,void 0,n))}function e1(t){return(np?kt(t,2,void 0,void 0,hu):hu(kt(t,2)))??TS}function jt(t,e){return kt(t,e,void 0,void 0,es)??0}function Es(t,e,n){if(n!=null){if(typeof n!="number"||!wu(n))throw Bf("int32");n|=0}Pt(t,e,n)}function He(t,e,n){Pt(t,e,Sc(n))}function fi(t,e,n){tr(t,e,kc(n),"")}function du(t,e,n){{ro(t);let a=t.v,o=0|a[Ne];if(n==null)pn(a,o,e);else{var i=t=n===Yr?7:0|n[Ne],s=zr(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=Bi(n),i=0,t=Vr(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??(np?1024:0),s=0;s<n.length;s++){let c=n[s],l=Wx(c);Object.is(c,l)||(r&&(n=Bi(n),i=0,t=Vr(t,o),r=!1),n[s]=l)}t!==i&&(r&&(n=Bi(n),t=Vr(t,o)),gn(n,t)),pn(a,o,e,n)}}}function Eu(t,e,n){ro(t),Br(t,e,Tn,2,!0).push(Wx(n))}function bp(t,e){if(typeof t=="string")return new Na(Ix(t),e);if(Array.isArray(t))return new Na(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Na(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Na(t,!1);if(t.constructor===ts)return e=sp(t)||new Uint8Array(0),new Na(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Na(t,!1);throw Error()}function Ya(t,e){let n,i=0,s=0,r=0,a=t.h,o=t.g;do n=a[o++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=a[o++],s|=(127&n)<<r;if(Gr(t,o),!(128&n))return e(i>>>0,s>>>0);throw Error()}function Mp(t){let e=0,n=t.g,i=n+10,s=t.h;for(;n<i;){let r=s[n++];if(e|=r,(128&r)==0)return Gr(t,n),!!(127&e)}throw Error()}function ir(t){let e=t.h,n=t.g,i=e[n++],s=127&i;if(128&i&&(i=e[n++],s|=(127&i)<<7,128&i&&(i=e[n++],s|=(127&i)<<14,128&i&&(i=e[n++],s|=(127&i)<<21,128&i&&(i=e[n++],s|=i<<28,128&i&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return Gr(t,n),s}function Cs(t){return ir(t)>>>0}function fu(t){var e=t.h;let n=t.g;var i=e[n],s=e[n+1];let r=e[n+2];return e=e[n+3],Gr(t,t.g+4),t=2*((s=(i<<0|s<<8|r<<16|e<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:t*(1/0):i==0?1401298464324817e-60*t*s:t*Math.pow(2,i-150)*(s+8388608)}function AS(t){return ir(t)}function Gr(t,e){if(t.g=e,e>t.l)throw Error()}function t1(t,e){if(e<0)throw Error();let n=t.g;if((e=n+e)>t.l)throw Error();return t.g=e,n}function n1(t,e){if(e==0)return Wr();var n=t1(t,e);return t.Y&&t.j?n=t.h.subarray(n,n+e):(t=t.h,n=n===(e=n+e)?new Uint8Array(0):rS?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Wr():new ts(n,Va)}function i1(t,e,n,i){if(pu.length){let s=pu.pop();return s.o(i),s.g.init(t,e,n,i),s}return new ES(t,e,n,i)}function s1(t){t.g.clear(),t.l=-1,t.h=-1,pu.length<100&&pu.push(t)}function r1(t){var e=t.g;if(e.g==e.l)return!1;t.m=t.g.g;var n=Cs(t.g);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.h=n,!0}function ru(t){switch(t.h){case 0:t.h!=0?ru(t):Mp(t.g);break;case 1:Gr(t=t.g,t.g+8);break;case 2:if(t.h!=2)ru(t);else{var e=Cs(t.g);Gr(t=t.g,t.g+e)}break;case 5:Gr(t=t.g,t.g+4);break;case 3:for(e=t.l;;){if(!r1(t))throw Error();if(t.h==4){if(t.l!=e)throw Error();break}ru(t)}break;default:throw Error()}}function zc(t,e,n){let i=t.g.l;var s=Cs(t.g);let r=(s=t.g.g+s)-i;if(r<=0&&(t.g.l=s,n(e,t,void 0,void 0,void 0),r=s-t.g.g),r)throw Error();return t.g.g=s,t.g.l=i,e}function Sp(t){var e=Cs(t.g),n=t1(t=t.g,e);if(t=t.h,BM){var i,s=t;(i=Cf)||(i=Cf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(tu===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),tu=!0}catch{tu=!1}}throw!tu&&(Cf=void 0),o}}else{e=(r=n)+e,n=[];let o,c=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?Nr():(o=t[r++],a<194||(192&o)!=128?(r--,Nr()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?Nr():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,Nr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?Nr():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,Nr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Nr(),n.length>=8192&&(c=xg(c,n),n.length=0)}r=xg(c,n)}return r}function a1(t){let e=Cs(t.g);return n1(t.g,e)}function Cu(t,e,n){var i=Cs(t.g);for(i=t.g.g+i;t.g.g<i;)n.push(e(t.g))}function Ug(t){return t?/^\d+$/.test(t)?(Su(t),new Hf(Xt,an)):null:CS||=new Hf(0,0)}function Ng(t){return t?/^-?\d+$/.test(t)?(Su(t),new Wf(Xt,an)):null:RS||=new Wf(0,0)}function Ba(t,e,n){for(;n>0||e>127;)t.g.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.g.push(e)}function oo(t,e){for(;e>127;)t.g.push(127&e|128),e>>>=7;t.g.push(e)}function Ru(t,e){if(e>=0)oo(t,e);else{for(let n=0;n<9;n++)t.g.push(127&e|128),e>>=7;t.g.push(1)}}function wp(t){var e=Xt;t.g.push(e>>>0&255),t.g.push(e>>>8&255),t.g.push(e>>>16&255),t.g.push(e>>>24&255)}function Za(t,e){e.length!==0&&(t.l.push(e),t.h+=e.length)}function Ti(t,e,n){oo(t.g,8*e+n)}function Tp(t,e){return Ti(t,e,2),e=t.g.end(),Za(t,e),e.push(t.h),e}function Ap(t,e){var n=e.pop();for(n=t.h+t.g.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.h++;e.push(n),t.h++}function Iu(t,e,n){Ti(t,e,2),oo(t.g,n.length),Za(t,t.g.end()),Za(t,n)}function mu(t,e,n,i){n!=null&&(e=Tp(t,e),i(n,t),Ap(t,e))}function is(){let t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}function ss(t,e,n){var i=t.v;hi&&hi in i&&(i=i[hi])&&delete i[e.g],e.h?e.j(t,e.h,e.g,n,e.l):e.j(t,e.g,n,e.l)}function Lu(t,e){return new co(t,e,Ep)}function d1(t,e,n,i,s){mu(t,n,g1(e,i),s)}function Jr(t,e,n,i){var s=i[t];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return MS||=[0,void 0,!0];case"number":return u>0?void 0:u===0?SS||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let a=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++a])=="function"&&(s.ma=!0,f1??=r,p1??=i[a+1],r=i[a+=2]));let o={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)o[r[c]]=r;r=i[++a]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++a]);var l=void 0;if(r instanceof co?u=r:(u=PS,a--),u?.l){r=i[++a],l=i;var h=a;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);c<h;c++){let d=o[c];l?n(s,c,u,l,d):e(s,c,u,d)}}return i[t]=s}function m1(t){return Array.isArray(t)?t[0]instanceof co?t:[LS,t]:[t,void 0]}function g1(t,e){return t instanceof Fe?t.v:Array.isArray(t)?kr(t,e):void 0}function Ip(t,e,n,i){let s=n.g;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function Pp(t,e,n,i,s){let r=n.g,a,o;t[e]=(c,l,h)=>r(c,l,h,o||=Jr(Uu,Ip,Pp,i).T,a||=Lp(i),s)}function Lp(t){let e=t[Xf];if(e!=null)return e;let n=Jr(Uu,Ip,Pp,t);return e=n.ma?(i,s)=>f1(i,s,n):(i,s)=>{for(;r1(s)&&s.h!=4;){var r=s.l,a=n[r];if(a==null){var o=n.ba;o&&(o=o[r])&&(o=US(o))!=null&&(a=n[r]=o)}if(a==null||!a(s,i,r)){if(a=(o=s).m,ru(o),o.ha)var c=void 0;else c=o.g.g-a,o.g.g=a,c=n1(o.g,c);a=void 0,o=i,c&&((a=o[hi]??(o[hi]=new Gf))[r]??(a[r]=[])).push(c)}}return(i=Tu(i))&&(i.da=n.qa[Og]),!0},t[Xf]=e,t[Og]=DS.bind(t),e}function DS(t,e,n,i){var s=this[Uu];let r=this[Xf],a=kr(void 0,s.T),o=Tu(t);if(o){var c=!1,l=s.ba;if(l){if(s=(h,u,d)=>{if(d.length!==0)if(l[u])for(let f of d){h=i1(f);try{c=!0,r(a,h)}finally{s1(h)}}else i?.(t,u,d)},e==null)uu(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(c){let h=0|t[Ne];if(2&h&&2048&h&&!n?.Ka)throw Error();let u=to(h),d=(f,g)=>{if(Ts(t,f,u)!=null){if(n?.Qa===1)return;throw Error()}g!=null&&(h=pn(t,h,f,g,u)),delete o[f]};e==null?Nx(a,0|a[Ne],((f,g)=>{d(f,g)})):d(e,Ts(a,e,u))}}}}function US(t){let e=(t=m1(t))[0].g;if(t=t[1]){let n=Lp(t),i=Jr(Uu,Ip,Pp,t).T;return(s,r,a)=>e(s,r,a,i,n)}return e}function Nu(t,e,n){t[e]=n.h}function Fu(t,e,n,i){let s,r,a=n.h;t[e]=(o,c,l)=>a(o,c,l,r||=Jr(Du,Nu,Fu,i).T,s||=x1(i))}function x1(t){let e=t[Fg];if(!e){let n=Jr(Du,Nu,Fu,t);e=(i,s)=>_1(i,s,n),t[Fg]=e}return e}function _1(t,e,n){Nx(t,0|t[Ne],((i,s)=>{if(s!=null){var r=(function(a,o){var c=a[o];if(c)return c;if((c=a.ba)&&(c=c[o])){var l=(c=m1(c))[0].h;if(c=c[1]){let h=x1(c),u=Jr(Du,Nu,Fu,c).T;c=a.ma?p1(u,h):(d,f,g)=>l(d,f,g,u,h)}else c=l;return a[o]=c}})(n,i);r?r(e,s,i):i<500||Ga(kf,3)}})),(t=Tu(t))&&uu(t,((i,s,r)=>{for(Za(e,e.g.end()),i=0;i<r.length;i++)Za(e,sp(r[i])||new Uint8Array(0))}))}function lo(t,e){if(Array.isArray(e)){var n=0|e[Ne];if(4&n)return e;for(var i=0,s=0;i<e.length;i++){let r=t(e[i]);r!=null&&(e[s++]=r)}return s<i&&(e.length=s),(t=-1537&(5|n))!==n&&gn(e,t),2&t&&Object.freeze(e),e}}function kn(t,e,n){return new co(t,e,n)}function ho(t,e,n){return new co(t,e,n)}function Mn(t,e,n){pn(t,0|t[Ne],e,n,to(0|t[Ne]))}function y1(t,e,n){(e=es(e))!=null&&(Ti(t,n,5),t=t.g,ap(e),wp(t))}function v1(t,e,n){if(e=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Oc(64,i));if(Bc(i)){if(s==="string")return Vx(i);if(s==="number")return hp(i)}})(e),e!=null&&(typeof e=="string"&&Ng(e),e!=null))switch(Ti(t,n,0),typeof e){case"number":t=t.g,Xa(e),Ba(t,Xt,an);break;case"bigint":n=BigInt.asUintN(64,e),n=new Wf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Ba(t.g,n.h,n.g);break;default:n=Ng(e),Ba(t.g,n.h,n.g)}}function b1(t,e,n){(e=no(e))!=null&&e!=null&&(Ti(t,n,0),Ru(t.g,e))}function M1(t,e,n){(e=Bx(e))!=null&&(Ti(t,n,0),t.g.g.push(e?1:0))}function S1(t,e,n){(e=Tn(e))!=null&&Iu(t,n,Tx(e))}function w1(t,e,n,i,s){mu(t,n,g1(e,i),s)}function T1(t,e,n){(e=e==null||typeof e=="string"||e instanceof ts?e:void 0)!=null&&Iu(t,n,bp(e,!0).buffer)}function A1(t,e,n){return(t.h===5||t.h===2)&&(e=ao(e,0|e[Ne],n),t.h==2?Cu(t,fu,e):e.push(fu(t.g)),!0)}function rs(t,e){return new qf(t,e)}function ar(t,e){return(n,i)=>{{let r={ea:!0};i&&Object.assign(r,i),n=i1(n,void 0,void 0,r);try{let a=new t,o=a.v;Lp(e)(o,n);var s=a}finally{s1(n)}}return s}}function Ou(t){return function(){let e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let a=this.g;return this.g=[],a}}}};_1(this.v,e,Jr(Du,Nu,Fu,t)),Za(e,e.g.end());let n=new Uint8Array(e.h),i=e.l,s=i.length,r=0;for(let a=0;a<s;a++){let o=i[a];n.set(o,r),r+=o.length}return e.l=[n],n}}function Vg(t){var e;return Lf===void 0&&(Lf=(function(){let n=null;if(!zg)return n;try{let i=s=>s;n=zg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Lf)?e.createScriptURL(t):t,new class{constructor(n){this.g=n}toString(){return this.g+""}}(t)}function GS(t,...e){if(e.length===0)return Vg(t[0]);let n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Vg(n)}function zt(t,e){Eu(t,3,e)}function pt(t,e){Eu(t,4,e)}function Ai(t,e){vp(t,1,$n,e)}function qt(t,e){Eu(t,10,e)}function Et(t,e){Eu(t,15,e)}function $f(t,e){return e=e?e.clone():new Up,t.displayNamesLocale!==void 0?Pt(e,1,kc(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Pt(e,1),t.maxResults!==void 0?Es(e,2,t.maxResults):"maxResults"in t&&Pt(e,2),t.scoreThreshold!==void 0?He(e,3,t.scoreThreshold):"scoreThreshold"in t&&Pt(e,3),t.categoryAllowlist!==void 0?du(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Pt(e,4),t.categoryDenylist!==void 0?du(e,5,t.categoryDenylist):"categoryDenylist"in t&&Pt(e,5),e}function c_(t){let e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Vp(t,e=-1,n=""){return{categories:t.map((i=>({index:wi(i,1)??0??-1,score:jt(i,2)??0,categoryName:Tn(kt(i,3))??""??"",displayName:Tn(kt(i,4))??""??""}))),headIndex:e,headName:n}}function mw(t){let e={classifications:As(t,$S,1).map((n=>Vp(Mt(n,N1,4)?.g()??[],wi(n,2)??0,Tn(kt(n,3))??"")))};return(function(n){return uS(np?kt(n,2,void 0,void 0,hu):kt(n,2))})(t)!=null&&(e.timestampMs=c_(e1(t))),e}function l_(t){var e=Br(t,3,es,Or()),n=Br(t,2,no,Or()),i=Br(t,1,Tn,Or()),s=Br(t,9,Tn,Or());let r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=Mt(t,Df,4)?.l())&&(r.boundingBox={originX:wi(e,1,Qs)??0,originY:wi(e,2,Qs)??0,width:wi(e,3,Qs)??0,height:wi(e,4,Qs)??0,angle:0}),Mt(t,Df,4)?.g().length)for(let a of Mt(t,Df,4).g())r.keypoints.push({x:kt(a,1,void 0,Qs,es)??0,y:kt(a,2,void 0,Qs,es)??0,score:kt(a,4,void 0,Qs,es)??0,label:Tn(kt(a,3,void 0,Qs))??""});return r}function zu(t){let e=[];for(let n of As(t,k1,1))e.push({x:jt(n,1)??0,y:jt(n,2)??0,z:jt(n,3)??0,visibility:jt(n,4)??0});return e}function Cc(t){let e=[];for(let n of As(t,B1,1))e.push({x:jt(n,1)??0,y:jt(n,2)??0,z:jt(n,3)??0,visibility:jt(n,4)??0});return e}function jg(t){return Array.from(t,(e=>e>127?e-256:e))}function Qg(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);let n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}async function h_(){if(nu===void 0)try{await WebAssembly.instantiate(gw),nu=!0}catch{nu=!1}return nu}async function vc(t,e=GS``){let n=await h_()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`}}function u_(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function ex(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise(((n,i)=>{e.addEventListener("load",(()=>{n()}),!1),e.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(e)}))}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;await self.import(t.toString())}}function d_(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function ze(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.i.stringToNewUTF8(e)),t.i._free(e)}function tx(t,e,n){if(!t.i.canvas)throw Error("No OpenGL canvas configured.");if(n?t.i._bindTextureToStream(n):t.i._bindTextureToCanvas(),!(n=t.i.canvas.getContext("webgl2")||t.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=d_(e);return!t.l||i===t.i.canvas.width&&s===t.i.canvas.height||(t.i.canvas.width=i,t.i.canvas.height=s),[i,s]}function nx(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.i.stringToNewUTF8(e[s]);e=t.i._malloc(4*i.length),t.i.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.i._free(s);t.i._free(e)}function ji(t,e,n){t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=n}function er(t,e,n){let i=[];t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}async function xw(t,e,n,i){return t=await(async(s,r,a,o,c)=>{if(r&&await ex(r),!self.ModuleFactory||a&&(await ex(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,o)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await t.o(i),t}function Nf(t,e){let n=Mt(t.baseOptions,gu,1)||new gu;typeof e=="string"?(Pt(n,2,kc(e)),Pt(n,1)):e instanceof Uint8Array&&(Pt(n,1,rp(e,!1)),Pt(n,2)),$e(t.baseOptions,0,1,n)}function ix(t){try{let e=t.H.length;if(e===1)throw Error(t.H[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.H.map((n=>n.message)).join(", "))}finally{t.H=[]}}function Ee(t,e){t.C=Math.max(t.C,e)}function Vu(t,e){t.B=new $n,fi(t.B,2,"PassThroughCalculator"),zt(t.B,"free_memory"),pt(t.B,"free_memory_unused_out"),qt(e,"free_memory"),Ai(e,t.B)}function Ja(t,e){zt(t.B,e),pt(t.B,e+"_unused_out")}function Gu(t){t.g.addBoolToStream(!0,"free_memory",t.C)}function Bn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}function sx(t,e,n){let i=t.g;if(n=Bn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.h,n),n}function rx(t,e){let n=t.g,i=Bn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Bn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.O),n.vertexAttribPointer(t.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Bn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Kf(n,i,s,r)}function Gp(t,e){if(t.g){if(e!==t.g)throw Error("Cannot change GL context once initialized")}else t.g=e}function Hc(t,e,n,i){return Gp(t,e),t.h||(t.m(),t.D()),n?(t.u||(t.u=rx(t,!0)),n=t.u):(t.A||(t.A=rx(t,!1)),n=t.A),e.useProgram(t.h),n.bind(),t.l(),t=i(),n.g.bindVertexArray(null),t}function rr(t,e,n){return Gp(t,e),t=Bn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Hu(t,e,n){Gp(t,e),t.B||(t.B=Bn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function Hp(t){t.g?.bindFramebuffer(t.g.FRAMEBUFFER,null)}function Ss(t,e){switch(e){case 0:return t.g.find((n=>n instanceof Uint8Array));case 1:return t.g.find((n=>n instanceof Float32Array));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function jf(t){var e=Ss(t,1);if(!e){if(e=Ss(t,0))e=new Float32Array(e).map((i=>i/255));else{e=new Float32Array(t.width*t.height);let i=$a(t);var n=Wp(t);if(Hu(n,i,f_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.g.push(e)}return e}function f_(t){let e=Ss(t,2);if(!e){let n=$a(t);e=m_(t);let i=jf(t),s=p_(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),Qf(t)}return e}function $a(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Bn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function p_(t){if(t=$a(t),!iu)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))iu=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");iu=t.R16F}return iu}function Wp(t){return t.l||(t.l=new uo),t.l}function m_(t){let e=$a(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=Ss(t,2);return n||(n=rr(Wp(t),e,t.m?e.LINEAR:e.NEAREST),t.g.push(n),t.j=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Qf(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}function Ff(t){return{...vw,fillColor:(t=t||{}).color,...t}}function Ms(t,e){return t instanceof Function?t(e):t}function ox(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function bc(t){if(!t.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.l}function Uc(t){if(!t.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.j}function cx(t,e,n){if(e.R())n(e.N());else{let i=e.ka()?e.ia():e.ja();t.m=t.m??new uo;let s=Uc(t);n((t=new rn([i],e.m,!1,s.canvas,t.m,e.width,e.height)).N()),t.close()}}function lx(t,e,n,i){let s=(function(o){return o.g||(o.g=new _w),o.g})(t),r=Uc(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Hc(s,r,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.C),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.I&&(function(f,g){if(f!==g)return!1;f=f.entries(),g=g.entries();for(let[m,p]of f){f=m;let A=p;var x=g.next();if(x.done)return!1;let[M,w]=x.value;if(x=w,f!==M||A[0]!==x[0]||A[1]!==x[1]||A[2]!==x[2]||A[3]!==x[3])return!1}return!!g.next().done})(c.I,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.I=u;let f=Array(1024).fill(0);u.forEach(((g,x)=>{if(g.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=g[0],f[4*x+1]=g[1],f[4*x+2]=g[2],f[4*x+3]=g[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let o=s.g;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)}))}function hx(t,e,n,i){let s=Uc(t),r=(function(c){return c.h||(c.h=new yw),c.h})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Hc(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,e),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}function Qi(t,e){switch(e){case 0:return t.g.find((n=>n instanceof ImageData));case 1:return t.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function g_(t){var e=Qi(t,0);if(!e){e=Ka(t);let n=Wu(t),i=new Uint8Array(t.width*t.height*4);Hu(n,e,ou(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),Hp(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.g.push(e)}return e}function ou(t){let e=Qi(t,2);if(!e){let n=Ka(t);e=cu(t);let i=Qi(t,1)||g_(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),wc(t)}return e}function Ka(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Bn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function Wu(t){return t.l||(t.l=new uo),t.l}function cu(t){let e=Ka(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=Qi(t,2);return n||(n=rr(Wu(t),e),t.g.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function wc(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}function ux(t){let e=Ka(t);return Hc(Wu(t),e,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,(()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))))}function ki(...t){return t.map((([e,n])=>({start:e,end:n})))}async function xt(t,e,n){return(async function(i,s,r,a){return xw(i,s,r,a)})(t,n.canvas??(u_()?void 0:document.createElement("canvas")),e,n)}function x_(t,e,n,i){if(t.U){let r=new z1;if(n?.regionOfInterest){if(!t.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");He(r,1,(s.left+s.right)/2),He(r,2,(s.top+s.bottom)/2),He(r,4,s.right-s.left),He(r,3,s.bottom-s.top)}else He(r,1,.5),He(r,2,.5),He(r,4,1),He(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(He(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[a,o]=d_(e);n=jt(r,3)*o/a,s=jt(r,4)*a/o,He(r,4,n),He(r,3,s)}}t.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",t.U,i)}t.g.pa(e,t.X,i??performance.now()),t.finishProcessing()}function Vi(t,e,n){if(t.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");x_(t,e,n,t.C+1)}function as(t,e,n,i){if(!t.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");x_(t,e,n,i)}function ja(t,e,n,i){var s=e.data;let r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new rn([s],n,!1,t.g.i.canvas,t.P,r,e),i?t.clone():t}function px(t){t.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function mx(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function gx(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function xx(t,e=!0){let n=[];for(let s of t){var i=Bu(s);t=[];for(let r of i.g())i=e&&wi(r,1)!=null?wi(r,1)??0:-1,t.push({score:jt(r,2)??0,index:i,categoryName:Tn(kt(r,3))??""??"",displayName:Tn(kt(r,4))??""??""});n.push(t)}return n}function _x(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}function yx(t){t.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function vx(t){try{if(!t.D)return t.h;t.D(t.h)}finally{Gu(t)}}function su(t,e){t=Gc(t),e.push(zu(t))}function Mw(t){let e=(function(n){return As(n,$n,1)})(t.ca()).filter((n=>(Tn(kt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Mt(e[0],mi,7)?.j()?.g()??new Map).forEach(((n,i)=>{t.u[Number(i)]=Tn(kt(n,1))??""}))}function bx(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Mx(t){try{let e=new _u(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.j)return e;t.j(e)}finally{Gu(t)}}function Sx(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function wx(t){try{let e=new ep(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{Gu(t)}}var za,tu,Cf,BM,kM,zM,Of,VM,_g,tp,np,vg,Ex,Mc,HM,Rx,bg,WM,Va,ts,qM,YM,eo,ZM,Mg,yc,hi,JM,$M,kf,KM,Ha,Sg,Dx,Ux,Ne,Yr,wg,Wa,Xr,lu,jM,Fx,QM,Tg,eS,Mu,zf,tS,nS,iS,sS,rS,aS,Xt,an,Oc,cS,qr,wu,qa,lS,hS,fS,pS,Tc,mS,ws,_S,Gf,yS,MS,SS,TS,Qs,Na,Dg,ES,pu,Hf,CS,Wf,RS,Ep,o1,Cp,Rp,c1,l1,IS,Pu,h1,u1,Fe,co,PS,LS,Du,Uu,Xf,Fg,Og,f1,p1,NS,FS,on,OS,Dp,BS,sr,Pf,kS,bn,Vc,Oa,Qt,Hr,Pn,nr,Dt,vn,Kt,E1,zS,VS,pi,qf,Bg,kg,Lf,zg,C1,HS,R1,I1,P1,Gg,L1,D1,mi,mn,Hg,$n,Ec,Wg,Xg,gi,U1,WS,XS,N1,F1,Bu,qS,YS,Df,O1,B1,ka,k1,Gc,ZS,JS,z1,$S,KS,qg,jS,QS,V1,ew,Up,G1,Yg,tw,Zg,au,gu,Jt,H1,cn,ku,Np,nw,iw,W1,X1,Yf,sw,Fa,q1,rw,Y1,Fp,Op,Z1,Jg,J1,Bp,$1,aw,ow,cw,K1,j1,Q1,kp,Zf,e_,lw,t_,hw,n_,$g,i_,uw,zp,s_,Uf,Kg,dw,r_,Jf,a_,fw,o_,pw,nu,gw,Fr,xu,Kf,uo,_w,yw,iu,rn,ax,vw,Fn,yn,dx,bw,fx,zi,Jn,oi,Xp,qp,Yp,__,Zp,Jp,y_,$p,v_,b_,Wt,Kp,Xn,qn,M_,Ot,ci,Yn,_u,On,yu,Oi,li,ep,Zn,w_=B_(()=>{za=typeof self<"u"?self:{};BM=typeof TextDecoder<"u",zM=typeof TextEncoder<"u";VM=Rc(610401301,!1),_g=Rc(748402147,!0),tp=Rc(824648567,!0),np=Rc(824656860,Rc(1,!0));vg=za.navigator;Of=vg&&vg.userAgentData||null,vu[" "]=function(){};Ex={},Mc=null;HM=typeof Uint8Array<"u",Rx=!(!(VM&&Of&&Of.brands.length>0)&&(yg().indexOf("Trident")!=-1||yg().indexOf("MSIE")!=-1))&&typeof btoa=="function",bg=/[-_.]/g,WM={"-":"+",_:"/",".":"="};Va={};ts=class{h(){return new Uint8Array(sp(this)||0)}constructor(t,e){if(Px(e),this.g=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};eo=typeof Symbol=="function"&&typeof Symbol()=="symbol";ZM=ns("jas",void 0,!0),Mg=ns(void 0,"0di"),yc=ns(void 0,"1oa"),hi=ns(void 0,Symbol()),JM=ns(void 0,"0ub"),$M=ns(void 0,"0ubs"),kf=ns(void 0,"0ubsb"),KM=ns(void 0,"0actk"),Ha=ns("m_m","Pa",!0),Sg=ns(),Dx={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Ux=Object.defineProperties,Ne=eo?ZM:"Ga",wg=[];gn(wg,7),Yr=Object.freeze(wg);Wa={};Xr={};lu=class{constructor(e,n,i){this.g=e,this.h=n,this.l=i}next(){let e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}},jM=Object.freeze({});Fx={};QM=bu((t=>typeof t=="number")),Tg=bu((t=>typeof t=="string")),eS=bu((t=>typeof t=="boolean")),Mu=typeof za.BigInt=="function"&&typeof za.BigInt(0)=="bigint";zf=bu((t=>Mu?t>=nS&&t<=sS:t[0]==="-"?Ag(t,tS):Ag(t,iS))),tS=Number.MIN_SAFE_INTEGER.toString(),nS=Mu?BigInt(Number.MIN_SAFE_INTEGER):void 0,iS=Number.MAX_SAFE_INTEGER.toString(),sS=Mu?BigInt(Number.MAX_SAFE_INTEGER):void 0;rS=typeof Uint8Array.prototype.slice=="function",Xt=0,an=0;Oc=typeof BigInt=="function"?BigInt.asIntN:void 0,cS=typeof BigInt=="function"?BigInt.asUintN:void 0,qr=Number.isSafeInteger,wu=Number.isFinite,qa=Math.trunc,lS=ui(0);hS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;fS={},pS=(function(){try{return vu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Tc=class{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,n){return this.g.set(e,n),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,n){return this.g.forEach(e,n)}[Symbol.iterator](){return this.entries()}},mS=pS?(Object.setPrototypeOf(Tc.prototype,Map.prototype),Object.defineProperties(Tc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Tc):class extends Map{constructor(){super()}};ws=class extends mS{constructor(t,e,n=Rg,i=Rg){super(),this.J=0|t[Ne],this.K=e,this.S=n,this.fa=this.K?gS:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(t){return Ic(Array.from(super.entries(),t))}clear(){Rf(this),super.clear()}delete(t){return Rf(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new lu(t,xS,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new lu(t,ws.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.K?super.forEach(((n,i,s)=>{t.call(e,s.get(i),i,s)})):super.forEach(t,e)}set(t,e){return Rf(this),(t=this.S(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.fa(e,!0,!0,this.K,!1,this.J))}Ma(t){let e=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(e,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);let e=super.get(t);if(e!==void 0){var n=this.K;return n?((n=this.fa(e,!1,!0,n,this.ra,this.J))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};ws.prototype.toJSON=void 0;Gf=class{},yS={Ka:!0};TS=ui(0),Qs={};Na=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.g=e}};Dg=[];ES=class{constructor(t,e,n,i){if(Dg.length){let s=Dg.pop();s.init(t,e,n,i),t=s}else t=new class{constructor(s,r,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,a,o)}init(s,r,a,{Y:o=!1,ea:c=!1}={}){this.Y=o,this.ea=c,s&&(s=bp(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(t,e,n,i);this.g=t,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:t=!1}={}){this.ha=t}},pu=[];Hf=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};Wf=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};Ep=is(),o1=is(),Cp=is(),Rp=is(),c1=is(),l1=is(),IS=is(),Pu=is(),h1=is(),u1=is();Fe=class{constructor(t,e){this.v=qx(t,e,void 0,2048)}toJSON(){return Xx(this)}j(){var t=uw,e=this.v,n=t.g,i=hi;if(eo&&i&&e[i]?.[n]!=null&&Ga(JM,3),e=t.g,Sg&&hi&&Sg===void 0&&(i=(n=this.v)[hi])&&(i=i.da))try{i(n,e,yS)}catch(s){Ax(s)}return t.h?t.m(this,t.h,t.g,t.l):t.m(this,t.g,t.defaultValue,t.l)}clone(){let t=this.v,e=0|t[Ne];return pp(this,t,e)?dp(this,t,!0):new this.constructor(io(t,e,!1))}};Fe.prototype[Ha]=Wa,Fe.prototype.toString=function(){return this.v.toString()};co=class{constructor(t,e,n){this.g=t,this.h=e,t=Ep,this.l=!!t&&n===t||!1}};PS=Lu((function(t,e,n,i,s){return t.h===2&&(zc(t,yp(e,i,n),s),!0)}),d1),LS=Lu((function(t,e,n,i,s){return t.h===2&&(zc(t,yp(e,i,n),s),!0)}),d1),Du=Symbol(),Uu=Symbol(),Xf=Symbol(),Fg=Symbol(),Og=Symbol();NS=ui(0);FS=Lu((function(t,e,n,i,s){if(t.h!==2)return!1;if(t=Bi(t=zc(t,kr([void 0,void 0],i),s)),s=to(i=0|e[Ne]),2&i)throw Error();let r=Ts(e,n,s);if(r instanceof ws)(2&r.J)!=0?(r=r.V(),r.push(t),pn(e,i,n,r,s)):r.Ma(t);else if(Array.isArray(r)){var a=0|r[Ne];8192&a||gn(r,a|=8192),2&a&&(r=Jx(r),pn(e,i,n,r,s)),r.push(t)}else pn(e,i,n,Ic([t]),s);return!0}),(function(t,e,n,i,s){if(e instanceof ws)e.forEach(((r,a)=>{mu(t,n,kr([a,r],i),s)}));else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&mu(t,n,kr(a,i),s)}Ic(e)}}));on=kn((function(t,e,n){return t.h===5&&(Mn(e,n,fu(t.g)),!0)}),y1,Pu),OS=ho(A1,(function(t,e,n){if((e=lo(es,e))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Ti(i,s,5),i=i.g,ap(r),wp(i))}}),Pu),Dp=ho(A1,(function(t,e,n){if((e=lo(es,e))!=null&&e.length){Ti(t,n,2),oo(t.g,4*e.length);for(let i=0;i<e.length;i++)n=t.g,ap(e[i]),wp(n)}}),Pu),BS=kn((function(t,e,n){return t.h===5&&(Mn(e,n,(t=fu(t.g))===0?void 0:t),!0)}),y1,Pu),sr=kn((function(t,e,n){return tp?(t.h!==0?t=!1:(Mn(e,n,Ya(t.g,Ox)),t=!0),t):t.h===0&&(Mn(e,n,Ya(t.g,op)),!0)}),v1,l1),Pf=kn((function(t,e,n){return tp?(t.h!==0?e=!1:(Mn(e,n,(t=Ya(t.g,Ox))===NS?void 0:t),e=!0),e):t.h===0&&(Mn(e,n,(t=Ya(t.g,op))===0?void 0:t),!0)}),v1,l1),kS=kn((function(t,e,n){return tp?(t.h!==0?t=!1:(Mn(e,n,Ya(t.g,oS)),t=!0),t):t.h===0&&(Mn(e,n,Ya(t.g,Vf)),!0)}),(function(t,e,n){if(e=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(cS(64,i));if(Bc(i)){if(s==="string")return s=qa(Number(i)),qr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Su(i),i=Pc(Xt,an))),i;if(s==="number")return(i=qa(i))>=0&&qr(i)||(Xa(i),i=Vf(Xt,an)),i}})(e),e!=null&&(typeof e=="string"&&Ug(e),e!=null))switch(Ti(t,n,0),typeof e){case"number":t=t.g,Xa(e),Ba(t,Xt,an);break;case"bigint":n=BigInt.asUintN(64,e),n=new Hf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Ba(t.g,n.h,n.g);break;default:n=Ug(e),Ba(t.g,n.h,n.g)}}),IS),bn=kn((function(t,e,n){return t.h===0&&(Mn(e,n,ir(t.g)),!0)}),b1,Rp),Vc=ho((function(t,e,n){return(t.h===0||t.h===2)&&(e=ao(e,0|e[Ne],n),t.h==2?Cu(t,ir,e):e.push(ir(t.g)),!0)}),(function(t,e,n){if((e=lo(no,e))!=null&&e.length){n=Tp(t,n);for(let i=0;i<e.length;i++)Ru(t.g,e[i]);Ap(t,n)}}),Rp),Oa=kn((function(t,e,n){return t.h===0&&(Mn(e,n,(t=ir(t.g))===0?void 0:t),!0)}),b1,Rp),Qt=kn((function(t,e,n){return t.h===0&&(Mn(e,n,Mp(t.g)),!0)}),M1,o1),Hr=kn((function(t,e,n){return t.h===0&&(Mn(e,n,(t=Mp(t.g))===!1?void 0:t),!0)}),M1,o1),Pn=ho((function(t,e,n){return t.h===2&&(t=Sp(t),ao(e,0|e[Ne],n).push(t),!0)}),(function(t,e,n){if((e=lo(Tn,e))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Iu(i,s,Tx(r))}}),Cp),nr=kn((function(t,e,n){return t.h===2&&(Mn(e,n,(t=Sp(t))===""?void 0:t),!0)}),S1,Cp),Dt=kn((function(t,e,n){return t.h===2&&(Mn(e,n,Sp(t)),!0)}),S1,Cp),vn=(function(t,e,n=Ep){return new co(t,e,n)})((function(t,e,n,i,s){return t.h===2&&(i=kr(void 0,i),ao(e,0|e[Ne],n).push(i),zc(t,i,s),!0)}),(function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)w1(t,e[r],n,i,s);1&(t=0|e[Ne])||gn(e,1|t)}})),Kt=Lu((function(t,e,n,i,s,r){if(t.h!==2)return!1;let a=0|e[Ne];return $x(e,a,r,n,to(a)),zc(t,e=yp(e,i,n),s),!0}),w1),E1=kn((function(t,e,n){return t.h===2&&(Mn(e,n,a1(t)),!0)}),T1,h1),zS=ho((function(t,e,n){return(t.h===0||t.h===2)&&(e=ao(e,0|e[Ne],n),t.h==2?Cu(t,Cs,e):e.push(Cs(t.g)),!0)}),(function(t,e,n){if((e=lo(kx,e))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Ti(i,s,0),oo(i.g,r))}}),c1),VS=kn((function(t,e,n){return t.h===0&&(Mn(e,n,(t=Cs(t.g))===0?void 0:t),!0)}),(function(t,e,n){(e=kx(e))!=null&&e!=null&&(Ti(t,n,0),oo(t.g,e))}),c1),pi=kn((function(t,e,n){return t.h===0&&(Mn(e,n,ir(t.g)),!0)}),(function(t,e,n){(e=no(e))!=null&&(e=parseInt(e,10),Ti(t,n,0),Ru(t.g,e))}),u1),qf=class{constructor(e,n){var i=mi;this.g=e,this.h=n,this.m=Mt,this.j=$e,this.defaultValue=void 0,this.l=i.Oa!=null?Fx:void 0}register(){vu(this)}};Bg=class extends Fe{constructor(t){super(t)}},kg=[0,nr,kn((function(t,e,n){return t.h===2&&(Mn(e,n,(t=a1(t))===Wr()?void 0:t),!0)}),(function(t,e,n){if(e!=null){if(e instanceof Fe){let i=e.Ra;return void(i?(e=i(e),e!=null&&Iu(t,n,bp(e,!0).buffer)):Ga(kf,3))}if(Array.isArray(e))return void Ga(kf,3)}T1(t,e,n)}),h1)],zg=globalThis.trustedTypes;C1=[0,bn,pi,Qt,-1,Vc,pi,-1,Qt],HS=class extends Fe{constructor(t){super(t)}},R1=[0,Qt,Dt,Qt,pi,-1,ho((function(t,e,n){return(t.h===0||t.h===2)&&(e=ao(e,0|e[Ne],n),t.h==2?Cu(t,AS,e):e.push(ir(t.g)),!0)}),(function(t,e,n){if((e=lo(no,e))!=null&&e.length){n=Tp(t,n);for(let i=0;i<e.length;i++)Ru(t.g,e[i]);Ap(t,n)}}),u1),Dt,-1,[0,Qt,-1],pi,Qt,-1],I1=[0,3,Qt,-1,2,[0,bn],[0,pi,Qt],[0,Dt,-1],[0]],P1=[0,Dt,-2],Gg=class extends Fe{constructor(t){super(t)}},L1=[0],D1=[0,bn,Qt,1,Qt,-4],mi=class extends Fe{constructor(t){super(t,2)}},mn={};mn[336783863]=[0,Dt,Qt,-1,bn,[0,[1,2,3,4,5,6,7,8,9],Kt,L1,Kt,R1,Kt,P1,Kt,D1,Kt,C1,Kt,[0,Dt,-2],Kt,[0,Dt,pi],Kt,I1,Kt,[0,pi,-1,Qt]],[0,Dt],Qt,[0,[1,3],[2,4],Kt,[0,Vc],-1,Kt,[0,Pn],-1,vn,[0,Dt,-1]],Dt];Hg=[0,Pf,-1,Hr,-3,Pf,Vc,nr,Oa,Pf,-1,Hr,Oa,Hr,-2,nr];$n=class extends Fe{constructor(t){super(t,500)}o(t){return $e(this,0,7,t)}},Ec=[-1,{}],Wg=[0,Dt,1,Ec],Xg=[0,Dt,Pn,Ec];gi=class extends Fe{constructor(t){super(t,500)}o(t){return $e(this,0,1001,t)}},U1=[-500,vn,[-500,nr,-1,Pn,-3,[-2,mn,Qt],vn,kg,Oa,-1,Wg,Xg,vn,[0,nr,Hr],nr,Hg,Oa,Pn,987,Pn],4,vn,[-500,Dt,-1,[-1,{}],998,Dt],vn,[-500,Dt,Pn,-1,[-2,{},Qt],997,Pn,-1],Oa,vn,[-500,Dt,Pn,Ec,998,Pn],Pn,Oa,Wg,Xg,vn,[0,nr,-1,Ec],Pn,-2,Hg,nr,-1,Hr,[0,Hr,VS],978,Ec,vn,kg];gi.prototype.g=Ou(U1);WS=ar(gi,U1),XS=class extends Fe{constructor(t){super(t)}},N1=class extends Fe{constructor(t){super(t)}g(){return As(this,XS,1)}},F1=[0,vn,[0,bn,on,Dt,-1]],Bu=ar(N1,F1),qS=class extends Fe{constructor(t){super(t)}},YS=class extends Fe{constructor(t){super(t)}},Df=class extends Fe{constructor(t){super(t)}l(){return Mt(this,qS,2)}g(){return As(this,YS,5)}},O1=ar(class extends Fe{constructor(t){super(t)}},[0,Pn,Vc,Dp,[0,pi,[0,bn,-3],[0,on,-3],[0,bn,-1,[0,vn,[0,bn,-2]]],vn,[0,on,-1,Dt,on]],Dt,-1,sr,vn,[0,bn,on],Pn,sr]),B1=class extends Fe{constructor(t){super(t)}},ka=ar(class extends Fe{constructor(t){super(t)}},[0,vn,[0,on,-4]]),k1=class extends Fe{constructor(t){super(t)}},Gc=ar(class extends Fe{constructor(t){super(t)}},[0,vn,[0,on,-4]]),ZS=class extends Fe{constructor(t){super(t)}},JS=[0,bn,-1,Dp,pi],z1=class extends Fe{constructor(t){super(t)}};z1.prototype.g=Ou([0,on,-4,sr]);$S=class extends Fe{constructor(t){super(t)}},KS=ar(class extends Fe{constructor(t){super(t)}},[0,vn,[0,1,bn,Dt,F1],sr]),qg=class extends Fe{constructor(t){super(t)}},jS=class extends Fe{constructor(t){super(t)}na(){let t=kt(this,1,void 0,void 0,Zx);return t??Wr()}},QS=class extends Fe{constructor(t){super(t)}},V1=[1,2],ew=ar(class extends Fe{constructor(t){super(t)}},[0,vn,[0,V1,Kt,[0,Dp],Kt,[0,E1],bn,Dt],sr]),Up=class extends Fe{constructor(t){super(t)}},G1=[0,Dt,bn,on,Pn,-1],Yg=class extends Fe{constructor(t){super(t)}},tw=[0,Qt,-1],Zg=class extends Fe{constructor(t){super(t)}},au=[1,2,3,4,5,6],gu=class extends Fe{constructor(t){super(t)}g(){return kt(this,1,void 0,void 0,Zx)!=null}l(){return Tn(kt(this,2))!=null}},Jt=class extends Fe{constructor(t){super(t)}g(){return Bx(kt(this,2))??!1}},H1=[0,E1,Dt,[0,bn,sr,-1],[0,kS,sr]],cn=[0,H1,Qt,[0,au,Kt,D1,Kt,R1,Kt,C1,Kt,L1,Kt,P1,Kt,I1],pi],ku=class extends Fe{constructor(t){super(t)}},Np=[0,cn,on,-1,bn],nw=rs(502141897,ku);mn[502141897]=Np;iw=ar(class extends Fe{constructor(t){super(t)}},[0,[0,pi,-1,OS,zS],JS]),W1=class extends Fe{constructor(t){super(t)}},X1=class extends Fe{constructor(t){super(t)}},Yf=[0,cn,on,[0,cn],Qt],sw=rs(508968150,X1);mn[508968150]=[0,cn,Np,Yf,on,[0,[0,H1]]],mn[508968149]=Yf;Fa=class extends Fe{constructor(t){super(t)}l(){return Mt(this,Up,2)}g(){Pt(this,2)}},q1=[0,cn,G1];mn[478825465]=q1;rw=class extends Fe{constructor(t){super(t)}},Y1=class extends Fe{constructor(t){super(t)}},Fp=class extends Fe{constructor(t){super(t)}},Op=class extends Fe{constructor(t){super(t)}},Z1=class extends Fe{constructor(t){super(t)}},Jg=[0,cn,[0,cn],q1,-1],J1=[0,cn,on,bn],Bp=[0,cn,on],$1=[0,cn,J1,Bp,on],aw=rs(479097054,Z1);mn[479097054]=[0,cn,$1,Jg],mn[463370452]=Jg,mn[464864288]=J1;ow=rs(462713202,Op);mn[462713202]=$1,mn[474472470]=Bp;cw=class extends Fe{constructor(t){super(t)}},K1=class extends Fe{constructor(t){super(t)}},j1=class extends Fe{constructor(t){super(t)}},Q1=class extends Fe{constructor(t){super(t)}},kp=[0,cn,on,-1,bn],Zf=[0,cn,on,Qt];Q1.prototype.g=Ou([0,cn,Bp,[0,cn],Np,Yf,kp,Zf]);e_=class extends Fe{constructor(t){super(t)}},lw=rs(456383383,e_);mn[456383383]=[0,cn,G1];t_=class extends Fe{constructor(t){super(t)}},hw=rs(476348187,t_);mn[476348187]=[0,cn,tw];n_=class extends Fe{constructor(t){super(t)}},$g=class extends Fe{constructor(t){super(t)}},i_=[0,pi,-1],uw=rs(458105876,class extends Fe{constructor(t){super(t)}g(){let t;var e=this.v;let n=0|e[Ne];return t=di(this,n),e=(function(i,s,r,a){var o=$g;!a&&so(i)&&(r=0|(s=i.v)[Ne]);var c=Ts(s,2);if(i=!1,c==null){if(a)return Ig();c=[]}else if(c.constructor===ws){if(!(2&c.J)||a)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Ne])):c=[];if(a){if(!c.length)return Ig();i||(i=!0,Fc(c))}else i&&(i=!1,Ic(c),c=Jx(c));return!i&&32&r&&Nc(c,32),r=pn(s,r,2,a=new ws(c,o,dS,void 0)),i||Zr(s,r),a})(this,e,n,t),!t&&$g&&(e.ra=!0),e}});mn[458105876]=[0,i_,FS,[!0,sr,[0,Dt,-1,Pn]],[0,Vc,Qt,pi]];zp=class extends Fe{constructor(t){super(t)}},s_=rs(458105758,zp);mn[458105758]=[0,cn,Dt,i_];Uf=class extends Fe{constructor(t){super(t)}},Kg=[0,BS,-1,Hr],dw=class extends Fe{constructor(t){super(t)}},r_=class extends Fe{constructor(t){super(t)}},Jf=[1,2];r_.prototype.g=Ou([0,Jf,Kt,Kg,Kt,[0,vn,Kg]]);a_=class extends Fe{constructor(t){super(t)}},fw=rs(443442058,a_);mn[443442058]=[0,cn,Dt,bn,on,Pn,-1,Qt,on],mn[514774813]=kp;o_=class extends Fe{constructor(t){super(t)}},pw=rs(516587230,o_);mn[516587230]=[0,cn,kp,Zf,on],mn[518928384]=Zf;gw=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Fr=class{};Fr.forVisionTasks=function(t){return vc("vision",t)},Fr.forTextTasks=function(t){return vc("text",t)},Fr.forGenAiExperimentalTasks=function(t){return vc("genai_experimental",t)},Fr.forGenAiTasks=function(t){return vc("genai",t)},Fr.forAudioTasks=function(t){return vc("audio",t)},Fr.isSimdSupported=function(){return h_()};xu=class{constructor(t){this.g=t,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(t,e=!0){if(e){let n=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Mt(this.baseOptions,gu,1)?.g()||Mt(this.baseOptions,gu,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=Mt(i.baseOptions,Zg,3);if(!r){var a=r=new Zg,o=new Gg;Ac(a,4,au,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new HS,Ac(s,2,au,a)):(s=r,a=new Gg,Ac(s,4,au,a))),$e(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Nf(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Nf(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let a of s)i.set(a,r),r+=a.length;return i})(n.modelAssetBuffer).then((i=>{Nf(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let t;if(this.g.ca((e=>{t=WS(e)})),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(t,e),this.B=void 0,ix(this)}finishProcessing(){this.g.finishProcessing(),ix(this)}close(){this.B=void 0,this.g.closeGraph()}};xu.prototype.close=xu.prototype.close;Kf=class{constructor(e,n,i,s){this.g=e,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};uo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let t=this.g;if(this.h=Bn(t.createProgram(),"Failed to create WebGL program"),this.X=sx(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=sx(this,this.H(),t.FRAGMENT_SHADER),t.linkProgram(this.h),!t.getProgramParameter(this.h,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.h)}`);this.O=t.getAttribLocation(this.h,"aVertex"),this.L=t.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let t=this.g;t.deleteProgram(this.h),t.deleteShader(this.X),t.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},_w=class extends uo{H(){return`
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
 `}D(){let t=this.g;t.activeTexture(t.TEXTURE1),this.C=rr(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.j=rr(this,t,t.NEAREST)}m(){super.m();let t=this.g;this.P=Bn(t.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Bn(t.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Bn(t.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let t=this.g;t.uniform1i(this.M,0),t.uniform1i(this.P,1),t.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},yw=class extends uo{H(){return`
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
 `}D(){let t=this.g;t.activeTexture(t.TEXTURE1),this.j=rr(this,t),t.activeTexture(t.TEXTURE2),this.C=rr(this,t)}m(){super.m();let t=this.g;this.M=Bn(t.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Bn(t.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Bn(t.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let t=this.g;t.uniform1i(this.I,0),t.uniform1i(this.M,1),t.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};rn=class{constructor(t,e,n,i,s,r,a){this.g=t,this.m=e,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--ax===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ss(this,0)}ka(){return!!Ss(this,1)}R(){return!!Ss(this,2)}ja(){return(e=Ss(t=this,0))||(e=jf(t),e=new Uint8Array(e.map((n=>Math.round(255*n)))),t.g.push(e)),e;var t,e}ia(){return jf(this)}N(){return f_(this)}clone(){let t=[];for(let e of this.g){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=$a(this),s=Wp(this);i.activeTexture(i.TEXTURE1),n=rr(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=p_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Hu(s,i,n),Hc(s,i,!1,(()=>{m_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Qf(this)})),Hp(s),Qf(this)}}t.push(n)}return new rn(t,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&$a(this).deleteTexture(Ss(this,2)),ax=-1}};rn.prototype.close=rn.prototype.close,rn.prototype.clone=rn.prototype.clone,rn.prototype.getAsWebGLTexture=rn.prototype.N,rn.prototype.getAsFloat32Array=rn.prototype.ia,rn.prototype.getAsUint8Array=rn.prototype.ja,rn.prototype.hasWebGLTexture=rn.prototype.R,rn.prototype.hasFloat32Array=rn.prototype.ka,rn.prototype.hasUint8Array=rn.prototype.Fa;ax=250,vw={color:"white",lineWidth:4,radius:6};Fn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.l=t,this.j=e):this.j=t}ya(t,e){if(t){var n=bc(this);e=Ff(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=Ms(e.fillColor,{index:s,from:r}),n.strokeStyle=Ms(e.color,{index:s,from:r}),n.lineWidth=Ms(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,Ms(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}xa(t,e,n){if(t&&e){var i=bc(this);n=Ff(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=Ms(n.color,{index:r,from:e,to:o}),i.lineWidth=Ms(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}ua(t,e){let n=bc(this);e=Ff(e),n.save(),n.beginPath(),n.lineWidth=Ms(e.lineWidth,{}),n.strokeStyle=Ms(e.color,{}),n.fillStyle=Ms(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}va(t,e,n=[0,0,0,255]){this.l?(function(i,s,r,a){let o=Uc(i);cx(i,s,(c=>{lx(i,c,r,a),(c=bc(i)).drawImage(o.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,t,n,e):lx(this,t.N(),n,e)}wa(t,e,n){this.l?(function(i,s,r,a){let o=Uc(i);cx(i,s,(c=>{hx(i,c,r,a),(c=bc(i)).drawImage(o.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,t,e,n):hx(this,t.N(),e,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Fn.prototype.close=Fn.prototype.close,Fn.prototype.drawConfidenceMask=Fn.prototype.wa,Fn.prototype.drawCategoryMask=Fn.prototype.va,Fn.prototype.drawBoundingBox=Fn.prototype.ua,Fn.prototype.drawConnectors=Fn.prototype.xa,Fn.prototype.drawLandmarks=Fn.prototype.ya,Fn.lerp=function(t,e,n,i,s){return ox(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},Fn.clamp=ox;yn=class{constructor(t,e,n,i,s,r,a){this.g=t,this.j=e,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.j||this.m)&&--dx===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Qi(this,0)}la(){return!!Qi(this,1)}R(){return!!Qi(this,2)}Ca(){return g_(this)}Ba(){var t=Qi(this,1);return t||(ou(this),cu(this),t=ux(this),wc(this),this.g.push(t),this.j=!0),t}N(){return ou(this)}clone(){let t=[];for(let e of this.g){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=Ka(this),s=Wu(this);i.activeTexture(i.TEXTURE1),n=rr(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Hu(s,i,n),Hc(s,i,!1,(()=>{cu(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),wc(this)})),Hp(s),wc(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);ou(this),cu(this),n=ux(this),wc(this)}t.push(n)}return new yn(t,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Qi(this,1).close(),this.m&&Ka(this).deleteTexture(Qi(this,2)),dx=-1}};yn.prototype.close=yn.prototype.close,yn.prototype.clone=yn.prototype.clone,yn.prototype.getAsWebGLTexture=yn.prototype.N,yn.prototype.getAsImageBitmap=yn.prototype.Ba,yn.prototype.getAsImageData=yn.prototype.Ca,yn.prototype.hasWebGLTexture=yn.prototype.R,yn.prototype.hasImageBitmap=yn.prototype.la,yn.prototype.hasImageData=yn.prototype.Ea;dx=250;bw=(function(t){return class extends t{Ja(){this.i._registerModelResourcesGraphService()}}})((fx=class{constructor(t,e){this.l=!0,this.i=t,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:u_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(t){let e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){let n=t.length,i=this.i._malloc(n);this.i.HEAPU8.set(t,i),e?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(t,e,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),ze(this,i||"input_audio",(r=>{ze(this,s=s||"audio_header",(a=>{this.i._configureAudio(r,a,t,e??0,n)}))}))}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.i._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.i.gpuOriginForWebTexturesIsBottomLeft=t}ca(t){ji(this,"__graph_config__",(e=>{t(e)})),ze(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(t){this.i.errorListener=t}attachEmptyPacketListener(t,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){let r=4*t.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(t,this.g/4),ze(this,i,(a=>{this.i._addAudioToInputStream(this.g,e,n,a,s)}))}addGpuBufferToStream(t,e,n){ze(this,e,(i=>{let[s,r]=tx(this,t,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(t,e,n){ze(this,e,(i=>{this.i._addBoolToInputStream(t,i,n)}))}addDoubleToStream(t,e,n){ze(this,e,(i=>{this.i._addDoubleToInputStream(t,i,n)}))}addFloatToStream(t,e,n){ze(this,e,(i=>{this.i._addFloatToInputStream(t,i,n)}))}addIntToStream(t,e,n){ze(this,e,(i=>{this.i._addIntToInputStream(t,i,n)}))}addUintToStream(t,e,n){ze(this,e,(i=>{this.i._addUintToInputStream(t,i,n)}))}addStringToStream(t,e,n){ze(this,e,(i=>{ze(this,t,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(t,e,n){ze(this,e,(i=>{nx(this,Object.keys(t),(s=>{nx(this,Object.values(t),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)}))}))}))}addProtoToStream(t,e,n,i){ze(this,n,(s=>{ze(this,e,(r=>{let a=this.i._malloc(t.length);this.i.HEAPU8.set(t,a),this.i._addProtoToInputStream(a,t.length,r,s,i),this.i._free(a)}))}))}addEmptyPacketToStream(t,e){ze(this,t,(n=>{this.i._addEmptyPacketToInputStream(n,e)}))}addBoolVectorToStream(t,e,n){ze(this,e,(i=>{let s=this.i._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(t,e,n){ze(this,e,(i=>{let s=this.i._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(t,e,n){ze(this,e,(i=>{let s=this.i._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(t,e,n){ze(this,e,(i=>{let s=this.i._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(t,e,n){ze(this,e,(i=>{let s=this.i._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(t,e,n){ze(this,e,(i=>{let s=this.i._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)ze(this,r,(a=>{this.i._addStringVectorEntry(s,a)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(t,e){ze(this,e,(n=>{this.i._addBoolToInputSidePacket(t,n)}))}addDoubleToInputSidePacket(t,e){ze(this,e,(n=>{this.i._addDoubleToInputSidePacket(t,n)}))}addFloatToInputSidePacket(t,e){ze(this,e,(n=>{this.i._addFloatToInputSidePacket(t,n)}))}addIntToInputSidePacket(t,e){ze(this,e,(n=>{this.i._addIntToInputSidePacket(t,n)}))}addUintToInputSidePacket(t,e){ze(this,e,(n=>{this.i._addUintToInputSidePacket(t,n)}))}addStringToInputSidePacket(t,e){ze(this,e,(n=>{ze(this,t,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(t,e,n){ze(this,n,(i=>{ze(this,e,(s=>{let r=this.i._malloc(t.length);this.i.HEAPU8.set(t,r),this.i._addProtoToInputSidePacket(r,t.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(t,e){ze(this,e,(n=>{let i=this.i._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(t,e){ze(this,e,(n=>{let i=this.i._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(t,e){ze(this,e,(n=>{let i=this.i._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(t,e){ze(this,e,(n=>{let i=this.i._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(t,e){ze(this,e,(n=>{let i=this.i._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(t,e){ze(this,e,(n=>{let i=this.i._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)ze(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(t,e){ji(this,t,e),ze(this,t,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(t,e){er(this,t,e),ze(this,t,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(t,e){ji(this,t,e),ze(this,t,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(t,e){er(this,t,e),ze(this,t,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(t,e){ji(this,t,e),ze(this,t,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(t,e){er(this,t,e),ze(this,t,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(t,e){ji(this,t,e),ze(this,t,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(t,e){er(this,t,e),ze(this,t,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(t,e){ji(this,t,e),ze(this,t,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(t,e){er(this,t,e),ze(this,t,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(t,e){ji(this,t,e),ze(this,t,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(t,e){er(this,t,e),ze(this,t,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(t,e,n){ji(this,t,e),ze(this,t,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(t,e,n){er(this,t,e),ze(this,t,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(t,e,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ji(this,t,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)})),ze(this,t,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends fx{get ga(){return this.i}pa(t,e,n){ze(this,e,(i=>{let[s,r]=tx(this,t,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(t,e){ji(this,t,e),ze(this,t,(n=>{this.ga._attachImageListener(n)}))}aa(t,e){er(this,t,e),ze(this,t,(n=>{this.ga._attachImageVectorListener(n)}))}})),zi=class extends bw{};Jn=class extends xu{constructor(t,e,n,i){super(t),this.g=t,this.X=e,this.U=n,this.oa=i,this.P=new uo}l(t,e=!0){if("runningMode"in t&&Pt(this.baseOptions,2,Lc(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e)}close(){this.P.close(),super.close()}};Jn.prototype.close=Jn.prototype.close;oi=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect_in",!1),this.j={detections:[]},$e(t=this.h=new ku,0,1,e=new Jt),He(this.h,2,.5),He(this.h,3,.3)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return"minDetectionConfidence"in t&&He(this.h,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&He(this.h,3,t.minSuppressionThreshold??.3),this.l(t)}F(t,e){return this.j={detections:[]},Vi(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},as(this,t,n,e),this.j}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect_in"),Et(t,"detections");let e=new mi;ss(e,nw,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect_in"),pt(n,"DETECTIONS:detections"),n.o(e),Ai(t,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=O1(r),this.j.detections.push(l_(i));Ee(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};oi.prototype.detectForVideo=oi.prototype.G,oi.prototype.detect=oi.prototype.F,oi.prototype.setOptions=oi.prototype.o,oi.createFromModelPath=async function(t,e){return xt(oi,t,{baseOptions:{modelAssetPath:e}})},oi.createFromModelBuffer=function(t,e){return xt(oi,t,{baseOptions:{modelAssetBuffer:e}})},oi.createFromOptions=function(t,e){return xt(oi,t,e)};Xp=ki([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),qp=ki([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Yp=ki([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),__=ki([474,475],[475,476],[476,477],[477,474]),Zp=ki([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Jp=ki([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),y_=ki([469,470],[470,471],[471,472],[472,469]),$p=ki([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),v_=[...Xp,...qp,...Yp,...Zp,...Jp,...$p],b_=ki([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Wt=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,$e(t=this.h=new X1,0,1,e=new Jt),this.A=new W1,$e(this.h,0,3,this.A),this.u=new ku,$e(this.h,0,2,this.u),Es(this.u,4,1),He(this.u,2,.5),He(this.A,2,.5),He(this.h,4,.5)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return"numFaces"in t&&Es(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&He(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.h,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&He(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,e){return px(this),Vi(this,t,e),this.j}G(t,e,n){return px(this),as(this,t,n,e),this.j}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect"),Et(t,"face_landmarks");let e=new mi;ss(e,sw,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),pt(n,"NORM_LANDMARKS:face_landmarks"),n.o(e),Ai(t,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Gc(r),this.j.faceLandmarks.push(zu(i));Ee(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Ee(this,i)})),this.outputFaceBlendshapes&&(Et(t,"blendshapes"),pt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Bu(r),this.j.faceBlendshapes.push(Vp(i.g()??[]));Ee(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Ee(this,i)}))),this.outputFacialTransformationMatrixes&&(Et(t,"face_geometry"),pt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Mt(i=iw(r),ZS,2))&&this.j.facialTransformationMatrixes.push({rows:wi(i,1)??0??0,columns:wi(i,2)??0??0,data:Br(i,3,es,Or()).slice()??[]});Ee(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Ee(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Wt.prototype.detectForVideo=Wt.prototype.G,Wt.prototype.detect=Wt.prototype.F,Wt.prototype.setOptions=Wt.prototype.o,Wt.createFromModelPath=function(t,e){return xt(Wt,t,{baseOptions:{modelAssetPath:e}})},Wt.createFromModelBuffer=function(t,e){return xt(Wt,t,{baseOptions:{modelAssetBuffer:e}})},Wt.createFromOptions=function(t,e){return xt(Wt,t,e)},Wt.FACE_LANDMARKS_LIPS=Xp,Wt.FACE_LANDMARKS_LEFT_EYE=qp,Wt.FACE_LANDMARKS_LEFT_EYEBROW=Yp,Wt.FACE_LANDMARKS_LEFT_IRIS=__,Wt.FACE_LANDMARKS_RIGHT_EYE=Zp,Wt.FACE_LANDMARKS_RIGHT_EYEBROW=Jp,Wt.FACE_LANDMARKS_RIGHT_IRIS=y_,Wt.FACE_LANDMARKS_FACE_OVAL=$p,Wt.FACE_LANDMARKS_CONTOURS=v_,Wt.FACE_LANDMARKS_TESSELATION=b_;Kp=ki([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Xn=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],$e(t=this.j=new Z1,0,1,e=new Jt),this.u=new Op,$e(this.j,0,2,this.u),this.D=new Fp,$e(this.u,0,3,this.D),this.A=new Y1,$e(this.u,0,2,this.A),this.h=new rw,$e(this.j,0,3,this.h),He(this.A,2,.5),He(this.u,4,.5),He(this.D,2,.5)}get baseOptions(){return Mt(this.j,Jt,1)}set baseOptions(t){$e(this.j,0,1,t)}o(t){if(Es(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&He(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.u,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&He(this.D,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Fa,n=e,i=$f(t.cannedGesturesClassifierOptions,Mt(this.h,Fa,3)?.l());$e(n,0,2,i),$e(this.h,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Mt(this.h,Fa,3)?.g();return t.customGesturesClassifierOptions?($e(n=e=new Fa,0,2,i=$f(t.customGesturesClassifierOptions,Mt(this.h,Fa,4)?.l())),$e(this.h,0,4,e)):t.customGesturesClassifierOptions===void 0&&Mt(this.h,Fa,4)?.g(),this.l(t)}Ha(t,e){return mx(this),Vi(this,t,e),gx(this)}Ia(t,e,n){return mx(this),as(this,t,n,e),gx(this)}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect"),Et(t,"hand_gestures"),Et(t,"hand_landmarks"),Et(t,"world_hand_landmarks"),Et(t,"handedness");let e=new mi;ss(e,aw,this.j);let n=new $n;fi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),pt(n,"HAND_GESTURES:hand_gestures"),pt(n,"LANDMARKS:hand_landmarks"),pt(n,"WORLD_LANDMARKS:world_hand_landmarks"),pt(n,"HANDEDNESS:handedness"),n.o(e),Ai(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Gc(r);let a=[];for(let o of As(i,k1,1))a.push({x:jt(o,1)??0,y:jt(o,2)??0,z:jt(o,3)??0,visibility:jt(o,4)??0});this.landmarks.push(a)}Ee(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ee(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=ka(r);let a=[];for(let o of As(i,B1,1))a.push({x:jt(o,1)??0,y:jt(o,2)??0,z:jt(o,3)??0,visibility:jt(o,4)??0});this.worldLandmarks.push(a)}Ee(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ee(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...xx(i,!1)),Ee(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Ee(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...xx(i)),Ee(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Xn.prototype.recognizeForVideo=Xn.prototype.Ia,Xn.prototype.recognize=Xn.prototype.Ha,Xn.prototype.setOptions=Xn.prototype.o,Xn.createFromModelPath=function(t,e){return xt(Xn,t,{baseOptions:{modelAssetPath:e}})},Xn.createFromModelBuffer=function(t,e){return xt(Xn,t,{baseOptions:{modelAssetBuffer:e}})},Xn.createFromOptions=function(t,e){return xt(Xn,t,e)},Xn.HAND_CONNECTIONS=Kp;qn=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],$e(t=this.h=new Op,0,1,e=new Jt),this.u=new Fp,$e(this.h,0,3,this.u),this.j=new Y1,$e(this.h,0,2,this.j),Es(this.j,3,1),He(this.j,2,.5),He(this.u,2,.5),He(this.h,4,.5)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return"numHands"in t&&Es(this.j,3,t.numHands??1),"minHandDetectionConfidence"in t&&He(this.j,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.h,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&He(this.u,2,t.minHandPresenceConfidence??.5),this.l(t)}F(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Vi(this,t,e),_x(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],as(this,t,n,e),_x(this)}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect"),Et(t,"hand_landmarks"),Et(t,"world_hand_landmarks"),Et(t,"handedness");let e=new mi;ss(e,ow,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),pt(n,"LANDMARKS:hand_landmarks"),pt(n,"WORLD_LANDMARKS:world_hand_landmarks"),pt(n,"HANDEDNESS:handedness"),n.o(e),Ai(t,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Gc(r),this.landmarks.push(zu(i));Ee(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ee(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=ka(r),this.worldLandmarks.push(Cc(i));Ee(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ee(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,a=r.push;let o=[];for(let c of i){i=Bu(c);let l=[];for(let h of i.g())l.push({score:jt(h,2)??0,index:wi(h,1)??0??-1,categoryName:Tn(kt(h,3))??""??"",displayName:Tn(kt(h,4))??""??""});o.push(l)}a.call(r,...o),Ee(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};qn.prototype.detectForVideo=qn.prototype.G,qn.prototype.detect=qn.prototype.F,qn.prototype.setOptions=qn.prototype.o,qn.createFromModelPath=function(t,e){return xt(qn,t,{baseOptions:{modelAssetPath:e}})},qn.createFromModelBuffer=function(t,e){return xt(qn,t,{baseOptions:{modelAssetBuffer:e}})},qn.createFromOptions=function(t,e){return xt(qn,t,e)},qn.HAND_CONNECTIONS=Kp;M_=ki([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Ot=class extends Jn{constructor(t,e){super(new zi(t,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,$e(t=this.j=new Q1,0,1,e=new Jt),this.I=new Fp,$e(this.j,0,2,this.I),this.W=new cw,$e(this.j,0,3,this.W),this.u=new ku,$e(this.j,0,4,this.u),this.O=new W1,$e(this.j,0,5,this.O),this.A=new K1,$e(this.j,0,6,this.A),this.M=new j1,$e(this.j,0,7,this.M),He(this.u,2,.5),He(this.u,3,.3),He(this.O,2,.5),He(this.A,2,.5),He(this.A,3,.3),He(this.M,2,.5),He(this.I,2,.5)}get baseOptions(){return Mt(this.j,Jt,1)}set baseOptions(t){$e(this.j,0,1,t)}o(t){return"minFaceDetectionConfidence"in t&&He(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&He(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&He(this.O,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&He(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&He(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&He(this.M,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&He(this.I,2,t.minHandLandmarksConfidence??.5),this.l(t)}F(t,e,n){let i=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:n,yx(this),Vi(this,t,i),vx(this)}G(t,e,n,i){let s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,yx(this),as(this,t,s,e),vx(this)}m(){var t=new gi;qt(t,"input_frames_image"),Et(t,"pose_landmarks"),Et(t,"pose_world_landmarks"),Et(t,"face_landmarks"),Et(t,"left_hand_landmarks"),Et(t,"left_hand_world_landmarks"),Et(t,"right_hand_landmarks"),Et(t,"right_hand_world_landmarks");let e=new mi,n=new Bg;fi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Pt(s,2,Au(r,0,Dc));else{if(!(typeof r=="string"||r instanceof ts||ip(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");tr(s,2,rp(r,!1),Wr())}})(n,this.j.g());let i=new $n;fi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),vp(i,8,Bg,n),zt(i,"IMAGE:input_frames_image"),pt(i,"POSE_LANDMARKS:pose_landmarks"),pt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),pt(i,"FACE_LANDMARKS:face_landmarks"),pt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),pt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),pt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),pt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(e),Ai(t,i),Vu(this,t),this.g.attachProtoListener("pose_landmarks",((s,r)=>{su(s,this.h.poseLandmarks),Ee(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Ee(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var a=this.h.poseWorldLandmarks;s=ka(s),a.push(Cc(s)),Ee(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Ee(this,s)})),this.outputPoseSegmentationMasks&&(pt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Ja(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[ja(this,s,!0,!this.D)],Ee(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Ee(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{su(s,this.h.faceLandmarks),Ee(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Ee(this,s)})),this.outputFaceBlendshapes&&(Et(t,"extra_blendshapes"),pt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Bu(s),a.push(Vp(s.g()??[]))),Ee(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Ee(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{su(s,this.h.leftHandLandmarks),Ee(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Ee(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var a=this.h.leftHandWorldLandmarks;s=ka(s),a.push(Cc(s)),Ee(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Ee(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{su(s,this.h.rightHandLandmarks),Ee(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Ee(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var a=this.h.rightHandWorldLandmarks;s=ka(s),a.push(Cc(s)),Ee(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Ee(this,s)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Ot.prototype.detectForVideo=Ot.prototype.G,Ot.prototype.detect=Ot.prototype.F,Ot.prototype.setOptions=Ot.prototype.o,Ot.createFromModelPath=function(t,e){return xt(Ot,t,{baseOptions:{modelAssetPath:e}})},Ot.createFromModelBuffer=function(t,e){return xt(Ot,t,{baseOptions:{modelAssetBuffer:e}})},Ot.createFromOptions=function(t,e){return xt(Ot,t,e)},Ot.HAND_CONNECTIONS=Kp,Ot.POSE_CONNECTIONS=M_,Ot.FACE_LANDMARKS_LIPS=Xp,Ot.FACE_LANDMARKS_LEFT_EYE=qp,Ot.FACE_LANDMARKS_LEFT_EYEBROW=Yp,Ot.FACE_LANDMARKS_LEFT_IRIS=__,Ot.FACE_LANDMARKS_RIGHT_EYE=Zp,Ot.FACE_LANDMARKS_RIGHT_EYEBROW=Jp,Ot.FACE_LANDMARKS_RIGHT_IRIS=y_,Ot.FACE_LANDMARKS_FACE_OVAL=$p,Ot.FACE_LANDMARKS_CONTOURS=v_,Ot.FACE_LANDMARKS_TESSELATION=b_;ci=class extends Jn{constructor(t,e){super(new zi(t,e),"input_image","norm_rect",!0),this.j={classifications:[]},$e(t=this.h=new e_,0,1,e=new Jt)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return $e(this.h,0,2,$f(t,Mt(this.h,Up,2))),this.l(t)}sa(t,e){return this.j={classifications:[]},Vi(this,t,e),this.j}ta(t,e,n){return this.j={classifications:[]},as(this,t,n,e),this.j}m(){var t=new gi;qt(t,"input_image"),qt(t,"norm_rect"),Et(t,"classifications");let e=new mi;ss(e,lw,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),zt(n,"IMAGE:input_image"),zt(n,"NORM_RECT:norm_rect"),pt(n,"CLASSIFICATIONS:classifications"),n.o(e),Ai(t,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=mw(KS(i)),Ee(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ci.prototype.classifyForVideo=ci.prototype.ta,ci.prototype.classify=ci.prototype.sa,ci.prototype.setOptions=ci.prototype.o,ci.createFromModelPath=function(t,e){return xt(ci,t,{baseOptions:{modelAssetPath:e}})},ci.createFromModelBuffer=function(t,e){return xt(ci,t,{baseOptions:{modelAssetBuffer:e}})},ci.createFromOptions=function(t,e){return xt(ci,t,e)};Yn=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect",!0),this.h=new t_,this.embeddings={embeddings:[]},$e(t=this.h,0,1,e=new Jt)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){var e=this.h,n=Mt(this.h,Yg,2);return n=n?n.clone():new Yg,t.l2Normalize!==void 0?Pt(n,1,Lc(t.l2Normalize)):"l2Normalize"in t&&Pt(n,1),t.quantize!==void 0?Pt(n,2,Lc(t.quantize)):"quantize"in t&&Pt(n,2),$e(e,0,2,n),this.l(t)}za(t,e){return Vi(this,t,e),this.embeddings}Aa(t,e,n){return as(this,t,n,e),this.embeddings}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect"),Et(t,"embeddings_out");let e=new mi;ss(e,hw,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),pt(n,"EMBEDDINGS:embeddings_out"),n.o(e),Ai(t,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=ew(i),this.embeddings=(function(r){return{embeddings:As(r,QS,1).map((a=>{let o={headIndex:wi(a,3)??0??-1,headName:Tn(kt(a,4))??""??""};var c=a.v;return Kx(c,0|c[Ne],qg,If(a,1))!==void 0?(a=Br(a=Mt(a,qg,If(a,1),void 0),1,es,Or()),o.floatEmbedding=a.slice()):(c=new Uint8Array(0),o.quantizedEmbedding=Mt(a,jS,If(a,2),void 0)?.na()?.h()??c),o})),timestampMs:c_(e1(r))}})(i),Ee(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Yn.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=Qg(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=Qg(jg(t.quantizedEmbedding),jg(e.quantizedEmbedding))}return t},Yn.prototype.embedForVideo=Yn.prototype.Aa,Yn.prototype.embed=Yn.prototype.za,Yn.prototype.setOptions=Yn.prototype.o,Yn.createFromModelPath=function(t,e){return xt(Yn,t,{baseOptions:{modelAssetPath:e}})},Yn.createFromModelBuffer=function(t,e){return xt(Yn,t,{baseOptions:{modelAssetBuffer:e}})},Yn.createFromOptions=function(t,e){return xt(Yn,t,e)};_u=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};_u.prototype.close=_u.prototype.close;On=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new zp,this.A=new n_,$e(this.h,0,3,this.A),$e(t=this.h,0,1,e=new Jt)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Pt(this.h,2,kc(t.displayNamesLocale)):"displayNamesLocale"in t&&Pt(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}L(){Mw(this)}segment(t,e,n){let i=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:n,bx(this),Vi(this,t,i),Mx(this)}La(t,e,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,bx(this),as(this,t,s,e),Mx(this)}Da(){return this.u}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect");let e=new mi;ss(e,s_,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),n.o(e),Ai(t,n),Vu(this,t),this.outputConfidenceMasks&&(Et(t,"confidence_masks"),pt(n,"CONFIDENCE_MASKS:confidence_masks"),Ja(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ja(this,r,!0,!this.j))),Ee(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ee(this,i)}))),this.outputCategoryMask&&(Et(t,"category_mask"),pt(n,"CATEGORY_MASK:category_mask"),Ja(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ja(this,i,!1,!this.j),Ee(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ee(this,i)}))),Et(t,"quality_scores"),pt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ee(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};On.prototype.getLabels=On.prototype.Da,On.prototype.segmentForVideo=On.prototype.La,On.prototype.segment=On.prototype.segment,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(t,e){return xt(On,t,{baseOptions:{modelAssetPath:e}})},On.createFromModelBuffer=function(t,e){return xt(On,t,{baseOptions:{modelAssetBuffer:e}})},On.createFromOptions=function(t,e){return xt(On,t,e)};yu=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};yu.prototype.close=yu.prototype.close;Oi=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new zp,this.u=new n_,$e(this.h,0,3,this.u),$e(t=this.h,0,1,e=new Jt)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,i){let s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new r_,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var r=new Uf;tr(r,3,Lc(!0),!1),tr(r,1,Sc(e.keypoint.x),0),tr(r,2,Sc(e.keypoint.y),0),Ac(i,1,Jf,r)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new dw;for(r of e.scribble)tr(e=new Uf,3,Lc(!0),!1),tr(e,1,Sc(r.x),0),tr(e,2,Sc(r.y),0),vp(o,1,Uf,e);Ac(i,2,Jf,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Vi(this,t,s);e:{try{let o=new yu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break e}this.j(o)}finally{Gu(this)}a=void 0}return a}m(){var t=new gi;qt(t,"image_in"),qt(t,"roi_in"),qt(t,"norm_rect_in");let e=new mi;ss(e,s_,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),zt(n,"IMAGE:image_in"),zt(n,"ROI:roi_in"),zt(n,"NORM_RECT:norm_rect_in"),n.o(e),Ai(t,n),Vu(this,t),this.outputConfidenceMasks&&(Et(t,"confidence_masks"),pt(n,"CONFIDENCE_MASKS:confidence_masks"),Ja(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ja(this,r,!0,!this.j))),Ee(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ee(this,i)}))),this.outputCategoryMask&&(Et(t,"category_mask"),pt(n,"CATEGORY_MASK:category_mask"),Ja(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ja(this,i,!1,!this.j),Ee(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ee(this,i)}))),Et(t,"quality_scores"),pt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ee(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Oi.prototype.segment=Oi.prototype.segment,Oi.prototype.setOptions=Oi.prototype.o,Oi.createFromModelPath=function(t,e){return xt(Oi,t,{baseOptions:{modelAssetPath:e}})},Oi.createFromModelBuffer=function(t,e){return xt(Oi,t,{baseOptions:{modelAssetBuffer:e}})},Oi.createFromOptions=function(t,e){return xt(Oi,t,e)};li=class extends Jn{constructor(t,e){super(new zi(t,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},$e(t=this.h=new a_,0,1,e=new Jt)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Pt(this.h,2,kc(t.displayNamesLocale)):"displayNamesLocale"in t&&Pt(this.h,2),t.maxResults!==void 0?Es(this.h,3,t.maxResults):"maxResults"in t&&Pt(this.h,3),t.scoreThreshold!==void 0?He(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&Pt(this.h,4),t.categoryAllowlist!==void 0?du(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&Pt(this.h,5),t.categoryDenylist!==void 0?du(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&Pt(this.h,6),this.l(t)}F(t,e){return this.j={detections:[]},Vi(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},as(this,t,n,e),this.j}m(){var t=new gi;qt(t,"input_frame_gpu"),qt(t,"norm_rect"),Et(t,"detections");let e=new mi;ss(e,fw,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),zt(n,"IMAGE:input_frame_gpu"),zt(n,"NORM_RECT:norm_rect"),pt(n,"DETECTIONS:detections"),n.o(e),Ai(t,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=O1(r),this.j.detections.push(l_(i));Ee(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ee(this,i)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};li.prototype.detectForVideo=li.prototype.G,li.prototype.detect=li.prototype.F,li.prototype.setOptions=li.prototype.o,li.createFromModelPath=async function(t,e){return xt(li,t,{baseOptions:{modelAssetPath:e}})},li.createFromModelBuffer=function(t,e){return xt(li,t,{baseOptions:{modelAssetBuffer:e}})},li.createFromOptions=function(t,e){return xt(li,t,e)};ep=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((t=>{t.close()}))}};ep.prototype.close=ep.prototype.close;Zn=class extends Jn{constructor(t,e){super(new zi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,$e(t=this.h=new o_,0,1,e=new Jt),this.A=new j1,$e(this.h,0,3,this.A),this.j=new K1,$e(this.h,0,2,this.j),Es(this.j,4,1),He(this.j,2,.5),He(this.A,2,.5),He(this.h,4,.5)}get baseOptions(){return Mt(this.h,Jt,1)}set baseOptions(t){$e(this.h,0,1,t)}o(t){return"numPoses"in t&&Es(this.j,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&He(this.j,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.h,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&He(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}F(t,e,n){let i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,Sx(this),Vi(this,t,i),wx(this)}G(t,e,n,i){let s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Sx(this),as(this,t,s,e),wx(this)}m(){var t=new gi;qt(t,"image_in"),qt(t,"norm_rect"),Et(t,"normalized_landmarks"),Et(t,"world_landmarks"),Et(t,"segmentation_masks");let e=new mi;ss(e,pw,this.h);let n=new $n;fi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),pt(n,"NORM_LANDMARKS:normalized_landmarks"),pt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(e),Ai(t,n),Vu(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Gc(r),this.landmarks.push(zu(i));Ee(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Ee(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=ka(r),this.worldLandmarks.push(Cc(i));Ee(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Ee(this,i)})),this.outputSegmentationMasks&&(pt(n,"SEGMENTATION_MASK:segmentation_masks"),Ja(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>ja(this,r,!0,!this.u))),Ee(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Ee(this,i)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Zn.prototype.detectForVideo=Zn.prototype.G,Zn.prototype.detect=Zn.prototype.F,Zn.prototype.setOptions=Zn.prototype.o,Zn.createFromModelPath=function(t,e){return xt(Zn,t,{baseOptions:{modelAssetPath:e}})},Zn.createFromModelBuffer=function(t,e){return xt(Zn,t,{baseOptions:{modelAssetBuffer:e}})},Zn.createFromOptions=function(t,e){return xt(Zn,t,e)},Zn.POSE_CONNECTIONS=M_});var U0=0,Fd=1,N0=2;var Od=1,F0=2,Zi=3,Li=0,Un=1,ri=2,Ji=0,xr=1,Er=2,Bd=3,kd=4,O0=5,Vs=100,B0=101,k0=102,z0=103,V0=104,G0=200,H0=201,W0=202,X0=203,Sl=204,wl=205,q0=206,Y0=207,Z0=208,J0=209,$0=210,K0=211,j0=212,Q0=213,em=214,eh=0,th=1,nh=2,_r=3,ih=4,sh=5,rh=6,ah=7,zd=0,tm=1,nm=2,_s=0,im=1,sm=2,rm=3,oh=4,am=5,om=6,cm=7;var Vd=300,Cr=301,Rr=302,ch=303,lh=304,rc=306,Tl=1e3,Wi=1001,Al=1002,Vn=1003,lm=1004;var ac=1005;var ei=1006,hh=1007;var Zs=1008;var Ni=1009,Gd=1010,Hd=1011,Ca=1012,uh=1013,Js=1014,Fi=1015,ys=1016,dh=1017,fh=1018,Ra=1020,Wd=35902,Xd=35899,qd=1021,Yd=1022,Mi=1023,fa=1026,Ia=1027,ph=1028,mh=1029,gh=1030,xh=1031;var _h=1033,oc=33776,cc=33777,lc=33778,hc=33779,yh=35840,vh=35841,bh=35842,Mh=35843,Sh=36196,wh=37492,Th=37496,Ah=37808,Eh=37809,Ch=37810,Rh=37811,Ih=37812,Ph=37813,Lh=37814,Dh=37815,Uh=37816,Nh=37817,Fh=37818,Oh=37819,Bh=37820,kh=37821,zh=36492,Vh=36494,Gh=36495,Hh=36283,Wh=36284,Xh=36285,qh=36286;var Ao=2300,El=2301,Ml=2302,Sd=2400,wd=2401,Td=2402;var hm=3200,um=3201;var Zd=0,dm=1,vs="",wn="srgb",yr="srgb-linear",Eo="linear",Rt="srgb";var mr=7680;var Ad=519,fm=512,pm=513,mm=514,Jd=515,gm=516,xm=517,_m=518,ym=519,Ed=35044,$d=35048;var Kd="300 es",Pi=2e3,Co=2001;function jd(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ro(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function vm(){let t=Ro("canvas");return t.style.display="block",t}var n0={},pa=null;function Qd(...t){let e="THREE."+t.shift();pa?pa("log",e,...t):console.log(e,...t)}function Qe(...t){let e="THREE."+t.shift();pa?pa("warn",e,...t):console.warn(e,...t)}function ct(...t){let e="THREE."+t.shift();pa?pa("error",e,...t):console.error(e,...t)}function ma(...t){let e=t.join(" ");e in n0||(n0[e]=!0,Qe(...t))}function bm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ms=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zu=Math.PI/180,Cl=180/Math.PI;function Pa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[t&255]+En[t>>8&255]+En[t>>16&255]+En[t>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[n&63|128]+En[n>>8&255]+"-"+En[n>>16&255]+En[n>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function z_(t,e){return(t%e+e)%e}function Ju(t,e,n){return(1-n)*t+n*e}function po(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function zn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var me=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gs=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o<=0){e[n+0]=c,e[n+1]=l,e[n+2]=h,e[n+3]=u;return}if(o>=1){e[n+0]=d,e[n+1]=f,e[n+2]=g,e[n+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let A=Math.acos(m),M=Math.sin(A);p=Math.sin(p*A)/M,o=Math.sin(o*A)/M,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+x*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+x*o;let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[n]=c,e[n+1]=l,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[n]=o*g+h*u+c*f-l*d,e[n+1]=c*g+h*d+l*u-o*f,e[n+2]=l*g+h*f+o*d-c*u,e[n+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-n;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,n=Math.sin(n*l)/h,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(i0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(i0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,c=n.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new D,i0=new gs,nt=class t{constructor(e,n,i,s,r,a,o,c,l){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,c,l)}set(e,n,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],A=s[1],M=s[4],w=s[7],v=s[2],y=s[5],E=s[8];return r[0]=a*x+o*A+c*v,r[3]=a*m+o*M+c*y,r[6]=a*p+o*w+c*E,r[1]=l*x+h*A+u*v,r[4]=l*m+h*M+u*y,r[7]=l*p+h*w+u*E,r[2]=d*x+f*A+g*v,r[5]=d*m+f*M+g*y,r[8]=d*p+f*w+g*E,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return n*a*h-n*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=n*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*n-s*c)*x,e[5]=(s*r-o*n)*x,e[6]=f*x,e[7]=(i*c-l*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Ku.makeScale(e,n)),this}rotate(e){return this.premultiply(Ku.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ku.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ku=new nt,s0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V_(){let t={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=da(s.r),s.g=da(s.g),s.b=da(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ma("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ma("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[yr]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}var mt=V_();function ps(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function da(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Qr,Rl=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=Ro("canvas")),Qr.width=e.width,Qr.height=e.height;let s=Qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Ro("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ps(n[i]/255)*255):n[i]=ps(n[i]);return{data:n,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G_=0,ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Pa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ju(s[a].image)):r.push(ju(s[a]))}else r=ju(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function ju(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Rl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var H_=0,Qu=new D,Dn=class t extends ms{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Wi,s=Wi,r=ei,a=Zs,o=Mi,c=Ni,l=t.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Pa(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Qe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tl:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tl:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Vd;Dn.DEFAULT_ANISOTROPY=1;var vt=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(l+1)/2,w=(f+1)/2,v=(p+1)/2,y=(h+d)/4,E=(u+x)/4,I=(g+m)/4;return M>w&&M>v?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=E/i):w>v?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=I/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=E/r,s=I/r),this.set(i,s,r,n),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends ms{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new vt(0,0,e,n),this.scissorTest=!1,this.viewport=new vt(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new Dn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new ga(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Il{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Io=class extends Dn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Dn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(e=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$c.copy(i.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),Kc.subVectors(this.max,mo),ea.subVectors(e.a,mo),ta.subVectors(e.b,mo),na.subVectors(e.c,mo),Us.subVectors(ta,ea),Ns.subVectors(na,ta),ur.subVectors(ea,na);let n=[0,-Us.z,Us.y,0,-Ns.z,Ns.y,0,-ur.z,ur.y,Us.z,0,-Us.x,Ns.z,0,-Ns.x,ur.z,0,-ur.x,-Us.y,Us.x,0,-Ns.y,Ns.x,0,-ur.y,ur.x,0];return!ed(n,ea,ta,na,Kc)||(n=[1,0,0,0,1,0,0,0,1],!ed(n,ea,ta,na,Kc))?!1:(jc.crossVectors(Us,Ns),n=[jc.x,jc.y,jc.z],ed(n,ea,ta,na,Kc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new D,new D,new D,new D,new D,new D,new D,new D],Ci=new D,$c=new Xi,ea=new D,ta=new D,na=new D,Us=new D,Ns=new D,ur=new D,mo=new D,Kc=new D,jc=new D,dr=new D;function ed(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){dr.fromArray(t,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),c=e.dot(dr),l=n.dot(dr),h=i.dot(dr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var W_=new Xi,go=new D,td=new D,vi=class{constructor(e=new D,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):W_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let n=go.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(td)),this.expandByPoint(go.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hs=new D,nd=new D,Qc=new D,Fs=new D,id=new D,el=new D,sd=new D,vr=class{constructor(e=new D,n=new D(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=hs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,n),hs.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){nd.copy(e).add(n).multiplyScalar(.5),Qc.copy(n).sub(e).normalize(),Fs.copy(this.origin).sub(nd);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Qc),o=Fs.dot(this.direction),c=-Fs.dot(Qc),l=Fs.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nd).addScaledVector(Qc,d),f}intersectSphere(e,n){hs.subVectors(e.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,n,i,s,r){id.subVectors(n,e),el.subVectors(i,e),sd.crossVectors(id,el);let a=this.direction.dot(sd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fs.subVectors(this.origin,e);let c=o*this.direction.dot(el.crossVectors(Fs,el));if(c<0)return null;let l=o*this.direction.dot(id.cross(Fs));if(l<0||c+l>a)return null;let h=-o*Fs.dot(sd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class t{constructor(e,n,i,s,r,a,o,c,l,h,u,d,f,g,x,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,c,l,h,u,d,f,g,x,m)}set(e,n,i,s,r,a,o,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/ia.setFromMatrixColumn(e,0).length(),r=1/ia.setFromMatrixColumn(e,1).length(),a=1/ia.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=f+g*l,n[5]=d-x*l,n[9]=-o*c,n[2]=x-d*l,n[6]=g+f*l,n[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;n[0]=d+x*o,n[4]=g*o-f,n[8]=a*l,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-g,n[6]=x+d*o,n[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;n[0]=d-x*o,n[4]=-a*u,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*h,n[9]=x-d*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;n[0]=c*h,n[4]=g*l-f,n[8]=d*l+x,n[1]=c*u,n[5]=x*l+d,n[9]=f*l-g,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;n[0]=c*h,n[4]=x-d*u,n[8]=g*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-l*h,n[6]=f*u+g,n[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+x,n[5]=a*h,n[9]=f*u-g,n[2]=g*u-f,n[6]=o*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X_,e,q_)}lookAt(e,n,i){let s=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Os.crossVectors(i,jn),Os.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Os.crossVectors(i,jn)),Os.normalize(),tl.crossVectors(jn,Os),s[0]=Os.x,s[4]=tl.x,s[8]=jn.x,s[1]=Os.y,s[5]=tl.y,s[9]=jn.y,s[2]=Os.z,s[6]=tl.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],A=i[3],M=i[7],w=i[11],v=i[15],y=s[0],E=s[4],I=s[8],S=s[12],_=s[1],P=s[5],N=s[9],G=s[13],L=s[2],O=s[6],k=s[10],$=s[14],H=s[3],ie=s[7],le=s[11],Ce=s[15];return r[0]=a*y+o*_+c*L+l*H,r[4]=a*E+o*P+c*O+l*ie,r[8]=a*I+o*N+c*k+l*le,r[12]=a*S+o*G+c*$+l*Ce,r[1]=h*y+u*_+d*L+f*H,r[5]=h*E+u*P+d*O+f*ie,r[9]=h*I+u*N+d*k+f*le,r[13]=h*S+u*G+d*$+f*Ce,r[2]=g*y+x*_+m*L+p*H,r[6]=g*E+x*P+m*O+p*ie,r[10]=g*I+x*N+m*k+p*le,r[14]=g*S+x*G+m*$+p*Ce,r[3]=A*y+M*_+w*L+v*H,r[7]=A*E+M*P+w*O+v*ie,r[11]=A*I+M*N+w*k+v*le,r[15]=A*S+M*G+w*$+v*Ce,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+x*(+n*c*f-n*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+n*l*u-n*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-n*c*u+n*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],A=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,M=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,w=h*x*l-g*u*l+g*o*f-a*x*f-h*o*p+a*u*p,v=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,y=n*A+i*M+s*w+r*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/y;return e[0]=A*E,e[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*E,e[2]=(o*m*r-x*c*r+x*s*l-i*m*l-o*s*p+i*c*p)*E,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*E,e[4]=M*E,e[5]=(h*m*r-g*d*r+g*s*f-n*m*f-h*s*p+n*d*p)*E,e[6]=(g*c*r-a*m*r-g*s*l+n*m*l+a*s*p-n*c*p)*E,e[7]=(a*d*r-h*c*r+h*s*l-n*d*l-a*s*f+n*c*f)*E,e[8]=w*E,e[9]=(g*u*r-h*x*r-g*i*f+n*x*f+h*i*p-n*u*p)*E,e[10]=(a*x*r-g*o*r+g*i*l-n*x*l-a*i*p+n*o*p)*E,e[11]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*f-n*o*f)*E,e[12]=v*E,e[13]=(h*x*s-g*u*s+g*i*d-n*x*d-h*i*m+n*u*m)*E,e[14]=(g*o*s-a*x*s-g*i*c+n*x*c+a*i*m-n*o*m)*E,e[15]=(a*u*s-h*o*s+h*i*c-n*u*c-a*i*d+n*o*d)*E,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,c=n._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,A=c*l,M=c*h,w=c*u,v=i.x,y=i.y,E=i.z;return s[0]=(1-(x+p))*v,s[1]=(f+w)*v,s[2]=(g-M)*v,s[3]=0,s[4]=(f-w)*y,s[5]=(1-(d+p))*y,s[6]=(m+A)*y,s[7]=0,s[8]=(g+M)*E,s[9]=(m-A)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=ia.set(s[0],s[1],s[2]).length(),a=ia.set(s[4],s[5],s[6]).length(),o=ia.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ri.copy(this);let l=1/r,h=1/a,u=1/o;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,n.setFromRotationMatrix(Ri),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Pi,c=!1){let l=this.elements,h=2*r/(n-e),u=2*r/(i-s),d=(n+e)/(n-e),f=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Pi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Co)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Pi,c=!1){let l=this.elements,h=2/(n-e),u=2/(i-s),d=-(n+e)/(n-e),f=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Pi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Co)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ia=new D,Ri=new bt,X_=new D(0,0,0),q_=new D(1,1,1),Os=new D,tl=new D,jn=new D,a0=new bt,o0=new gs,Di=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return o0.setFromEuler(this),this.setFromQuaternion(o0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y_=0,c0=new D,sa=new gs,us=new bt,nl=new D,xo=new D,Z_=new D,J_=new gs,l0=new D(1,0,0),h0=new D(0,1,0),u0=new D(0,0,1),d0={type:"added"},$_={type:"removed"},ra={type:"childadded",child:null},rd={type:"childremoved",child:null},sn=class t extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new D,n=new Di,i=new gs,s=new D(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new nt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return sa.setFromAxisAngle(e,n),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,n){return sa.setFromAxisAngle(e,n),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,n){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?nl.copy(e):nl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(xo,nl,this.up):us.lookAt(nl,xo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),sa.setFromRotationMatrix(us),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),ra.child=e,this.dispatchEvent(ra),ra.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent($_),rd.child=e,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Z_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,J_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(n){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new D(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new D,ds=new D,ad=new D,fs=new D,aa=new D,oa=new D,f0=new D,od=new D,cd=new D,ld=new D,hd=new vt,ud=new vt,dd=new vt,zs=class t{constructor(e=new D,n=new D,i=new D){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Ii.subVectors(e,n),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Ii.subVectors(s,n),ds.subVectors(i,n),ad.subVectors(e,n);let a=Ii.dot(Ii),o=Ii.dot(ds),c=Ii.dot(ad),l=ds.dot(ds),h=ds.dot(ad),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,n,i,s,r,a,o,c){return this.getBarycoord(e,n,i,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(a,fs.y),c.addScaledVector(o,fs.z),c)}static getInterpolatedAttribute(e,n,i,s,r,a){return hd.setScalar(0),ud.setScalar(0),dd.setScalar(0),hd.fromBufferAttribute(e,n),ud.fromBufferAttribute(e,i),dd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hd,r.x),a.addScaledVector(ud,r.y),a.addScaledVector(dd,r.z),a}static isFrontFacing(e,n,i,s){return Ii.subVectors(i,n),ds.subVectors(e,n),Ii.cross(ds).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ii.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;aa.subVectors(s,i),oa.subVectors(r,i),od.subVectors(e,i);let c=aa.dot(od),l=oa.dot(od);if(c<=0&&l<=0)return n.copy(i);cd.subVectors(e,s);let h=aa.dot(cd),u=oa.dot(cd);if(h>=0&&u<=h)return n.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),n.copy(i).addScaledVector(aa,a);ld.subVectors(e,r);let f=aa.dot(ld),g=oa.dot(ld);if(g>=0&&f<=g)return n.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),n.copy(i).addScaledVector(oa,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return f0.subVectors(r,s),o=(u-h)/(u-h+(f-g)),n.copy(s).addScaledVector(f0,o);let p=1/(m+x+d);return a=x*p,o=d*p,n.copy(i).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},il={h:0,s:0,l:0};function fd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ge=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=mt.workingColorSpace){return this.r=e,this.g=n,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=mt.workingColorSpace){if(e=z_(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=fd(a,r,e+1/3),this.g=fd(a,r,e),this.b=fd(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){let i=Mm[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return mt.workingToColorSpace(Cn.copy(this),e),Math.round(lt(Cn.r*255,0,255))*65536+Math.round(lt(Cn.g*255,0,255))*256+Math.round(lt(Cn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=mt.workingColorSpace){mt.workingToColorSpace(Cn.copy(this),n);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,n=mt.workingColorSpace){return mt.workingToColorSpace(Cn.copy(this),n),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=wn){mt.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,i=Cn.g,s=Cn.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+n,Bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Bs),e.getHSL(il);let i=Ju(Bs.h,il.h,n),s=Ju(Bs.s,il.s,n),r=Ju(Bs.l,il.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ge;Ge.NAMES=Mm;var K_=0,qi=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=xr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Qe(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==wl&&(i.blendDst=this.blendDst),this.blendEquation!==Vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ad&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new D,sl=new me,j_=0,un=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j_++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Ed,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)sl.fromBufferAttribute(this,n),sl.applyMatrix3(e),this.setXY(n,sl.x,sl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=po(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=zn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=po(n,this.array)),n}setX(e,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=po(n,this.array)),n}setY(e,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=po(n,this.array)),n}setZ(e,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=po(n,this.array)),n}setW(e,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=zn(n,this.array),i=zn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=zn(n,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=zn(n,this.array),i=zn(i,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ed&&(e.usage=this.usage),e}};var Po=class extends un{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Lo=class extends un{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var st=class extends un{constructor(e,n,i){super(new Float32Array(e),n,i)}},Q_=0,_i=new bt,pd=new sn,ca=new D,Qn=new Xi,_o=new Xi,_n=new D,At=class t extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?Lo:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,n,i){return _i.makeTranslation(e,n,i),this.applyMatrix4(_i),this}scale(e,n,i){return _i.makeScale(e,n,i),this.applyMatrix4(_i),this}lookAt(e){return pd.lookAt(e),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Qn.min,_o.min),Qn.expandByPoint(_n),_n.addVectors(Qn.max,_o.max),Qn.expandByPoint(_n)):(Qn.expandByPoint(_o.min),Qn.expandByPoint(_o.max))}Qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_n));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)_n.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(e,l),_n.add(ca)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<i.count;I++)o[I]=new D,c[I]=new D;let l=new D,h=new D,u=new D,d=new me,f=new me,g=new me,x=new D,m=new D;function p(I,S,_){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(x),o[S].add(x),o[_].add(x),c[I].add(m),c[S].add(m),c[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,S=A.length;I<S;++I){let _=A[I],P=_.start,N=_.count;for(let G=P,L=P+N;G<L;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let M=new D,w=new D,v=new D,y=new D;function E(I){v.fromBufferAttribute(s,I),y.copy(v);let S=o[I];M.copy(S),M.sub(v.multiplyScalar(v.dot(S))).normalize(),w.crossVectors(y,S);let P=w.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,S=A.length;I<S;++I){let _=A[I],P=_.start,N=_.count;for(let G=P,L=P+N;G<L;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)_n.fromBufferAttribute(e,n),_n.normalize(),e.setXYZ(n,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new un(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);n.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},p0=new bt,fr=new vr,rl=new vi,m0=new D,al=new D,ol=new D,cl=new D,md=new D,ll=new D,g0=new D,hl=new D,ht=class extends sn{constructor(e=new At,n=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ll.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(md.fromBufferAttribute(u,e),a?ll.addScaledVector(md,h):ll.addScaledVector(md.sub(n),h))}n.add(ll)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(rl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(rl,m0)===null||fr.origin.distanceToSquared(m0)>(e.far-e.near)**2))&&(p0.copy(r).invert(),fr.copy(e.ray).applyMatrix4(p0),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,fr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=A,v=M;w<v;w+=3){let y=o.getX(w),E=o.getX(w+1),I=o.getX(w+2);s=ul(this,p,e,i,l,h,u,y,E,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=o.getX(m),M=o.getX(m+1),w=o.getX(m+2);s=ul(this,a,e,i,l,h,u,A,M,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=A,v=M;w<v;w+=3){let y=w,E=w+1,I=w+2;s=ul(this,p,e,i,l,h,u,y,E,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=m,M=m+1,w=m+2;s=ul(this,a,e,i,l,h,u,A,M,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function e2(t,e,n,i,s,r,a,o){let c;if(e.side===Un?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Li,o),c===null)return null;hl.copy(o),hl.applyMatrix4(t.matrixWorld);let l=n.ray.origin.distanceTo(hl);return l<n.near||l>n.far?null:{distance:l,point:hl.clone(),object:t}}function ul(t,e,n,i,s,r,a,o,c,l){t.getVertexPosition(o,al),t.getVertexPosition(c,ol),t.getVertexPosition(l,cl);let h=e2(t,e,n,i,al,ol,cl,g0);if(h){let u=new D;zs.getBarycoord(g0,al,ol,cl,u),s&&(h.uv=zs.getInterpolatedAttribute(s,o,c,l,u,new me)),r&&(h.uv1=zs.getInterpolatedAttribute(r,o,c,l,u,new me)),a&&(h.normal=zs.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};zs.getNormal(al,ol,cl,d.normal),h.face=d,h.barycoord=u}return h}var xs=class t extends At{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(x,m,p,A,M,w,v,y,E,I,S){let _=w/E,P=v/I,N=w/2,G=v/2,L=y/2,O=E+1,k=I+1,$=0,H=0,ie=new D;for(let le=0;le<k;le++){let Ce=le*P-G;for(let et=0;et<O;et++){let it=et*_-N;ie[x]=it*A,ie[m]=Ce*M,ie[p]=L,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[p]=y>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(et/E),u.push(1-le/I),$+=1}}for(let le=0;le<I;le++)for(let Ce=0;Ce<E;Ce++){let et=d+Ce+O*le,it=d+Ce+O*(le+1),ut=d+(Ce+1)+O*(le+1),dt=d+(Ce+1)+O*le;c.push(et,it,dt),c.push(it,ut,dt),H+=6}o.addGroup(f,H,S),f+=H,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function In(t){let e={};for(let n=0;n<t.length;n++){let i=Ir(t[n]);for(let s in i)e[s]=i[s]}return e}function t2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ef(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Yh={clone:Ir,merge:In},n2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n2,this.fragmentShader=i2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=t2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Do=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new D,x0=new me,_0=new me,ln=class extends Do{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Cl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,n){return this.getViewBounds(e,x0,_0),n.subVectors(_0,x0)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Zu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,n-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},la=-90,ha=1,Ll=class extends sn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(la,ha,e,n);s.layers=this.layers,this.add(s);let r=new ln(la,ha,e,n);r.layers=this.layers,this.add(r);let a=new ln(la,ha,e,n);a.layers=this.layers,this.add(a);let o=new ln(la,ha,e,n);o.layers=this.layers,this.add(o);let c=new ln(la,ha,e,n);c.layers=this.layers,this.add(c);let l=new ln(la,ha,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,c]=n;for(let l of n)this.remove(l);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,c),e.setRenderTarget(i,4,s),e.render(n,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends Dn{constructor(e=[],n=Cr,i,s,r,a,o,c,l,h){super(e,n,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dl=class extends yi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Ji});r.uniforms.tEquirect.value=n;let a=new ht(s,r),o=n.minFilter;return n.minFilter===Zs&&(n.minFilter=ei),new Ll(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},hn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s2={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},No=class t{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fo=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Oo=class extends Dn{constructor(e=null,n=1,i=1,s,r,a,o,c,l=Vn,h=Vn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends un{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ua=new bt,y0=new bt,dl=[],v0=new Xi,r2=new bt,yo=new ht,vo=new vi,Bo=class extends ht{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r2)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ua),v0.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(v0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ua),vo.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(vo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ua),y0.multiplyMatrices(i,ua),yo.matrixWorld=y0,yo.raycast(e,dl);for(let a=0,o=dl.length;a<o;a++){let c=dl[a];c.instanceId=r,c.object=this,n.push(c)}dl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oo(new Float32Array(s*this.count),s,this.count,ph,Fi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gd=new D,a2=new D,o2=new nt,Rn=class{constructor(e=new D(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=gd.subVectors(i,n).cross(a2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(gd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||o2.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new vi,c2=new me(.5,.5),fl=new D,va=class{constructor(e=new Rn,n=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Pi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],A=r[12],M=r[13],w=r[14],v=r[15];if(s[0].setComponents(l-a,f-h,p-g,v-A).normalize(),s[1].setComponents(l+a,f+h,p+g,v+A).normalize(),s[2].setComponents(l+o,f+u,p+x,v+M).normalize(),s[3].setComponents(l-o,f-u,p-x,v-M).normalize(),i)s[4].setComponents(c,d,m,w).normalize(),s[5].setComponents(l-c,f-d,p-m,v-w).normalize();else if(s[4].setComponents(l-c,f-d,p-m,v-w).normalize(),n===Pi)s[5].setComponents(l+c,f+d,p+m,v+w).normalize();else if(n===Co)s[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let n=c2.distanceTo(e.center);return pr.radius=.7071067811865476+n,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ul=new D,Nl=new D,b0=new bt,bo=new vr,pl=new vi,xd=new D,M0=new D,ba=class extends sn{constructor(e=new At,n=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Ul.fromBufferAttribute(n,s-1),Nl.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Ul.distanceTo(Nl);e.setAttribute("lineDistance",new st(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;b0.copy(s).invert(),bo.copy(e.ray).applyMatrix4(b0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),A=h.getX(x+1),M=ml(this,e,bo,c,p,A,x);M&&n.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ml(this,e,bo,c,x,m,g-1);p&&n.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){let p=ml(this,e,bo,c,x,x+1,x);p&&n.push(p)}if(this.isLineLoop){let x=ml(this,e,bo,c,g-1,f,g-1);x&&n.push(x)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ml(t,e,n,i,s,r,a){let o=t.geometry.attributes.position;if(Ul.fromBufferAttribute(o,s),Nl.fromBufferAttribute(o,r),n.distanceSqToSegment(Ul,Nl,xd,M0)>i)return;xd.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(xd);if(!(l<e.near||l>e.far))return{distance:l,point:M0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var ko=class extends ba{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},Gs=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},S0=new bt,Cd=new vr,gl=new vi,xl=new D,Mr=class extends sn{constructor(e=new At,n=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;S0.copy(s).invert(),Cd.copy(e.ray).applyMatrix4(S0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);xl.fromBufferAttribute(u,m),w0(xl,m,c,s,e,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)xl.fromBufferAttribute(u,g),w0(xl,g,c,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function w0(t,e,n,i,s,r,a){let o=Cd.distanceSqToPoint(t);if(o<n){let c=new D;Cd.closestPointToPoint(t,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Sr=class extends Dn{constructor(e,n,i,s,r,a,o,c,l){super(e,n,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zo=class extends Dn{constructor(e,n,i=Js,s,r,a,o=Vn,c=Vn,l,h=fa,u=1){if(h!==fa&&h!==Ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Vo=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Go=class t extends At{constructor(e=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],c=[],l=new D,h=new me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ni=class t extends At{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;A(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function A(){let w=new D,v=new D,y=0,E=(n-e)/i;for(let I=0;I<=r;I++){let S=[],_=I/r,P=_*(n-e)+e;for(let N=0;N<=s;N++){let G=N/s,L=G*c+o,O=Math.sin(L),k=Math.cos(L);v.x=P*O,v.y=-_*i+m,v.z=P*k,u.push(v.x,v.y,v.z),w.set(O,E,k).normalize(),d.push(w.x,w.y,w.z),f.push(G,1-_),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let _=x[S][I],P=x[S+1][I],N=x[S+1][I+1],G=x[S][I+1];(e>0||S!==0)&&(h.push(_,P,G),y+=3),(n>0||S!==r-1)&&(h.push(P,N,G),y+=3)}l.addGroup(p,y,0),p+=y}function M(w){let v=g,y=new me,E=new D,I=0,S=w===!0?e:n,_=w===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let L=N/s*c+o,O=Math.cos(L),k=Math.sin(L);E.x=S*k,E.y=m*_,E.z=S*O,u.push(E.x,E.y,E.z),d.push(0,_,0),y.x=O*.5+.5,y.y=k*.5*_+.5,f.push(y.x,y.y),g++}for(let N=0;N<s;N++){let G=v+N,L=P+N;w===!0?h.push(L,L+1,G):h.push(L+1,L,G),I+=3}l.addGroup(p,I,w===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class t extends ni{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=n||(a.isVector2?new me:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new D,s=[],r=[],a=[],o=new D,c=new bt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ma=class extends ii{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,n=new me){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends Ma{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let t=0,e=0,n=0,i=0;function s(r,a,o,c){t=r,e=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var _l=new D,_d=new tf,yd=new tf,vd=new tf,Yi=class extends ii{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new D){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(_l.subVectors(s[0],s[1]).add(s[0]),l=_l);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_l.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_d.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),yd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),vd.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(_d.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),yd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),vd.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(_d.calc(c),yd.calc(c),vd.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function T0(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,c=t*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*t+n}function l2(t,e){let n=1-t;return n*n*e}function h2(t,e){return 2*(1-t)*t*e}function u2(t,e){return t*t*e}function wo(t,e,n,i){return l2(t,e)+h2(t,n)+u2(t,i)}function d2(t,e){let n=1-t;return n*n*n*e}function f2(t,e){let n=1-t;return 3*n*n*t*e}function p2(t,e){return 3*(1-t)*t*t*e}function m2(t,e){return t*t*t*e}function To(t,e,n,i,s){return d2(t,e)+f2(t,n)+p2(t,i)+m2(t,s)}var Wo=class extends ii{constructor(e=new me,n=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new me){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(To(e,s.x,r.x,a.x,o.x),To(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends ii{constructor(e=new D,n=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new D){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(To(e,s.x,r.x,a.x,o.x),To(e,s.y,r.y,a.y,o.y),To(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends ii{constructor(e=new me,n=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new me){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new me){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends ii{constructor(e=new D,n=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new D){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new D){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends ii{constructor(e=new me,n=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new me){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(wo(e,s.x,r.x,a.x),wo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends ii{constructor(e=new D,n=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new D){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(wo(e,s.x,r.x,a.x),wo(e,s.y,r.y,a.y),wo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new me){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(T0(o,c.x,l.x,h.x,u.x),T0(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new me().fromArray(s))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Yi,CubicBezierCurve:Wo,CubicBezierCurve3:Ol,EllipseCurve:Ma,LineCurve:Xo,LineCurve3:Bl,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Yo,SplineCurve:Zo}),zl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new kl[s.type]().fromJSON(s))}return this}},Jo=class extends zl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Xo(this.currentPoint.clone(),new me(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new qo(this.currentPoint.clone(),new me(e,n),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new Wo(this.currentPoint.clone(),new me(e,n),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Zo(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,n+c,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,n+h,i,s,r,a,o,c),this}absellipse(e,n,i,s,r,a,o,c){let l=new Ma(e,n,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sa=class extends Jo{constructor(e){super(e),this.uuid=Pa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new Jo().fromJSON(s))}return this}};function g2(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Sm(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=b2(t,e,r,n)),t.length>80*n){o=t[0],c=t[1];let h=o,u=c;for(let d=n;d<s;d+=n){let f=t[d],g=t[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return $o(r,a,n,o,c,l,0),a}function Sm(t,e,n,i,s){let r;if(s===L2(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=A0(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=A0(a/i|0,t[a],t[a+1],r);return r&&wa(r,r.next)&&(jo(r),r=r.next),r}function wr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(wa(n,n.next)||Ht(n.prev,n,n.next)===0)){if(jo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function $o(t,e,n,i,s,r,a){if(!t)return;!a&&r&&A2(t,i,s,r);let o=t;for(;t.prev!==t.next;){let c=t.prev,l=t.next;if(r?_2(t,i,s,r):x2(t)){e.push(c.i,t.i,l.i),jo(t),t=l.next,o=l.next;continue}if(t=l,t===o){a?a===1?(t=y2(wr(t),e),$o(t,e,n,i,s,r,2)):a===2&&v2(t,e,n,i,s,r):$o(wr(t),e,n,i,s,r,1);break}}}function x2(t){let e=t.prev,n=t,i=t.next;if(Ht(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,c=n.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&So(s,o,r,c,a,l,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _2(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),p=Rd(f,g,e,n,i),A=Rd(x,m,e,n,i),M=t.prevZ,w=t.nextZ;for(;M&&M.z>=p&&w&&w.z<=A;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&So(o,h,c,u,l,d,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&So(o,h,c,u,l,d,w.x,w.y)&&Ht(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&So(o,h,c,u,l,d,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=A;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&So(o,h,c,u,l,d,w.x,w.y)&&Ht(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function y2(t,e){let n=t;do{let i=n.prev,s=n.next.next;!wa(i,s)&&Tm(i,n,n.next,s)&&Ko(i,s)&&Ko(s,i)&&(e.push(i.i,n.i,s.i),jo(n),jo(n.next),n=t=s),n=n.next}while(n!==t);return wr(n)}function v2(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R2(a,o)){let c=Am(a,o);a=wr(a,a.next),c=wr(c,c.next),$o(a,e,n,i,s,r,0),$o(c,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function b2(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:t.length,l=Sm(t,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(C2(l))}s.sort(M2);for(let r=0;r<s.length;r++)n=S2(s[r],n);return n}function M2(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function S2(t,e){let n=w2(t,e);if(!n)return e;let i=Am(n,t);return wr(i,i.next),wr(n,n.next)}function w2(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(wa(t,n))return n;do{if(wa(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r&&(r=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&wm(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);Ko(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&T2(a,n)))&&(a=n,h=u)}n=n.next}while(n!==o);return a}function T2(t,e){return Ht(t.prev,t,e.prev)<0&&Ht(e.next,t,t.next)<0}function A2(t,e,n,i){let s=t;do s.z===0&&(s.z=Rd(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,E2(s)}function E2(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<n&&(o++,a=a.nextZ,!!a);l++);let c=n;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function Rd(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function C2(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function wm(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function So(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&wm(t,e,n,i,s,r,a,o)}function R2(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!I2(t,e)&&(Ko(t,e)&&Ko(e,t)&&P2(t,e)&&(Ht(t.prev,t,e.prev)||Ht(t,e.prev,e))||wa(t,e)&&Ht(t.prev,t,t.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function wa(t,e){return t.x===e.x&&t.y===e.y}function Tm(t,e,n,i){let s=vl(Ht(t,e,n)),r=vl(Ht(t,e,i)),a=vl(Ht(n,i,t)),o=vl(Ht(n,i,e));return!!(s!==r&&a!==o||s===0&&yl(t,n,e)||r===0&&yl(t,i,e)||a===0&&yl(n,t,i)||o===0&&yl(n,e,i))}function yl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function vl(t){return t>0?1:t<0?-1:0}function I2(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Tm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ko(t,e){return Ht(t.prev,t,t.next)<0?Ht(t,e,t.next)>=0&&Ht(t,t.prev,e)>=0:Ht(t,e,t.prev)<0||Ht(t,t.next,e)<0}function P2(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Am(t,e){let n=Id(t.i,t.x,t.y),i=Id(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function A0(t,e,n,i){let s=Id(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Id(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L2(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var Pd=class{static triangulate(e,n,i=2){return g2(e,n,i)}},gr=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];E0(e),C0(i,e);let a=e.length;n.forEach(E0);for(let c=0;c<n.length;c++)s.push(a),a+=n[c].length,C0(i,n[c]);let o=Pd.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function E0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function C0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Qo=class t extends At{constructor(e=new Sa([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,A=n.UVGenerator!==void 0?n.UVGenerator:D2,M,w=!1,v,y,E,I;p&&(M=p.getSpacedPoints(h),w=!0,d=!1,v=p.computeFrenetFrames(h,!1),y=new D,E=new D,I=new D),d||(m=0,f=0,g=0,x=0);let S=o.extractPoints(l),_=S.shape,P=S.holes;if(!gr.isClockWise(_)){_=_.reverse();for(let se=0,R=P.length;se<R;se++){let ne=P[se];gr.isClockWise(ne)&&(P[se]=ne.reverse())}}function G(se){let ne=10000000000000001e-36,ce=se[0];for(let ue=1;ue<=se.length;ue++){let re=ue%se.length,Ae=se[re],ge=Ae.x-ce.x,Me=Ae.y-ce.y,C=ge*ge+Me*Me,b=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(ce.x),Math.abs(ce.y)),V=ne*b*b;if(C<=V){se.splice(re,1),ue--;continue}ce=Ae}}G(_),P.forEach(G);let L=P.length,O=_;for(let se=0;se<L;se++){let R=P[se];_=_.concat(R)}function k(se,R,ne){return R||ct("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(R,ne)}let $=_.length;function H(se,R,ne){let ce,ue,re,Ae=se.x-R.x,ge=se.y-R.y,Me=ne.x-se.x,C=ne.y-se.y,b=Ae*Ae+ge*ge,V=Ae*C-ge*Me;if(Math.abs(V)>Number.EPSILON){let Z=Math.sqrt(b),j=Math.sqrt(Me*Me+C*C),Y=R.x-ge/Z,Le=R.y+Ae/Z,pe=ne.x-C/j,Be=ne.y+Me/j,we=((pe-Y)*C-(Be-Le)*Me)/(Ae*C-ge*Me);ce=Y+Ae*we-se.x,ue=Le+ge*we-se.y;let te=ce*ce+ue*ue;if(te<=2)return new me(ce,ue);re=Math.sqrt(te/2)}else{let Z=!1;Ae>Number.EPSILON?Me>Number.EPSILON&&(Z=!0):Ae<-Number.EPSILON?Me<-Number.EPSILON&&(Z=!0):Math.sign(ge)===Math.sign(C)&&(Z=!0),Z?(ce=-ge,ue=Ae,re=Math.sqrt(b)):(ce=Ae,ue=ge,re=Math.sqrt(b/2))}return new me(ce/re,ue/re)}let ie=[];for(let se=0,R=O.length,ne=R-1,ce=se+1;se<R;se++,ne++,ce++)ne===R&&(ne=0),ce===R&&(ce=0),ie[se]=H(O[se],O[ne],O[ce]);let le=[],Ce,et=ie.concat();for(let se=0,R=L;se<R;se++){let ne=P[se];Ce=[];for(let ce=0,ue=ne.length,re=ue-1,Ae=ce+1;ce<ue;ce++,re++,Ae++)re===ue&&(re=0),Ae===ue&&(Ae=0),Ce[ce]=H(ne[ce],ne[re],ne[Ae]);le.push(Ce),et=et.concat(Ce)}let it;if(m===0)it=gr.triangulateShape(O,P);else{let se=[],R=[];for(let ne=0;ne<m;ne++){let ce=ne/m,ue=f*Math.cos(ce*Math.PI/2),re=g*Math.sin(ce*Math.PI/2)+x;for(let Ae=0,ge=O.length;Ae<ge;Ae++){let Me=k(O[Ae],ie[Ae],re);Oe(Me.x,Me.y,-ue),ce===0&&se.push(Me)}for(let Ae=0,ge=L;Ae<ge;Ae++){let Me=P[Ae];Ce=le[Ae];let C=[];for(let b=0,V=Me.length;b<V;b++){let Z=k(Me[b],Ce[b],re);Oe(Z.x,Z.y,-ue),ce===0&&C.push(Z)}ce===0&&R.push(C)}}it=gr.triangulateShape(se,R)}let ut=it.length,dt=g+x;for(let se=0;se<$;se++){let R=d?k(_[se],et[se],dt):_[se];w?(E.copy(v.normals[0]).multiplyScalar(R.x),y.copy(v.binormals[0]).multiplyScalar(R.y),I.copy(M[0]).add(E).add(y),Oe(I.x,I.y,I.z)):Oe(R.x,R.y,0)}for(let se=1;se<=h;se++)for(let R=0;R<$;R++){let ne=d?k(_[R],et[R],dt):_[R];w?(E.copy(v.normals[se]).multiplyScalar(ne.x),y.copy(v.binormals[se]).multiplyScalar(ne.y),I.copy(M[se]).add(E).add(y),Oe(I.x,I.y,I.z)):Oe(ne.x,ne.y,u/h*se)}for(let se=m-1;se>=0;se--){let R=se/m,ne=f*Math.cos(R*Math.PI/2),ce=g*Math.sin(R*Math.PI/2)+x;for(let ue=0,re=O.length;ue<re;ue++){let Ae=k(O[ue],ie[ue],ce);Oe(Ae.x,Ae.y,u+ne)}for(let ue=0,re=P.length;ue<re;ue++){let Ae=P[ue];Ce=le[ue];for(let ge=0,Me=Ae.length;ge<Me;ge++){let C=k(Ae[ge],Ce[ge],ce);w?Oe(C.x,C.y+M[h-1].y,M[h-1].x+ne):Oe(C.x,C.y,u+ne)}}}K(),Q();function K(){let se=s.length/3;if(d){let R=0,ne=$*R;for(let ce=0;ce<ut;ce++){let ue=it[ce];Re(ue[2]+ne,ue[1]+ne,ue[0]+ne)}R=h+m*2,ne=$*R;for(let ce=0;ce<ut;ce++){let ue=it[ce];Re(ue[0]+ne,ue[1]+ne,ue[2]+ne)}}else{for(let R=0;R<ut;R++){let ne=it[R];Re(ne[2],ne[1],ne[0])}for(let R=0;R<ut;R++){let ne=it[R];Re(ne[0]+$*h,ne[1]+$*h,ne[2]+$*h)}}i.addGroup(se,s.length/3-se,0)}function Q(){let se=s.length/3,R=0;be(O,R),R+=O.length;for(let ne=0,ce=P.length;ne<ce;ne++){let ue=P[ne];be(ue,R),R+=ue.length}i.addGroup(se,s.length/3-se,1)}function be(se,R){let ne=se.length;for(;--ne>=0;){let ce=ne,ue=ne-1;ue<0&&(ue=se.length-1);for(let re=0,Ae=h+m*2;re<Ae;re++){let ge=$*re,Me=$*(re+1),C=R+ce+ge,b=R+ue+ge,V=R+ue+Me,Z=R+ce+Me;tt(C,b,V,Z)}}}function Oe(se,R,ne){c.push(se),c.push(R),c.push(ne)}function Re(se,R,ne){St(se),St(R),St(ne);let ce=s.length/3,ue=A.generateTopUV(i,s,ce-3,ce-2,ce-1);Xe(ue[0]),Xe(ue[1]),Xe(ue[2])}function tt(se,R,ne,ce){St(se),St(R),St(ce),St(R),St(ne),St(ce);let ue=s.length/3,re=A.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);Xe(re[0]),Xe(re[1]),Xe(re[3]),Xe(re[1]),Xe(re[2]),Xe(re[3])}function St(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function Xe(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return U2(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kl[s.type]().fromJSON(s)),new t(i,e.options)}},D2={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,c),new me(l,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],c=e[n*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new me(a,1-c),new me(l,1-u),new me(d,1-g),new me(x,1-p)]:[new me(o,1-c),new me(h,1-u),new me(f,1-g),new me(m,1-p)]}};function U2(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var Hs=class t extends At{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=n/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let A=p*d-a;for(let M=0;M<l;M++){let w=M*u-r;g.push(w,-A,0),x.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let M=A+l*p,w=A+l*(p+1),v=A+1+l*(p+1),y=A+1+l*p;f.push(M,w,y),f.push(w,v,y)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},ec=class t extends At{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(n-e)/s,f=new D,g=new me;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/n+1)/2,g.y=(f.y/n+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let A=p+m,M=A,w=A+i+1,v=A+i+2,y=A+1;o.push(M,w,y),o.push(w,v,y)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ws=class t extends At{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new D,d=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let A=[],M=p/i,w=0;p===0&&a===0?w=.5/n:p===i&&c===Math.PI&&(w=-.5/n);for(let v=0;v<=n;v++){let y=v/n;u.x=-e*Math.cos(s+y*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+y*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(y+w,1-M),A.push(l++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<n;A++){let M=h[p][A+1],w=h[p][A],v=h[p+1][A],y=h[p+1][A+1];(p!==0||a>0)&&f.push(M,w,y),(p!==i-1||c<Math.PI)&&f.push(w,v,y)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class t extends At{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(e+n*Math.cos(m))*Math.cos(x),u.y=(e+n*Math.cos(m))*Math.sin(x),u.z=n*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,A=(s+1)*f+g;a.push(x,m,A),a.push(m,p,A)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tr=class t extends At{constructor(e=new Yo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,c=new D,l=new me,h=new D,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function x(){for(let M=0;M<n;M++)m(M);m(r===!1?n:0),A(),p()}function m(M){h=e.getPointAt(M/n,h);let w=a.normals[M],v=a.binormals[M];for(let y=0;y<=s;y++){let E=y/s*Math.PI*2,I=Math.sin(E),S=-Math.cos(E);c.x=S*w.x+I*v.x,c.y=S*w.y+I*v.y,c.z=S*w.z+I*v.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=n;M++)for(let w=1;w<=s;w++){let v=(s+1)*(M-1)+(w-1),y=(s+1)*M+(w-1),E=(s+1)*M+w,I=(s+1)*(M-1)+w;g.push(v,y,I),g.push(y,E,I)}}function A(){for(let M=0;M<=n;M++)for(let w=0;w<=s;w++)l.x=M/n,l.y=w/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bi=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ui=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vl=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gl=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bl(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function N2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ar=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends Ar{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wd:r=e,o=2*n-i;break;case Td:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wd:a=e,c=2*i-n;break;case Td:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-n)/(s-n),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,w=f*m-f*x;for(let v=0;v!==o;++v)r[v]=p*a[h+v]+A*a[l+v]+M*a[c+v]+w*a[u+v];return r}},Wl=class extends Ar{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Xl=class extends Ar{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bl(n,this.TimeBufferType),this.values=bl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:bl(e.times,Array),values:bl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Ao:n=this.InterpolantFactoryMethodDiscrete;break;case El:n=this.InterpolantFactoryMethodLinear;break;case Ml:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&N2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=n[u+g];if(x!==n[d+g]||x!==n[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=El;var qs=class extends si{constructor(e,n,i){super(e,n,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ao;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends si{constructor(e,n,i,s){super(e,n,i,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends si{constructor(e,n,i,s){super(e,n,i,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Ar{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(s-n),l=e*o;for(let h=l+o;l!==h;l+=4)gs.slerpFlat(r,0,a,l-o,a,l,c);return r}},tc=class extends si{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends si{constructor(e,n,i){super(e,n,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Ao;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends si{constructor(e,n,i,s){super(e,n,i,s)}};Jl.prototype.ValueTypeName="vector";var $l=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Em=new $l,Kl=class{constructor(e){this.manager=e!==void 0?e:Em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends sn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},nc=class extends Ta{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},bd=new bt,R0=new D,I0=new D,jl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;R0.setFromMatrixPosition(e.matrixWorld),n.position.copy(R0),I0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(I0),n.updateMatrixWorld(),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var P0=new bt,Mo=new D,Md=new D,Ld=class extends jl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Mo),Md.copy(i.position),Md.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Md),i.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),P0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(P0,i.coordinateSystem,i.reversedDepth)}},Aa=class extends Ta{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ic=class extends Do{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Dd=class extends jl{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends Ta{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Dd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ql=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nf="\\[\\]\\.:\\/",F2=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",O2="[^"+nf.replace("\\.","")+"]",B2=/((?:WC+[\/:])*)/.source.replace("WC",sf),k2=/(WCOD+)?/.source.replace("WCOD",O2),z2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),V2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),G2=new RegExp("^"+B2+k2+z2+V2+"$"),H2=["material","materials","bones","map"],Ud=class{constructor(e,n,i){let s=i||Ft.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ft=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F2,"")}static parseTrackName(e){let n=G2.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=n.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ud;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uw=new Float32Array(1);var L0=new bt,sc=class{constructor(e,n,i=0,s=1/0){this.ray=new vr(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):ct("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return L0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(L0),this}intersectObject(e,n=!0,i=[]){return Nd(e,this,i,n),i.sort(D0),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nd(e[s],this,i,n);return i.sort(D0),i}};function D0(t,e){return t.distance-e.distance}function Nd(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Nd(r[a],e,n,!0)}}function rf(t,e,n,i){let s=W2(i);switch(n){case qd:return t*e;case ph:return t*e/s.components*s.byteLength;case mh:return t*e/s.components*s.byteLength;case gh:return t*e*2/s.components*s.byteLength;case xh:return t*e*2/s.components*s.byteLength;case Yd:return t*e*3/s.components*s.byteLength;case Mi:return t*e*4/s.components*s.byteLength;case _h:return t*e*4/s.components*s.byteLength;case oc:case cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case lc:case hc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vh:case Mh:return Math.max(t,16)*Math.max(e,8)/4;case yh:case bh:return Math.max(t,8)*Math.max(e,8)/2;case Sh:case wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Th:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case zh:case Vh:case Gh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Hh:case Wh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Xh:case qh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function W2(t){switch(t){case Ni:case Gd:return{byteLength:1,components:1};case Ca:case Hd:case ys:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case Js:case uh:case Fi:return{byteLength:4,components:1};case Wd:case Xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function $m(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function K2(t){let e=new WeakMap;function n(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(t.bindBuffer(l,o),u.length===0)t.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];t.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var j2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q2=`#ifdef USE_ALPHAHASH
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
#endif`,e3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s3=`#ifdef USE_AOMAP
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
#endif`,r3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a3=`#ifdef USE_BATCHING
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
#endif`,o3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u3=`#ifdef USE_IRIDESCENCE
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
#endif`,d3=`#ifdef USE_BUMPMAP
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
#endif`,f3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b3=`#define PI 3.141592653589793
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
} // validated`,M3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S3=`vec3 transformedNormal = objectNormal;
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
#endif`,w3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C3="gl_FragColor = linearToOutputTexel( gl_FragColor );",R3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I3=`#ifdef USE_ENVMAP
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
#endif`,P3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,L3=`#ifdef USE_ENVMAP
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
#endif`,D3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U3=`#ifdef USE_ENVMAP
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
#endif`,N3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k3=`#ifdef USE_GRADIENTMAP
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
}`,z3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H3=`uniform bool receiveShadow;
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
#endif`,W3=`#ifdef USE_ENVMAP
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
#endif`,X3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J3=`PhysicalMaterial material;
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
#endif`,$3=`uniform sampler2D dfgLUT;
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
}`,K3=`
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
#endif`,j3=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,wv=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:j2,alphahash_pars_fragment:Q2,alphamap_fragment:e3,alphamap_pars_fragment:t3,alphatest_fragment:n3,alphatest_pars_fragment:i3,aomap_fragment:s3,aomap_pars_fragment:r3,batching_pars_vertex:a3,batching_vertex:o3,begin_vertex:c3,beginnormal_vertex:l3,bsdfs:h3,iridescence_fragment:u3,bumpmap_pars_fragment:d3,clipping_planes_fragment:f3,clipping_planes_pars_fragment:p3,clipping_planes_pars_vertex:m3,clipping_planes_vertex:g3,color_fragment:x3,color_pars_fragment:_3,color_pars_vertex:y3,color_vertex:v3,common:b3,cube_uv_reflection_fragment:M3,defaultnormal_vertex:S3,displacementmap_pars_vertex:w3,displacementmap_vertex:T3,emissivemap_fragment:A3,emissivemap_pars_fragment:E3,colorspace_fragment:C3,colorspace_pars_fragment:R3,envmap_fragment:I3,envmap_common_pars_fragment:P3,envmap_pars_fragment:L3,envmap_pars_vertex:D3,envmap_physical_pars_fragment:W3,envmap_vertex:U3,fog_vertex:N3,fog_pars_vertex:F3,fog_fragment:O3,fog_pars_fragment:B3,gradientmap_pars_fragment:k3,lightmap_pars_fragment:z3,lights_lambert_fragment:V3,lights_lambert_pars_fragment:G3,lights_pars_begin:H3,lights_toon_fragment:X3,lights_toon_pars_fragment:q3,lights_phong_fragment:Y3,lights_phong_pars_fragment:Z3,lights_physical_fragment:J3,lights_physical_pars_fragment:$3,lights_fragment_begin:K3,lights_fragment_maps:j3,lights_fragment_end:Q3,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:ay,map_particle_pars_fragment:oy,metalnessmap_fragment:cy,metalnessmap_pars_fragment:ly,morphinstance_vertex:hy,morphcolor_vertex:uy,morphnormal_vertex:dy,morphtarget_pars_vertex:fy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:_y,normal_vertex:yy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:wy,opaque_fragment:Ty,packing:Ay,premultiplied_alpha_fragment:Ey,project_vertex:Cy,dithering_fragment:Ry,dithering_pars_fragment:Iy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Uy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Fy,skinbase_vertex:Oy,skinning_pars_vertex:By,skinning_vertex:ky,skinnormal_vertex:zy,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:$y,background_vert:Ky,background_frag:jy,backgroundCube_vert:Qy,backgroundCube_frag:ev,cube_vert:tv,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:rv,distanceRGBA_frag:av,equirect_vert:ov,equirect_frag:cv,linedashed_vert:lv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:dv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:xv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:vv,meshphysical_vert:bv,meshphysical_frag:Mv,meshtoon_vert:Sv,meshtoon_frag:wv,points_vert:Tv,points_frag:Av,shadow_vert:Ev,shadow_frag:Cv,sprite_vert:Rv,sprite_frag:Iv},ye={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},$i={basic:{uniforms:In([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:In([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:In([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:In([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:In([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:In([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:In([ye.points,ye.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:In([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:In([ye.common,ye.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:In([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:In([ye.sprite,ye.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:In([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:In([ye.lights,ye.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};$i.physical={uniforms:In([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Zh={r:0,b:0,g:0},Pr=new Di,Pv=new bt;function Lv(t,e,n,i,s,r,a){let o=new Ge(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?n:e).get(w)),w}function x(M){let w=!1,v=g(M);v===null?p(o,c):v&&v.isColor&&(p(v,1),w=!0);let y=t.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(M,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===rc)?(h===void 0&&(h=new ht(new xs(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ir($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pr.copy(w.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Pr)),h.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,(u!==v||d!==v.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=t.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new Hs(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ir($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=t.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,w){M.getRGB(Zh,ef(t)),i.buffers.color.setClear(Zh.r,Zh.g,Zh.b,w,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),c=w,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:x,addToRenderList:m,dispose:A}}function Dv(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(_,P,N,G,L){let O=!1,k=u(G,N,P);r!==k&&(r=k,l(r.object)),O=f(_,G,N,L),O&&g(_,G,N,L),L!==null&&e.update(L,t.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(_,P,N,G),L!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return t.createVertexArray()}function l(_){return t.bindVertexArray(_)}function h(_){return t.deleteVertexArray(_)}function u(_,P,N){let G=N.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let O=L[P.id];O===void 0&&(O={},L[P.id]=O);let k=O[G];return k===void 0&&(k=d(c()),O[G]=k),k}function d(_){let P=[],N=[],G=[];for(let L=0;L<n;L++)P[L]=0,N[L]=0,G[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:G,object:_,attributes:{},index:null}}function f(_,P,N,G){let L=r.attributes,O=P.attributes,k=0,$=N.getAttributes();for(let H in $)if($[H].location>=0){let le=L[H],Ce=O[H];if(Ce===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Ce=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Ce=_.instanceColor)),le===void 0||le.attribute!==Ce||Ce&&le.data!==Ce.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function g(_,P,N,G){let L={},O=P.attributes,k=0,$=N.getAttributes();for(let H in $)if($[H].location>=0){let le=O[H];le===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));let Ce={};Ce.attribute=le,le&&le.data&&(Ce.data=le.data),L[H]=Ce,k++}r.attributes=L,r.attributesNum=k,r.index=G}function x(){let _=r.newAttributes;for(let P=0,N=_.length;P<N;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){let N=r.newAttributes,G=r.enabledAttributes,L=r.attributeDivisors;N[_]=1,G[_]===0&&(t.enableVertexAttribArray(_),G[_]=1),L[_]!==P&&(t.vertexAttribDivisor(_,P),L[_]=P)}function A(){let _=r.newAttributes,P=r.enabledAttributes;for(let N=0,G=P.length;N<G;N++)P[N]!==_[N]&&(t.disableVertexAttribArray(N),P[N]=0)}function M(_,P,N,G,L,O,k){k===!0?t.vertexAttribIPointer(_,P,N,L,O):t.vertexAttribPointer(_,P,N,G,L,O)}function w(_,P,N,G){x();let L=G.attributes,O=N.getAttributes(),k=P.defaultAttributeValues;for(let $ in O){let H=O[$];if(H.location>=0){let ie=L[$];if(ie===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),ie!==void 0){let le=ie.normalized,Ce=ie.itemSize,et=e.get(ie);if(et===void 0)continue;let it=et.buffer,ut=et.type,dt=et.bytesPerElement,K=ut===t.INT||ut===t.UNSIGNED_INT||ie.gpuType===uh;if(ie.isInterleavedBufferAttribute){let Q=ie.data,be=Q.stride,Oe=ie.offset;if(Q.isInstancedInterleavedBuffer){for(let Re=0;Re<H.locationSize;Re++)p(H.location+Re,Q.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Re=0;Re<H.locationSize;Re++)m(H.location+Re);t.bindBuffer(t.ARRAY_BUFFER,it);for(let Re=0;Re<H.locationSize;Re++)M(H.location+Re,Ce/H.locationSize,ut,le,be*dt,(Oe+Ce/H.locationSize*Re)*dt,K)}else{if(ie.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,ie.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);t.bindBuffer(t.ARRAY_BUFFER,it);for(let Q=0;Q<H.locationSize;Q++)M(H.location+Q,Ce/H.locationSize,ut,le,Ce*dt,Ce/H.locationSize*Q*dt,K)}}else if(k!==void 0){let le=k[$];if(le!==void 0)switch(le.length){case 2:t.vertexAttrib2fv(H.location,le);break;case 3:t.vertexAttrib3fv(H.location,le);break;case 4:t.vertexAttrib4fv(H.location,le);break;default:t.vertexAttrib1fv(H.location,le)}}}}A()}function v(){I();for(let _ in i){let P=i[_];for(let N in P){let G=P[N];for(let L in G)h(G[L].object),delete G[L];delete P[N]}delete i[_]}}function y(_){if(i[_.id]===void 0)return;let P=i[_.id];for(let N in P){let G=P[N];for(let L in G)h(G[L].object),delete G[L];delete P[N]}delete i[_.id]}function E(_){for(let P in i){let N=i[P];if(N[_.id]===void 0)continue;let G=N[_.id];for(let L in G)h(G[L].object),delete G[L];delete N[_.id]}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function Uv(t,e,n){let i;function s(l){i=l}function r(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){u!==0&&(t.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];n.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Nv(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Mi&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ni&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Fi&&!I)}function c(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);h!==l&&(Qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,y=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:w,vertexTextures:v,maxSamples:y}}function Fv(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Rn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=t.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let A=r?0:i,M=A*4,w=p.clippingState||null;c.value=w,w=h(g,d,M,f);for(let v=0;v!==M;++v)w[v]=n[v];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,w=f;M!==x;++M,w+=4)a.copy(u[M]).applyMatrix4(A,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ov(t){let e=new WeakMap;function n(a,o){return o===ch?a.mapping=Cr:o===lh&&(a.mapping=Rr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ch||o===lh)if(e.has(a)){let c=e.get(a).texture;return n(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Dl(c.height);return l.fromEquirectangularTexture(t,a),e.set(a,l),a.addEventListener("dispose",s),n(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $s=4,Cm=[.125,.215,.35,.446,.526,.582],Dr=20,Bv=256,uc=new ic,Rm=new Ge,af=null,of=0,cf=0,lf=!1,kv=new D,$h=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=kv}=r;af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(af,of,cf),this._renderer.xr.enabled=lf,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Cr||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ys,format:Mi,colorSpace:yr,depthBuffer:!1},s=Im(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Im(e,n,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=zv(r)),this._blurMaterial=Gv(r,e,n),this._ggxMaterial=Vv(r,e,n)}return s}_compileMaterial(e){let n=new ht(new At,e);this._renderer.compile(n,uc)}_sceneToCubeUV(e,n,i,s,r){let c=new ln(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rm),u.toneMapping=_s,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new xs,new ti({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,p=!0):(m.color.copy(Rm),p=!0);for(let M=0;M<6;M++){let w=M%3;w===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):w===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let v=this._cubeSize;La(s,w*v,M>2?v:0,v,v),u.setRenderTarget(s),p&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=A}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===Cr||e.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;La(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,uc)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);n.autoClear=i}_applyGGXFilter(e,n,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-$s?i-g+$s:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-n,La(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(o,uc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,La(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(o,uc)}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ct("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Dr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Dr;m>Dr&&Qe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Dr}`);let p=[],A=0;for(let E=0;E<Dr;++E){let I=E/x,S=Math.exp(-I*I/2);p.push(S),E===0?A+=S:E<m&&(A+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let w=this._sizeLods[s],v=3*w*(s>M-$s?s-M+$s:0),y=4*(this._cubeSize-w);La(n,v,y,3*w,2*w),c.setRenderTarget(n),c.render(u,uc)}};function zv(t){let e=[],n=[],i=[],s=t,r=t-$s+1+Cm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>t-$s?c=Cm[a-t+$s-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*f),M=new Float32Array(m*g*f),w=new Float32Array(p*g*f);for(let y=0;y<f;y++){let E=y%3*2/3-1,I=y>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];A.set(S,x*g*y),M.set(d,m*g*y);let _=[y,y,y,y,y,y];w.set(_,p*g*y)}let v=new At;v.setAttribute("position",new un(A,x)),v.setAttribute("uv",new un(M,m)),v.setAttribute("faceIndex",new un(w,p)),i.push(new ht(v,null)),s>$s&&s--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function Im(t,e,n){let i=new yi(t,e,n);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Vv(t,e,n){return new Gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Gv(t,e,n){let i=new Float32Array(Dr),s=new D(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Pm(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Lm(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function Hv(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ch||c===lh,h=c===Cr||c===Rr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new $h(t)),u=l?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(n===null&&(n=new $h(t)),u=l?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Wv(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ma("WebGLRenderer: "+i+" extension not supported."),s}}}function Xv(t,e,n,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],t.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let M=0,w=A.length;M<w;M+=3){let v=A[M+0],y=A[M+1],E=A[M+2];d.push(v,y,y,E,E,v)}}else if(g!==void 0){let A=g.array;x=g.version;for(let M=0,w=A.length/3-1;M<w;M+=3){let v=M+0,y=M+1,E=M+2;d.push(v,y,y,E,E,v)}}else return;let m=new(jd(d)?Lo:Po)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function qv(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){t.drawElements(i,f,r,d*a),n.update(f,i,1)}function l(d,f,g){g!==0&&(t.drawElementsInstanced(i,f,r,d*a,g),n.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];n.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*x[A];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yv(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Zv(t,e,n){let i=new WeakMap,s=new vt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let w=o.attributes.position.count*M,v=1;w>e.maxTextureSize&&(v=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*v*4*u),E=new Io(y,w,v,u);E.type=Fi,E.needsUpdate=!0;let I=M*4;for(let _=0;_<u;_++){let P=m[_],N=p[_],G=A[_],L=w*v*4*_;for(let O=0;O<P.count;O++){let k=O*I;f===!0&&(s.fromBufferAttribute(P,O),y[L+k+0]=s.x,y[L+k+1]=s.y,y[L+k+2]=s.z,y[L+k+3]=0),g===!0&&(s.fromBufferAttribute(N,O),y[L+k+4]=s.x,y[L+k+5]=s.y,y[L+k+6]=s.z,y[L+k+7]=0),x===!0&&(s.fromBufferAttribute(G,O),y[L+k+8]=s.x,y[L+k+9]=s.y,y[L+k+10]=s.z,y[L+k+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new me(w,v)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function Jv(t,e,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:a}}var Km=new Dn,Dm=new zo(1,1),jm=new Io,Qm=new Pl,eg=new Uo,Um=[],Nm=[],Fm=new Float32Array(16),Om=new Float32Array(9),Bm=new Float32Array(4);function Ua(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Um[s];if(r===void 0&&(r=new Float32Array(s),Um[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function dn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Qh(t,e){let n=Nm[e];n===void 0&&(n=new Int32Array(e),Nm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function $v(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Kv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(dn(n,e))return;t.uniform2fv(this.addr,e),fn(n,e)}}function jv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(dn(n,e))return;t.uniform3fv(this.addr,e),fn(n,e)}}function Qv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(dn(n,e))return;t.uniform4fv(this.addr,e),fn(n,e)}}function eb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(dn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fn(n,e)}else{if(dn(n,i))return;Bm.set(i),t.uniformMatrix2fv(this.addr,!1,Bm),fn(n,i)}}function tb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(dn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fn(n,e)}else{if(dn(n,i))return;Om.set(i),t.uniformMatrix3fv(this.addr,!1,Om),fn(n,i)}}function nb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(dn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fn(n,e)}else{if(dn(n,i))return;Fm.set(i),t.uniformMatrix4fv(this.addr,!1,Fm),fn(n,i)}}function ib(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function sb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(dn(n,e))return;t.uniform2iv(this.addr,e),fn(n,e)}}function rb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(dn(n,e))return;t.uniform3iv(this.addr,e),fn(n,e)}}function ab(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(dn(n,e))return;t.uniform4iv(this.addr,e),fn(n,e)}}function ob(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function cb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(dn(n,e))return;t.uniform2uiv(this.addr,e),fn(n,e)}}function lb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(dn(n,e))return;t.uniform3uiv(this.addr,e),fn(n,e)}}function hb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(dn(n,e))return;t.uniform4uiv(this.addr,e),fn(n,e)}}function ub(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(Dm.compareFunction=Jd,r=Dm):r=Km,n.setTexture2D(e||r,s)}function db(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Qm,s)}function fb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||eg,s)}function pb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||jm,s)}function mb(t){switch(t){case 5126:return $v;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return cb;case 36295:return lb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(t,e){t.uniform1fv(this.addr,e)}function xb(t,e){let n=Ua(e,this.size,2);t.uniform2fv(this.addr,n)}function _b(t,e){let n=Ua(e,this.size,3);t.uniform3fv(this.addr,n)}function yb(t,e){let n=Ua(e,this.size,4);t.uniform4fv(this.addr,n)}function vb(t,e){let n=Ua(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function bb(t,e){let n=Ua(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Mb(t,e){let n=Ua(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Sb(t,e){t.uniform1iv(this.addr,e)}function wb(t,e){t.uniform2iv(this.addr,e)}function Tb(t,e){t.uniform3iv(this.addr,e)}function Ab(t,e){t.uniform4iv(this.addr,e)}function Eb(t,e){t.uniform1uiv(this.addr,e)}function Cb(t,e){t.uniform2uiv(this.addr,e)}function Rb(t,e){t.uniform3uiv(this.addr,e)}function Ib(t,e){t.uniform4uiv(this.addr,e)}function Pb(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||Km,r[a])}function Lb(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Qm,r[a])}function Db(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||eg,r[a])}function Ub(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||jm,r[a])}function Nb(t){switch(t){case 5126:return gb;case 35664:return xb;case 35665:return _b;case 35666:return yb;case 35674:return vb;case 35675:return bb;case 35676:return Mb;case 5124:case 35670:return Sb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return Cb;case 36295:return Rb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Ub}}var uf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=mb(n.type)}},df=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Nb(n.type)}},ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},hf=/(\w+)(\])?(\[|\.)?/g;function km(t,e){t.seq.push(e),t.map[e.id]=e}function Fb(t,e,n){let i=t.name,s=i.length;for(hf.lastIndex=0;;){let r=hf.exec(i),a=hf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){km(n,l===void 0?new uf(o,t,e):new df(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new ff(o),km(n,u)),n=u}}}var Da=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);Fb(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function zm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Ob=37297,Bb=0;function kb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Vm=new nt;function zb(t){mt._getMatrix(Vm,mt.workingColorSpace,t);let e=`mat3( ${Vm.elements.map(n=>n.toFixed(4))} )`;switch(mt.getTransfer(t)){case Eo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Gm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+kb(t.getShaderSource(e),o)}else return r}function Vb(t,e){let n=zb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Gb(t,e){let n;switch(e){case im:n="Linear";break;case sm:n="Reinhard";break;case rm:n="Cineon";break;case oh:n="ACESFilmic";break;case om:n="AgX";break;case cm:n="Neutral";break;case am:n="Custom";break;default:Qe("WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Jh=new D;function Hb(){mt.getLuminanceCoefficients(Jh);let t=Jh.x.toFixed(4),e=Jh.y.toFixed(4),n=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function Xb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function qb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function dc(t){return t!==""}function Hm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(t){return t.replace(Yb,Jb)}var Zb=new Map;function Jb(t,e){let n=rt[e];if(n===void 0){let i=Zb.get(e);if(i!==void 0)n=rt[i],Qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pf(n)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xm(t){return t.replace($b,Kb)}function Kb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function jb(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Od?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===F0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Qb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Cr:case Rr:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eM(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Rr:e="ENVMAP_MODE_REFRACTION";break}return e}function tM(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case zd:e="ENVMAP_BLENDING_MULTIPLY";break;case tm:e="ENVMAP_BLENDING_MIX";break;case nm:e="ENVMAP_BLENDING_ADD";break}return e}function nM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function iM(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,c=jb(n),l=Qb(n),h=eM(n),u=tM(n),d=nM(n),f=Wb(n),g=Xb(r),x=s.createProgram(),m,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(dc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(dc).join(`
`),p.length>0&&(p+=`
`)):(m=[qm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),p=[qm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_s?"#define TONE_MAPPING":"",n.toneMapping!==_s?rt.tonemapping_pars_fragment:"",n.toneMapping!==_s?Gb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Vb("linearToOutputTexel",n.outputColorSpace),Hb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),a=pf(a),a=Hm(a,n),a=Wm(a,n),o=pf(o),o=Hm(o,n),o=Wm(o,n),a=Xm(a),o=Xm(o),n.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=A+m+a,w=A+p+o,v=zm(s,s.VERTEX_SHADER,M),y=zm(s,s.FRAGMENT_SHADER,w);s.attachShader(x,v),s.attachShader(x,y),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(t.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(y)||"",O=N.trim(),k=G.trim(),$=L.trim(),H=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,x,v,y);else{let le=Gm(s,v,"vertex"),Ce=Gm(s,y,"fragment");ct("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+le+`
`+Ce)}else O!==""?Qe("WebGLProgram: Program Info Log:",O):(k===""||$==="")&&(ie=!1);ie&&(P.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(v),s.deleteShader(y),I=new Da(s,x),S=qb(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Ob)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=y,this}var sM=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new gf(e),n.set(e,i)),i}},gf=class{constructor(e){this.id=sM++,this.code=e,this.usedTimes=0}};function rM(t,e,n,i,s,r,a){let o=new xa,c=new mf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,P,N,G){let L=N.fog,O=G.geometry,k=S.isMeshStandardMaterial?N.environment:null,$=(S.isMeshStandardMaterial?n:e).get(S.envMap||k),H=$&&$.mapping===rc?$.image.height:null,ie=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&Qe("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let le=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ce=le!==void 0?le.length:0,et=0;O.morphAttributes.position!==void 0&&(et=1),O.morphAttributes.normal!==void 0&&(et=2),O.morphAttributes.color!==void 0&&(et=3);let it,ut,dt,K;if(ie){let _t=$i[ie];it=_t.vertexShader,ut=_t.fragmentShader}else it=S.vertexShader,ut=S.fragmentShader,c.update(S),dt=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);let Q=t.getRenderTarget(),be=t.state.buffers.depth.getReversed(),Oe=G.isInstancedMesh===!0,Re=G.isBatchedMesh===!0,tt=!!S.map,St=!!S.matcap,Xe=!!$,se=!!S.aoMap,R=!!S.lightMap,ne=!!S.bumpMap,ce=!!S.normalMap,ue=!!S.displacementMap,re=!!S.emissiveMap,Ae=!!S.metalnessMap,ge=!!S.roughnessMap,Me=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,V=S.iridescence>0,Z=S.sheen>0,j=S.transmission>0,Y=Me&&!!S.anisotropyMap,Le=C&&!!S.clearcoatMap,pe=C&&!!S.clearcoatNormalMap,Be=C&&!!S.clearcoatRoughnessMap,we=V&&!!S.iridescenceMap,te=V&&!!S.iridescenceThicknessMap,de=Z&&!!S.sheenColorMap,qe=Z&&!!S.sheenRoughnessMap,Ye=!!S.specularMap,Se=!!S.specularColorMap,je=!!S.specularIntensityMap,U=j&&!!S.transmissionMap,xe=j&&!!S.thicknessMap,he=!!S.gradientMap,oe=!!S.alphaMap,ae=S.alphaTest>0,J=!!S.alphaHash,_e=!!S.extensions,Ve=_s;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ve=t.toneMapping);let It={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:it,fragmentShader:ut,defines:S.defines,customVertexShaderID:dt,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Re,batchingColor:Re&&G._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&G.instanceColor!==null,instancingMorph:Oe&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?t.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:yr,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:St,envMap:Xe,envMapMode:Xe&&$.mapping,envMapCubeUVHeight:H,aoMap:se,lightMap:R,bumpMap:ne,normalMap:ce,displacementMap:d&&ue,emissiveMap:re,normalMapObjectSpace:ce&&S.normalMapType===dm,normalMapTangentSpace:ce&&S.normalMapType===Zd,metalnessMap:Ae,roughnessMap:ge,anisotropy:Me,anisotropyMap:Y,clearcoat:C,clearcoatMap:Le,clearcoatNormalMap:pe,clearcoatRoughnessMap:Be,dispersion:b,iridescence:V,iridescenceMap:we,iridescenceThicknessMap:te,sheen:Z,sheenColorMap:de,sheenRoughnessMap:qe,specularMap:Ye,specularColorMap:Se,specularIntensityMap:je,transmission:j,transmissionMap:U,thicknessMap:xe,gradientMap:he,opaque:S.transparent===!1&&S.blending===xr&&S.alphaToCoverage===!1,alphaMap:oe,alphaTest:ae,alphaHash:J,combine:S.combine,mapUv:tt&&x(S.map.channel),aoMapUv:se&&x(S.aoMap.channel),lightMapUv:R&&x(S.lightMap.channel),bumpMapUv:ne&&x(S.bumpMap.channel),normalMapUv:ce&&x(S.normalMap.channel),displacementMapUv:ue&&x(S.displacementMap.channel),emissiveMapUv:re&&x(S.emissiveMap.channel),metalnessMapUv:Ae&&x(S.metalnessMap.channel),roughnessMapUv:ge&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Le&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(S.sheenRoughnessMap.channel),specularMapUv:Ye&&x(S.specularMap.channel),specularColorMapUv:Se&&x(S.specularColorMap.channel),specularIntensityMapUv:je&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:xe&&x(S.thicknessMap.channel),alphaMapUv:oe&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ce||Me),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(tt||oe),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:G.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:et,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ve,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&mt.getTransfer(S.map.colorSpace)===Rt,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&mt.getTransfer(S.emissiveMap.colorSpace)===Rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ri,flipSided:S.side===Un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_e&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(A(_,S),M(_,S),_.push(t.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function A(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function M(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function w(S){let _=g[S.type],P;if(_){let N=$i[_];P=Yh.clone(N.uniforms)}else P=S.uniforms;return P}function v(S,_){let P;for(let N=0,G=h.length;N<G;N++){let L=h[N];if(L.cacheKey===_){P=L,++P.usedTimes;break}}return P===void 0&&(P=new iM(t,_,S,r),h.push(P)),P}function y(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:v,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:I}}function aM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,c){t.get(a)[o]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function oM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ym(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Zm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},t[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function c(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function l(u,d){n.length>1&&n.sort(u||oM),i.length>1&&i.sort(d||Ym),s.length>1&&s.sort(d||Ym)}function h(){for(let u=e,d=t.length;u<d;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function cM(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Zm,t.set(i,[a])):s>=r.length?(a=new Zm,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function lM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new D,color:new Ge};break;case"SpotLight":n={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return t[e.id]=n,n}}}function hM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var uM=0;function dM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function fM(t){let e=new lM,n=hM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new bt,a=new bt;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,A=0,M=0,w=0,v=0,y=0,E=0;l.sort(dM);for(let S=0,_=l.length;S<_;S++){let P=l[S],N=P.color,G=P.intensity,L=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],G);E++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,H=n.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=P.shadow.matrix,A++}i.directional[f]=k,f++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(N).multiplyScalar(G),k.distance=L,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[x]=k;let $=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,$.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[x]=$.matrix,P.castShadow){let H=n.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=O,w++}x++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(N).multiplyScalar(G),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let $=P.shadow,H=n.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(G),k.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[p]=k,p++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==A||I.numPointShadows!==M||I.numSpotShadows!==w||I.numSpotMaps!==v||I.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=w+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=E,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=A,I.numPointShadows=M,I.numSpotShadows=w,I.numSpotMaps=v,I.numLightProbes=E,i.version=uM++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let M=l[p];if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Jm(t){let e=new fM(t),n=[],i=[];function s(h){l.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function c(h){e.setupView(n,h)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function pM(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jm(t),e.set(s,[o])):r>=a.length?(o=new Jm(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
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
}`;function xM(t,e,n){let i=new va,s=new me,r=new me,a=new vt,o=new Vl({depthPacking:um}),c=new Gl,l={},h=n.maxTextureSize,u={[Li]:Un,[Un]:Li,[ri]:ri},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Od;let p=this.type;this.render=function(y,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let S=t.getRenderTarget(),_=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==Zi&&this.type===Zi,L=p===Zi&&this.type!==Zi;for(let O=0,k=y.length;O<k;O++){let $=y[O],H=$.shadow;if(H===void 0){Qe("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ie=H.getFrameExtents();if(s.multiply(ie),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y)),H.map===null||G===!0||L===!0){let Ce=this.type!==Zi?{minFilter:Vn,magFilter:Vn}:{};H.map!==null&&H.map.dispose(),H.map=new yi(s.x,s.y,Ce),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let le=H.getViewportCount();for(let Ce=0;Ce<le;Ce++){let et=H.getViewport(Ce);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),N.viewport(a),H.updateMatrices($,Ce),i=H.getFrustum(),w(E,I,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===Zi&&A(H,I),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(S,_,P)};function A(y,E){let I=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new yi(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,t.setRenderTarget(y.mapPass),t.clear(),t.renderBufferDirect(E,null,I,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,t.setRenderTarget(y.map),t.clear(),t.renderBufferDirect(E,null,I,f,x,null)}function M(y,E,I,S){let _=null,P=I.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)_=P;else if(_=I.isPointLight===!0?c:o,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=_.uuid,G=E.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let O=L[G];O===void 0&&(O=_.clone(),L[G]=O,E.addEventListener("dispose",v)),_=O}if(_.visible=E.visible,_.wireframe=E.wireframe,S===Zi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=t.properties.get(_);N.light=I}return _}function w(y,E,I,S,_){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&_===Zi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);let G=e.update(y),L=y.material;if(Array.isArray(L)){let O=G.groups;for(let k=0,$=O.length;k<$;k++){let H=O[k],ie=L[H.materialIndex];if(ie&&ie.visible){let le=M(y,ie,S,_);y.onBeforeShadow(t,y,E,I,G,le,H),t.renderBufferDirect(I,null,G,le,y,H),y.onAfterShadow(t,y,E,I,G,le,H)}}}else if(L.visible){let O=M(y,L,S,_);y.onBeforeShadow(t,y,E,I,G,O,null),t.renderBufferDirect(I,null,G,O,y,null),y.onAfterShadow(t,y,E,I,G,O,null)}}let N=y.children;for(let G=0,L=N.length;G<L;G++)w(N[G],E,I,S,_)}function v(y){y.target.removeEventListener("dispose",v);for(let I in l){let S=l[I],_=y.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var _M={[eh]:th,[nh]:rh,[ih]:ah,[_r]:sh,[th]:eh,[rh]:nh,[ah]:ih,[sh]:_r};function yM(t,e){function n(){let U=!1,xe=new vt,he=null,oe=new vt(0,0,0,0);return{setMask:function(ae){he!==ae&&!U&&(t.colorMask(ae,ae,ae,ae),he=ae)},setLocked:function(ae){U=ae},setClear:function(ae,J,_e,Ve,It){It===!0&&(ae*=Ve,J*=Ve,_e*=Ve),xe.set(ae,J,_e,Ve),oe.equals(xe)===!1&&(t.clearColor(ae,J,_e,Ve),oe.copy(xe))},reset:function(){U=!1,he=null,oe.set(-1,0,0,0)}}}function i(){let U=!1,xe=!1,he=null,oe=null,ae=null;return{setReversed:function(J){if(xe!==J){let _e=e.get("EXT_clip_control");J?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),xe=J;let Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return xe},setTest:function(J){J?Q(t.DEPTH_TEST):be(t.DEPTH_TEST)},setMask:function(J){he!==J&&!U&&(t.depthMask(J),he=J)},setFunc:function(J){if(xe&&(J=_M[J]),oe!==J){switch(J){case eh:t.depthFunc(t.NEVER);break;case th:t.depthFunc(t.ALWAYS);break;case nh:t.depthFunc(t.LESS);break;case _r:t.depthFunc(t.LEQUAL);break;case ih:t.depthFunc(t.EQUAL);break;case sh:t.depthFunc(t.GEQUAL);break;case rh:t.depthFunc(t.GREATER);break;case ah:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=J}},setLocked:function(J){U=J},setClear:function(J){ae!==J&&(xe&&(J=1-J),t.clearDepth(J),ae=J)},reset:function(){U=!1,he=null,oe=null,ae=null,xe=!1}}}function s(){let U=!1,xe=null,he=null,oe=null,ae=null,J=null,_e=null,Ve=null,It=null;return{setTest:function(_t){U||(_t?Q(t.STENCIL_TEST):be(t.STENCIL_TEST))},setMask:function(_t){xe!==_t&&!U&&(t.stencilMask(_t),xe=_t)},setFunc:function(_t,$t,Vt){(he!==_t||oe!==$t||ae!==Vt)&&(t.stencilFunc(_t,$t,Vt),he=_t,oe=$t,ae=Vt)},setOp:function(_t,$t,Vt){(J!==_t||_e!==$t||Ve!==Vt)&&(t.stencilOp(_t,$t,Vt),J=_t,_e=$t,Ve=Vt)},setLocked:function(_t){U=_t},setClear:function(_t){It!==_t&&(t.clearStencil(_t),It=_t)},reset:function(){U=!1,xe=null,he=null,oe=null,ae=null,J=null,_e=null,Ve=null,It=null}}}let r=new n,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,M=null,w=null,v=null,y=null,E=new Ge(0,0,0),I=0,S=!1,_=null,P=null,N=null,G=null,L=null,O=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=$>=2);let ie=null,le={},Ce=t.getParameter(t.SCISSOR_BOX),et=t.getParameter(t.VIEWPORT),it=new vt().fromArray(Ce),ut=new vt().fromArray(et);function dt(U,xe,he,oe){let ae=new Uint8Array(4),J=t.createTexture();t.bindTexture(U,J),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let _e=0;_e<he;_e++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(xe,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,ae):t.texImage2D(xe+_e,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ae);return J}let K={};K[t.TEXTURE_2D]=dt(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=dt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=dt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=dt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(t.DEPTH_TEST),a.setFunc(_r),ne(!1),ce(Fd),Q(t.CULL_FACE),se(Ji);function Q(U){h[U]!==!0&&(t.enable(U),h[U]=!0)}function be(U){h[U]!==!1&&(t.disable(U),h[U]=!1)}function Oe(U,xe){return u[U]!==xe?(t.bindFramebuffer(U,xe),u[U]=xe,U===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=xe),U===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=xe),!0):!1}function Re(U,xe){let he=f,oe=!1;if(U){he=d.get(xe),he===void 0&&(he=[],d.set(xe,he));let ae=U.textures;if(he.length!==ae.length||he[0]!==t.COLOR_ATTACHMENT0){for(let J=0,_e=ae.length;J<_e;J++)he[J]=t.COLOR_ATTACHMENT0+J;he.length=ae.length,oe=!0}}else he[0]!==t.BACK&&(he[0]=t.BACK,oe=!0);oe&&t.drawBuffers(he)}function tt(U){return g!==U?(t.useProgram(U),g=U,!0):!1}let St={[Vs]:t.FUNC_ADD,[B0]:t.FUNC_SUBTRACT,[k0]:t.FUNC_REVERSE_SUBTRACT};St[z0]=t.MIN,St[V0]=t.MAX;let Xe={[G0]:t.ZERO,[H0]:t.ONE,[W0]:t.SRC_COLOR,[Sl]:t.SRC_ALPHA,[$0]:t.SRC_ALPHA_SATURATE,[Z0]:t.DST_COLOR,[q0]:t.DST_ALPHA,[X0]:t.ONE_MINUS_SRC_COLOR,[wl]:t.ONE_MINUS_SRC_ALPHA,[J0]:t.ONE_MINUS_DST_COLOR,[Y0]:t.ONE_MINUS_DST_ALPHA,[K0]:t.CONSTANT_COLOR,[j0]:t.ONE_MINUS_CONSTANT_COLOR,[Q0]:t.CONSTANT_ALPHA,[em]:t.ONE_MINUS_CONSTANT_ALPHA};function se(U,xe,he,oe,ae,J,_e,Ve,It,_t){if(U===Ji){x===!0&&(be(t.BLEND),x=!1);return}if(x===!1&&(Q(t.BLEND),x=!0),U!==O0){if(U!==m||_t!==S){if((p!==Vs||w!==Vs)&&(t.blendEquation(t.FUNC_ADD),p=Vs,w=Vs),_t)switch(U){case xr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Er:t.blendFunc(t.ONE,t.ONE);break;case Bd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ct("WebGLState: Invalid blending: ",U);break}else switch(U){case xr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Er:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Bd:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",U);break}A=null,M=null,v=null,y=null,E.set(0,0,0),I=0,m=U,S=_t}return}ae=ae||xe,J=J||he,_e=_e||oe,(xe!==p||ae!==w)&&(t.blendEquationSeparate(St[xe],St[ae]),p=xe,w=ae),(he!==A||oe!==M||J!==v||_e!==y)&&(t.blendFuncSeparate(Xe[he],Xe[oe],Xe[J],Xe[_e]),A=he,M=oe,v=J,y=_e),(Ve.equals(E)===!1||It!==I)&&(t.blendColor(Ve.r,Ve.g,Ve.b,It),E.copy(Ve),I=It),m=U,S=!1}function R(U,xe){U.side===ri?be(t.CULL_FACE):Q(t.CULL_FACE);let he=U.side===Un;xe&&(he=!he),ne(he),U.blending===xr&&U.transparent===!1?se(Ji):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let oe=U.stencilWrite;o.setTest(oe),oe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(t.SAMPLE_ALPHA_TO_COVERAGE):be(t.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){_!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),_=U)}function ce(U){U!==U0?(Q(t.CULL_FACE),U!==P&&(U===Fd?t.cullFace(t.BACK):U===N0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):be(t.CULL_FACE),P=U}function ue(U){U!==N&&(k&&t.lineWidth(U),N=U)}function re(U,xe,he){U?(Q(t.POLYGON_OFFSET_FILL),(G!==xe||L!==he)&&(t.polygonOffset(xe,he),G=xe,L=he)):be(t.POLYGON_OFFSET_FILL)}function Ae(U){U?Q(t.SCISSOR_TEST):be(t.SCISSOR_TEST)}function ge(U){U===void 0&&(U=t.TEXTURE0+O-1),ie!==U&&(t.activeTexture(U),ie=U)}function Me(U,xe,he){he===void 0&&(ie===null?he=t.TEXTURE0+O-1:he=ie);let oe=le[he];oe===void 0&&(oe={type:void 0,texture:void 0},le[he]=oe),(oe.type!==U||oe.texture!==xe)&&(ie!==he&&(t.activeTexture(he),ie=he),t.bindTexture(U,xe||K[U]),oe.type=U,oe.texture=xe)}function C(){let U=le[ie];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{t.compressedTexImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function V(){try{t.compressedTexImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Z(){try{t.texSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function j(){try{t.texSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Y(){try{t.compressedTexSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Le(){try{t.compressedTexSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function pe(){try{t.texStorage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Be(){try{t.texStorage3D(...arguments)}catch(U){U("WebGLState:",U)}}function we(){try{t.texImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function te(){try{t.texImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function de(U){it.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),it.copy(U))}function qe(U){ut.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function Ye(U,xe){let he=l.get(xe);he===void 0&&(he=new WeakMap,l.set(xe,he));let oe=he.get(U);oe===void 0&&(oe=t.getUniformBlockIndex(xe,U.name),he.set(U,oe))}function Se(U,xe){let oe=l.get(xe).get(U);c.get(xe)!==oe&&(t.uniformBlockBinding(xe,oe,U.__bindingPointIndex),c.set(xe,oe))}function je(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},ie=null,le={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,M=null,w=null,v=null,y=null,E=new Ge(0,0,0),I=0,S=!1,_=null,P=null,N=null,G=null,L=null,it.set(0,0,t.canvas.width,t.canvas.height),ut.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:be,bindFramebuffer:Oe,drawBuffers:Re,useProgram:tt,setBlending:se,setMaterial:R,setFlipSided:ne,setCullFace:ce,setLineWidth:ue,setPolygonOffset:re,setScissorTest:Ae,activeTexture:ge,bindTexture:Me,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:we,texImage3D:te,updateUBOMapping:Ye,uniformBlockBinding:Se,texStorage2D:pe,texStorage3D:Be,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Le,scissor:de,viewport:qe,reset:je}}function vM(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Ro("canvas")}function x(C,b,V){let Z=1,j=Me(C);if((j.width>V||j.height>V)&&(Z=V/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(Z*j.width),Le=Math.floor(Z*j.height);u===void 0&&(u=g(Y,Le));let pe=b?g(Y,Le):u;return pe.width=Y,pe.height=Le,pe.getContext("2d").drawImage(C,0,0,Y,Le),Qe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Le+")."),pe}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){t.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(C,b,V,Z,j=!1){if(C!==null){if(t[C]!==void 0)return t[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=b;if(b===t.RED&&(V===t.FLOAT&&(Y=t.R32F),V===t.HALF_FLOAT&&(Y=t.R16F),V===t.UNSIGNED_BYTE&&(Y=t.R8)),b===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(Y=t.R8UI),V===t.UNSIGNED_SHORT&&(Y=t.R16UI),V===t.UNSIGNED_INT&&(Y=t.R32UI),V===t.BYTE&&(Y=t.R8I),V===t.SHORT&&(Y=t.R16I),V===t.INT&&(Y=t.R32I)),b===t.RG&&(V===t.FLOAT&&(Y=t.RG32F),V===t.HALF_FLOAT&&(Y=t.RG16F),V===t.UNSIGNED_BYTE&&(Y=t.RG8)),b===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(Y=t.RG8UI),V===t.UNSIGNED_SHORT&&(Y=t.RG16UI),V===t.UNSIGNED_INT&&(Y=t.RG32UI),V===t.BYTE&&(Y=t.RG8I),V===t.SHORT&&(Y=t.RG16I),V===t.INT&&(Y=t.RG32I)),b===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),V===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),V===t.UNSIGNED_INT&&(Y=t.RGB32UI),V===t.BYTE&&(Y=t.RGB8I),V===t.SHORT&&(Y=t.RGB16I),V===t.INT&&(Y=t.RGB32I)),b===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),V===t.UNSIGNED_INT&&(Y=t.RGBA32UI),V===t.BYTE&&(Y=t.RGBA8I),V===t.SHORT&&(Y=t.RGBA16I),V===t.INT&&(Y=t.RGBA32I)),b===t.RGB&&(V===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),V===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),b===t.RGBA){let Le=j?Eo:mt.getTransfer(Z);V===t.FLOAT&&(Y=t.RGBA32F),V===t.HALF_FLOAT&&(Y=t.RGBA16F),V===t.UNSIGNED_BYTE&&(Y=Le===Rt?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function w(C,b){let V;return C?b===null||b===Js||b===Ra?V=t.DEPTH24_STENCIL8:b===Fi?V=t.DEPTH32F_STENCIL8:b===Ca&&(V=t.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Js||b===Ra?V=t.DEPTH_COMPONENT24:b===Fi?V=t.DEPTH_COMPONENT32F:b===Ca&&(V=t.DEPTH_COMPONENT16),V}function v(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vn&&C.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function y(C){let b=C.target;b.removeEventListener("dispose",y),I(b),b.isVideoTexture&&h.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),_(b)}function I(C){let b=i.get(C);if(b.__webglInit===void 0)return;let V=C.source,Z=d.get(V);if(Z){let j=Z[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(C),Object.keys(Z).length===0&&d.delete(V)}i.remove(C)}function S(C){let b=i.get(C);t.deleteTexture(b.__webglTexture);let V=C.source,Z=d.get(V);delete Z[b.__cacheKey],a.memory.textures--}function _(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let j=0;j<b.__webglFramebuffer[Z].length;j++)t.deleteFramebuffer(b.__webglFramebuffer[Z][j]);else t.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)t.deleteFramebuffer(b.__webglFramebuffer[Z]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=C.textures;for(let Z=0,j=V.length;Z<j;Z++){let Y=i.get(V[Z]);Y.__webglTexture&&(t.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(V[Z])}i.remove(C)}let P=0;function N(){P=0}function G(){let C=P;return C>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function L(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function O(C,b){let V=i.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let Z=C.image;if(Z===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+b)}function k(C,b){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){K(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+b)}function $(C,b){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){K(V,C,b);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+b)}function H(C,b){let V=i.get(C);if(C.version>0&&V.__version!==C.version){Q(V,C,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+b)}let ie={[Tl]:t.REPEAT,[Wi]:t.CLAMP_TO_EDGE,[Al]:t.MIRRORED_REPEAT},le={[Vn]:t.NEAREST,[lm]:t.NEAREST_MIPMAP_NEAREST,[ac]:t.NEAREST_MIPMAP_LINEAR,[ei]:t.LINEAR,[hh]:t.LINEAR_MIPMAP_NEAREST,[Zs]:t.LINEAR_MIPMAP_LINEAR},Ce={[fm]:t.NEVER,[ym]:t.ALWAYS,[pm]:t.LESS,[Jd]:t.LEQUAL,[mm]:t.EQUAL,[_m]:t.GEQUAL,[gm]:t.GREATER,[xm]:t.NOTEQUAL};function et(C,b){if(b.type===Fi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ei||b.magFilter===hh||b.magFilter===ac||b.magFilter===Zs||b.minFilter===ei||b.minFilter===hh||b.minFilter===ac||b.minFilter===Zs)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,ie[b.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,ie[b.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,ie[b.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,le[b.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vn||b.minFilter!==ac&&b.minFilter!==Zs||b.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function it(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",y));let Z=b.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let Y=L(b);if(Y!==C.__cacheKey){j[Y]===void 0&&(j[Y]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[Y].usedTimes++;let Le=j[C.__cacheKey];Le!==void 0&&(j[C.__cacheKey].usedTimes--,Le.usedTimes===0&&S(b)),C.__cacheKey=Y,C.__webglTexture=j[Y].texture}return V}function ut(C,b,V){return Math.floor(Math.floor(C/V)/b)}function dt(C,b,V,Z){let Y=C.updateRanges;if(Y.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,V,Z,b.data);else{Y.sort((te,de)=>te.start-de.start);let Le=0;for(let te=1;te<Y.length;te++){let de=Y[Le],qe=Y[te],Ye=de.start+de.count,Se=ut(qe.start,b.width,4),je=ut(de.start,b.width,4);qe.start<=Ye+1&&Se===je&&ut(qe.start+qe.count-1,b.width,4)===Se?de.count=Math.max(de.count,qe.start+qe.count-de.start):(++Le,Y[Le]=qe)}Y.length=Le+1;let pe=t.getParameter(t.UNPACK_ROW_LENGTH),Be=t.getParameter(t.UNPACK_SKIP_PIXELS),we=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let te=0,de=Y.length;te<de;te++){let qe=Y[te],Ye=Math.floor(qe.start/4),Se=Math.ceil(qe.count/4),je=Ye%b.width,U=Math.floor(Ye/b.width),xe=Se,he=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,je),t.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,je,U,xe,he,V,Z,b.data)}C.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,pe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(t.UNPACK_SKIP_ROWS,we)}}function K(C,b,V){let Z=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=t.TEXTURE_3D);let j=it(C,b),Y=b.source;n.bindTexture(Z,C.__webglTexture,t.TEXTURE0+V);let Le=i.get(Y);if(Y.version!==Le.__version||j===!0){n.activeTexture(t.TEXTURE0+V);let pe=mt.getPrimaries(mt.workingColorSpace),Be=b.colorSpace===vs?null:mt.getPrimaries(b.colorSpace),we=b.colorSpace===vs||pe===Be?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let te=x(b.image,!1,s.maxTextureSize);te=ge(b,te);let de=r.convert(b.format,b.colorSpace),qe=r.convert(b.type),Ye=M(b.internalFormat,de,qe,b.colorSpace,b.isVideoTexture);et(Z,b);let Se,je=b.mipmaps,U=b.isVideoTexture!==!0,xe=Le.__version===void 0||j===!0,he=Y.dataReady,oe=v(b,te);if(b.isDepthTexture)Ye=w(b.format===Ia,b.type),xe&&(U?n.texStorage2D(t.TEXTURE_2D,1,Ye,te.width,te.height):n.texImage2D(t.TEXTURE_2D,0,Ye,te.width,te.height,0,de,qe,null));else if(b.isDataTexture)if(je.length>0){U&&xe&&n.texStorage2D(t.TEXTURE_2D,oe,Ye,je[0].width,je[0].height);for(let ae=0,J=je.length;ae<J;ae++)Se=je[ae],U?he&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,Se.width,Se.height,de,qe,Se.data):n.texImage2D(t.TEXTURE_2D,ae,Ye,Se.width,Se.height,0,de,qe,Se.data);b.generateMipmaps=!1}else U?(xe&&n.texStorage2D(t.TEXTURE_2D,oe,Ye,te.width,te.height),he&&dt(b,te,de,qe)):n.texImage2D(t.TEXTURE_2D,0,Ye,te.width,te.height,0,de,qe,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,oe,Ye,je[0].width,je[0].height,te.depth);for(let ae=0,J=je.length;ae<J;ae++)if(Se=je[ae],b.format!==Mi)if(de!==null)if(U){if(he)if(b.layerUpdates.size>0){let _e=rf(Se.width,Se.height,b.format,b.type);for(let Ve of b.layerUpdates){let It=Se.data.subarray(Ve*_e/Se.data.BYTES_PER_ELEMENT,(Ve+1)*_e/Se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,Ve,Se.width,Se.height,1,de,It)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,Se.width,Se.height,te.depth,de,Se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,Ye,Se.width,Se.height,te.depth,0,Se.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?he&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,Se.width,Se.height,te.depth,de,qe,Se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,Ye,Se.width,Se.height,te.depth,0,de,qe,Se.data)}else{U&&xe&&n.texStorage2D(t.TEXTURE_2D,oe,Ye,je[0].width,je[0].height);for(let ae=0,J=je.length;ae<J;ae++)Se=je[ae],b.format!==Mi?de!==null?U?he&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,Se.width,Se.height,de,Se.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,Ye,Se.width,Se.height,0,Se.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?he&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,Se.width,Se.height,de,qe,Se.data):n.texImage2D(t.TEXTURE_2D,ae,Ye,Se.width,Se.height,0,de,qe,Se.data)}else if(b.isDataArrayTexture)if(U){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,oe,Ye,te.width,te.height,te.depth),he)if(b.layerUpdates.size>0){let ae=rf(te.width,te.height,b.format,b.type);for(let J of b.layerUpdates){let _e=te.data.subarray(J*ae/te.data.BYTES_PER_ELEMENT,(J+1)*ae/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,de,qe,_e)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,qe,te.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ye,te.width,te.height,te.depth,0,de,qe,te.data);else if(b.isData3DTexture)U?(xe&&n.texStorage3D(t.TEXTURE_3D,oe,Ye,te.width,te.height,te.depth),he&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,qe,te.data)):n.texImage3D(t.TEXTURE_3D,0,Ye,te.width,te.height,te.depth,0,de,qe,te.data);else if(b.isFramebufferTexture){if(xe)if(U)n.texStorage2D(t.TEXTURE_2D,oe,Ye,te.width,te.height);else{let ae=te.width,J=te.height;for(let _e=0;_e<oe;_e++)n.texImage2D(t.TEXTURE_2D,_e,Ye,ae,J,0,de,qe,null),ae>>=1,J>>=1}}else if(je.length>0){if(U&&xe){let ae=Me(je[0]);n.texStorage2D(t.TEXTURE_2D,oe,Ye,ae.width,ae.height)}for(let ae=0,J=je.length;ae<J;ae++)Se=je[ae],U?he&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,de,qe,Se):n.texImage2D(t.TEXTURE_2D,ae,Ye,de,qe,Se);b.generateMipmaps=!1}else if(U){if(xe){let ae=Me(te);n.texStorage2D(t.TEXTURE_2D,oe,Ye,ae.width,ae.height)}he&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,de,qe,te)}else n.texImage2D(t.TEXTURE_2D,0,Ye,de,qe,te);m(b)&&p(Z),Le.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,V){if(b.image.length!==6)return;let Z=it(C,b),j=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+V);let Y=i.get(j);if(j.version!==Y.__version||Z===!0){n.activeTexture(t.TEXTURE0+V);let Le=mt.getPrimaries(mt.workingColorSpace),pe=b.colorSpace===vs?null:mt.getPrimaries(b.colorSpace),Be=b.colorSpace===vs||Le===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,te=b.image[0]&&b.image[0].isDataTexture,de=[];for(let J=0;J<6;J++)!we&&!te?de[J]=x(b.image[J],!0,s.maxCubemapSize):de[J]=te?b.image[J].image:b.image[J],de[J]=ge(b,de[J]);let qe=de[0],Ye=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),je=M(b.internalFormat,Ye,Se,b.colorSpace),U=b.isVideoTexture!==!0,xe=Y.__version===void 0||Z===!0,he=j.dataReady,oe=v(b,qe);et(t.TEXTURE_CUBE_MAP,b);let ae;if(we){U&&xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,je,qe.width,qe.height);for(let J=0;J<6;J++){ae=de[J].mipmaps;for(let _e=0;_e<ae.length;_e++){let Ve=ae[_e];b.format!==Mi?Ye!==null?U?he&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,Ve.width,Ve.height,Ye,Ve.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,je,Ve.width,Ve.height,0,Ve.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,Ve.width,Ve.height,Ye,Se,Ve.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,je,Ve.width,Ve.height,0,Ye,Se,Ve.data)}}}else{if(ae=b.mipmaps,U&&xe){ae.length>0&&oe++;let J=Me(de[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,je,J.width,J.height)}for(let J=0;J<6;J++)if(te){U?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,de[J].width,de[J].height,Ye,Se,de[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,de[J].width,de[J].height,0,Ye,Se,de[J].data);for(let _e=0;_e<ae.length;_e++){let It=ae[_e].image[J].image;U?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,It.width,It.height,Ye,Se,It.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,je,It.width,It.height,0,Ye,Se,It.data)}}else{U?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ye,Se,de[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Ye,Se,de[J]);for(let _e=0;_e<ae.length;_e++){let Ve=ae[_e];U?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,Ye,Se,Ve.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,je,Ye,Se,Ve.image[J])}}}m(b)&&p(t.TEXTURE_CUBE_MAP),Y.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function be(C,b,V,Z,j,Y){let Le=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Be=M(V.internalFormat,Le,pe,V.colorSpace),we=i.get(b),te=i.get(V);if(te.__renderTarget=b,!we.__hasExternalTextures){let de=Math.max(1,b.width>>Y),qe=Math.max(1,b.height>>Y);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,Y,Be,de,qe,b.depth,0,Le,pe,null):n.texImage2D(j,Y,Be,de,qe,0,Le,pe,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),re(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,j,te.__webglTexture,0,ue(b)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Z,j,te.__webglTexture,Y),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(C,b,V){if(t.bindRenderbuffer(t.RENDERBUFFER,C),b.depthBuffer){let Z=b.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=w(b.stencilBuffer,j),Le=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=ue(b);re(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pe,Y,b.width,b.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,pe,Y,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Y,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Le,t.RENDERBUFFER,C)}else{let Z=b.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],Le=r.convert(Y.format,Y.colorSpace),pe=r.convert(Y.type),Be=M(Y.internalFormat,Le,pe,Y.colorSpace),we=ue(b);V&&re(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,we,Be,b.width,b.height):re(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we,Be,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Be,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Re(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let j=Z.__webglTexture,Y=ue(b);if(b.depthTexture.format===fa)re(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,j,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,j,0);else if(b.depthTexture.format===Ia)re(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,j,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function tt(C){let b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=Z}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?Re(b.__webglFramebuffer[0],C):Re(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=t.createRenderbuffer(),Oe(b.__webglDepthbuffer[Z],C,!1);else{let j=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[Z];t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,Y)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Oe(b.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,Y)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function St(C,b,V){let Z=i.get(C);b!==void 0&&be(Z.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&tt(C)}function Xe(C){let b=C.texture,V=i.get(C),Z=i.get(b);C.addEventListener("dispose",E);let j=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Le=j.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=t.createTexture()),Z.__version=b.version,a.memory.textures++),Y){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Be=0;Be<b.mipmaps.length;Be++)V.__webglFramebuffer[pe][Be]=t.createFramebuffer()}else V.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)V.__webglFramebuffer[pe]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(Le)for(let pe=0,Be=j.length;pe<Be;pe++){let we=i.get(j[pe]);we.__webglTexture===void 0&&(we.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<j.length;pe++){let Be=j[pe];V.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);let we=r.convert(Be.format,Be.colorSpace),te=r.convert(Be.type),de=M(Be.internalFormat,we,te,Be.colorSpace,C.isXRRenderTarget===!0),qe=ue(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,qe,de,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),Oe(V.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Y){n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),et(t.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)be(V.__webglFramebuffer[pe][Be],C,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be);else be(V.__webglFramebuffer[pe],C,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Le){for(let pe=0,Be=j.length;pe<Be;pe++){let we=j[pe],te=i.get(we),de=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(de,te.__webglTexture),et(de,we),be(V.__webglFramebuffer,C,we,t.COLOR_ATTACHMENT0+pe,de,0),m(we)&&p(de)}n.unbindTexture()}else{let pe=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(pe,Z.__webglTexture),et(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)be(V.__webglFramebuffer[Be],C,b,t.COLOR_ATTACHMENT0,pe,Be);else be(V.__webglFramebuffer,C,b,t.COLOR_ATTACHMENT0,pe,0);m(b)&&p(pe),n.unbindTexture()}C.depthBuffer&&tt(C)}function se(C){let b=C.textures;for(let V=0,Z=b.length;V<Z;V++){let j=b[V];if(m(j)){let Y=A(C),Le=i.get(j).__webglTexture;n.bindTexture(Y,Le),p(Y),n.unbindTexture()}}}let R=[],ne=[];function ce(C){if(C.samples>0){if(re(C)===!1){let b=C.textures,V=C.width,Z=C.height,j=t.COLOR_BUFFER_BIT,Y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Le=i.get(C),pe=b.length>1;if(pe)for(let we=0;we<b.length;we++)n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Be=C.texture.mipmaps;Be&&Be.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let we=0;we<b.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Le.__webglColorRenderbuffer[we]);let te=i.get(b[we]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,te,0)}t.blitFramebuffer(0,0,V,Z,0,0,V,Z,j,t.NEAREST),c===!0&&(R.length=0,ne.length=0,R.push(t.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(R.push(Y),ne.push(Y),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ne)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,R))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let we=0;we<b.length;we++){n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,Le.__webglColorRenderbuffer[we]);let te=i.get(b[we]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,te,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function ue(C){return Math.min(s.maxSamples,C.samples)}function re(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ge(C,b){let V=C.colorSpace,Z=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==yr&&V!==vs&&(mt.getTransfer(V)===Rt?(Z!==Mi||j!==Ni)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",V)),b}function Me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=St,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=re}function bM(t,e){function n(i,s=vs){let r,a=mt.getTransfer(s);if(i===Ni)return t.UNSIGNED_BYTE;if(i===dh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Wd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Xd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gd)return t.BYTE;if(i===Hd)return t.SHORT;if(i===Ca)return t.UNSIGNED_SHORT;if(i===uh)return t.INT;if(i===Js)return t.UNSIGNED_INT;if(i===Fi)return t.FLOAT;if(i===ys)return t.HALF_FLOAT;if(i===qd)return t.ALPHA;if(i===Yd)return t.RGB;if(i===Mi)return t.RGBA;if(i===fa)return t.DEPTH_COMPONENT;if(i===Ia)return t.DEPTH_STENCIL;if(i===ph)return t.RED;if(i===mh)return t.RED_INTEGER;if(i===gh)return t.RG;if(i===xh)return t.RG_INTEGER;if(i===_h)return t.RGBA_INTEGER;if(i===oc||i===cc||i===lc||i===hc)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yh||i===vh||i===bh||i===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sh||i===wh||i===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sh||i===wh)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Th)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ah||i===Eh||i===Ch||i===Rh||i===Ih||i===Ph||i===Lh||i===Dh||i===Uh||i===Nh||i===Fh||i===Oh||i===Bh||i===kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ah)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ch)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ih)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ph)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zh||i===Vh||i===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zh)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Wh||i===Xh||i===qh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SM=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Gn({vertexShader:MM,fragmentShader:SM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ht(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends ms{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new xf,p={},A=n.getContextAttributes(),M=null,w=null,v=[],y=[],E=new me,I=null,S=new ln;S.viewport=new vt;let _=new ln;_.viewport=new vt;let P=[S,_],N=new Ql,G=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=v[K];return Q===void 0&&(Q=new _a,v[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=v[K];return Q===void 0&&(Q=new _a,v[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=v[K];return Q===void 0&&(Q=new _a,v[K]=Q),Q.getHandSpace()};function O(K){let Q=y.indexOf(K.inputSource);if(Q===-1)return;let be=v[Q];be!==void 0&&(be.update(K.inputSource,K.frame,l||a),be.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let K=0;K<v.length;K++){let Q=y[K];Q!==null&&(y[K]=null,v[K].disconnect(Q))}G=null,L=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(M),f=null,d=null,u=null,s=null,w=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),A.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,Re=null;A.depth&&(Re=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,be=A.stencil?Ia:fa,Oe=A.stencil?Ra:Js);let tt={colorFormat:n.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new yi(d.textureWidth,d.textureHeight,{format:Mi,type:Ni,depthTexture:new zo(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new yi(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let Q=0;Q<K.removed.length;Q++){let be=K.removed[Q],Oe=y.indexOf(be);Oe>=0&&(y[Oe]=null,v[Oe].disconnect(be))}for(let Q=0;Q<K.added.length;Q++){let be=K.added[Q],Oe=y.indexOf(be);if(Oe===-1){for(let tt=0;tt<v.length;tt++)if(tt>=y.length){y.push(be),Oe=tt;break}else if(y[tt]===null){y[tt]=be,Oe=tt;break}if(Oe===-1)break}let Re=v[Oe];Re&&Re.connect(be)}}let H=new D,ie=new D;function le(K,Q,be){H.setFromMatrixPosition(Q.matrixWorld),ie.setFromMatrixPosition(be.matrixWorld);let Oe=H.distanceTo(ie),Re=Q.projectionMatrix.elements,tt=be.projectionMatrix.elements,St=Re[14]/(Re[10]-1),Xe=Re[14]/(Re[10]+1),se=(Re[9]+1)/Re[5],R=(Re[9]-1)/Re[5],ne=(Re[8]-1)/Re[0],ce=(tt[8]+1)/tt[0],ue=St*ne,re=St*ce,Ae=Oe/(-ne+ce),ge=Ae*-ne;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ge),K.translateZ(Ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Me=St+Ae,C=Xe+Ae,b=ue-ge,V=re+(Oe-ge),Z=se*Xe/C*Me,j=R*Xe/C*Me;K.projectionMatrix.makePerspective(b,V,Z,j,Me,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ce(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,be=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(be=m.depthFar)),N.near=_.near=S.near=Q,N.far=_.far=S.far=be,(G!==N.near||L!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,L=N.far),N.layers.mask=K.layers.mask|6,S.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;let Oe=K.parent,Re=N.cameras;Ce(N,Oe);for(let tt=0;tt<Re.length;tt++)Ce(Re[tt],Oe);Re.length===2?le(N,S,_):N.projectionMatrix.copy(S.projectionMatrix),et(K,N,Oe)};function et(K,Q,be){be===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let it=null;function ut(K,Q){if(h=Q.getViewerPose(l||a),g=Q,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Oe=!1;be.length!==N.cameras.length&&(N.cameras.length=0,Oe=!0);for(let Xe=0;Xe<be.length;Xe++){let se=be[Xe],R=null;if(f!==null)R=f.getViewport(se);else{let ce=u.getViewSubImage(d,se);R=ce.viewport,Xe===0&&(e.setRenderTargetTextures(w,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(w))}let ne=P[Xe];ne===void 0&&(ne=new ln,ne.layers.enable(Xe),ne.viewport=new vt,P[Xe]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(R.x,R.y,R.width,R.height),Xe===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Oe===!0&&N.cameras.push(ne)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Xe=u.getDepthInformation(be[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Xe=0;Xe<be.length;Xe++){let se=be[Xe].camera;if(se){let R=p[se];R||(R=new Vo,p[se]=R);let ne=u.getCameraImage(se);R.sourceTexture=ne}}}}for(let be=0;be<v.length;be++){let Oe=y[be],Re=v[be];Oe!==null&&Re!==void 0&&Re.update(Oe,Q,l||a)}it&&it(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let dt=new $m;dt.setAnimationLoop(ut),this.setAnimationLoop=function(K){it=K},this.dispose=function(){}}},Lr=new Di,wM=new bt;function TM(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ef(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,M,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,A,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),M=A.envMap,w=A.envMapRotation;M&&(m.envMap.value=M,Lr.copy(w),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),m.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(Lr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=M*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AM(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let w=M.program;i.uniformBlockBinding(A,w)}function l(A,M){let w=s[A.id];w===void 0&&(g(A),w=h(A),s[A.id]=w,A.addEventListener("dispose",m));let v=M.program;i.updateUBOMapping(A,v);let y=e.render.frame;r[A.id]!==y&&(d(A),r[A.id]=y)}function h(A){let M=u();A.__bindingPointIndex=M;let w=t.createBuffer(),v=A.__size,y=A.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,v,y),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,w),w}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let M=s[A.id],w=A.uniforms,v=A.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let y=0,E=w.length;y<E;y++){let I=Array.isArray(w[y])?w[y]:[w[y]];for(let S=0,_=I.length;S<_;S++){let P=I[S];if(f(P,y,S,v)===!0){let N=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],L=0;for(let O=0;O<G.length;O++){let k=G[O],$=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,t.bufferSubData(t.UNIFORM_BUFFER,N+L,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,N,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(A,M,w,v){let y=A.value,E=M+"_"+w;if(v[E]===void 0)return typeof y=="number"||typeof y=="boolean"?v[E]=y:v[E]=y.clone(),!0;{let I=v[E];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return v[E]=y,!0}else if(I.equals(y)===!1)return I.copy(y),!0}return!1}function g(A){let M=A.uniforms,w=0,v=16;for(let E=0,I=M.length;E<I;E++){let S=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,P=S.length;_<P;_++){let N=S[_],G=Array.isArray(N.value)?N.value:[N.value];for(let L=0,O=G.length;L<O;L++){let k=G[L],$=x(k),H=w%v,ie=H%$.boundary,le=H+ie;w+=ie,le!==0&&v-le<$.storage&&(w+=v-le),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=$.storage}}}let y=w%v;return y>0&&(w+=v-y),A.__size=w,A.__cache={},this}function x(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Qe("WebGLRenderer: Unsupported uniform value type.",A),M}function m(A){let M=A.target;M.removeEventListener("dispose",m);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let A in s)t.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var EM=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),bs=null;function CM(){return bs===null&&(bs=new Oo(EM,32,32,gh,ys),bs.minFilter=ei,bs.magFilter=ei,bs.wrapS=Wi,bs.wrapT=Wi,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var Kh=class{constructor(e={}){let{canvas:n=vm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Set([_h,xh,mh]),x=new Set([Ni,Js,Ca,Ra,dh,fh]),m=new Uint32Array(4),p=new Int32Array(4),A=null,M=null,w=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=wn;let I=0,S=0,_=null,P=-1,N=null,G=new vt,L=new vt,O=null,k=new Ge(0),$=0,H=n.width,ie=n.height,le=1,Ce=null,et=null,it=new vt(0,0,H,ie),ut=new vt(0,0,H,ie),dt=!1,K=new va,Q=!1,be=!1,Oe=new bt,Re=new D,tt=new vt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function se(){return _===null?le:1}let R=i;function ne(T,B){return n.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"181"}`),n.addEventListener("webglcontextlost",ae,!1),n.addEventListener("webglcontextrestored",J,!1),n.addEventListener("webglcontextcreationerror",_e,!1),R===null){let B="webgl2";if(R=ne(B,T),R===null)throw ne(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let ce,ue,re,Ae,ge,Me,C,b,V,Z,j,Y,Le,pe,Be,we,te,de,qe,Ye,Se,je,U,xe;function he(){ce=new Wv(R),ce.init(),je=new bM(R,ce),ue=new Nv(R,ce,e,je),re=new yM(R,ce),ue.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),Ae=new Yv(R),ge=new aM,Me=new vM(R,ce,re,ge,ue,je,Ae),C=new Ov(y),b=new Hv(y),V=new K2(R),U=new Dv(R,V),Z=new Xv(R,V,Ae,U),j=new Jv(R,Z,V,Ae),qe=new Zv(R,ue,Me),we=new Fv(ge),Y=new rM(y,C,b,ce,ue,U,we),Le=new TM(y,ge),pe=new cM,Be=new pM(ce),de=new Lv(y,C,b,re,j,f,c),te=new xM(y,j,ue),xe=new AM(R,Ae,ue,re),Ye=new Uv(R,ce,Ae),Se=new qv(R,ce,Ae),Ae.programs=Y.programs,y.capabilities=ue,y.extensions=ce,y.properties=ge,y.renderLists=pe,y.shadowMap=te,y.state=re,y.info=Ae}he();let oe=new _f(y,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(H,ie,!1))},this.getSize=function(T){return T.set(H,ie)},this.setSize=function(T,B,X=!0){if(oe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,ie=B,n.width=Math.floor(T*le),n.height=Math.floor(B*le),X===!0&&(n.style.width=T+"px",n.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(H*le,ie*le).floor()},this.setDrawingBufferSize=function(T,B,X){H=T,ie=B,le=X,n.width=Math.floor(T*X),n.height=Math.floor(B*X),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,B,X,q){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,B,X,q),re.viewport(G.copy(it).multiplyScalar(le).round())},this.getScissor=function(T){return T.copy(ut)},this.setScissor=function(T,B,X,q){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,B,X,q),re.scissor(L.copy(ut).multiplyScalar(le).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){re.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Ce=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,X=!0){let q=0;if(T){let z=!1;if(_!==null){let fe=_.texture.format;z=g.has(fe)}if(z){let fe=_.texture.type,ve=x.has(fe),Ie=de.getClearColor(),Te=de.getClearAlpha(),Ze=Ie.r,Ke=Ie.g,ke=Ie.b;ve?(m[0]=Ze,m[1]=Ke,m[2]=ke,m[3]=Te,R.clearBufferuiv(R.COLOR,0,m)):(p[0]=Ze,p[1]=Ke,p[2]=ke,p[3]=Te,R.clearBufferiv(R.COLOR,0,p))}else q|=R.COLOR_BUFFER_BIT}B&&(q|=R.DEPTH_BUFFER_BIT),X&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ae,!1),n.removeEventListener("webglcontextrestored",J,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),de.dispose(),pe.dispose(),Be.dispose(),ge.dispose(),C.dispose(),b.dispose(),j.dispose(),U.dispose(),xe.dispose(),Y.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",lr),oe.removeEventListener("sessionend",hr),Gi.stop()};function ae(T){T.preventDefault(),Qd("WebGLRenderer: Context Lost."),E=!0}function J(){Qd("WebGLRenderer: Context Restored."),E=!1;let T=Ae.autoReset,B=te.enabled,X=te.autoUpdate,q=te.needsUpdate,z=te.type;he(),Ae.autoReset=T,te.enabled=B,te.autoUpdate=X,te.needsUpdate=q,te.type=z}function _e(T){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ve(T){let B=T.target;B.removeEventListener("dispose",Ve),It(B)}function It(T){_t(T),ge.remove(T)}function _t(T){let B=ge.get(T).programs;B!==void 0&&(B.forEach(function(X){Y.releaseProgram(X)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,X,q,z,fe){B===null&&(B=St);let ve=z.isMesh&&z.matrixWorld.determinant()<0,Ie=Kr(T,B,X,q,z);re.setMaterial(q,ve);let Te=X.index,Ze=1;if(q.wireframe===!0){if(Te=Z.getWireframeAttribute(X),Te===void 0)return;Ze=2}let Ke=X.drawRange,ke=X.attributes.position,at=Ke.start*Ze,wt=(Ke.start+Ke.count)*Ze;fe!==null&&(at=Math.max(at,fe.start*Ze),wt=Math.min(wt,(fe.start+fe.count)*Ze)),Te!==null?(at=Math.max(at,0),wt=Math.min(wt,Te.count)):ke!=null&&(at=Math.max(at,0),wt=Math.min(wt,ke.count));let Bt=wt-at;if(Bt<0||Bt===1/0)return;U.setup(z,q,Ie,X,Te);let Ut,Tt=Ye;if(Te!==null&&(Ut=V.get(Te),Tt=Se,Tt.setIndex(Ut)),z.isMesh)q.wireframe===!0?(re.setLineWidth(q.wireframeLinewidth*se()),Tt.setMode(R.LINES)):Tt.setMode(R.TRIANGLES);else if(z.isLine){let We=q.linewidth;We===void 0&&(We=1),re.setLineWidth(We*se()),z.isLineSegments?Tt.setMode(R.LINES):z.isLineLoop?Tt.setMode(R.LINE_LOOP):Tt.setMode(R.LINE_STRIP)}else z.isPoints?Tt.setMode(R.POINTS):z.isSprite&&Tt.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ma("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let We=z._multiDrawStarts,Lt=z._multiDrawCounts,ft=z._multiDrawCount,xn=Te?V.get(Te).bytesPerElement:1,Ds=ge.get(q).currentProgram.getUniforms();for(let Sn=0;Sn<ft;Sn++)Ds.setValue(R,"_gl_DrawID",Sn),Tt.render(We[Sn]/xn,Lt[Sn])}else if(z.isInstancedMesh)Tt.renderInstances(at,Bt,z.count);else if(X.isInstancedBufferGeometry){let We=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,We);Tt.renderInstances(at,Bt,Lt)}else Tt.render(at,Bt)};function $t(T,B,X){T.transparent===!0&&T.side===ri&&T.forceSinglePass===!1?(T.side=Un,T.needsUpdate=!0,Gt(T,B,X),T.side=Li,T.needsUpdate=!0,Gt(T,B,X),T.side=ri):Gt(T,B,X)}this.compile=function(T,B,X=null){X===null&&(X=T),M=Be.get(X),M.init(B),v.push(M),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights();let q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let fe=z.material;if(fe)if(Array.isArray(fe))for(let ve=0;ve<fe.length;ve++){let Ie=fe[ve];$t(Ie,X,z),q.add(Ie)}else $t(fe,X,z),q.add(fe)}),M=v.pop(),q},this.compileAsync=function(T,B,X=null){let q=this.compile(T,B,X);return new Promise(z=>{function fe(){if(q.forEach(function(ve){ge.get(ve).currentProgram.isReady()&&q.delete(ve)}),q.size===0){z(T);return}setTimeout(fe,10)}ce.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Vt=null;function cr(T){Vt&&Vt(T)}function lr(){Gi.stop()}function hr(){Gi.start()}let Gi=new $m;Gi.setAnimationLoop(cr),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(T){Vt=T,oe.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},oe.addEventListener("sessionstart",lr),oe.addEventListener("sessionend",hr),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,_),M=Be.get(T,v.length),M.init(B),v.push(M),Oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Oe,Pi,B.reversedDepth),be=this.localClippingEnabled,Q=we.init(this.clippingPlanes,be),A=pe.get(T,w.length),A.init(),w.push(A),oe.enabled===!0&&oe.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&$r(fe,B,-1/0,y.sortObjects)}$r(T,B,0,y.sortObjects),A.finish(),y.sortObjects===!0&&A.sort(Ce,et),Xe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Xe&&de.addToRenderList(A,T),this.info.render.frame++,Q===!0&&we.beginShadows();let X=M.state.shadowsArray;te.render(X,T,B),Q===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=A.opaque,z=A.transmissive;if(M.setupLights(),B.isArrayCamera){let fe=B.cameras;if(z.length>0)for(let ve=0,Ie=fe.length;ve<Ie;ve++){let Te=fe[ve];Is(q,z,T,Te)}Xe&&de.render(T);for(let ve=0,Ie=fe.length;ve<Ie;ve++){let Te=fe[ve];Ei(A,T,Te,Te.viewport)}}else z.length>0&&Is(q,z,T,B),Xe&&de.render(T),Ei(A,T,B);_!==null&&S===0&&(Me.updateMultisampleRenderTarget(_),Me.updateRenderTargetMipmap(_)),T.isScene===!0&&T.onAfterRender(y,T,B),U.resetDefaultState(),P=-1,N=null,v.pop(),v.length>0?(M=v[v.length-1],Q===!0&&we.setGlobalState(y.clippingPlanes,M.state.camera)):M=null,w.pop(),w.length>0?A=w[w.length-1]:A=null};function $r(T,B,X,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){q&&tt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Oe);let ve=j.update(T),Ie=T.material;Ie.visible&&A.push(T,ve,Ie,X,tt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let ve=j.update(T),Ie=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),tt.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),tt.copy(ve.boundingSphere.center)),tt.applyMatrix4(T.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ie)){let Te=ve.groups;for(let Ze=0,Ke=Te.length;Ze<Ke;Ze++){let ke=Te[Ze],at=Ie[ke.materialIndex];at&&at.visible&&A.push(T,ve,at,X,tt.z,ke)}}else Ie.visible&&A.push(T,ve,Ie,X,tt.z,null)}}let fe=T.children;for(let ve=0,Ie=fe.length;ve<Ie;ve++)$r(fe[ve],B,X,q)}function Ei(T,B,X,q){let{opaque:z,transmissive:fe,transparent:ve}=T;M.setupLightsView(X),Q===!0&&we.setGlobalState(y.clippingPlanes,X),q&&re.viewport(G.copy(q)),z.length>0&&Ps(z,B,X),fe.length>0&&Ps(fe,B,X),ve.length>0&&Ps(ve,B,X),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Is(T,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[q.id]===void 0&&(M.state.transmissionRenderTarget[q.id]=new yi(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ys:Ni,minFilter:Zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let fe=M.state.transmissionRenderTarget[q.id],ve=q.viewport||G;fe.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Te=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(k),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),Xe&&de.render(X);let Ke=y.toneMapping;y.toneMapping=_s;let ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Q===!0&&we.setGlobalState(y.clippingPlanes,q),Ps(T,X,q),Me.updateMultisampleRenderTarget(fe),Me.updateRenderTargetMipmap(fe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let wt=0,Bt=B.length;wt<Bt;wt++){let Ut=B[wt],{object:Tt,geometry:We,material:Lt,group:ft}=Ut;if(Lt.side===ri&&Tt.layers.test(q.layers)){let xn=Lt.side;Lt.side=Un,Lt.needsUpdate=!0,Yu(Tt,X,q,We,Lt,ft),Lt.side=xn,Lt.needsUpdate=!0,at=!0}}at===!0&&(Me.updateMultisampleRenderTarget(fe),Me.updateRenderTargetMipmap(fe))}y.setRenderTarget(Ie,Te,Ze),y.setClearColor(k,$),ke!==void 0&&(q.viewport=ke),y.toneMapping=Ke}function Ps(T,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,fe=T.length;z<fe;z++){let ve=T[z],{object:Ie,geometry:Te,group:Ze}=ve,Ke=ve.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),Ie.layers.test(X.layers)&&Yu(Ie,B,X,Te,Ke,Ze)}}function Yu(T,B,X,q,z,fe){T.onBeforeRender(y,B,X,q,z,fe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(y,B,X,q,T,fe),z.transparent===!0&&z.side===ri&&z.forceSinglePass===!1?(z.side=Un,z.needsUpdate=!0,y.renderBufferDirect(X,B,q,z,T,fe),z.side=Li,z.needsUpdate=!0,y.renderBufferDirect(X,B,q,z,T,fe),z.side=ri):y.renderBufferDirect(X,B,q,z,T,fe),T.onAfterRender(y,B,X,q,z,fe)}function Gt(T,B,X){B.isScene!==!0&&(B=St);let q=ge.get(T),z=M.state.lights,fe=M.state.shadowsArray,ve=z.state.version,Ie=Y.getParameters(T,z.state,fe,B,X),Te=Y.getProgramCacheKey(Ie),Ze=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?b:C).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ze===void 0&&(T.addEventListener("dispose",Ve),Ze=new Map,q.programs=Ze);let Ke=Ze.get(Te);if(Ke!==void 0){if(q.currentProgram===Ke&&q.lightsStateVersion===ve)return Kn(T,Ie),Ke}else Ie.uniforms=Y.getUniforms(T),T.onBeforeCompile(Ie,y),Ke=Y.acquireProgram(Ie,Te),Ze.set(Te,Ke),q.uniforms=Ie.uniforms;let ke=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=we.uniform),Kn(T,Ie),q.needsLights=qc(T),q.lightsStateVersion=ve,q.needsLights&&(ke.ambientLightColor.value=z.state.ambient,ke.lightProbe.value=z.state.probe,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.directionalShadowMap.value=z.state.directionalShadowMap,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotShadowMap.value=z.state.spotShadowMap,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMap.value=z.state.pointShadowMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Ke,q.uniformsList=null,Ke}function Ls(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Da.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Kn(T,B){let X=ge.get(T);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Kr(T,B,X,q,z){B.isScene!==!0&&(B=St),Me.resetTextureUnits();let fe=B.fog,ve=q.isMeshStandardMaterial?B.environment:null,Ie=_===null?y.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:yr,Te=(q.isMeshStandardMaterial?b:C).get(q.envMap||ve),Ze=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ke=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!X.morphAttributes.position,at=!!X.morphAttributes.normal,wt=!!X.morphAttributes.color,Bt=_s;q.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let Ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Tt=Ut!==void 0?Ut.length:0,We=ge.get(q),Lt=M.state.lights;if(Q===!0&&(be===!0||T!==N)){let Ue=T===N&&q.id===P;we.setState(q,T,Ue)}let ft=!1;q.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Lt.state.version||We.outputColorSpace!==Ie||z.isBatchedMesh&&We.batching===!1||!z.isBatchedMesh&&We.batching===!0||z.isBatchedMesh&&We.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&We.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&We.instancing===!1||!z.isInstancedMesh&&We.instancing===!0||z.isSkinnedMesh&&We.skinning===!1||!z.isSkinnedMesh&&We.skinning===!0||z.isInstancedMesh&&We.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&We.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&We.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&We.instancingMorph===!1&&z.morphTexture!==null||We.envMap!==Te||q.fog===!0&&We.fog!==fe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==we.numPlanes||We.numIntersection!==we.numIntersection)||We.vertexAlphas!==Ze||We.vertexTangents!==Ke||We.morphTargets!==ke||We.morphNormals!==at||We.morphColors!==wt||We.toneMapping!==Bt||We.morphTargetsCount!==Tt)&&(ft=!0):(ft=!0,We.__version=q.version);let xn=We.currentProgram;ft===!0&&(xn=Gt(q,B,z));let Ds=!1,Sn=!1,F=!1,W=xn.getUniforms(),ee=We.uniforms;if(re.useProgram(xn.program)&&(Ds=!0,Sn=!0,F=!0),q.id!==P&&(P=q.id,Sn=!0),Ds||N!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),W.setValue(R,"projectionMatrix",T.projectionMatrix),W.setValue(R,"viewMatrix",T.matrixWorldInverse);let Pe=W.map.cameraPosition;Pe!==void 0&&Pe.setValue(R,Re.setFromMatrixPosition(T.matrixWorld)),ue.logarithmicDepthBuffer&&W.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&W.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,Sn=!0,F=!0)}if(z.isSkinnedMesh){W.setOptional(R,z,"bindMatrix"),W.setOptional(R,z,"bindMatrixInverse");let Ue=z.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),W.setValue(R,"boneTexture",Ue.boneTexture,Me))}z.isBatchedMesh&&(W.setOptional(R,z,"batchingTexture"),W.setValue(R,"batchingTexture",z._matricesTexture,Me),W.setOptional(R,z,"batchingIdTexture"),W.setValue(R,"batchingIdTexture",z._indirectTexture,Me),W.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&W.setValue(R,"batchingColorTexture",z._colorsTexture,Me));let Je=X.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&qe.update(z,X,xn),(Sn||We.receiveShadow!==z.receiveShadow)&&(We.receiveShadow=z.receiveShadow,W.setValue(R,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ee.envMap.value=Te,ee.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(ee.envMapIntensity.value=B.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=CM()),Sn&&(W.setValue(R,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&jr(ee,F),fe&&q.fog===!0&&Le.refreshFogUniforms(ee,fe),Le.refreshMaterialUniforms(ee,q,le,ie,M.state.transmissionRenderTarget[T.id]),Da.upload(R,Ls(We),ee,Me)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Da.upload(R,Ls(We),ee,Me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&W.setValue(R,"center",z.center),W.setValue(R,"modelViewMatrix",z.modelViewMatrix),W.setValue(R,"normalMatrix",z.normalMatrix),W.setValue(R,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ue=q.uniformsGroups;for(let Pe=0,yt=Ue.length;Pe<yt;Pe++){let Nt=Ue[Pe];xe.update(Nt,xn),xe.bind(Nt,xn)}}return xn}function jr(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function qc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(T,B,X){let q=ge.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ge.get(T.texture).__webglTexture=B,ge.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let X=ge.get(T);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let Hi=R.createFramebuffer();this.setRenderTarget=function(T,B=0,X=0){_=T,I=B,S=X;let q=!0,z=null,fe=!1,ve=!1;if(T){let Te=ge.get(T);if(Te.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(Te.__webglFramebuffer===void 0)Me.setupRenderTarget(T);else if(Te.__hasExternalTextures)Me.rebindTextures(T,ge.get(T.texture).__webglTexture,ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(Te.__boundDepthTexture!==ke){if(ke!==null&&ge.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(T)}}let Ze=T.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(ve=!0);let Ke=ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?z=Ke[B][X]:z=Ke[B],fe=!0):T.samples>0&&Me.useMultisampledRTT(T)===!1?z=ge.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?z=Ke[X]:z=Ke,G.copy(T.viewport),L.copy(T.scissor),O=T.scissorTest}else G.copy(it).multiplyScalar(le).floor(),L.copy(ut).multiplyScalar(le).floor(),O=dt;if(X!==0&&(z=Hi),re.bindFramebuffer(R.FRAMEBUFFER,z)&&q&&re.drawBuffers(T,z),re.viewport(G),re.scissor(L),re.setScissorTest(O),fe){let Te=ge.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Te.__webglTexture,X)}else if(ve){let Te=B;for(let Ze=0;Ze<T.textures.length;Ze++){let Ke=ge.get(T.textures[Ze]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,X,Te)}}else if(T!==null&&X!==0){let Te=ge.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Te.__webglTexture,X)}P=-1},this.readRenderTargetPixels=function(T,B,X,q,z,fe,ve,Ie=0){if(!(T&&T.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){re.bindFramebuffer(R.FRAMEBUFFER,Te);try{let Ze=T.textures[Ie],Ke=Ze.format,ke=Ze.type;if(!ue.textureFormatReadable(Ke)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(ke)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&X>=0&&X<=T.height-z&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(B,X,q,z,je.convert(Ke),je.convert(ke),fe))}finally{let Ze=_!==null?ge.get(_).__webglFramebuffer:null;re.bindFramebuffer(R.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(T,B,X,q,z,fe,ve,Ie=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te)if(B>=0&&B<=T.width-q&&X>=0&&X<=T.height-z){re.bindFramebuffer(R.FRAMEBUFFER,Te);let Ze=T.textures[Ie],Ke=Ze.format,ke=Ze.type;if(!ue.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.bufferData(R.PIXEL_PACK_BUFFER,fe.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(B,X,q,z,je.convert(Ke),je.convert(ke),0);let wt=_!==null?ge.get(_).__webglFramebuffer:null;re.bindFramebuffer(R.FRAMEBUFFER,wt);let Bt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await bm(R,Bt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,fe),R.deleteBuffer(at),R.deleteSync(Bt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,X=0){let q=Math.pow(2,-X),z=Math.floor(T.image.width*q),fe=Math.floor(T.image.height*q),ve=B!==null?B.x:0,Ie=B!==null?B.y:0;Me.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,ve,Ie,z,fe),re.unbindTexture()};let Yc=R.createFramebuffer(),Zc=R.createFramebuffer();this.copyTextureToTexture=function(T,B,X=null,q=null,z=0,fe=null){fe===null&&(z!==0?(ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=z,z=0):fe=0);let ve,Ie,Te,Ze,Ke,ke,at,wt,Bt,Ut=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(X!==null)ve=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ze=X.min.x,Ke=X.min.y,ke=X.isBox3?X.min.z:0;else{let Je=Math.pow(2,-z);ve=Math.floor(Ut.width*Je),Ie=Math.floor(Ut.height*Je),T.isDataArrayTexture?Te=Ut.depth:T.isData3DTexture?Te=Math.floor(Ut.depth*Je):Te=1,Ze=0,Ke=0,ke=0}q!==null?(at=q.x,wt=q.y,Bt=q.z):(at=0,wt=0,Bt=0);let Tt=je.convert(B.format),We=je.convert(B.type),Lt;B.isData3DTexture?(Me.setTexture3D(B,0),Lt=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Me.setTexture2DArray(B,0),Lt=R.TEXTURE_2D_ARRAY):(Me.setTexture2D(B,0),Lt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let ft=R.getParameter(R.UNPACK_ROW_LENGTH),xn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ds=R.getParameter(R.UNPACK_SKIP_PIXELS),Sn=R.getParameter(R.UNPACK_SKIP_ROWS),F=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ut.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ut.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ze),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ke);let W=T.isDataArrayTexture||T.isData3DTexture,ee=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Je=ge.get(T),Ue=ge.get(B),Pe=ge.get(Je.__renderTarget),yt=ge.get(Ue.__renderTarget);re.bindFramebuffer(R.READ_FRAMEBUFFER,Pe.__webglFramebuffer),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Nt=0;Nt<Te;Nt++)W&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(T).__webglTexture,z,ke+Nt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(B).__webglTexture,fe,Bt+Nt)),R.blitFramebuffer(Ze,Ke,ve,Ie,at,wt,ve,Ie,R.DEPTH_BUFFER_BIT,R.NEAREST);re.bindFramebuffer(R.READ_FRAMEBUFFER,null),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||ge.has(T)){let Je=ge.get(T),Ue=ge.get(B);re.bindFramebuffer(R.READ_FRAMEBUFFER,Yc),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,Zc);for(let Pe=0;Pe<Te;Pe++)W?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,z,ke+Pe):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,z),ee?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.__webglTexture,fe,Bt+Pe):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ue.__webglTexture,fe),z!==0?R.blitFramebuffer(Ze,Ke,ve,Ie,at,wt,ve,Ie,R.COLOR_BUFFER_BIT,R.NEAREST):ee?R.copyTexSubImage3D(Lt,fe,at,wt,Bt+Pe,Ze,Ke,ve,Ie):R.copyTexSubImage2D(Lt,fe,at,wt,Ze,Ke,ve,Ie);re.bindFramebuffer(R.READ_FRAMEBUFFER,null),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ee?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Lt,fe,at,wt,Bt,ve,Ie,Te,Tt,We,Ut.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Lt,fe,at,wt,Bt,ve,Ie,Te,Tt,Ut.data):R.texSubImage3D(Lt,fe,at,wt,Bt,ve,Ie,Te,Tt,We,Ut):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,fe,at,wt,ve,Ie,Tt,We,Ut.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,fe,at,wt,Ut.width,Ut.height,Tt,Ut.data):R.texSubImage2D(R.TEXTURE_2D,fe,at,wt,ve,Ie,Tt,We,Ut);R.pixelStorei(R.UNPACK_ROW_LENGTH,ft),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ds),R.pixelStorei(R.UNPACK_SKIP_ROWS,Sn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,F),fe===0&&B.generateMipmaps&&R.generateMipmap(Lt),re.unbindTexture()},this.initRenderTarget=function(T){ge.get(T).__webglFramebuffer===void 0&&Me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Me.setTextureCube(T,0):T.isData3DTexture?Me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Me.setTexture2DArray(T,0):Me.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){I=0,S=0,_=null,re.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=mt._getUnpackColorSpace()}};var fc=class t extends ht{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ln;let i=this,s=n.color!==void 0?new Ge(n.color):new Ge(8355711),r=n.textureWidth||512,a=n.textureHeight||512,o=n.clipBias||0,c=n.shader||t.ReflectorShader,l=n.multisample!==void 0?n.multisample:4,h=new Rn,u=new D,d=new D,f=new D,g=new bt,x=new D(0,0,-1),m=new vt,p=new D,A=new D,M=new vt,w=new bt,v=this.camera,y=new yi(r,a,{samples:l,type:ys}),E=new Gn({name:c.name!==void 0?c.name:"unspecified",uniforms:Yh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=y.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=w,this.material=E,this.onBeforeRender=function(I,S,_){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),A.subVectors(d,x),A.reflect(u).negate(),A.add(d),v.position.copy(p),v.up.set(0,1,0),v.up.applyMatrix4(g),v.up.reflect(u),v.lookAt(A),v.far=_.far,v.updateMatrixWorld(),v.projectionMatrix.copy(_.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(v.projectionMatrix),w.multiply(v.matrixWorldInverse),w.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(v.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=v.projectionMatrix;M.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],M.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],M.z=-1,M.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(M)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-o,N.elements[14]=m.w,i.visible=!1;let G=I.getRenderTarget(),L=I.xr.enabled,O=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(y),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,v),I.xr.enabled=L,I.shadowMap.autoUpdate=O,I.setRenderTarget(G);let k=_.viewport;k!==void 0&&I.state.viewport(k),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),i.material.dispose()}}};fc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ng(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},a={},o=t[0].morphTargetsRelative,c=new At,l=0;for(let h=0;h<t.length;++h){let u=t[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(n){let h=0,u=[];for(let d=0;d<t.length;++d){let f=t[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=t[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=tg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=tg(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function tg(t){let e,n,i,s=-1,r=0;for(let l=0;l<t.length;++l){let h=t[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new e(r),o=new un(a,n,i),c=0;for(let l=0;l<t.length;++l){let h=t[l];if(h.isInterleavedBufferAttribute){let u=c/n;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<n;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,c);c+=h.count*n}return s!==void 0&&(o.gpuType=s),o}var pc=(t,e,n)=>new D(t,e,n),Zt=Math.sin,Wn=Math.cos,mc=2*Math.PI,sg=[[-.109,.014,.022,.09],[-.094,.125,.115,.078],[-.068,.245,.175,.055],[-.011,.333,.217,.025],[.078,.369,.252,.006],[.178,.366,.266,-.005],[.275,.349,.259,-.015],[.365,.32,.23,-.025],[.445,.253,.183,-.031],[.512,.144,.115,-.033],[.549,.012,.016,-.029]];function RM(t,e){let n=1;for(;n<t.length-1&&t[n][0]<e;)n++;let i=t[n-1],s=t[n],r=Math.max(0,Math.min(1,(e-i[0])/(s[0]-i[0])));return[i[1]+(s[1]-i[1])*r,i[2]+(s[2]-i[2])*r,i[3]+(s[3]-i[3])*r]}function Hn(t,e){let[n,i,s]=RM(sg,e);return s+i*Math.pow(Math.max(.012,1-Math.pow(Math.min(.998,Math.abs(t)/n),2.6)),.5)}function IM(t,e=20,n=1,i=0){let s=[],r=[];t.forEach(([o,c,l,h],u)=>{for(let d=0;d<e;d++){let f=d/e*mc,g=1+i*(u/(t.length-1))*(.65*Wn(9*f)+.35*Wn(17*f)),x=Zt(f),m=Wn(f);s.push(g*c*Math.sign(x)*Math.pow(Math.abs(x),n),o+i*.042*Wn(12*f)*(u/(t.length-1)),h+l*g*m)}});for(let o=0;o<t.length-1;o++)for(let c=0;c<e;c++){let l=o*e+c,h=o*e+(c+1)%e;r.push(l,h,h+e,l,h+e,l+e)}let a=new At;return a.setAttribute("position",new st(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function PM(t,e,n,i,s,r,a=0,o=0,c=14,l=8){let h=new Ws(1,c,l);return h.scale(i,s,r),a&&h.rotateZ(a),o&&h.rotateY(o),h.translate(t,e,n)}function LM(t,e=11,n=.009,i=6){return new Tr(new Yi(t.map(s=>pc(...s))),e,n,i,!1)}function DM(t,e,n=13,i=10){let s=new Yi(t.map(d=>pc(...d))),r=[],a=[];for(let d=0;d<=n;d++){let f=d/n,g=s.getPoint(f),x=s.getTangent(f).normalize(),m=pc(0,0,1).addScaledVector(x,-x.z).normalize();m.lengthSq()<.1&&m.set(0,1,0).addScaledVector(x,-x.y).normalize();let p=new D().crossVectors(m,x).normalize(),[A,M]=e(f);for(let w=0;w<i;w++){let v=w/i*mc,y=g.clone().addScaledVector(p,A*Wn(v)).addScaledVector(m,M*Zt(v));r.push(y.x,y.y,y.z)}}for(let d=0;d<n;d++)for(let f=0;f<i;f++){let g=d*i+f,x=d*i+(f+1)%i;a.push(g,g+i,x,g+i,x+i,x)}let o=new At;o.setAttribute("position",new st(r,3)),o.setIndex(a),o.computeVertexNormals();let c=o.getAttribute("position"),l=o.getAttribute("normal"),h=Math.floor(n/2)*i;if(new D().fromBufferAttribute(c,h).sub(s.getPoint(Math.floor(n/2)/n)).dot(new D().fromBufferAttribute(l,h))<0){for(let d=0;d<a.length;d+=3)[a[d+1],a[d+2]]=[a[d+2],a[d+1]];o.setIndex(a),o.computeVertexNormals()}return o}function UM(t=32,e=15){let n=[],i=[];for(let r=0;r<=e;r++)for(let a=0;a<t;a++){let o=a/t*mc,c=(1+Wn(o))/2,h=.006+(1.68+.96*(1-Math.pow(c,2.7))-.006)*r/e,u=.013*Zt(3*o+5*h)*Math.pow(Zt(h),2)+.007*Wn(9*o+.8*Zt(h)),d=(.415+u)*Zt(h)*Zt(o)+.015*Wn(h),f=(.305+u)*Zt(h)*Wn(o)-.045,g=.239+.385*Wn(h)+.006*Zt(5*o)*Zt(h)**3;n.push(d,g,f)}for(let r=0;r<e;r++)for(let a=0;a<t;a++){let o=r*t+a,c=r*t+(a+1)%t;i.push(o,c+t,c,o,o+t,c+t)}let s=new At;return s.setAttribute("position",new st(n,3)),s.setIndex(i),s.computeVertexNormals(),s}var NM=(t,e,n)=>n<t?0:n>e?1:(n-t)/(e-t),FM={skin:[16766651,.66],ear:[16231057,.73],hair:[7029040,.58],lock:[8409658,.57],lock2:[9264964,.61],detail:[10579537,.7],eye:[2168595,.33],glint:[16773852,.53],lip:[10049860,.71],cloth:[11132114,.87],rib:[8239792,.88],dress:[16314852,.88],lace:[16775403,.88],waist:[9226687,.83],button:[16772819,.66],flower:[12312534,.89],shoe:[11258816,.83]};function ig([t,e]){return new Ui({color:t,roughness:e,metalness:0,clearcoat:e>.78?.025:.09,clearcoatRoughness:.53,sheen:e>.78?.27:0,sheenRoughness:.81,sheenColor:new Ge(16775401)})}function rg(t="balanced"){let e=t==="full"?1:t==="compact"?.51:.68,n=(v,y)=>Math.max(y,Math.round(e*v)),i=(v,y,E,I)=>DM(v,y,n(E,6),n(I,6)),s=(v,y,E,I)=>IM(v,n(y,14),E,I),r=new Map,a=(v,y,E="")=>{y.hasAttribute("uv")&&y.deleteAttribute("uv");let I=v+"|"+E;r.has(I)||r.set(I,[]),r.get(I).push(y)},o=(v,y,E,I,S,_,P,N=0,G=0,L=14,O=8,k="")=>a(v,PM(y,E,I,S,_,P,N,G,n(L,6),n(O,4)),k),c=(v,y,E,I,S=6,_="")=>a(v,LM(y,n(E,2),I,n(S,4)),_),l=s(sg,36,.77);l.computeBoundingBox();let h=[],u=l.getAttribute("position"),d=new Ge(16766651),f=new Ge(15964297),g=pc(0,0,0);for(let v=0;v<u.count;v++){g.fromBufferAttribute(u,v);let y=Math.abs(g.x),E=g.y,I=g.z,S=NM(.04,.24,I)*(.88*Math.exp(-((y-.239)**2/.0062+(E-.031)**2/.00145))+.19*Math.exp(-(y*y/.0047+(E-.082)**2/.006))),_=d.clone().lerp(f,Math.min(.9,S));h.push(_.r,_.g,_.b)}l.setAttribute("color",new st(h,3));let x=ig([16777215,.66]);x.vertexColors=!0;let m=[{geometry:l,material:x}];o("skin",0,-.123,.012,.083,.078,.077),o("skin",0,-.151,.132,.087,.071,.023,0,0,12,7);for(let v of[-1,1])o("skin",v*.39,.059,.15,.053,.07,.053,-v*.13,0,12,8),o("ear",v*.407,.061,.19,.022,.044,.017,-v*.09,v*.24,10,6);a("hair",UM(n(32,18),n(15,9)));for(let v of[-1,1])for(let y=0;y<4;y++){let E=.17+.064*y,I=-.21+.039*y,S=[[v*E,.376,-.099],[v*(E+.026),.19,I-.031],[v*(E+.022),-.001,I-.046],[v*(E-.019),-.204,I],[v*(E+.056),-.312-.017*(3-y),I+.048]];a(y%2?"lock":"hair",i(S,_=>[.042+.071*Zt(Math.PI*_)**.63*(1-.5*_),.039+.061*Zt(Math.PI*_)**.82].map(P=>P*(1-_**6)+.002),15,9))}let p=[{coords:[[.034,.598,-.026],[.146,.547,.107],[.244,.402,.178],[.32,.251,.181],[.348,.097,.163],[.347,-.075,.087],[.288,-.218,.091]],w:.064,d:.03,mat:"lock"},{coords:[[.026,.602,-.014],[-.095,.557,.089],[-.213,.416,.179],[-.316,.272,.177],[-.357,.106,.161],[-.345,-.068,.107],[-.274,-.216,.102]],w:.068,d:.029,mat:"lock"},{coords:[[-.02,.58,.06],[-.163,.503,.151],[-.281,.342,.213],[-.316,.192,.207],[-.291,.032,.173],[-.238,-.131,.13]],w:.04,d:.021,mat:"lock2"},{coords:[[.075,.579,.061],[.202,.508,.141],[.299,.35,.219],[.34,.183,.19],[.318,.019,.162],[.275,-.122,.153]],w:.041,d:.024,mat:"lock2"}];for(let v of p)a(v.mat,i(v.coords,y=>[(.017+v.w*Zt(Math.PI*y)**.57)*(1-y**7)+.001,(.014+v.d*Zt(Math.PI*y)**.59)*(1-y**6)+.001],17,10));let A=[{xy:[[.052,.556],[.019,.494],[-.053,.372],[-.132,.267],[-.205,.181]],w:.058,m:"hair"},{xy:[[.073,.555],[.048,.483],[.006,.373],[-.047,.271],[-.107,.19]],w:.033,m:"lock"},{xy:[[.083,.548],[.084,.472],[.067,.365],[.043,.275],[.007,.185]],w:.025,m:"lock2"},{xy:[[.062,.56],[.139,.483],[.192,.389],[.245,.286],[.29,.206],[.323,.157]],w:.068,m:"hair"},{xy:[[.073,.553],[.174,.491],[.237,.393],[.287,.298],[.327,.226]],w:.046,m:"lock"},{xy:[[-.006,.552],[-.094,.477],[-.176,.386],[-.248,.282],[-.3,.193],[-.305,.143]],w:.072,m:"hair"},{xy:[[.002,.547],[-.064,.481],[-.135,.38],[-.195,.294],[-.258,.229]],w:.038,m:"lock2"}];for(let v=0;v<A.length;v++){let y=A[v],E=y.xy.map(([I,S],_,P)=>[I,S,Hn(I,S)+.028+.054*(1-_/P.length)+v%3*.003]);a(y.m,i(E,I=>[(.017+y.w*Zt(Math.PI*I)**.62)*(1-I**8)+.001,(.014+.017*Zt(Math.PI*I)**.55)*(1-I**8)+.001],13,9))}for(let v of[-1,1]){let y=v*.151,E=.123,I=Hn(y,E);o("eye",y,E,I+.006,.032,.055,.012,v*.025,v*.17,16,10,"eyes-default"),o("glint",y-.008,E+.018,I+.017,.0055,.008,.0025,0,0,8,6,"eyes-default"),c("eye",[[y-.035,.111,Hn(y-.035,.111)+.007],[y-.018,.135,Hn(y-.018,.135)+.018],[y+.006,.143,Hn(y+.006,.143)+.018],[y+.033,.119,Hn(y+.033,.119)+.005]],10,.0084,7,"eyes-happy"),c("eye",[[y-.036,.108,Hn(y-.036,.108)+.008],[y-.012,.096,Hn(y-.012,.096)+.011],[y+.014,.096,Hn(y+.014,.096)+.01],[y+.034,.109,Hn(y+.034,.109)+.005]],10,.006,7,"eyes-calm");let S=[[y-.024,.234],[y-.008,.242],[y+.011,.241],[y+.023,.233]].map(([_,P])=>[_,P,Hn(_,P)+.004]);c("detail",S,7,.0058,5);for(let _=0;_<2;_++){let P=v*(.224+_*.017),N=.029+_*.005;c("ear",[[P-.004,N-.009,Hn(P-.004,N-.009)+.002],[P+.004,N+.009,Hn(P+.004,N+.009)+.002]],3,.003,5)}}let M=Hn(0,-.018);o("lip",0,-.015,M+.005,.011,.004,.004,0,0,10,6,"mouth-default"),o("lip",0,-.017,M+.004,.02,.012,.006,0,0,12,7,"mouth-happy"),o("ear",0,-.023,M+.01,.011,.0037,.0025,0,0,10,5,"mouth-happy"),c("lip",[[-.01,-.018,M+.008],[0,-.021,M+.009],[.009,-.018,M+.008]],6,.0032,6,"mouth-calm"),a("dress",s([[-.529,.014,.01,.006],[-.514,.18,.113,.008],[-.499,.203,.124,.009],[-.459,.208,.126,.007],[-.368,.16,.106,.014],[-.307,.124,.103,.018],[-.234,.123,.108,.022],[-.173,.119,.094,.016],[-.145,.054,.048,.019]],30,.83,.06)),a("lace",s([[-.522,.161,.1,.007],[-.515,.19,.119,.009],[-.501,.206,.128,.01],[-.487,.203,.126,.008]],24,.84,.071));for(let v=0;v<21;v++){let y=v/21*mc,E=.189*Zt(y),I=.011+.113*Wn(y);o("lace",E,-.518-.002*Wn(v*2),I,.018,.007,.011,0,y,8,5)}for(let v of[-1,1]){let y=[[v*.077,-.124,.022],[v*.124,-.168,.022],[v*.153,-.254,.021],[v*.167,-.354,.015],[v*.188,-.471,.007]];a("cloth",i(y,_=>[(.036+.025*Zt(Math.PI*_))*(1-.21*_),(.052+.047*Zt(Math.PI*_)**.58)*(1-.09*_)],12,12),"cloth");let E=[[v*.119,-.167,.001],[v*.156,-.228,.003],[v*.196,-.317,.01],[v*.223,-.397,.023],[v*.235,-.437,.033]];a("cloth",i(E,_=>[.044+.014*Zt(Math.PI*_)**.66,.048+.013*Zt(Math.PI*_)**.75],11,10),"cloth"),o("rib",v*.234,-.43,.034,.048,.027,.048,v*.28,0,12,7),o("skin",v*.242,-.46,.04,.037,.031,.034,v*.18,0,12,8),o("skin",v*.225,-.458,.061,.013,.02,.015,-v*.32,0,9,6);let I=[[v*.057,-.127,.084],[v*.078,-.187,.126],[v*.083,-.285,.128],[v*.104,-.385,.124],[v*.135,-.472,.119]];c("rib",I,13,.009,7);let S=new Yi(I.map(_=>pc(..._)));for(let _=0;_<12;_++){let P=S.getPoint(.06+.9*_/11);c("waist",[[P.x-v*.005,P.y,P.z+.007],[P.x+v*.011,P.y-.001,P.z+.006]],2,.0027,4)}c("rib",[[v*.135,-.472,.118],[v*.165,-.475,.112],[v*.196,-.464,.083],[v*.202,-.466,.017]],9,.007,6);for(let _=0;_<2;_++){let P=v*(.179+_*.019);c("waist",[[v*.141+_*v*.009,-.236,.054],[P,-.325,.061],[P+v*.017,-.401,.07]],7,.0025,5)}}for(let v=0;v<6;v++){let y=-.065+.026*v;o("lace",y,-.195-.008*Wn(y*19),.126,.016,.01,.011,0,0,8,6)}for(let v=0;v<3;v++){let y=-.239-v*.075,E=.095+v*.015;o("button",E,y,.134,.0087,.009,.0052,0,0,9,5),c("rib",[[E-.003,y-.001,.139],[E+.003,y+.001,.139]],2,.0014,4)}for(let v=0;v<2;v++)o("button",0,-.234-v*.032,.139,.0058,.0065,.0035,0,0,8,5);c("waist",[[-.103,-.313,.088],[-.058,-.319,.124],[0,-.323,.139],[.063,-.319,.123],[.102,-.31,.088]],11,.0058,7);function w(v,y,E,I){o("waist",v,y,E+.003,.009*I,.008*I,.006*I,0,0,10,6);for(let S of[-1,1])c("waist",[[v,y,E],[v+S*.026*I,y+.02*I,E+.004],[v+S*.041*I,y+.016*I,E+.008],[v+S*.037*I,y-.007*I,E+.01],[v,y,E]],10,.0042*I,6),c("waist",[[v,y-.003,E],[v+S*.017*I,y-.03*I,E+.001],[v+S*.021*I,y-.06*I,E-.002]],7,.0045*I,6)}w(0,-.323,.14,1.1),w(.121,-.22,.139,.77);for(let[v,y,E,I]of[[-.056,-.394,.118,1],[.071,-.432,.12,.76],[-.092,-.467,.113,.78],[.018,-.473,.133,1],[.05,-.373,.118,.8],[-.047,-.276,.128,.74],[.038,-.219,.13,.63]]){o("button",v,y,E+.003,.0032*I,.0032*I,.002,0,0,7,4);for(let S=0;S<4;S++){let _=S*mc/4;o("flower",v+Wn(_)*.007*I,y+Zt(_)*.007*I,E+.003,.005*I,.0031*I,.002,_,0,7,4)}}for(let v of[-1,1])o("lace",v*.061,-.533,.02,.036,.034,.036,0,0,12,7),o("shoe",v*.063,-.552,.042,.045,.02,.054,-v*.04,0,12,7);for(let[v,y]of r){let[E,I]=v.split("|"),S=y.length===1?y[0]:ng(y);if(!S)throw new Error("Cannot combine character group: "+v);S.computeBoundingBox();let _={geometry:S,material:ig(FM[E])};I&&(_.tag=I),m.push(_)}return m}var _c={christmas:{bg:465169,floor:1060898,glow:16765320,colors:[11727065,10279626,9226431,13036505,11131844]},sakura:{bg:2430242,floor:5648459,glow:16756693,colors:[16367072,15438778,15644636,16106961,15114430]},ice:{bg:465196,floor:1783382,glow:12184575,colors:[11788025,10674159,11913464,13692415,10338268]},mint:{bg:334359,floor:1260852,glow:12124133,colors:[10280657,11136736,8505538,9950378,12186072]},gold:{bg:2560521,floor:5319184,glow:16768920,colors:[16106625,15248248,15978654,16309676,14265702]},twilight:{bg:1119013,floor:3024980,glow:13352191,colors:[13218555,12699132,13867207,10267903,14990315]}},xc=Object.freeze({shape:"tree",arrangement:"natural",theme:"christmas",expression:"default",material:"soft",camera:"standard",elasticity:.82,rhythm:.72,gloss:.86,wave:"bounce",effect:"snow",count:64,music:!1,sound:!0,dome:!1,gathered:!1,mic:!1,zen:!1,card:null}),OM={shape:["tree","heart","mirror","constellation","orbit"],arrangement:["natural","grid","stack"],theme:[...Object.keys(_c),"auto"],expression:["default","happy","calm"],material:["soft","ceramic","amber","velvet"],camera:["standard","low","macro"],effect:["off","snow","fireflies","gold","storm"],wave:["sine","pulse","ripple","square","triangle","saw","bounce","wiggle","shimmer"]};function vf(t={}){(!t||typeof t!="object")&&(t={});let e={...xc};for(let[n,i]of Object.entries(OM))i.includes(t[n])&&(e[n]=t[n]);for(let n of["elasticity","rhythm","gloss"])typeof t[n]=="number"&&Number.isFinite(t[n])&&(e[n]=Math.min(1,Math.max(0,t[n])));typeof t.count=="number"&&Number.isFinite(t.count)&&(e.count=Math.max(1,Math.min(108,Math.floor(t.count))));for(let n of["dome","sound"])typeof t[n]=="boolean"&&(e[n]=t[n]);return t.card&&(e.card=Ur(t.card)),e}function Ur(t={}){if(!t||typeof t!="object")return null;let e=(i,s)=>Array.from(String(i??"").trim()).slice(0,s).join(""),n={to:e(t.to,28),message:e(t.message,160),from:e(t.from,24),paper:["ivory","mint","midnight","rose","classic","noir","gold","custard","blush","night"].includes(t.paper)?t.paper:"ivory"};return n.to||n.message||n.from?n:null}function cg(t){try{let e=new URLSearchParams(t.slice(1)),n=e.get("scene"),i=e.get("card");if(n)return{...vf(JSON.parse(n)),card:i?Ur(JSON.parse(i)):vf(JSON.parse(n)).card};if(i)return{...xc,card:Ur(JSON.parse(i))}}catch{}return{...xc}}function lg(t,e){let n=new URL(t),i=vf(e);delete i.card;let s=Ur(e.card);return n.hash=new URLSearchParams({scene:JSON.stringify(i),...s&&{card:JSON.stringify(s)}}),n.href}var ag=Math.PI*2,gc=2.39996322972865,og=[[0,2.25],[.45,.83],[1.86,.72],[.78,-.12],[1.2,-1.62],[0,-.84],[-1.2,-1.62],[-.78,-.12],[-1.86,.72],[-.45,.83]];function bf(t,e,n,i=!1){let s=[];if(i){for(let r=0;r<t;r++){let a=r*ag/12,o=r<12?2.55:3.55+.45*Math.floor((r-12)/22);r>=12&&(a=(r-12)*gc),s.push([Math.cos(a)*o,-.45+Math.floor(Math.max(0,r-12)/22)*.52,Math.sin(a)*o])}return s}for(let r=0;r<t;r++){let a,o,c,l=r/Math.max(t-1,1);if(e==="tree"){let h=n==="stack"?Math.max(3,Math.round(Math.sqrt(t))):9,u=Math.min(h-1,Math.floor((1-Math.sqrt(1-l))*(h-1)+.01)),d=n==="grid"?r%10*ag/10+u%2*.17:r*gc;o=-1.52+u*3.95/(h-1)+(n==="natural"?Math.sin(r*4)*.09:0);let f=2.1*(1-u/(h-.35))+.045;a=Math.cos(d)*f,c=Math.sin(d)*f}else if(e==="heart"){let h=r*gc,u=r%4===0?1:.52+r*23%100/180;a=u*.15*16*Math.sin(h)**3,o=u*.15*(13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h))+.42,c=n==="grid"?0:(r%4-1.5)*.28}else if(e==="mirror"){let h=r*gc,u=Math.sqrt(l)*2.86;a=Math.cos(h)*u,c=Math.sin(h)*u,o=-.84+.25*Math.sin(r*2.47)+(n==="stack"?r%3*.38:0)}else if(e==="constellation"){let h=Math.floor(l*9.9999),u=og[h],d=og[(h+1)%10],f=l*10-h,g=n==="grid"?1:.78+r*23%7/25;a=(u[0]+(d[0]-u[0])*f)*g,o=(u[1]+(d[1]-u[1])*f)*g+.42,c=(r%5-2)*(n==="grid"?.06:.3)}else{let h=r*gc,u=1.25+r%3*.68;a=Math.cos(h)*u,o=Math.sin(h)*u*.61+.46,c=Math.sin(h)*u*.59+(r%3-1)*.23,n==="stack"&&(o+=(r%3-1)*.28)}s.push([a,o,c])}return s}function Mf(t,e){return({tree:.58,heart:.56,mirror:.54,constellation:.5,orbit:.54}[t]??.54)*(e>90?.87:e<25?1.12:1)}function hg(t){return{rad:t*.69,height:t*.76}}function eu(t,e,n,{floor:i=-1.68,ceiling:s=8,core:r=0,fixed:a=-1,passes:o=16}={}){let c=hg(n),l=c.rad*2,h=c.height*2,u=l*l,d=()=>{for(let f=0;f<e;f++){let g=t[f];if(g.y=Math.max(i+c.height,Math.min(s-c.height,g.y)),r&&g.y<2.87){let x=Math.hypot(g.x,g.z),m=c.rad+r;if(x<m){let p=x>1e-5?Math.atan2(g.z,g.x):f*2.39996;g.x=Math.cos(p)*m,g.z=Math.sin(p)*m}}}};d();for(let f=0;f<o;f++){let g=0;for(let x=0;x<e;x++)for(let m=x+1;m<e;m++){let p=t[x],A=t[m],M=A.y-p.y,w=h-Math.abs(M);if(w<=0)continue;let v=A.x-p.x,y=A.z-p.z,E=v*v+y*y;if(E>=u)continue;let I=Math.sqrt(E),S=l-I,_=x===a?.075:m===a?.925:.5,P;if(w<S*.89&&(p.y>i+c.height+.013||A.y>i+c.height+.013)){if(P=(M<0?-1:1)*(w+.0012),P>0){let N=Math.min(P*_,p.y-(i+c.height));p.y-=N,A.y+=P-N}else{let N=-P,G=Math.min(N*(1-_),A.y-(i+c.height));A.y-=G,p.y+=N-G}g=Math.max(g,w)}else{let N,G;if(I>1e-5)N=v/I,G=y/I;else{let L=(m*17+x*11)*2.399963;N=Math.cos(L),G=Math.sin(L)}P=S+.0012,p.x-=N*P*_,p.z-=G*P*_,A.x+=N*P*(1-_),A.z+=G*P*(1-_),g=Math.max(g,S)}}if(d(),g<5e-4)break}if(Sf(t,e,n)>1e-5){let f=Array.from({length:e},(x,m)=>m);a>=0&&(f.splice(a,1),f.unshift(a));let g=[];for(let x of f){let m=t[x],p=[];if(r&&m.y<2.87&&Math.abs(m.x)<r+c.rad){let A=Math.sqrt((r+c.rad)**2-m.x*m.x);p.push([-A-.0013,A+.0013])}for(let A of g){let M=t[A],w=m.x-M.x;if(Math.abs(m.y-M.y)>=h||Math.abs(w)>=l)continue;let v=Math.sqrt(Math.max(0,u-w*w))+.0013;p.push([M.z-v,M.z+v])}if(p.length){p.sort((M,w)=>M[0]-w[0]);let A=[];for(let M of p){let w=A.at(-1);w&&w[1]>=M[0]?w[1]=Math.max(w[1],M[1]):A.push(M)}for(let[M,w]of A)if(m.z>M&&m.z<w){m.z=m.z-M<=w-m.z?M:w;break}}g.push(x)}}return t}function Sf(t,e,n){let{rad:i,height:s}=hg(n),r=0;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++){let c=t[a],l=t[o],h=Math.min(2*i-Math.hypot(c.x-l.x,c.z-l.z),2*s-Math.abs(c.y-l.y));r=Math.max(r,h)}return r}var Ks=(t,e,n)=>Math.max(e,Math.min(n,t)),Nn=t=>(Math.sin(t*127.1+311.7)*43758.5453123%1+1)%1;function ug(t,e,{onHit:n,onPhoto:i,onCard:s,onSeat:r,onLever:a}={}){let o=new Kh({canvas:t,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),c=o.getContext(),l=c.getExtension("WEBGL_debug_renderer_info"),h=!!l&&/swiftshader|llvmpipe|software/i.test(c.getParameter(l.UNMASKED_RENDERER_WEBGL));o.setPixelRatio(h?.84:Math.min(devicePixelRatio,innerWidth<680?1.35:1.55)),o.outputColorSpace=wn,o.toneMapping=oh,o.toneMappingExposure=1.28;let u=new Fo,d=new D(0,.37,0),f=new ln(40,1,.1,110);u.background=new Ge(465169),u.fog=new No(465169,.058);let g=new hn;u.add(g);let x=new nc(15073267,5786447,2),m=new Ea(16771793,2.4),p=new Ea(10024413,1.55),A=new Aa(16763529,18,22);m.position.set(3,6,7),p.position.set(-4,3,-4),A.position.set(-4,2,3),u.add(x,m,p,A);let M={texture:null},w=.2,v=.16,y=10.9,E=10.9,I=!1,S=null,_=-1,P=new hn;u.add(P);let N=new ht(new Go(38,96),new bi({color:1324841,roughness:.82,metalness:.12}));N.rotation.x=-Math.PI/2,N.position.y=-1.9,P.add(N);let G=new fc(new Hs(22,22),{clipBias:.004,textureWidth:512,textureHeight:512,color:8554382,multisample:0});G.rotation.x=-Math.PI/2,G.position.y=-1.87,P.add(G);let L=[];for(let F=0;F<6;F++){let W=new ht(new ec(.96,1,64),new ti({color:12121064,transparent:!0,opacity:0,side:ri,depthWrite:!1}));W.rotation.x=-Math.PI/2,W.visible=!1,W.position.y=-1.84,P.add(W),L.push({g:W,t:1})}let O=new ht(new ni(2.66,2.81,.2,96),new bi({color:1321766,roughness:.43,metalness:.55}));O.position.y=-1.82,P.add(O);for(let F=0;F<4;F++){let W=new ht(new Xs(2.66+.12*F,.009+(F===1?.009:0),6,100),new ti({color:16764550,transparent:!0,opacity:.41-.065*F}));W.rotation.x=Math.PI/2,W.position.y=-1.706+.003*F,P.add(W)}function k(){let F=new Sa;for(let ee=0;ee<10;ee++){let Je=Math.PI/2+ee*Math.PI/5,Ue=ee%2?.23:.51,Pe=Math.cos(Je)*Ue,yt=Math.sin(Je)*Ue;ee?F.lineTo(Pe,yt):F.moveTo(Pe,yt)}F.closePath();let W=new Qo(F,{depth:.13,bevelEnabled:!0,bevelSize:.037,bevelThickness:.038,bevelSegments:3,steps:1});return W.translate(0,0,-.065),W}let $=new Ui({color:16766862,roughness:.26,metalness:.42,emissive:14853708,emissiveIntensity:.3}),H=new ht(k(),$);u.add(H);let ie=new ht(new Xs(.65,.009,5,72),new ti({color:16769957,transparent:!0,opacity:.39}));H.add(ie);let le=new hn;u.add(le);let Ce=new ht(new ni(.07,.19,3.78,24),new bi({color:13013841,metalness:.55,roughness:.4,emissive:4796439,emissiveIntensity:.45}));Ce.position.y=.27,le.add(Ce);for(let F=0;F<3;F++){let W=[];for(let yt=0;yt<=128;yt++){let Nt=yt/128,An=Nt*Math.PI*5.75+F*2.094,Jc=3.08*(1-Nt)**.88+.19;W.push(new D(Math.cos(An)*Jc,-1.58+Nt*4.32,Math.sin(An)*Jc))}let ee=new Yi(W),Je=new Tr(ee,130,.009+F*.002,4,!1);le.add(new ht(Je,new ti({color:[12450797,16242818,12054783][F],transparent:!0,opacity:.48,depthWrite:!1})));let Ue=[];for(let yt=0;yt<126;yt++){let Nt=ee.getPoint((yt+.7)/127);Nt.x+=Nn(yt+F*5)*.22-.11,Nt.y+=Nn(yt+F*15)*.2-.1,Ue.push(Nt.x,Nt.y,Nt.z)}let Pe=new At;Pe.setAttribute("position",new st(Ue,3)),le.add(new Mr(Pe,new Gs({color:[12122861,16767907,15858943][F],size:.039,transparent:!0,opacity:.84,depthWrite:!1,blending:Er})))}let et=new ht(new Ws(3.36,38,24),new Ui({color:11987455,transparent:!0,opacity:.105,roughness:.14,metalness:.15,side:Li,depthWrite:!1,clearcoat:1}));et.position.y=.53,u.add(et);let it=new ht(new Xs(3.28,.028,8,100),$);it.rotation.x=Math.PI/2,it.position.y=-1.58,u.add(it);let ut=new hn;u.add(ut);for(let F=0;F<3;F++){let W=new ht(new Xs(1.32+F*.67,.009,6,80),new ti({color:12903641,transparent:!0,opacity:.27}));W.rotation.set(.66,0,F*.42),W.position.y=.48,ut.add(W)}let dt=new ko(new At,new br({color:12445940,transparent:!0,opacity:.31}));dt.position.z=-.4,u.add(dt);let K=new Ge,Q=490,be=new At,Oe=new Float32Array(Q*3),Re=new Float32Array(Q*3);for(let F=0;F<Q;F++){let W=F*3;Oe[W]=(Nn(F*3+1)-.5)*17,Oe[W+1]=(Nn(F*3+2)-.5)*12,Oe[W+2]=(Nn(F*3+3)-.5)*15,Re[W]=.62+Nn(F*3)*.37,Re[W+1]=.56+Nn(F*4)*.32,Re[W+2]=.28+Nn(F*5)*.25}be.setAttribute("position",new un(Oe,3)),be.setAttribute("color",new un(Re,3));let tt=document.createElement("canvas");tt.width=tt.height=32;let St=tt.getContext("2d"),Xe=St.createRadialGradient(16,16,0,16,16,16);Xe.addColorStop(0,"rgba(255,255,255,1)"),Xe.addColorStop(.44,"rgba(255,255,255,.8)"),Xe.addColorStop(1,"rgba(255,255,255,0)"),St.fillStyle=Xe,St.fillRect(0,0,32,32);let se=new Sr(tt),R=new Mr(be,new Gs({size:.048,opacity:.8,transparent:!0,map:se,vertexColors:!0,color:16769453,depthWrite:!1,blending:Er}));R.frustumCulled=!1,u.add(R);let ne=new At,ce=[];for(let F=0;F<165;F++)ce.push((Nn(F*7)-.5)*48,Nn(F*7+1)*18-1,-12-Nn(F*7+2)*17);ne.setAttribute("position",new st(ce,3)),u.add(new Mr(ne,new Gs({size:.077,color:11656657,transparent:!0,opacity:.55,depthWrite:!1})));let ue=new hn;u.add(ue);let re=new ht(new ni(.69,.84,.22,40),new bi({color:4271401,roughness:.79,metalness:.26}));re.position.y=-1.43,ue.add(re);let Ae=[];for(let F=0;F<12;F++){let W=new ht(new Ho(.13+Nn(F)*.12,.65+Nn(F+15)*.54,7),new ti({color:F%2?16747829:16763500,transparent:!0,opacity:.67,blending:Er,depthWrite:!1}));W.position.set((Nn(F+45)-.5)*.8,-.95,(Nn(F+17)-.5)*.85),Ae.push(W),ue.add(W)}let ge=new Aa(16747585,5,9);ge.position.y=-.7,ue.add(ge);let Me=[];for(let F=0;F<12;F++){let W=F*Math.PI/6,ee=new ht(new ni(.14,.107,.18,18),new Ui({color:12707288,metalness:.17,roughness:.29}));ee.position.set(Math.cos(W)*2.57,-1.36,Math.sin(W)*2.57),ue.add(ee),ee.userData.seat=F,Me.push(ee)}let C=new hn;C.position.set(3,-1.31,.15),u.add(C);let b=new bi({color:11502672,roughness:.3,metalness:.75}),V=new ht(new ni(.36,.45,.15,28),b);V.position.y=-.31,C.add(V);let Z=new hn;C.add(Z);let j=new ht(new ni(.041,.062,.62,16),b);j.position.y=.22,Z.add(j);let Y=new ht(new Ws(.13,20,16),new Ui({color:13271134,roughness:.26,clearcoat:.6}));Y.position.y=.58,Z.add(Y);let Le=new ht(new ni(.13,.23,.18,16),b);Le.position.set(-.17,.08,0),C.add(Le);let pe=new hn;u.add(pe);let Be=new hn;u.add(Be);let we=[],te=[],de=-1,qe=[],Ye="",Se="",je=-999,U="normal",xe={at:0},he=new sn,oe=(F,W,ee)=>new D(F,W,ee),ae=rg(h||innerWidth<720?"compact":"balanced").map(F=>{let W=new Bo(F.geometry,F.material,108);return W.instanceMatrix.setUsage($d),W.frustumCulled=!1,g.add(W),{...F,instance:W,base:F.material.color.clone()}}),J=Array.from({length:108},()=>oe(0,0,0)),_e=Array.from({length:108},(F,W)=>({pos:oe(0,-1.4,0),goal:oe(0,-1.4,0),vel:oe(0,0,0),offset:oe(0,0,0),imp:oe(0,0,0),xrot:0,spin:0,hop:0,pop:0,hide:!1})),Ve=new sc,It=new me,_t=new Rn,$t=new D,Vt=new Map,cr=!1,lr=0,hr=0,Gi=0,$r=0,Ei=-1,Is=!1,Ps=performance.now(),Yu=0,Gt=0,Ls=0,Kn,Kr="",jr=performance.now(),qc=15.5,Hi=Array(12).fill(!0);function Yc(){let F=t.getBoundingClientRect(),W=Math.max(1,F.width|0),ee=Math.max(1,F.height|0);o.setSize(W,ee,!1),f.aspect=W/ee,f.fov=f.aspect<.66?53:f.aspect<.9?46:40,f.updateProjectionMatrix()}new ResizeObserver(Yc).observe(t),Yc();function Zc(){let F=e.theme==="auto"?Object.keys(_c)[Math.floor(Gt/10)%6]:e.theme;if(F==="christmas"&&e.paletteExact&&(F=e.paletteExact),F!==Kr){Kr=F,Kn=_c[F]||_c.christmas,u.background=M.texture||new Ge(Kn.bg),u.fog.color.set(Kn.bg),N.material.color.set(Kn.floor),O.material.color.set(Kn.floor).multiplyScalar(1.23),ie.material.color.set(Kn.glow),p.color.set(Kn.glow).lerp(new Ge(10484223),.52),A.color.set(Kn.glow),et.material.color.set(Kn.glow);for(let W of ae)if(W.tag==="cloth"){for(let ee=0;ee<108;ee++)W.instance.setColorAt(ee,K.set(Kn.colors[ee*7%5]).lerp(new Ge(13760747),.25));W.instance.instanceColor.needsUpdate=!0}}}function T(){let F={soft:[.67,.03,.12,.08],ceramic:[.19,.1,1,.16],amber:[.25,.26,.85,.26],velvet:[.96,0,.03,1]}[e.material]||[.67,.03,.12,.08];for(let W of ae){let ee=W.material;ee.color.copy(W.base),e.material==="amber"&&W.tag==="cloth"&&ee.color.lerp(new Ge(16763268),.56),/eyes|mouth/.test(W.tag||"")||(ee.roughness=Ks(F[0]+.2*(.6-e.gloss),.08,1),ee.metalness=F[1],"clearcoat"in ee&&(ee.clearcoat=F[2]*e.gloss,ee.sheen=F[3],ee.sheenColor.set(15202285),ee.clearcoatRoughness=.21))}}function B(F=!1){let W=[e.shape,e.arrangement,e.count,e.gathered].join("/");if(W===Se&&!F)return;Se=W;let ee=bf(e.count,e.shape,e.arrangement,e.gathered).map(Pe=>oe(...Pe)),Je=Mf(e.shape,e.count);eu(ee,e.count,Je,{floor:e.shape==="mirror"?-1.85:-1.69,ceiling:e.shape==="tree"&&!e.gathered?2.78:8,core:e.shape==="tree"&&!e.gathered?.18:e.gathered?.68:0,passes:95});for(let Pe=0;Pe<e.count;Pe++)_e[Pe].goal.copy(ee[Pe]),F&&_e[Pe].pos.copy(_e[Pe].goal);let Ue=bf(70,"constellation","grid").map(Pe=>new D(...Pe));dt.geometry.dispose(),dt.geometry=new At().setFromPoints(Ue),X()}function X(){for(let F=0;F<we.length;F++){let W=we[F],ee=F/Math.max(1,we.length)*Math.PI*2;W.position.set(Math.sin(ee)*3.6,.38+Math.cos(F*2.34)*.78,Math.cos(ee)*3.48),e.shape==="constellation"&&de===F?(W.position.set(0,.56,2.64),W.scale.setScalar(1.62)):W.scale.setScalar(.93)}}function q(F,W){for(let ee of W)F.remove(ee),ee.traverse(Je=>{Je.geometry&&Je.geometry.dispose(),Je.material&&Je.material.dispose()});W.length=0}function z(F){qe=F,de=qe.length?0:-1,q(pe,we),qe.forEach((W,ee)=>{let Je=new hn,Ue=Ks(W.image.width/W.image.height,.6,1.65),Pe=.78*Math.sqrt(Ue),yt=.78/Math.sqrt(Ue),Nt=new ht(new xs(Pe+.065,yt+.065,.065),new bi({color:15055992,roughness:.38,metalness:.46}));Je.add(Nt);let An=new ht(new Hs(Pe,yt),new ti({map:W,toneMapped:!1,side:ri}));An.position.z=.036,Je.add(An),Je.userData.index=ee,pe.add(Je),we.push(Je)}),X()}function fe(F){q(Be,te),F.forEach((W,ee)=>{let Je={ivory:16181194,mint:11069653,rose:16034237,midnight:7106733,custard:16181194,blush:16034237,night:7106733}[W.paper]||15062981,Ue=new hn,Pe=new ht(new xs(.52,.37,.07),new Ui({color:Je,roughness:.64}));Ue.add(Pe);let yt=new At().setFromPoints([oe(-.249,.16,.042),oe(0,-.046,.044),oe(.249,.16,.042)]);Ue.add(new ba(yt,new br({color:9726820,opacity:.91,transparent:!0})));let Nt=new ht(new ni(.046,.046,.012,16),new bi({color:12733544,roughness:.5}));Nt.rotation.x=Math.PI/2,Nt.position.set(0,-.048,.048),Ue.add(Nt);let An=ee*2.4;Ue.position.set(Math.cos(An)*3.48,.7+Math.sin(ee*1.8)*1.17,Math.sin(An)*3.38),Ue.userData.index=ee,Be.add(Ue),te.push(Ue)})}function ve(F="normal",W=1){je=Gt,U=F,Ls=Math.max(Ls,F==="shake"?W:0),e.sound&&n?.(4,!0)}function Ie(F){if(F<0||F>=e.count)return;let W=_e[F];W.hop=1,W.spin=1,W.imp.y+=.2;for(let ee=0;ee<e.count;ee++){let Je=_e[ee],Ue=Je.pos.distanceTo(W.pos);Ue<.85&&ee!==F&&(Je.imp.y+=.035*(1-Ue/.85))}e.sound&&n?.(F,!0)}function Te(F,W=!0){let ee=_e[F];ee&&(ee.hide=!1,ee.pos.set(W?2.88:.08,W?-1.2:3.27,W?.15:.1),ee.vel.set(W?-.015:0,.02,0),ee.pop=1)}function Ze(){xe.at=Gt+.5}function Ke(F){let W=L.find(ee=>ee.t>=1)||L[0];W.t=0,W.g.position.x=F.x,W.g.position.z=F.z,W.g.visible=!0}function ke(F,W){let ee=t.getBoundingClientRect();It.set((F-ee.left)/ee.width*2-1,-(W-ee.top)/ee.height*2+1),Ve.setFromCamera(It,f)}function at(F,W){ke(F,W);let ee=-1,Je=1/0,Ue=new vi;for(let Pe=0;Pe<e.count;Pe++)if(!_e[Pe].hide&&(Ue.center.copy(J[Pe]),Ue.radius=.34,Ve.ray.intersectSphere(Ue,$t))){let yt=f.position.distanceToSquared($t);yt<Je&&(ee=Pe,Je=yt)}return ee}function wt(F){let W=Ve.intersectObjects(F,!0);if(!W.length)return-1;let ee=W[0].object;for(;ee&&ee.userData.index===void 0;)ee=ee.parent;return ee?.userData.index??-1}function Bt(F,W){let ee=t.getBoundingClientRect();return[ee.left+F*ee.width,ee.top+W*ee.height]}function Ut(F,W,ee){if(jr=performance.now(),lr=F,hr=W,cr=!1,$r=performance.now(),Ei=at(F,W),H.visible&&Ve.intersectObject(H,!1).length){ve("domino");return}if(C.visible&&Ve.intersectObjects([Y,j],!1).length){Is=!0;return}let Je=wt(te);if(Je>=0){s?.(Je),Ei=-1;return}let Ue=pe.visible?wt(we):-1;if(Ue>=0){de=de===Ue&&e.shape==="constellation"?-1:Ue,X(),i?.(de),Ei=-1;return}if(ue.visible){let Pe=Ve.intersectObjects(Me,!1);if(Pe.length){let yt=Pe[0].object.userData.seat;Hi[yt]=!Hi[yt],r?.(Hi.filter(Boolean).length);return}}if(Ei>=0){S={id:Ei,pid:ee,anchor:_e[Ei].offset.clone(),at:oe(0,0,0)};let Pe=f.getWorldDirection(oe());_t.setFromNormalAndCoplanarPoint(Pe,J[Ei]),Ve.ray.intersectPlane(_t,$t)&&S.at.copy($t)}else e.shape==="mirror"&&Ve.ray.intersectPlane(new Rn(oe(0,1,0),1.85),$t)&&Ke($t)}function Tt(F,W,ee){if(jr=performance.now(),!ee){if(performance.now()-Gi>105){Gi=performance.now();let Pe=at(F,W);Pe!==_&&Pe>=0&&(_e[Pe].imp.y+=.019,e.sound&&n?.(Pe,!1)),_=Pe}return}let Je=F-lr,Ue=W-hr;if(lr=F,hr=W,Math.abs(Je)+Math.abs(Ue)>2&&(cr=!0),Is){Math.abs(Ue)>3&&(Z.rotation.z=Ks(Z.rotation.z-Ue*.018,-1.1,.15));return}if(S){if(ke(F,W),Ve.ray.intersectPlane(_t,$t)){let Pe=_e[S.id],yt=$t.clone().sub(S.at).clampLength(0,1.75).add(S.anchor);Pe.imp.copy(yt).sub(Pe.offset).multiplyScalar(.35),Pe.offset.copy(yt)}}else w-=Je*.007,v=Ks(v+Ue*.004,-.19,1.1)}function We(){if(Is){Is=!1,a?.();return}S&&!cr&&performance.now()-$r<620&&Ie(S.id),S=null,Ei=-1}function Lt(){let F=[...Vt.values()];return Math.hypot(F[0][0]-F[1][0],F[0][1]-F[1][1])}t.addEventListener("pointerdown",F=>{if(!(F.button!==0&&F.pointerType==="mouse")){try{t.setPointerCapture(F.pointerId)}catch{}Vt.set(F.pointerId,[F.clientX,F.clientY]),Vt.size===1?Ut(F.clientX,F.clientY,F.pointerId):(S=null,cr=!0)}}),t.addEventListener("pointermove",F=>{if(Vt.has(F.pointerId)){let W=Vt.size===2?Lt():0;Vt.set(F.pointerId,[F.clientX,F.clientY]),Vt.size===2?y=Ks(y-(Lt()-W)*.017,3.1,qc):Tt(F.clientX,F.clientY,!0)}else F.pointerType==="mouse"&&Tt(F.clientX,F.clientY,!1)});function ft(F){let W=Vt.size===1;if(Vt.delete(F.pointerId),W)We();else{S=null;let ee=Vt.values().next().value;ee&&([lr,hr]=ee,cr=!0)}}t.addEventListener("pointerup",ft),t.addEventListener("pointercancel",F=>{Vt.delete(F.pointerId),S=null,Is=!1}),t.addEventListener("wheel",F=>{F.preventDefault(),jr=performance.now(),y=Ks(y+Math.sign(F.deltaY)*.48,3.1,qc)},{passive:!1});function xn(F){I=!1,y={standard:10.9,low:11.3,macro:4.85}[F]??10.9,v={standard:.16,low:-.1,macro:.11}[F]??.16,innerWidth<680&&(y*=1.11)}function Ds(F){["shape","count","arrangement","gathered"].includes(F)&&B(),F==="camera"&&xn(e.camera),(F==="material"||F==="gloss")&&T(),F==="theme"&&(Kr=""),F==="gathered"&&(I=!1,Hi.fill(!0),e.gathered?(y=12.25,v=.42):xn(e.camera))}function Sn(F){if(document.hidden||h&&F-Ps<42){requestAnimationFrame(Sn);return}let W=Ks((F-Ps)/16.667,.25,2);Ps=F,Gt=F/1e3,Zc(),(F-jr>9e3||e.zen)&&!e.gathered&&!S&&(w+=.00135*W),E+=(y-E)*.11*W;let Je=e.gathered?I?-.81:-.66:e.shape==="mirror"?-.45:e.camera==="macro"?.75:f.aspect<.68?.63:.32;d.y+=(Je-d.y)*.085*W;let Ue=I?3.1:E;f.position.set(Math.sin(w)*Math.cos(v)*Ue,d.y+Math.sin(v)*Ue,Math.cos(w)*Math.cos(v)*Ue),f.lookAt(d);let Pe=e.shape==="mirror"&&!e.gathered;G.visible=Pe,N.visible=!Pe,O.visible=!Pe,H.visible=e.shape==="tree"&&!e.gathered,H.position.set(0,3.08+Math.sin(Gt*1.4)*.055,0),H.rotation.y=w+.34+Math.sin(Gt*.5)*.23,et.visible=it.visible=!!e.dome,ut.visible=e.shape==="orbit"&&!e.gathered,dt.visible=e.shape==="constellation"&&!e.gathered,le.visible=H.visible,le.rotation.y=Math.sin(Gt*.31)*.12,ue.visible=!!e.gathered,C.visible=e.shape==="tree"&&!e.gathered,Z.rotation.z+=((xe.at>Gt?-.97:-.23)-Z.rotation.z)*.15*W;for(let De=0;De<12;De++){let ot=Ae[De];ot.scale.set(1+Math.sin(Gt*7+De)*.19,1+Math.sin(Gt*10+De*2)*.35,1),ot.rotation.z=Math.sin(Gt*6+De)*.21,Me[De].material.opacity=Hi[De]?1:.35,Me[De].material.transparent=!Hi[De]}if(e.effect!=="off"){let De=be.attributes.position.array,ot=e.effect==="storm";R.material.color.set({snow:16777215,fireflies:14286749,gold:16766113,storm:14807551}[e.effect]||16772300),R.material.vertexColors!==(e.effect==="gold")&&(R.material.vertexColors=e.effect==="gold",R.material.needsUpdate=!0),R.material.size=ot?.07:e.effect==="snow"?.078:.05;for(let Ln=0;Ln<Q;Ln++){let Yt=Ln*3;De[Yt]+=(ot?.055:Math.sin(Gt*.7+Ln)*.003)*W,De[Yt+1]+=(ot?-.059:e.effect==="snow"?-.024:Math.sin(Ln*2+Gt*1.5)*.005+.002)*W,De[Yt]>8.5&&(De[Yt]=-8.5),De[Yt+1]<-4&&(De[Yt+1]=7),De[Yt+1]>7&&(De[Yt+1]=-3)}be.attributes.position.needsUpdate=!0}R.visible=e.effect!=="off";for(let De of L)De.t<1&&(De.t+=.021*W,De.g.scale.setScalar(.12+De.t*2.9),De.g.material.opacity=(1-De.t)*.4,De.g.visible=Pe&&De.t<1);for(let De of we)De.quaternion.copy(f.quaternion);for(let De of te)De.quaternion.copy(f.quaternion),De.rotation.z+=Math.sin(Gt*.9+De.userData.index)*.085;Ls*=.94;let yt=Gt-je,Nt=e.shape==="constellation"||e.shape==="tree";pe.visible=Nt;let An=Mf(e.shape,e.count),Jc=1,t0={floor:Pe?-1.85:-1.69,ceiling:H.visible?2.78:8,core:H.visible?.18:e.gathered?.68:0,fixed:S?.id??-1};for(let De=0;De<e.count;De++){let ot=_e[De];ot.pos.lerp(ot.goal,.075*W),S?.id!==De&&(ot.imp.addScaledVector(ot.offset,-(.028+.09*e.elasticity)*W).multiplyScalar(Math.pow(.84+.075*e.elasticity,W)),ot.offset.addScaledVector(ot.imp,W));let Ln=yt-(U==="domino"?De*.024:De%10*.036),Yt=Gt*(1.55+e.rhythm*2.1)+De*.61,cs=e.wave==="shimmer"?Math.sin(Yt*2.7)*.56:e.wave==="bounce"?Math.abs(Math.sin(Yt))*1.3-.45:e.wave==="pulse"||e.wave==="square"?Math.sign(Math.sin(Yt)):e.wave==="triangle"?Math.asin(Math.sin(Yt))*.637:e.wave==="saw"?Yt/(Math.PI*2)%1*2-1:Math.sin(Yt),fo=Ln>0&&Ln<1.3?Math.sin(Math.PI*Ln/1.3)*Math.sin(Ln*8)*.44:0;ot.hop*=Math.pow(.91,W),ot.spin*=Math.pow(.923,W),ot.pop*=Math.pow(.88,W);let N_=ot.pos.y+ot.offset.y+.03*cs+Math.abs(ot.hop)*.27+fo+Ls*Math.sin(De*2.3+Gt*14)*.27,F_=ot.pos.x+ot.offset.x+Ls*Math.cos(De*.4+Gt*10)*.19;J[De].set(F_,N_,ot.pos.z+ot.offset.z),ot.rot=[(e.wave==="wiggle"?.062:.03)*cs,w*.29+Math.atan2(ot.pos.x,ot.pos.z)*.16+Math.PI*2*ot.spin,.026*cs+fo*.13+ot.offset.x*.085],ot.squish=Ks(Math.abs(ot.imp.y)*.7+ot.hop*.17+ot.pop*.2,0,.23)}eu(J,e.count,An,t0),Sf(J,e.count,An)>.012&&eu(J,e.count,An,{...t0,passes:26});for(let De=0;De<e.count;De++){let ot=_e[De],Ln=ot.squish;he.position.copy(J[De]),he.rotation.set(...ot.rot),he.scale.set(An*(1+Ln*.36),An*Jc*(1-Ln*.52),An*(1+Ln*.36)),(ot.hide||e.gathered&&De<12&&!Hi[De])&&he.scale.setScalar(0),he.updateMatrix();for(let Yt of ae)Yt.instance.visible&&Yt.instance.setMatrixAt(De,he.matrix)}for(let De of ae){let ot=De.tag||"",Yt=!/^(eyes|mouth)-/.test(ot)||ot.endsWith("-"+e.expression);if(Yt&&!De.instance.visible)for(let cs=0;cs<e.count;cs++){let fo=_e[cs];he.position.copy(J[cs]),he.rotation.set(0,w*.29+Math.atan2(fo.pos.x,fo.pos.z)*.16,0),he.scale.setScalar(An),he.updateMatrix(),De.instance.setMatrixAt(cs,he.matrix)}De.instance.visible=Yt,De.instance.count=e.count,Yt&&(De.instance.instanceMatrix.needsUpdate=!0)}o.render(u,f),requestAnimationFrame(Sn)}return Zc(),T(),B(!0),xn(e.camera),E=y,requestAnimationFrame(Sn),{update:Ds,wave:ve,doLever:Ze,addAt:Te,setPhotos:z,setCards:fe,reset(){w=.2,xn(e.camera);for(let F of _e)F.offset.set(0,0,0),F.imp.set(0,0,0),F.hide=!1;Hi.fill(!0),de=-1,B(!0),Kr="",T()},seatView(){return I=!I,v=I?.1:.44,I},gesture({type:F,x:W,y:ee}){if(!Number.isFinite(W)||!Number.isFinite(ee))return;let[Je,Ue]=Bt(W,ee);F==="pinch"&&Ut(Je,Ue,"camera"),F==="move"&&Tt(Je,Ue,!!S),F==="release"&&We(),F==="open"&&e.shape==="mirror"&&(ke(Je,Ue),Ve.ray.intersectPlane(new Rn(oe(0,1,0),1.85),$t)&&Ke($t))},snapshot(){return o.render(u,f),new Promise(F=>t.toBlob(F,"image/png"))}}}var mg={shape:[["tree","\u5723\u8BDE\u6811","\u2667"],["heart","\u7231\u5FC3","\u2661"],["mirror","\u955C\u9762\u6E56","\u2248"],["constellation","\u661F\u5EA7","\u2727"],["orbit","\u73AF\u5F62\u8F68\u9053","\u25CE"]],arrangement:[["natural","\u81EA\u7136\u60AC\u5782","\u22F0"],["grid","\u5BF9\u79F0\u7F51\u683C","\u25A6"],["stack","\u5C42\u53E0","\u2261"]],theme:[["christmas","\u51AC\u9752","#6a9c75"],["sakura","\u6A31\u82B1","#fa9eb6"],["ice","\u51B0\u5DDD","#84d3ff"],["mint","\u8584\u8377","#8ee4ba"],["gold","\u7425\u73C0","#f1cb79"],["twilight","\u66AE\u8272","#ad98e3"],["auto","\u81EA\u52A8","linear-gradient(130deg,#f8c48e,#c1ebb3,#8ed6fc,#dcacf0)"]],expression:[["default","\u9ED8\u8BA4","\xB7"],["happy","\u5F00\u5FC3","\u2323"],["calm","\u5B81\u9759","\u2013"]],material:[["soft","\u8F6F\u4F53","\u25EF"],["ceramic","\u9752\u74F7","\u2662"],["amber","\u7425\u73C0","\u25C8"],["velvet","\u4E1D\u7ED2","\u25CD"]],camera:[["standard","\u6807\u51C6","\u25A1"],["low","\u4F4E\u89D2\u5EA6","\u2315"],["macro","\u5FAE\u8DDD","\u2299"]],wave:[["bounce","\u5F39\u8DF3","\u223F"],["wiggle","\u6447\u66F3","\u224B"],["shimmer","\u5FAE\u5149","\u22EF"]],effect:[["off","\u5173\u95ED","\xB7"],["snow","\u96EA\u82B1","\u2744"],["gold","\u91D1\u8272\u7C92\u5B50","\u2726"],["fireflies","\u8424\u706B\u866B","\u2727"],["storm","\u66B4\u98CE\u96EA","\u2248"]],paper:[["custard","\u6696\u9EC4","#faecb8"],["blush","\u6D45\u7C89","#f7d6e2"],["mint","\u8584\u8377","#d4f0df"],["night","\u591C\u8272","#9283be"]]},Ef={shape:"\u573A\u666F\u5F62\u6001",arrangement:"\u6392\u5217\u65B9\u5F0F",theme:"\u4E3B\u9898\u914D\u8272",expression:"\u4EBA\u7269\u795E\u6001",material:"\u89D2\u8272\u6750\u8D28",camera:"\u955C\u5934",wave:"\u6446\u52A8\u6A21\u5F0F",effect:"\u7A7A\u6C14\u7C92\u5B50",paper:"\u4FE1\u7EB8"},dg={shape:["\u6811","\u7231\u5FC3","\u6E56","\u661F\u5EA7","\u8F68\u9053"],arrangement:["\u60AC\u5782","\u7F51\u683C","\u5806\u53E0"],camera:["\u6807\u51C6","\u4F4E\u89D2","\u5FAE\u8DDD"]},gt=t=>document.getElementById(t),Af=(t,e="grid")=>mg[t].map(([n,i,s],r)=>{let a=t==="theme"||t==="paper"?' style="--sample:'+s+'"':"",o=e==="orb"?n==="auto"?"<span>\u21BB</span>":"":a?'<i class="swatch" aria-hidden="true"></i>':'<span class="symbol" aria-hidden="true">'+s+"</span>",c=e==="orb"?"":e==="tray"&&dg[t]?dg[t][r]:i;return'<button type="button" class="'+(e==="orb"?"palette-orb":"choice")+'" title="'+i+'" aria-label="'+Ef[t]+"\uFF1A"+i+'" data-choice="'+t+'" data-value="'+n+'" aria-pressed="false"'+a+">"+o+c+"</button>"}).join(""),Ki=(t,e=3)=>'<div class="grid" style="--cols:'+e+'" role="group" aria-label="'+Ef[t]+'">'+Af(t)+"</div>",Si=(t,e,n="")=>'<div class="field '+n+'"><h3>'+t+"</h3>"+e+"</div>",wf=(t,e)=>'<label class="range-line"><span class="label-row"><span>'+e+'</span><output data-output="'+t+'"></output></span><input type="range" min="0" max="1" step=".01" data-state="'+t+'"></label>',Tf=(t,e)=>'<label class="toggle-row"><span>'+e+'</span><input type="checkbox" data-state="'+t+'"></label>',ai=(t,e,n=" quiet")=>'<button class="button'+n+'" type="button" data-action="'+e+'">'+t+"</button>",fg=(t="")=>'<div class="wish-card" id="wish-card'+t+'"><div class="wish-stars" aria-hidden="true">\u2726 &nbsp; \u661F \u613F &nbsp; \u2726</div><div class="wish-to"></div><div class="wish-body"></div><div class="wish-from"></div></div>';function pg(t,e={}){t.dataset.paper={ivory:"custard",rose:"blush",midnight:"night"}[e.paper]||e.paper||"custard",t.querySelector(".wish-to").textContent=e.to?"\u81F4 "+e.to:"\u81F4 \u4F60",t.querySelector(".wish-body").textContent=e.message||"\u613F\u4ECA\u5929\u7684\u4F60\uFF0C\u9047\u89C1\u4E00\u70B9\u6E29\u67D4\u7684\u5149\u3002",t.querySelector(".wish-from").textContent=e.from?"\u2014\u2014 "+e.from:""}function gg({state:t,onChange:e,onAction:n}){let i=t,s,r="scene",a,o=0,c=0,l,h=gt("app"),u=gt("studio"),d=gt("open-panel"),f=gt("toast"),g=(L,O)=>n(L,O),x=h.querySelector(".lever"),m=null,p=0;gt("panel-scene").innerHTML=Si("\u573A\u666F\u5F62\u6001",Ki("shape",2))+Si("\u6392\u5217\u65B9\u5F0F",Ki("arrangement"))+Si("\u4E3B\u9898\u914D\u8272",Ki("theme",3))+Si("\u955C\u5934",Ki("camera"))+Si("\u573A\u666F\u56FE\u7247",'<div class="control-row">'+ai("\u4E0A\u4F20\u56FE\u7247","image-open")+ai("\u6E05\u9664\u56FE\u7247","image-clear")+'</div><p id="image-status" class="upload-state">\u56FE\u7247\u4EE5\u72EC\u7ACB\u753B\u6846\u5448\u73B0\uFF0C\u4E0D\u4F1A\u66FF\u4EE3 3D \u4EBA\u7269\u3002</p>',"upload"),gt("panel-character").innerHTML=Si("\u4EBA\u7269\u795E\u6001",Ki("expression"))+Si("\u89D2\u8272\u6750\u8D28",Ki("material",2))+Si("\u6DFB\u52A0\u4EBA\u7269",'<div class="control-row">'+ai("\u6DFB\u52A0 1 \u4E2A","add-one")+'<label><span class="sr-only">\u6279\u91CF\u6DFB\u52A0\u7684\u6570\u91CF</span><input aria-label="\u6279\u91CF\u6DFB\u52A0\u7684\u6570\u91CF" class="input" id="bulk-count" type="number" min="1" max="108" step="1" value="10"></label>'+ai("\u6279\u91CF\u6DFB\u52A0","add-bulk")+"</div><p>\u573A\u666F\u6700\u591A\u5BB9\u7EB3 108 \u4E2A\u5C0F\u5973\u5B69\u3002</p>"),gt("panel-motion").innerHTML=Si("\u8F6F\u4F53\u52A8\u4F5C",Ki("wave")+'<svg class="wave-preview" viewBox="0 0 240 38" aria-hidden="true"><path class="wave-guide" d="M0 19H240"/><path id="wave-shape" d=""/></svg>'+wf("elasticity","\u5F39\u6027")+wf("rhythm","\u8282\u594F")+wf("gloss","\u5149\u6CFD"))+Si("\u7A7A\u6C14\u7C92\u5B50",Ki("effect",3))+Si("\u6C1B\u56F4\u8BBE\u7F6E",Tf("dome","\u900F\u660E\u6C34\u6676\u7A79\u9876")+Tf("music","\u97F3\u4E50\u76D2")+Tf("sound","\u70B9\u51FB\u97F3\u6548")+'<div class="control-row">'+ai("\u6643\u4E00\u6643","shake")+ai("\u591A\u7C73\u8BFA","domino")+"</div>"),gt("panel-card").innerHTML=Si("\u5199\u4E00\u5F20\u661F\u613F\u5361",Ki("paper",2)+'<div class="card-inputs"><label class="card-control">\u6536\u4EF6\u4EBA<input class="input" data-card="to" maxlength="28" autocomplete="off" placeholder="\u60F3\u5199\u7ED9\u8C01\uFF1F"></label><label class="card-control">\u795D\u798F\u7559\u8A00<textarea class="input" data-card="message" maxlength="160" rows="3" placeholder="\u7559\u4E0B\u4E00\u53E5\u795D\u798F\u2026"></textarea></label><label class="card-control">\u7F72\u540D<input class="input" data-card="from" maxlength="24" autocomplete="off" placeholder="\u4F60\u7684\u540D\u5B57"></label></div><div class="control-row">'+ai("\u7075\u611F","card-inspire")+ai("\u5B58\u5165\u661F\u613F","card-save"," primary")+ai("\u9884\u89C8","card-preview")+"</div>"+fg(),"card-edit"),gt("island-layout").innerHTML=Ki("arrangement"),gt("side-palette").innerHTML=Af("theme","orb"),gt("bottom-tray").innerHTML=["shape","expression","material","camera"].map(L=>'<div class="tray-group" role="group" aria-label="'+Ef[L]+'">'+Af(L,"tray")+"</div>").join(""),a=document.createElement("input"),a.type="file",a.accept="image/png,image/jpeg,image/webp,image/avif,image/gif",a.multiple=!0,a.hidden=!0,a.id="art-files",h.append(a),a.addEventListener("change",()=>{if(a.files.length){let L=Array.from(a.files);g("image",L)}a.value=""}),h.insertAdjacentHTML("beforeend",'<dialog class="wish-dialog" id="reader-dialog" aria-label="\u8BFB\u795D\u798F"><header><h2 id="reader-title">\u661F\u613F\u5361\u7247</h2>'+ai("\u5173\u95ED","dialog-close")+"</header>"+fg("-reader")+'<footer class="dialog-pagination">'+ai("\u4E0A\u4E00\u5F20","card-prev")+'<span id="reader-position"></span>'+ai("\u4E0B\u4E00\u5F20","card-next")+'</footer></dialog><dialog class="wish-dialog poster-dialog" id="poster-dialog" aria-label="\u6D77\u62A5\u9884\u89C8"><header><h2>\u661F\u613F\u6D77\u62A5</h2>'+ai("\u5173\u95ED","dialog-close")+'</header><img alt="\u5F85\u4FDD\u5B58\u7684\u661F\u613F\u6D77\u62A5" id="poster-image"><footer><button type="button" class="button primary" data-action="poster-download">\u4FDD\u5B58 PNG</button></footer></dialog>');function A(L){L.open||(typeof L.showModal=="function"?L.showModal():L.setAttribute("open",""))}function M(L){L.open&&(typeof L.close=="function"?L.close():L.removeAttribute("open"))}function w(L){f.textContent=L,f.hidden=!1,clearTimeout(s),s=setTimeout(()=>{f.hidden=!0},2800)}function v(L,O=!1){r=L;for(let k of h.querySelectorAll("[data-tab]")){let $=k.dataset.tab===L;k.setAttribute("aria-selected",String($)),k.tabIndex=$?0:-1,gt("panel-"+k.dataset.tab).hidden=!$,$&&O&&k.focus()}u.querySelector(".studio-body").scrollTop=0}function y(L){u.dataset.open=String(L),d.setAttribute("aria-expanded",String(L)),d.setAttribute("aria-pressed",String(L))}d.addEventListener("click",()=>y(u.dataset.open!=="true"));function E(L){L.classList.remove("is-pulling"),L.offsetWidth,L.classList.add("is-pulling"),setTimeout(()=>L.classList.remove("is-pulling"),360)}x.addEventListener("pointerdown",L=>{L.pointerType==="mouse"&&L.button!==0||m||(m={id:L.pointerId,top:L.clientY,distance:0},x.setPointerCapture?.(L.pointerId),x.dataset.dragging="true")}),x.addEventListener("pointermove",L=>{if(m?.id!==L.pointerId)return;m.distance=Math.max(0,L.clientY-m.top);let O=Math.min(x.clientHeight*.45,m.distance);x.style.setProperty("--pull",O+"px"),x.style.setProperty("--stem-pull",O*.55+"px")});let I=L=>{if(m?.id!==L.pointerId)return;let O=L.type==="pointerup"&&m.distance>=12;m=null,delete x.dataset.dragging,x.style.removeProperty("--pull"),x.style.removeProperty("--stem-pull"),O&&(p=Date.now()+350,E(x),g("lever"))};x.addEventListener("pointerup",I),x.addEventListener("pointercancel",I),document.addEventListener("keydown",L=>{L.key==="Escape"&&u.dataset.open==="true"&&!h.querySelector("dialog[open]")&&(y(!1),d.focus())}),gt("close-panel").addEventListener("click",()=>{y(!1),d.focus()}),h.addEventListener("click",L=>{let O=L.target.closest("button");if(!O||O.disabled)return;if(O.dataset.tab){v(O.dataset.tab);return}if(O.dataset.choice){let $=O.dataset.choice;$==="paper"?e("card",{...i.card,paper:O.dataset.value}):e($,O.dataset.value);return}let k=O.dataset.action;if(k){if(k==="dialog-close"){M(O.closest("dialog"));return}if(k==="image-open"){a.click();return}if(k==="card-compose"){v("card"),y(!0),gt("panel-card").querySelector("input").focus();return}if(k==="card-preview"){N(i.card,0,1,!0);return}if(k==="poster-download"){if(!l)return;let $=document.createElement("a");$.href=l,$.download="MochiTree-\u661F\u613F\u6D77\u62A5.png",document.body.append($),$.click(),$.remove();return}if(k==="sound-toggle"){e("sound",!i.sound);return}if(k==="add-one"||k==="add"||k==="add-bulk"){let $=k==="add-bulk"?Math.max(1,Math.min(108,parseInt(gt("bulk-count").value,10)||1)):parseInt(O.dataset.amount,10)||1;g("add",$);return}if(k==="lever"){if(L.detail!==0&&Date.now()<p)return;E(O)}g(k)}}),h.addEventListener("input",L=>{let O=L.target,k=O.dataset.state;if(O.dataset.card){e("card",{...i.card,[O.dataset.card]:O.value});return}k&&e(k,O.type==="checkbox"?O.checked:Number(O.value))}),h.querySelector("[role=tablist]").addEventListener("keydown",L=>{let O=["scene","character","motion","card"],k=O.indexOf(r);if(L.key==="ArrowLeft")k=(k+O.length-1)%O.length;else if(L.key==="ArrowRight")k=(k+1)%O.length;else if(L.key==="Home")k=0;else if(L.key==="End")k=O.length-1;else return;L.preventDefault(),v(O[k],!0)});for(let L of h.querySelectorAll("dialog"))L.addEventListener("click",O=>{if(O.target===L){let k=L.getBoundingClientRect();(O.clientX<k.left||O.clientX>k.right||O.clientY<k.top||O.clientY>k.bottom)&&M(L)}});let S={bounce:"M0 19 Q15 -2 30 19 T60 19 T90 19 T120 19 T150 19 T180 19 T210 19 T240 19",wiggle:"M0 19 C12 3 18 35 30 19 S48 3 60 19 S78 35 90 19 S108 3 120 19 S138 35 150 19 S168 3 180 19 S198 35 210 19 S228 3 240 19",shimmer:"M0 20 L12 16 L24 25 L36 11 L48 22 L60 17 L72 20 L84 28 L96 9 L108 20 L120 16 L132 25 L144 17 L156 29 L168 15 L180 20 L192 14 L204 23 L216 13 L228 19 L240 20"};function _(L){i=L||i;let O=i.card||{};for(let H of h.querySelectorAll("[data-choice]")){let ie=H.dataset.choice,le=ie==="paper"?{ivory:"custard",rose:"blush",midnight:"night"}[O[ie]]||O[ie]||"custard":i[ie];H.setAttribute("aria-pressed",String(le===H.dataset.value))}for(let H of h.querySelectorAll("[data-state]")){let ie=H.dataset.state;if(H.type==="checkbox"){H.checked=!!i[ie];continue}Number.isFinite(i[ie])&&(H.value=i[ie],h.querySelector('[data-output="'+ie+'"]').textContent=Math.round(Number(H.value)*100)+"%")}for(let H of h.querySelectorAll("[data-card]")){let ie=O[H.dataset.card]||"";H.value!==ie&&(H.value=ie)}for(let[H,ie]of[["mic",i.mic],["gather",i.gathered],["zen",i.zen],["sound-toggle",i.sound]])for(let le of h.querySelectorAll('[data-action="'+H+'"]'))le.setAttribute("aria-pressed",String(!!ie));h.dataset.zen=String(!!i.zen);let k=h.querySelector('[data-action="zen"]');k.textContent=i.zen?"+":"\u2212",k.setAttribute("aria-label",i.zen?"\u663E\u793A\u88C5\u7F6E\u754C\u9762":"\u6298\u53E0\u88C5\u7F6E\u754C\u9762"),k.title=k.getAttribute("aria-label"),gt("stage-count").textContent=i.count??64,Number.isFinite(i.noteCount)&&(gt("notes-badge").textContent=i.noteCount),gt("scene-name").textContent=mg.shape.find(([H])=>H===i.shape)?.[1]||"\u5723\u8BDE\u6811",gt("hearth").hidden=!i.gathered,gt("hearth-seats").textContent=Math.min(12,Number(i.count??64)),gt("wave-shape").setAttribute("d",S[i.wave]||S.bounce);let $=i.images?.length??i.imageCount??0;gt("image-status").textContent=$>0?"\u5DF2\u8F7D\u5165 "+$+" \u5F20\u573A\u666F\u56FE\uFF1B\u539F\u56FE\u53EA\u5728\u672C\u673A\u5904\u7406\u3002":"\u56FE\u7247\u4EE5\u72EC\u7ACB\u753B\u6846\u5448\u73B0\uFF0C\u4E0D\u4F1A\u66FF\u4EE3 3D \u4EBA\u7269\u3002",pg(gt("wish-card"),O)}function P(L,O){gt("gesture-monitor").hidden=!L,gt("gesture-status").textContent=O||"";for(let k of h.querySelectorAll('[data-action="camera"]'))k.setAttribute("aria-pressed",String(L))}function N(L={},O=o,k=c,$=!1){o=Number(O)||0,c=Number(k)||0,!$&&c>0&&(gt("notes-badge").textContent=c),gt("reader-title").textContent=$?"\u795D\u798F\u5361\u9884\u89C8":"\u661F\u613F\u5361\u7247",pg(gt("wish-card-reader"),L),gt("reader-position").textContent=c>1?o+1+" / "+c:"",gt("reader-dialog").querySelector("footer").hidden=$||c<2,A(gt("reader-dialog"))}function G(L){l?.startsWith("blob:")&&URL.revokeObjectURL(l),l=typeof L=="string"?L:URL.createObjectURL(L),gt("poster-image").src=l,A(gt("poster-dialog"))}return _(i),{sync:_,toast:w,camera:P,reader:N,poster:G,openStudio:y}}var T_=t=>Math.min(1,Math.max(0,t)),Sw=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function ww(t,e={},n=1){if(!Array.isArray(t)||t.length<21)return null;let[i,s,r,a,o]=[0,4,8,9,17].map(f=>t[f]);if(![i,s,r,a,o].every(f=>f&&Number.isFinite(f.x)&&Number.isFinite(f.y)))return null;let c=(f,g)=>Math.hypot((f.x-g.x)*n,f.y-g.y),l=Math.max(.02,c(i,a),c(t[5]||a,o)),h=c(s,r)/l<(e.pinching?.33:.23),u=Sw(i,r),d=e.extensionMode??null;return u>.36?d="expand":u<.19&&(d="fold"),{x:T_(1-r.x),y:T_(r.y),pinching:h,extensionMode:d}}function A_({video:t,onGesture:e=()=>{},onState:n=()=>{}}={}){let i=null,s=null,r=null,a=0,o=!1,c=!1,l={},h=-1,u=-1/0,d=0,f=null,g=E=>new URL("./gesture/"+E,document.baseURI).href,x=()=>g("hand_landmarker.task"),m=(E,I)=>{I&&e({type:E,x:I.x,y:I.y})},p=()=>{if(r!==null&&cancelAnimationFrame(r),r=null,l.pinching&&m("release",f),l={},f=null,i)for(let E of i.getTracks())E.stop();if(i=null,t&&(t.pause(),t.srcObject=null),s){try{s.close()}catch{}s=null}window.removeEventListener("pagehide",M)};function A(E="\u6444\u50CF\u5934\u5DF2\u5173\u95ED"){a++,o=!1,c=!1,p(),n(!1,E)}function M(){A()}function w(E){if(!o||(r=requestAnimationFrame(w),t.readyState<2||t.currentTime===h||E-u<45))return;h=t.currentTime,u=E;let I;try{let _=s.detectForVideo(t,E);I=ww(_.landmarks?.[0],l,t.videoWidth/t.videoHeight||1)}catch(_){console.warn("Local gesture detection stopped:",_),A("\u624B\u52BF\u8BC6\u522B\u5DF2\u505C\u6B62\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F\u6444\u50CF\u5934\u3002");return}if(!I){d||(d=E),E-d>190&&l.pinching&&(m("release",f),l.pinching=!1),E-d>300&&(f=null);return}d=0;let S=f?{x:f.x*.32+I.x*.68,y:f.y*.32+I.y*.68}:{x:I.x,y:I.y};I.extensionMode&&I.extensionMode!==l.extensionMode&&m(I.extensionMode,S),I.pinching&&!l.pinching?m("pinch",S):!I.pinching&&l.pinching&&(m("release",S),m("open",S)),m("move",S),l=I,f=S}function v(E){switch(E?.name){case"NotAllowedError":case"SecurityError":return"\u672A\u53D6\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u5141\u8BB8\u540E\u91CD\u8BD5\uFF0C\u6216\u7EE7\u7EED\u7528\u624B\u6307\u64CD\u4F5C\u3002";case"NotFoundError":return"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\uFF0C\u89E6\u5C4F\u548C\u9F20\u6807\u4ECD\u53EF\u64CD\u4F5C\u3002";case"NotReadableError":case"AbortError":return"\u6444\u50CF\u5934\u65E0\u6CD5\u542F\u52A8\uFF0C\u53EF\u80FD\u6B63\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528\u3002";default:return"\u624B\u52BF\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u7EE7\u7EED\u7528\u89E6\u5C4F\u64CD\u4F5C\u3002"}}async function y(){if(o||c)return A(),!1;if(!t||!navigator.mediaDevices?.getUserMedia)return n(!1,"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u80FD\u8BBF\u95EE\u6444\u50CF\u5934\uFF1B\u8BF7\u5728\u652F\u6301\u6444\u50CF\u5934\u7684 HTTPS \u9875\u9762\u6216\u6D4F\u89C8\u5668\u6253\u5F00\u3002"),!1;c=!0;let E=++a;n(!1,"\u6B63\u5728\u8BF7\u6C42\u6444\u50CF\u5934\u6743\u9650\u2026"),window.addEventListener("pagehide",M);try{let I=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1});if(E!==a){for(let L of I.getTracks())L.stop();return!1}if(i=I,t.muted=!0,t.autoplay=!0,t.playsInline=!0,t.srcObject=i,await t.play(),E!==a)return!1;n(!1,"\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u624B\u52BF\u6A21\u578B\u2026");let{FilesetResolver:S,HandLandmarker:_}=await Promise.resolve().then(()=>(w_(),S_));if(E!==a)return!1;let P=g(""),N=await S.forVisionTasks(P.replace(/\/$/,""));if(E!==a)return!1;let G=await _.createFromOptions(N,{baseOptions:{modelAssetPath:x(),delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.52,minHandPresenceConfidence:.52,minTrackingConfidence:.48});return E!==a?(G.close(),!1):(s=G,i.getVideoTracks().forEach(L=>{L.addEventListener("ended",()=>{a===E&&A("\u76F8\u673A\u8FDE\u63A5\u5DF2\u7ED3\u675F\u3002")},{once:!0})}),c=!1,o=!0,h=-1,u=-1/0,d=0,n(!0,"\u6444\u50CF\u5934\u5DF2\u5F00\u542F \xB7 \u98DF\u6307\u79FB\u52A8\uFF0C\u634F\u5408\u62D6\u52A8\uFF0C\u5F20\u5F00\u624B\u638C\u5207\u6362\u5F62\u6001"),r=requestAnimationFrame(w),!0)}catch(I){return E!==a||(console.warn("Local camera hand tracking unavailable:",I),A(v(I))),!1}}return{toggle:y,stop:A,get active(){return o}}}var E_=[76,79,83,81,79,76,74,71,72,76,79,76,74,71,69,74,76,79,83,88,83,81,79,76,72,76,79,81,76,74,71,67];function C_({onMic:t,onBreeze:e}){let n,i,s,r,a,o,c=0,l=375,h=0,u=0;function d(){try{if(!n){n=new(window.AudioContext||window.webkitAudioContext),o=n.createGain(),o.gain.value=.55;let A=n.createDynamicsCompressor();o.connect(A).connect(n.destination)}return n.state==="suspended"&&n.resume().catch(()=>{}),n}catch{return null}}function f(A,M=.08,w=.85,v=0){if(!d())return;let y=n.currentTime+v,E=440*2**((A-69)/12);for(let[I,S,_]of[[1,1,w],[2.001,.28,.51],[3.03,.12,.19]]){let P=n.createOscillator(),N=n.createGain();P.type="sine",P.frequency.value=E*I,N.gain.setValueAtTime(1e-4,y),N.gain.exponentialRampToValueAtTime(Math.max(2e-4,M*S),y+.009),N.gain.exponentialRampToValueAtTime(12e-5,y+_),P.connect(N).connect(o),P.start(y),P.stop(y+_+.03)}}function g(A=0,M=!1){performance.now()-h<65&&!M||(h=performance.now(),f([72,74,76,79,81,84][A%6],M?.12:.033),M&&f(91,.064,.7,.09))}function x(A,M=.72){if(clearInterval(i),l=590-M*290,!A)return;d();function w(){let v=c++%E_.length;f(E_[v],.044,.9),v%4===0&&f(48+[0,7,5,7][Math.floor(v/4)%4],.032,1.35,.08)}w(),i=setInterval(w,l)}function m(A=!1){++u,cancelAnimationFrame(a),s?.getTracks().forEach(M=>M.stop()),s=null,r?.disconnect(),r=null,A||t(!1,"")}async function p(){if(s){m();return}let A=++u;if(!navigator.mediaDevices?.getUserMedia||!d())return t(!1,"\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u4F7F\u7528\u9EA6\u514B\u98CE\uFF0C\u8BF7\u5728\u72EC\u7ACB HTTPS \u9875\u9762\u6253\u5F00\u3002");try{let E=function(){w.getByteFrequencyData(v);let I=v.slice(0,32).reduce((S,_)=>S+_,0)/32;I>70&&performance.now()-y>230&&(e(Math.min(1,I/160)),y=performance.now()),a=requestAnimationFrame(E)},M=await navigator.mediaDevices.getUserMedia({audio:!0});if(E!==u){M.getTracks().forEach(I=>I.stop());return}s=M,r=n.createMediaStreamSource(s);let w=n.createAnalyser();w.fftSize=256,r.connect(w);let v=new Uint8Array(w.frequencyBinCount);t(!0,"\u5439\u4E00\u53E3\u6C14\uFF0C\u88C5\u7F6E\u4F1A\u968F\u58F0\u97F3\u6446\u52A8");let y=0;E()}catch(M){A===u&&t(!1,"\u9EA6\u514B\u98CE\u672A\u5F00\u542F\uFF1A"+(M.name==="NotAllowedError"?"\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5141\u8BB8\u6743\u9650\u3002":"\u672A\u627E\u5230\u53EF\u7528\u8BBE\u5907\u3002"))}}return{unlock:d,chime:g,music:x,toggleMic:p,close(){x(!1),m(!0),n?.close().catch(()=>{})}}}var R_=document.querySelector("#app"),Tw=document.querySelector("#stage"),Aw=t=>t?.matches?.("input,textarea,[contenteditable=true],select"),Ct={...cg(location.hash)},Ew=[{to:"\u4F60",message:"\u613F\u811A\u4E0B\u6709\u8DEF\uFF0C\u773C\u91CC\u6709\u5149\u3002",from:"\u8584\u8377\u613F\u671B\u6811",paper:"custard"},{to:"\u770B\u89C1\u8FD9\u5C01\u4FE1\u7684\u4EBA",message:"\u5FD9\u788C\u65F6\u4E5F\u53EF\u4EE5\u505C\u4E00\u505C\uFF0C\u559D\u53E3\u70ED\u8336\u3002",from:"\u56F4\u7089\u7684\u670B\u53CB",paper:"mint"},{to:"\u591C\u665A",message:"\u628A\u96BE\u8FC7\u7559\u7ED9\u4ECA\u5929\uFF0C\u628A\u661F\u661F\u7559\u7ED9\u660E\u5929\u3002",from:"\u4E00\u76CF\u5C0F\u706F",paper:"night"},{to:"\u8DDF\u6211\u4E00\u8D77\u8BB8\u613F\u5427",message:"\u613F\u597D\u4E8B\u50CF\u96EA\u4E00\u6837\uFF0C\u6084\u6084\u843D\u5230\u4F60\u8EAB\u8FB9\u3002",from:"\u51AC\u65E5\u4FE1\u5DEE",paper:"blush"}],or=[];try{or=JSON.parse(localStorage.getItem("mochi-cards-v1")||"[]").map(Ur).filter(Boolean).slice(0,20)}catch{}var Wc=0,jp=[],Qp=0,L_=!!Ct.card;L_&&(or=[Ct.card,...or.filter(t=>JSON.stringify(t)!==JSON.stringify(Ct.card))]);var FC=document.querySelector('[data-action="camera"]'),D_=document.getElementById("gesture-video"),Xu=()=>[...or,...Ew],OC=document.getElementById("gesture-status"),en,Rs=[],tn=gg({state:Ct,onChange:xi,onAction:qu}),os=C_({onMic(t,e){Ct.mic=t,tn.sync(),e&&tn.toast(e)},onBreeze:t=>en?.wave("shake",t)}),e0=A_({video:D_,onGesture(t){t.type==="expand"&&Ct.shape==="tree"&&xi("shape","constellation"),t.type==="fold"&&Ct.shape==="constellation"&&xi("shape","tree"),en?.gesture(t)},onState(t,e){tn.camera(t,e),e&&!t&&tn.toast(e)}});try{en=ug(Tw,Ct,{onHit:os.chime,onPhoto:t=>tn.toast(t<0?"\u5DF2\u53D6\u6D88\u7167\u7247\u805A\u7126":"\u7167\u7247 "+(t+1)),onCard:Xc,onSeat:t=>{let e=document.querySelector("#hearth-seats");e&&(e.textContent=t)},onLever:()=>qu("lever")}),en.setCards(Xu())}catch(t){console.error(t),R_.dataset.webgl="unavailable";let e=document.createElement("div");e.className="stage-error",e.setAttribute("role","alert"),e.textContent="\u6CA1\u80FD\u542F\u52A8 WebGL\u3002\u8BF7\u5728\u7CFB\u7EDF Chrome\u3001Edge \u6216 Safari \u4E2D\u6253\u5F00\uFF0C\u5E76\u786E\u8BA4\u6D4F\u89C8\u5668\u5141\u8BB8\u786C\u4EF6\u52A0\u901F\u3002",e.style.cssText="position:absolute;left:15%;right:15%;top:45%;z-index:9;padding:1.2rem;text-align:center;background:#20272c;color:#fff",R_.append(e),tn.toast("\u5F53\u524D\u8BBE\u5907\u6CA1\u6709\u53EF\u7528\u7684 3D \u6E32\u67D3\u3002")}L_&&Ct.card&&setTimeout(()=>Xc(0),430);function xi(t,e){Ct[t]=e,t==="music"&&os.music(e,Ct.rhythm),t==="rhythm"&&Ct.music&&os.music(!0,e),en?.update(t),tn.sync(Ct)}var U_=()=>{for(let t of jp)clearTimeout(t);jp=[],Qp++};function I_(t,e=!1){if(!en)return;if(Ct.count>=108)return en.wave("domino"),tn.toast("\u5DF2\u7ECF\u6EE1\u5458\uFF0C\u9001\u4F60\u4E00\u9053\u56DE\u5F39\u6CE2\uFF01");let n=Qp;Ct.shape!=="tree"&&xi("shape","tree"),e&&en.doLever();let i=Math.min(108-Ct.count,Math.max(1,Math.floor(Number(t)||1)));for(let r=0;r<i;r++){let a=(e?510:0)+r*130;a?jp.push(setTimeout(()=>{n===Qp&&s()},a)):s()}function s(){if(Ct.count>=108)return;let r=Ct.count;xi("count",r+1),en.addAt(r,e),Ct.sound&&os.chime(r)}}function Xc(t){let e=Xu();Wc=(t%e.length+e.length)%e.length,tn.reader(e[Wc],Wc,e.length)}async function Cw(t){if(!(t instanceof File)||!/^image\/(png|jpeg|webp|avif|gif)$/i.test(t.type))throw new Error("\u53EA\u80FD\u8F7D\u5165\u5E38\u89C1\u56FE\u7247\u683C\u5F0F");if(t.size>16*1024*1024)throw new Error("\u5355\u5F20\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 16 MB");let e=URL.createObjectURL(t),n=new Image;try{n.src=e,await n.decode();let i=n.naturalWidth,s=n.naturalHeight,r=Math.min(1,960/Math.max(i,s)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(n,0,0,a.width,a.height);let o=new Sr(a);return o.colorSpace=wn,o}finally{URL.revokeObjectURL(e)}}async function Rw(t){if(!en)return;let e=0,n=0;for(let i of[].concat(t||[]).slice(0,10))try{let s=await Cw(i);Rs.push(s),Rs.length>10&&Rs.shift().dispose(),n++}catch{e++}en.setPhotos(Rs),xi("imageCount",Rs.length),n?(xi("shape","constellation"),tn.toast("\u5DF2\u5C06 "+n+" \u5F20\u7167\u7247\u6302\u5165\u661F\u5EA7"+(e?"\uFF0C\u90E8\u5206\u56FE\u7247\u672A\u80FD\u8BFB\u53D6":""))):tn.toast("\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u56FE\u7247\uFF08\u652F\u6301 PNG\u3001JPG\u3001WebP\u3001AVIF\u3001GIF\uFF09\u3002")}async function Iw(){if(en)try{let t=await en.snapshot();if(!t)throw Error();let e=await createImageBitmap(t),n=document.createElement("canvas");n.width=900,n.height=1125;let i=n.getContext("2d");i.fillStyle="#071810",i.fillRect(0,0,900,1125);let s=Math.min(900/e.width,900/e.height),r=e.width*s,a=e.height*s;i.drawImage(e,(900-r)/2,104+(910-a)/2,r,a),e.close?.(),i.textAlign="center",i.fillStyle="#ffe4b3",i.font="42px Georgia",i.fillText("MochiTree",450,77),i.font="24px sans-serif",i.fillText("\u8584\u8377\u613F\u671B\u6811 \xB7 "+Ct.count+" \u4E2A\u661F\u613F",450,1080),n.toBlob(o=>o&&tn.poster(o),"image/png")}catch{tn.toast("\u65E0\u6CD5\u751F\u6210\u6D77\u62A5\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}}function Pw(){let t=lg(location.href,Ct);navigator.share&&matchMedia("(pointer: coarse)").matches?navigator.share({title:"MochiTree \xB7 \u8584\u8377\u613F\u671B\u6811",url:t}).catch(e=>{e.name!=="AbortError"&&P_(t)}):P_(t)}async function P_(t){try{await navigator.clipboard.writeText(t),tn.toast("\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u8F6C\u53D1")}catch{window.prompt("\u590D\u5236\u8FD9\u4E2A\u94FE\u63A5\u5373\u53EF\u5206\u4EAB\u5F53\u524D\u573A\u666F\uFF1A",t)}}function qu(t,e){switch(t!=="mic"&&t!=="camera"&&t!=="card-inspire"&&os.unlock(),t){case"add":I_(e);break;case"lever":I_(1,!0);break;case"shake":en?.wave("shake",.86);break;case"domino":en?.wave("domino");break;case"gather":xi("gathered",!Ct.gathered);break;case"seat-view":tn.toast(en?.seatView()?"\u5DF2\u5207\u6362\u4E3A\u5165\u5EA7\u89C6\u89D2":"\u5DF2\u8FD4\u56DE\u73AF\u7ED5\u89C6\u89D2");break;case"cheers":en?.wave("shake",.23),Ct.sound&&os.chime(2,!0),tn.toast("\u53EE\uFF01\u5E72\u676F");break;case"mic":os.toggleMic();break;case"camera":D_&&e0.toggle();break;case"zen":xi("zen",!Ct.zen);break;case"image":Rw(e);break;case"image-clear":for(let n of Rs)n.dispose();Rs=[],en?.setPhotos([]),xi("imageCount",0),tn.toast("\u5DF2\u79FB\u9664\u573A\u666F\u7167\u7247");break;case"card-save":{let n=Ur(Ct.card);if(!n||!n.message){tn.toast("\u5148\u5199\u4E0B\u4E00\u53E5\u795D\u798F");break}JSON.stringify(or[0])!==JSON.stringify(n)&&(or=[n,...or].slice(0,18));try{localStorage.setItem("mochi-cards-v1",JSON.stringify(or))}catch{}en?.setCards(Xu()),xi("noteCount",Xu().length),tn.toast("\u661F\u613F\u5361\u5DF2\u6302\u4E0A\uFF0C\u53EF\u4EE5\u5206\u4EAB\u7ED9\u5BF9\u65B9");break}case"card-read":Xc(0);break;case"card-prev":Xc(Wc-1);break;case"card-next":Xc(Wc+1);break;case"card-inspire":{let i=["\u613F\u4F60\u603B\u6709\u4ECE\u5934\u5F00\u59CB\u7684\u52C7\u6C14\uFF0C\u4E5F\u6709\u505C\u4E0B\u4F11\u606F\u7684\u81EA\u7531\u3002","\u4ECA\u5929\u4E5F\u8BF7\u7ED9\u81EA\u5DF1\u7559\u4E00\u70B9\u751C\u3002","\u613F\u6BCF\u4E00\u76CF\u5F52\u5BB6\u7684\u706F\uFF0C\u90FD\u4E3A\u4F60\u4EAE\u7740\u3002","\u613F\u4F60\u6240\u7231\uFF0C\u6070\u597D\u4E5F\u5728\u5411\u4F60\u9760\u8FD1\u3002"].filter(s=>s!==Ct.card?.message);xi("card",{...Ct.card,message:i[Math.floor(Math.random()*i.length)]});break}case"png":Iw();break;case"share":Pw();break;case"reset":U_(),e0.stop(),os.music(!1),Ct.mic&&os.toggleMic();for(let n of Rs)n.dispose();Rs=[],en?.setPhotos([]),Object.assign(Ct,{...xc,imageCount:0}),en?.reset(),tn.sync(Ct),tn.toast("\u5DF2\u6062\u590D\u5230\u521D\u59CB\u573A\u666F");break}}var Lw=["tree","heart","mirror","constellation","orbit"];document.addEventListener("keydown",t=>{if(Aw(document.activeElement)||document.querySelector("dialog[open]")||t.altKey||t.ctrlKey||t.metaKey)return;let e=t.key.toLowerCase();e==="w"?(t.preventDefault(),qu("domino")):e===" "&&document.activeElement?.tagName!=="BUTTON"?(t.preventDefault(),qu("lever")):/^[1-5]$/.test(e)&&xi("shape",Lw[+e-1])});window.addEventListener("pagehide",()=>{e0.stop(),os.close(),U_()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
