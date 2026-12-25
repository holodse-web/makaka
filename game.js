(()=>{var un=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Sg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function nd(i){if(!i||typeof i!="object"||typeof i.name!="string"||!i.needs||!i.scores||!Number.isFinite(i.born))throw Error("format");let e=Date.now(),t={name:i.name.trim().slice(0,14)||"\u041C\u0430\u043A\u0430\u043A\u0430",needs:{},scores:{},nameUpdate4:!0,defaults5:!0};for(let n of["xp","wins","coins","points"])t[n]=Math.floor(Ki(i[n],0,1e9,0));for(let n of["food","clean","energy","wc","joy"])t.needs[n]=Ki(i.needs[n],0,100,80);for(let n of["volume","spring","bond"])t[n]=Ki(i[n],0,100,50);for(let n of Tg)t.scores[n]=Math.floor(Ki(i.scores[n],1,1e5,1));for(let n of["tilt","sound","sleeping","claimed"])t[n]=i[n]===!0;for(let n of["born","last","sleepStart"])t[n]=Ki(i[n],1,e,e);for(let n of["theme","beforeBed"])t[n]=wg.includes(i[n])?i[n]:"loft";return t.today=Ki(i.today,0,1e5,0),t.tasks=["pet","brush","tickle","game","feed","hug","bath","toilet","flip","nap"].filter(n=>Array.isArray(i.tasks)&&i.tasks.includes(n)),t.owned=Array.isArray(i.owned)?[...new Set(i.owned.filter(n=>typeof n=="string"&&/^[0-2]:[0-6]$/.test(n)))]:[],t.outfit=[0,1,2].map(n=>Math.floor(Ki(i.outfit?.[n],0,7,0))),t.dye=Math.floor(Ki(i.dye,0,5,0)),t.tutorial=Math.floor(Ki(i.tutorial,0,3,3)),t}function Eg(i){return JSON.stringify({format:"makaka-1",pet:nd(i)})}function Ag(i){if(i.length>32768)throw Error("size");let e=JSON.parse(i);if(e?.format!=="makaka-1")throw Error("format");return nd(e.pet)}function Rg(){return new Promise(i=>{if(typeof indexedDB>"u"){i(null);return}let e=indexedDB.open("makaka-saves",1);e.onupgradeneeded=()=>e.result.createObjectStore("game"),e.onblocked=e.onerror=()=>i(null),e.onsuccess=()=>i(e.result),setTimeout(()=>i(null),1350)}).catch(()=>null)}async function id(i,e){let t=!1,n=await Rg(),s,r=0,o=!1,a=document.getElementById("saveNote"),c=f=>{a&&(a.textContent=f)};try{s=JSON.parse(localStorage.getItem(Ho))}catch{}let u=n?await new Promise(f=>{try{let g=n.transaction("game").objectStore("game").get(Ho);g.onsuccess=()=>f(g.result),g.onerror=()=>f(null),setTimeout(()=>f(null),950)}catch{f(null)}}):null;u&&(!s||(u.savedOn||0)>(s.savedOn||0))&&(s=u),s&&typeof s.name=="string"&&(Object.assign(i,s),r=i.savedOn||0);function h(f=!1){if(t&&!f)return;let g=!1;try{let x=JSON.parse(localStorage.getItem(Ho));if(!f&&x?.savedOn>r){!document.hidden&&!o&&(o=!0,window.location.reload());return}}catch{}i.savedOn=r=Math.max(r+1,Date.now());try{localStorage.setItem(Ho,JSON.stringify(i)),g=!0}catch{}try{if(n){let x=n.transaction("game","readwrite");return x.objectStore("game").put(i,Ho),g||(x.onabort=()=>c("\u0410\u0432\u0442\u043E\u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u043A\u0430\u0447\u0430\u0439 \u043A\u043E\u043F\u0438\u044E \u0438\u0433\u0440\u044B.")),x}}catch{}return g||c("\u0410\u0432\u0442\u043E\u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u043A\u0430\u0447\u0430\u0439 \u043A\u043E\u043F\u0438\u044E \u0438\u0433\u0440\u044B."),g}e.addEventListener("pointerdown",()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}},{once:!0}),window.addEventListener("pageshow",f=>{f.persisted&&h()});let d=document.getElementById("bringFile");return document.getElementById("backup").onclick=()=>{let f=document.getElementById("nickname").value.trim(),g=new Blob([Eg({...i,name:f||i.name})],{type:"application/json"}),x=document.createElement("a");x.href=URL.createObjectURL(g),x.download="makaka-"+new Date().toISOString().slice(0,10)+".json",document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(x.href),45e3),c("\u0421\u043E\u0445\u0440\u0430\u043D\u0438 \u0444\u0430\u0439\u043B \u0432 \xAB\u0424\u0430\u0439\u043B\u044B\xBB, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0442\u043E\u043C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u0433\u0440\u0443.")},document.getElementById("bring").onclick=()=>d.click(),d.onchange=async()=>{let f=d.files?.[0];if(d.value="",!!f)try{if(f.size>32768)throw Error();let g=Ag(await f.text());if(!window.confirm("\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0438\u0433\u0440\u0443 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u043C \xAB"+g.name+"\xBB? \u0412 \u043D\u0451\u043C "+g.coins+" \u043C\u043E\u043D\u0435\u0442."))return;let x={...i};t=!0,Object.assign(i,g);let p=h(!0);if(!p){Object.assign(i,x),t=!1,c("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435.");return}p===!0?window.location.reload():p.oncomplete=p.onabort=()=>window.location.reload()}catch{t=!1,c("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043F\u0438\u044E. \u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0430\u0439\u043B makaka \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 JSON.")}},()=>h()}var Ho,Ki,wg,Tg,sd=un(()=>{Ho="momo-v1",Ki=(i,e,t,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(t,Math.max(i,e)):n,wg=["loft","forest","garden","winter","kitchen","bath","bedroom"],Tg=["skate","clouds","memory","tower","merge","bubbles","link","bricks"]});function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ih(i,e){return(i%e+e)%e}function Cg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ig(i,e,t){return i!==e?(t-i)/(e-i):0}function Qo(i,e,t){return(1-t)*i+t*e}function Pg(i,e,t,n){return Qo(i,e,1-Math.exp(-t*n))}function Lg(i,e=1){return e-Math.abs(Ih(i,e*2)-e)}function Dg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ug(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fg(i,e){return i+Math.random()*(e-i)}function Og(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(rd=i);let e=rd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kg(i){return i*$o}function zg(i){return i*fr}function Vg(i){return(i&i-1)===0&&i!==0}function Hg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){let i=no("canvas");return i.style.display="block",i}function io(i){i in ad||(ad[i]=!0,console.warn(i))}function Dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Xg(){let i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:na,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Eu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=e.dot(sr),l=t.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function s0(i,e,t,n,s,r,o,a){let c;if(e.side===Ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Zn,a),c===null)return null;xc.copy(a),xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xc);return l<t.near||l>t.far?null:{distance:l,point:xc.clone(),object:i}}function _c(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,dc),i.getVertexPosition(c,pc),i.getVertexPosition(l,mc);let u=s0(i,e,t,n,dc,pc,mc,vd);if(u){let h=new O;Ps.getBarycoord(vd,dc,pc,mc,h),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,c,l,h,new Se)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,c,l,h,new Se)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Ps.getNormal(dc,pc,mc,d.normal),u.face=d,u.barycoord=h}return u}function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function r0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}function Sc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(kc.fromBufferAttribute(a,s),zc.fromBufferAttribute(a,r),t.distanceSqToSegment(kc,zc,Xu,Ld)>n)return;Xu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xu);if(!(l<e.near||l>e.far))return{distance:l,point:Ld.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Fd(i,e,t,n,s,r,o){let a=ih.distanceSqToPoint(i);if(a<t){let c=new O;ih.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Nh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Od(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function m0(i,e){let t=1-i;return t*t*e}function g0(i,e){return 2*(1-i)*i*e}function x0(i,e){return i*i*e}function ea(i,e,t,n){return m0(i,e)+g0(i,t)+x0(i,n)}function _0(i,e){let t=1-i;return t*t*t*e}function y0(i,e){let t=1-i;return 3*t*t*i*e}function v0(i,e){return 3*(1-i)*i*i*e}function M0(i,e){return i*i*i*e}function ta(i,e,t,n,s){return _0(i,e)+y0(i,t)+v0(i,n)+M0(i,s)}function b0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=A0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Sa(r,o,t,a,c,l,0),o}function Fp(i,e,t,n,s){let r;if(s===B0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Bd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Bd(o/n|0,i[o],i[o+1],r);return r&&po(r,r.next)&&(Ta(r),r=r.next),r}function xr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(po(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&L0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?w0(i,n,s,r):S0(i)){e.push(c.i,i.i,l.i),Ta(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=T0(xr(i),e),Sa(i,e,t,n,s,r,2)):o===2&&E0(i,e,t,n,s,r):Sa(xr(i),e,t,n,s,r,1);break}}}function S0(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&jo(s,a,r,c,o,l,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function w0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),p=Math.max(u,h,d),m=sh(f,g,e,t,n),M=sh(x,p,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&jo(a,u,c,h,l,d,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&jo(a,u,c,h,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&jo(a,u,c,h,l,d,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&jo(a,u,c,h,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!po(n,s)&&Bp(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return xr(t)}function E0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U0(o,a)){let c=kp(o,a);o=xr(o,o.next),c=xr(c,c.next),Sa(o,e,t,n,s,r,0),Sa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Fp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(N0(l))}s.sort(R0);for(let r=0;r<s.length;r++)t=C0(s[r],t);return t}function R0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function C0(i,e){let t=I0(i,e);if(!t)return e;let n=kp(t,i);return xr(n,n.next),xr(t,t.next)}function I0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(po(i,t))return t;do{if(po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Op(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&P0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function P0(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function L0(i,e,t,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D0(s)}function D0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function sh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function N0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Op(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Op(i,e,t,n,s,r,o,a)}function U0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F0(i,e)&&(wa(i,e)&&wa(e,i)&&O0(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||po(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function po(i,e){return i.x===e.x&&i.y===e.y}function Bp(i,e,t,n){let s=Rc(Bt(i,e,t)),r=Rc(Bt(i,e,n)),o=Rc(Bt(t,n,i)),a=Rc(Bt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ac(i,t,e)||r===0&&Ac(i,n,e)||o===0&&Ac(t,i,n)||a===0&&Ac(t,e,n))}function Ac(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rc(i){return i>0?1:i<0?-1:0}function F0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function O0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kp(i,e){let t=rh(i.i,i.x,i.y),n=rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bd(i,e,t,n){let s=rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function z0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function V0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Cc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function G0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function zp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function W0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return Ia;case"quaternion":return Di;case"bool":case"boolean":return as;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function X0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=W0(i.type);if(i.times===void 0){let t=[],n=[];zp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Oh(i,e,t,n){let s=ex(n);switch(t){case Sh:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case Th:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case wh:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(i){switch(i){case Mi:case yh:return{byteLength:1,components:1};case xo:case vh:case _o:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case ks:case fl:case ti:return{byteLength:4,components:1};case Mh:case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Xd,fh,qd,dh,tl,Fi,Zn,Ln,Kt,us,cr,ph,mh,gh,Yd,Ls,Zd,Kd,Jd,jd,$d,Qd,ep,tp,Pc,Lc,np,ip,sp,rp,op,ap,cp,lp,up,nl,il,sl,lr,rl,ol,al,cl,xh,hp,fp,hs,dp,pp,mp,gp,xp,_p,yp,$u,vp,_h,vr,Mr,ll,ul,Ba,Ds,Ei,eo,hn,hl,br,An,go,vi,Mi,yh,vh,xo,fl,ks,ti,_o,dl,pl,yo,Mh,bh,Sh,wh,jn,to,vo,ml,gl,Th,xl,_l,ka,za,Va,Ha,yl,vl,Ml,bl,Sl,wl,Tl,El,Al,Rl,Cl,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,Bl,kl,zl,Vl,Hl,Gl,Wl,Xl,ql,ur,hr,Ic,Qu,eh,th,Mp,Eh,Ga,Mo,bp,Sp,Ah,wp,fs,Qt,fn,na,wt,ar,nh,Tp,Ep,Ap,Rh,Rp,Cp,Ip,Pp,Dc,Ch,gi,ia,is,_n,rd,$o,fr,Ph,Se,dn,O,bu,od,rt,Su,ad,cd,ld,mt,kr,Nc,qg,so,Yg,Tu,an,ut,Uc,Ci,sa,Fc,Rn,Ji,fi,ic,zr,Vr,Hr,Ts,Es,ir,Go,sc,rc,sr,Zg,Wo,Au,zn,ji,Ru,oc,As,Cu,ac,Iu,dr,it,Gr,di,Kg,Jg,Rs,cc,qn,ud,hd,Kn,ra,jg,fd,Wr,$i,lc,Xo,$g,Qg,dd,pd,md,gd,e0,Xr,Pu,It,pi,Qi,Lu,es,qr,Yr,xd,Du,Nu,Uu,Fu,Ou,Bu,Ps,Np,Cs,uc,je,yn,t0,Cn,In,Zt,hc,n0,Gt,oa,aa,gt,i0,Qn,zu,Zr,Yn,qo,rn,Ft,_d,rr,fc,yd,dc,pc,mc,Vu,gc,vd,xc,Tt,Ns,Up,o0,a0,Pn,ca,Is,Md,bd,on,Kr,Jr,Oc,la,Bc,Ut,c0,ro,pr,oo,En,ao,Sd,wd,Td,l0,Ed,yc,Hu,Ad,Gu,mr,co,ua,Rd,u0,ha,Ii,jr,Cd,vc,Id,h0,Yo,Zo,ss,Wu,f0,d0,Ti,or,p0,Mc,lo,uo,kc,zc,Pd,Ko,bc,Xu,Ld,gr,Dd,Nd,fa,da,ho,Ud,ih,wc,Tc,pa,ma,ga,Us,Jn,fo,Vc,Ec,qu,Yu,Zu,rs,xa,Hc,_a,Gc,ya,va,Ma,Wc,Xc,ba,Fs,oh,Ai,Ea,k0,Pi,Aa,xi,Ra,Os,Ca,_i,Vn,qc,Yc,os,Zc,Kc,Jc,Hn,as,Ia,Li,jc,Di,cs,Ni,Pa,Ri,$c,Vp,Ui,ts,ah,mo,$r,Qc,La,_r,yr,Ku,Hd,Gd,Da,ch,Na,Wd,Jo,Ju,lh,Ua,yi,uh,Bs,ls,Fa,ju,Oa,el,Uh,q0,Fh,Y0,Z0,K0,J0,j0,$0,Q0,hh,Ct,fM,Bh=un(()=>{Xd=0,fh=1,qd=2,dh=1,tl=2,Fi=3,Zn=0,Ln=1,Kt=2,us=0,cr=1,ph=2,mh=3,gh=4,Yd=5,Ls=100,Zd=101,Kd=102,Jd=103,jd=104,$d=200,Qd=201,ep=202,tp=203,Pc=204,Lc=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,cp=212,lp=213,up=214,nl=0,il=1,sl=2,lr=3,rl=4,ol=5,al=6,cl=7,xh=0,hp=1,fp=2,hs=0,dp=1,pp=2,mp=3,gp=4,xp=5,_p=6,yp=7,$u="attached",vp="detached",_h=300,vr=301,Mr=302,ll=303,ul=304,Ba=306,Ds=1e3,Ei=1001,eo=1002,hn=1003,hl=1004,br=1005,An=1006,go=1007,vi=1008,Mi=1009,yh=1010,vh=1011,xo=1012,fl=1013,ks=1014,ti=1015,_o=1016,dl=1017,pl=1018,yo=1020,Mh=35902,bh=35899,Sh=1021,wh=1022,jn=1023,to=1026,vo=1027,ml=1028,gl=1029,Th=1030,xl=1031,_l=1033,ka=33776,za=33777,Va=33778,Ha=33779,yl=35840,vl=35841,Ml=35842,bl=35843,Sl=36196,wl=37492,Tl=37496,El=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,Xl=36285,ql=36286,ur=2300,hr=2301,Ic=2302,Qu=2400,eh=2401,th=2402,Mp=2500,Eh=0,Ga=1,Mo=2,bp=3200,Sp=3201,Ah=0,wp=1,fs="",Qt="srgb",fn="srgb-linear",na="linear",wt="srgb",ar=7680,nh=519,Tp=512,Ep=513,Ap=514,Rh=515,Rp=516,Cp=517,Ip=518,Pp=519,Dc=35044,Ch="300 es",gi=2e3,ia=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,$o=Math.PI/180,fr=180/Math.PI;Ph={DEG2RAD:$o,RAD2DEG:fr,generateUUID:ei,clamp:lt,euclideanModulo:Ih,mapLinear:Cg,inverseLerp:Ig,lerp:Qo,damp:Pg,pingpong:Lg,smoothstep:Dg,smootherstep:Ng,randInt:Ug,randFloat:Fg,randFloatSpread:Og,seededRandom:Bg,degToRad:kg,radToDeg:zg,isPowerOfTwo:Vg,ceilPowerOfTwo:Hg,floorPowerOfTwo:Gg,setQuaternionFromProperEuler:Wg,normalize:St,denormalize:mi},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let p=1-a,m=c*d+l*f+u*g+h*x,M=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let w=Math.sqrt(b),T=Math.atan2(w,m*M);p=Math.sin(p*T)/w,a=Math.sin(a*T)/w}let _=a*M;if(c=c*p+d*_,l=l*p+f*_,u=u*p+g*_,h=h*p+x*_,p===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new O,od=new dn,rt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],M=s[1],b=s[4],_=s[7],w=s[2],T=s[5],R=s[8];return r[0]=o*x+a*M+c*w,r[3]=o*p+a*b+c*T,r[6]=o*m+a*_+c*R,r[1]=l*x+u*M+h*w,r[4]=l*p+u*b+h*T,r[7]=l*m+u*_+h*R,r[2]=d*x+f*M+g*w,r[5]=d*p+f*b+g*T,r[8]=d*m+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Su.makeScale(e,t)),this}rotate(e){return this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Su=new rt;ad={};cd=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt=Xg();Nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=no("canvas")),kr.width=e.width,kr.height=e.height;let s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,so=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wu(s[o].image)):r.push(wu(s[o]))}else r=wu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Yg=0,Tu=new O,an=class i extends is{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=An,o=vi,a=jn,c=Mi,l=i.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=ei(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=_h;an.DEFAULT_ANISOTROPY=1;ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(f+1)/2,w=(m+1)/2,T=(u+d)/4,R=(h+x)/4,I=(g+p)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=R/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=I/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new so(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fc=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),sc.subVectors(this.max,Go),zr.subVectors(e.a,Go),Vr.subVectors(e.b,Go),Hr.subVectors(e.c,Go),Ts.subVectors(Vr,zr),Es.subVectors(Hr,Vr),ir.subVectors(zr,Hr);let t=[0,-Ts.z,Ts.y,0,-Es.z,Es.y,0,-ir.z,ir.y,Ts.z,0,-Ts.x,Es.z,0,-Es.x,ir.z,0,-ir.x,-Ts.y,Ts.x,0,-Es.y,Es.x,0,-ir.y,ir.x,0];return!Eu(t,zr,Vr,Hr,sc)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,zr,Vr,Hr,sc))?!1:(rc.crossVectors(Ts,Es),t=[rc.x,rc.y,rc.z],Eu(t,zr,Vr,Hr,sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new O,new O,new O,new O,new O,new O,new O,new O],fi=new O,ic=new Rn,zr=new O,Vr=new O,Hr=new O,Ts=new O,Es=new O,ir=new O,Go=new O,sc=new O,rc=new O,sr=new O;Zg=new Rn,Wo=new O,Au=new O,zn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Au)),this.expandByPoint(Wo.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new O,Ru=new O,oc=new O,As=new O,Cu=new O,ac=new O,Iu=new O,dr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ru.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),As.copy(this.origin).sub(Ru);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oc),a=As.dot(this.direction),c=-As.dot(oc),l=As.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ru).addScaledVector(oc,d),f}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){Cu.subVectors(t,e),ac.subVectors(n,e),Iu.crossVectors(Cu,ac);let o=this.direction.dot(Iu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,e);let c=a*this.direction.dot(ac.crossVectors(As,ac));if(c<0)return null;let l=a*this.direction.dot(Cu.cross(As));if(l<0||c+l>o)return null;let u=-a*As.dot(Iu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,p)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Jg)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Rs.crossVectors(n,qn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Rs.crossVectors(n,qn)),Rs.normalize(),cc.crossVectors(qn,Rs),s[0]=Rs.x,s[4]=cc.x,s[8]=qn.x,s[1]=Rs.y,s[5]=cc.y,s[9]=qn.y,s[2]=Rs.z,s[6]=cc.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],M=n[3],b=n[7],_=n[11],w=n[15],T=s[0],R=s[4],I=s[8],y=s[12],v=s[1],A=s[5],P=s[9],F=s[13],N=s[2],D=s[6],k=s[10],W=s[14],V=s[3],ie=s[7],le=s[11],pe=s[15];return r[0]=o*T+a*v+c*N+l*V,r[4]=o*R+a*A+c*D+l*ie,r[8]=o*I+a*P+c*k+l*le,r[12]=o*y+a*F+c*W+l*pe,r[1]=u*T+h*v+d*N+f*V,r[5]=u*R+h*A+d*D+f*ie,r[9]=u*I+h*P+d*k+f*le,r[13]=u*y+h*F+d*W+f*pe,r[2]=g*T+x*v+p*N+m*V,r[6]=g*R+x*A+p*D+m*ie,r[10]=g*I+x*P+p*k+m*le,r[14]=g*y+x*F+p*W+m*pe,r[3]=M*T+b*v+_*N+w*V,r[7]=M*R+b*A+_*D+w*ie,r[11]=M*I+b*P+_*k+w*le,r[15]=M*y+b*F+_*W+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+p*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+m*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],M=h*p*l-x*d*l+x*c*f-a*p*f-h*c*m+a*d*m,b=g*d*l-u*p*l-g*c*f+o*p*f+u*c*m-o*d*m,_=u*x*l-g*h*l+g*a*f-o*x*f-u*a*m+o*h*m,w=g*h*c-u*x*c-g*a*d+o*x*d+u*a*p-o*h*p,T=t*M+n*b+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=M*R,e[1]=(x*d*r-h*p*r-x*s*f+n*p*f+h*s*m-n*d*m)*R,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*m+n*c*m)*R,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*R,e[4]=b*R,e[5]=(u*p*r-g*d*r+g*s*f-t*p*f-u*s*m+t*d*m)*R,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=_*R,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*m-t*h*m)*R,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*m+t*a*m)*R,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*R,e[12]=w*R,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*p+t*h*p)*R,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*p-t*a*p)*R,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,p=o*h,m=a*h,M=c*l,b=c*u,_=c*h,w=n.x,T=n.y,R=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+_)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+b)*R,s[9]=(p-M)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],di.copy(this);let l=1/r,u=1/o,h=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,t.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ia)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===gi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ia)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gr=new O,di=new it,Kg=new O(0,0,0),Jg=new O(1,1,1),Rs=new O,cc=new O,qn=new O,ud=new it,hd=new dn,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hd.setFromEuler(this),this.setFromQuaternion(hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jg=0,fd=new O,Wr=new dn,$i=new it,lc=new O,Xo=new O,$g=new O,Qg=new dn,dd=new O(1,0,0),pd=new O(0,1,0),md=new O(0,0,1),gd={type:"added"},e0={type:"removed"},Xr={type:"childadded",child:null},Pu={type:"childremoved",child:null},It=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Kn,n=new dn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new rt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lc.copy(e):lc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Xo,lc,this.up):$i.lookAt(lc,Xo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix($i),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new O(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pi=new O,Qi=new O,Lu=new O,es=new O,qr=new O,Yr=new O,xd=new O,Du=new O,Nu=new O,Uu=new O,Fu=new ut,Ou=new ut,Bu=new ut,Ps=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),Qi.subVectors(n,t),Lu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Qi),c=pi.dot(Lu),l=Qi.dot(Qi),u=Qi.dot(Lu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fu.setScalar(0),Ou.setScalar(0),Bu.setScalar(0),Fu.fromBufferAttribute(e,t),Ou.fromBufferAttribute(e,n),Bu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fu,r.x),o.addScaledVector(Ou,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),Qi.subVectors(e,t),pi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),pi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),Du.subVectors(e,n);let c=qr.dot(Du),l=Yr.dot(Du);if(c<=0&&l<=0)return t.copy(n);Nu.subVectors(e,s);let u=qr.dot(Nu),h=Yr.dot(Nu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(qr,o);Uu.subVectors(e,r);let f=qr.dot(Uu),g=Yr.dot(Uu);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Yr,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return xd.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(xd,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},uc={h:0,s:0,l:0};je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Ih(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ku(o,r,e+1/3),this.g=ku(o,r,e),this.b=ku(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return mt.workingToColorSpace(yn.copy(this),e),Math.round(lt(yn.r*255,0,255))*65536+Math.round(lt(yn.g*255,0,255))*256+Math.round(lt(yn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Qt){mt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(uc);let n=Qo(Cs.h,uc.h,t),s=Qo(Cs.s,uc.s,t),r=Qo(Cs.l,uc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new je;je.NAMES=Np;t0=0,Cn=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=cr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},In=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zt=new O,hc=new Se,n0=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix3(e),this.setXY(t,hc.x,hc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}},oa=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},aa=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},gt=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},i0=0,Qn=new it,zu=new It,Zr=new O,Yn=new Rn,qo=new Rn,rn=new O,Ft=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lh(e)?aa:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Yn.min,qo.min),Yn.expandByPoint(rn),rn.addVectors(Yn.max,qo.max),Yn.expandByPoint(rn)):(Yn.expandByPoint(qo.min),Yn.expandByPoint(qo.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&(Zr.fromBufferAttribute(e,l),rn.add(Zr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;let l=new O,u=new O,h=new O,d=new Se,f=new Se,g=new Se,x=new O,p=new O;function m(I,y,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(A),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),a[I].add(x),a[y].add(x),a[v].add(x),c[I].add(p),c[y].add(p),c[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,y=M.length;I<y;++I){let v=M[I],A=v.start,P=v.count;for(let F=A,N=A+P;F<N;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new O,_=new O,w=new O,T=new O;function R(I){w.fromBufferAttribute(s,I),T.copy(w);let y=a[I];b.copy(y),b.sub(w.multiplyScalar(w.dot(y))).normalize(),_.crossVectors(T,y);let A=_.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,A)}for(let I=0,y=M.length;I<y;++I){let v=M[I],A=v.start,P=v.count;for(let F=A,N=A+P;F<N;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new Gt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=new it,rr=new dr,fc=new zn,yd=new O,dc=new O,pc=new O,mc=new O,Vu=new O,gc=new O,vd=new O,xc=new O,Tt=class extends It{constructor(e=new Ft,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Vu.fromBufferAttribute(h,e),o?gc.addScaledVector(Vu,u):gc.addScaledVector(Vu.sub(t),u))}t.add(gc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(fc.containsPoint(rr.origin)===!1&&(rr.intersectSphere(fc,yd)===null||rr.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(_d.copy(r).invert(),rr.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,w=b;_<w;_+=3){let T=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);s=_c(this,m,e,n,l,u,h,T,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),b=a.getX(p+1),_=a.getX(p+2);s=_c(this,o,e,n,l,u,h,M,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,w=b;_<w;_+=3){let T=_,R=_+1,I=_+2;s=_c(this,m,e,n,l,u,h,T,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let M=p,b=p+1,_=p+2;s=_c(this,o,e,n,l,u,h,M,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Ns=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function g(x,p,m,M,b,_,w,T,R,I,y){let v=_/R,A=w/I,P=_/2,F=w/2,N=T/2,D=R+1,k=I+1,W=0,V=0,ie=new O;for(let le=0;le<k;le++){let pe=le*A-F;for(let Te=0;Te<D;Te++){let Fe=Te*v-P;ie[x]=Fe*M,ie[p]=pe*b,ie[m]=N,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[p]=0,ie[m]=T>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(Te/R),h.push(1-le/I),W+=1}}for(let le=0;le<I;le++)for(let pe=0;pe<R;pe++){let Te=d+pe+D*le,Fe=d+pe+D*(le+1),tt=d+(pe+1)+D*(le+1),Ce=d+(pe+1)+D*le;c.push(Te,Fe,Ce),c.push(Fe,tt,Ce),V+=6}a.addGroup(f,V,y),f+=V,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Up={clone:Sr,merge:vn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ca=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new O,Md=new Se,bd=new Se,on=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Md,bd),t.subVectors(bd,Md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,Jr=1,Oc=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Kr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new on(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new on(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new on(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let c=new on(Kr,Jr,e,t);c.layers=this.layers,this.add(c);let l=new on(Kr,Jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},la=class extends an{constructor(e=[],t=vr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bc=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:us});r.uniforms.tEquirect.value=t;let o=new Tt(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=An),new Oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ut=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pr=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new O,ao=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sd=new O,wd=new ut,Td=new ut,l0=new O,Ed=new it,yc=new O,Hu=new zn,Ad=new it,Gu=new dr,mr=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hu.copy(this.boundingSphere),Hu.applyMatrix4(s),e.ray.intersectsSphere(Hu)!==!1&&(Ad.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(Ad),!(this.boundingBox!==null&&Gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wd.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),Sd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Td.getComponent(r);if(o!==0){let a=wd.getComponent(r);Ed.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(l0.copy(Sd).applyMatrix4(Ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},co=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},ua=class extends an{constructor(e=null,t=1,n=1,s,r,o,a,c,l=hn,u=hn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new it,u0=new it,ha=class i{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:u0;Rd.multiplyMatrices(a,t[r]),Rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ua(t,e,e,jn,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new co),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ii=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new it,Cd=new it,vc=[],Id=new Rn,h0=new it,Yo=new Tt,Zo=new zn,ss=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),Id.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),Zo.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Cd.multiplyMatrices(n,jr),Yo.matrixWorld=Cd,Yo.raycast(e,vc);for(let o=0,a=vc.length;o<a;o++){let c=vc[o];c.instanceId=r,c.object=this,t.push(c)}vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,ml,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wu=new O,f0=new O,d0=new rt,Ti=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wu.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(Wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new zn,p0=new Se(.5,.5),Mc=new O,lo=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,f-u,m-g,w-M).normalize(),s[1].setComponents(l+o,f+u,m+g,w+M).normalize(),s[2].setComponents(l+a,f+h,m+x,w+b).normalize(),s[3].setComponents(l-a,f-h,m-x,w-b).normalize(),n)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,f-d,m-p,w-_).normalize();else if(s[4].setComponents(l-c,f-d,m-p,w-_).normalize(),t===gi)s[5].setComponents(l+c,f+d,m+p,w+_).normalize();else if(t===ia)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=p0.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mc.x=s.normal.x>0?e.max.x:e.min.x,Mc.y=s.normal.y>0?e.max.y:e.min.y,Mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uo=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kc=new O,zc=new O,Pd=new it,Ko=new dr,bc=new zn,Xu=new O,Ld=new O,gr=class extends It{constructor(e=new Ft,t=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kc.fromBufferAttribute(t,s-1),zc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kc.distanceTo(zc);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;Pd.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){let m=u.getX(x),M=u.getX(x+1),b=Sc(this,e,Ko,c,m,M,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=Sc(this,e,Ko,c,x,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){let m=Sc(this,e,Ko,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Sc(this,e,Ko,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Dd=new O,Nd=new O,fa=class extends gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dd.fromBufferAttribute(t,s),Nd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dd.distanceTo(Nd);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},da=class extends gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ho=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ud=new it,ih=new dr,wc=new zn,Tc=new O,pa=class extends It{constructor(e=new Ft,t=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;Ud.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let p=l.getX(g);Tc.fromBufferAttribute(h,p),Fd(Tc,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Tc.fromBufferAttribute(h,g),Fd(Tc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ma=class extends an{constructor(e,t,n=ks,s,r,o,a=hn,c=hn,l,u=to,h=1){if(u!==to&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ga=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Us=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],p=n/2,m=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function M(){let _=new O,w=new O,T=0,R=(t-e)/n;for(let I=0;I<=r;I++){let y=[],v=I/r,A=v*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,N=F*c+a,D=Math.sin(N),k=Math.cos(N);w.x=A*D,w.y=-v*n+p,w.z=A*k,h.push(w.x,w.y,w.z),_.set(D,R,k).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-v),y.push(g++)}x.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){let v=x[y][I],A=x[y+1][I],P=x[y+1][I+1],F=x[y][I+1];(e>0||y!==0)&&(u.push(v,A,F),T+=3),(t>0||y!==r-1)&&(u.push(A,P,F),T+=3)}l.addGroup(m,T,0),m+=T}function b(_){let w=g,T=new Se,R=new O,I=0,y=_===!0?e:t,v=_===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;let A=g;for(let P=0;P<=s;P++){let N=P/s*c+a,D=Math.cos(N),k=Math.sin(N);R.x=y*k,R.y=p*v,R.z=y*D,h.push(R.x,R.y,R.z),d.push(0,v,0),T.x=D*.5+.5,T.y=k*.5*v+.5,f.push(T.x,T.y),g++}for(let P=0;P<s;P++){let F=w+P,N=A+P;_===!0?u.push(N,N+1,F):u.push(N+1,N,F),I+=3}l.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Se:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new it;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ec=new O,qu=new Nh,Yu=new Nh,Zu=new Nh,rs=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ec.subVectors(s[0],s[1]).add(s[0]),l=Ec);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ec.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ec),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,p),Yu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,p),Zu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(qu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Yu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Zu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(qu.calc(c),Yu.calc(c),Zu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};xa=class extends Jn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends Jn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y),ta(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Jn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends Jn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Jn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Jn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y),ea(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Od(a,c.x,l.x,u.x,h.x),Od(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:rs,CubicBezierCurve:xa,CubicBezierCurve3:Hc,EllipseCurve:fo,LineCurve:_a,LineCurve3:Gc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:va,SplineCurve:Ma}),Xc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wc[s.type]().fromJSON(s))}return this}},ba=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new xa(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new fo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends ba{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ba().fromJSON(s))}return this}};oh=class{static triangulate(e,t,n=2){return b0(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kd(e),zd(n,e);let o=e.length;t.forEach(kd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zd(n,t[c]);let a=oh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Ea=class i extends Ft{constructor(e=new Fs([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:k0,b,_=!1,w,T,R,I;m&&(b=m.getSpacedPoints(u),_=!0,d=!1,w=m.computeFrenetFrames(u,!1),T=new O,R=new O,I=new O),d||(p=0,f=0,g=0,x=0);let y=a.extractPoints(l),v=y.shape,A=y.holes;if(!Ai.isClockWise(v)){v=v.reverse();for(let ne=0,se=A.length;ne<se;ne++){let re=A[ne];Ai.isClockWise(re)&&(A[ne]=re.reverse())}}function F(ne){let re=10000000000000001e-36,ee=ne[0];for(let oe=1;oe<=ne.length;oe++){let K=oe%ne.length,de=ne[K],Ke=de.x-ee.x,Oe=de.y-ee.y,E=Ke*Ke+Oe*Oe,S=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(ee.x),Math.abs(ee.y)),G=re*S*S;if(E<=G){ne.splice(K,1),oe--;continue}ee=de}}F(v),A.forEach(F);let N=A.length,D=v;for(let ne=0;ne<N;ne++){let se=A[ne];v=v.concat(se)}function k(ne,se,re){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(se,re)}let W=v.length;function V(ne,se,re){let ee,oe,K,de=ne.x-se.x,Ke=ne.y-se.y,Oe=re.x-ne.x,E=re.y-ne.y,S=de*de+Ke*Ke,G=de*E-Ke*Oe;if(Math.abs(G)>Number.EPSILON){let U=Math.sqrt(S),X=Math.sqrt(Oe*Oe+E*E),H=se.x-Ke/U,fe=se.y+de/U,ue=re.x-E/X,Ae=re.y+Oe/X,Le=((ue-H)*E-(Ae-fe)*Oe)/(de*E-Ke*Oe);ee=H+de*Le-ne.x,oe=fe+Ke*Le-ne.y;let me=ee*ee+oe*oe;if(me<=2)return new Se(ee,oe);K=Math.sqrt(me/2)}else{let U=!1;de>Number.EPSILON?Oe>Number.EPSILON&&(U=!0):de<-Number.EPSILON?Oe<-Number.EPSILON&&(U=!0):Math.sign(Ke)===Math.sign(E)&&(U=!0),U?(ee=-Ke,oe=de,K=Math.sqrt(S)):(ee=de,oe=Ke,K=Math.sqrt(S/2))}return new Se(ee/K,oe/K)}let ie=[];for(let ne=0,se=D.length,re=se-1,ee=ne+1;ne<se;ne++,re++,ee++)re===se&&(re=0),ee===se&&(ee=0),ie[ne]=V(D[ne],D[re],D[ee]);let le=[],pe,Te=ie.concat();for(let ne=0,se=N;ne<se;ne++){let re=A[ne];pe=[];for(let ee=0,oe=re.length,K=oe-1,de=ee+1;ee<oe;ee++,K++,de++)K===oe&&(K=0),de===oe&&(de=0),pe[ee]=V(re[ee],re[K],re[de]);le.push(pe),Te=Te.concat(pe)}let Fe;if(p===0)Fe=Ai.triangulateShape(D,A);else{let ne=[],se=[];for(let re=0;re<p;re++){let ee=re/p,oe=f*Math.cos(ee*Math.PI/2),K=g*Math.sin(ee*Math.PI/2)+x;for(let de=0,Ke=D.length;de<Ke;de++){let Oe=k(D[de],ie[de],K);he(Oe.x,Oe.y,-oe),ee===0&&ne.push(Oe)}for(let de=0,Ke=N;de<Ke;de++){let Oe=A[de];pe=le[de];let E=[];for(let S=0,G=Oe.length;S<G;S++){let U=k(Oe[S],pe[S],K);he(U.x,U.y,-oe),ee===0&&E.push(U)}ee===0&&se.push(E)}}Fe=Ai.triangulateShape(ne,se)}let tt=Fe.length,Ce=g+x;for(let ne=0;ne<W;ne++){let se=d?k(v[ne],Te[ne],Ce):v[ne];_?(R.copy(w.normals[0]).multiplyScalar(se.x),T.copy(w.binormals[0]).multiplyScalar(se.y),I.copy(b[0]).add(R).add(T),he(I.x,I.y,I.z)):he(se.x,se.y,0)}for(let ne=1;ne<=u;ne++)for(let se=0;se<W;se++){let re=d?k(v[se],Te[se],Ce):v[se];_?(R.copy(w.normals[ne]).multiplyScalar(re.x),T.copy(w.binormals[ne]).multiplyScalar(re.y),I.copy(b[ne]).add(R).add(T),he(I.x,I.y,I.z)):he(re.x,re.y,h/u*ne)}for(let ne=p-1;ne>=0;ne--){let se=ne/p,re=f*Math.cos(se*Math.PI/2),ee=g*Math.sin(se*Math.PI/2)+x;for(let oe=0,K=D.length;oe<K;oe++){let de=k(D[oe],ie[oe],ee);he(de.x,de.y,h+re)}for(let oe=0,K=A.length;oe<K;oe++){let de=A[oe];pe=le[oe];for(let Ke=0,Oe=de.length;Ke<Oe;Ke++){let E=k(de[Ke],pe[Ke],ee);_?he(E.x,E.y+b[u-1].y,b[u-1].x+re):he(E.x,E.y,h+re)}}}j(),te();function j(){let ne=s.length/3;if(d){let se=0,re=W*se;for(let ee=0;ee<tt;ee++){let oe=Fe[ee];ae(oe[2]+re,oe[1]+re,oe[0]+re)}se=u+p*2,re=W*se;for(let ee=0;ee<tt;ee++){let oe=Fe[ee];ae(oe[0]+re,oe[1]+re,oe[2]+re)}}else{for(let se=0;se<tt;se++){let re=Fe[se];ae(re[2],re[1],re[0])}for(let se=0;se<tt;se++){let re=Fe[se];ae(re[0]+W*u,re[1]+W*u,re[2]+W*u)}}n.addGroup(ne,s.length/3-ne,0)}function te(){let ne=s.length/3,se=0;J(D,se),se+=D.length;for(let re=0,ee=A.length;re<ee;re++){let oe=A[re];J(oe,se),se+=oe.length}n.addGroup(ne,s.length/3-ne,1)}function J(ne,se){let re=ne.length;for(;--re>=0;){let ee=re,oe=re-1;oe<0&&(oe=ne.length-1);for(let K=0,de=u+p*2;K<de;K++){let Ke=W*K,Oe=W*(K+1),E=se+ee+Ke,S=se+oe+Ke,G=se+oe+Oe,U=se+ee+Oe;_e(E,S,G,U)}}}function he(ne,se,re){c.push(ne),c.push(se),c.push(re)}function ae(ne,se,re){ze(ne),ze(se),ze(re);let ee=s.length/3,oe=M.generateTopUV(n,s,ee-3,ee-2,ee-1);L(oe[0]),L(oe[1]),L(oe[2])}function _e(ne,se,re,ee){ze(ne),ze(se),ze(ee),ze(se),ze(re),ze(ee);let oe=s.length/3,K=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);L(K[0]),L(K[1]),L(K[3]),L(K[1]),L(K[2]),L(K[3])}function ze(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function L(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return z0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wc[s.type]().fromJSON(s)),new i(n,e.options)}},k0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Se(r,o),new Se(a,c),new Se(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Se(o,1-c),new Se(l,1-h),new Se(d,1-g),new Se(x,1-m)]:[new Se(a,1-c),new Se(u,1-h),new Se(f,1-g),new Se(p,1-m)]}};Pi=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let M=m*d-o;for(let b=0;b<l;b++){let _=b*h-r;g.push(_,-M,0),x.push(0,0,1),p.push(b/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let b=M+l*m,_=M+l*(m+1),w=M+1+l*(m+1),T=M+1+l*m;f.push(b,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class i extends Ft{constructor(e=new Fs([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(r,3)),this.setAttribute("uv",new gt(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Ai.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];Ai.isClockWise(M)===!0&&(g[p]=M.reverse())}let x=Ai.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){let M=x[p],b=M[0]+h,_=M[1]+h,w=M[2]+h;n.push(b,_,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return V0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};xi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,d=new O,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let M=[],b=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let T=w/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(T+_,1-b),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let b=u[m][M+1],_=u[m][M],w=u[m+1][M],T=u[m+1][M+1];(m!==0||o>0)&&f.push(b,_,T),(m!==n-1||c<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ra=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new O,h=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,p=f/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Os=class i extends Ft{constructor(e=new va(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Se,u=new O,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function x(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),M(),m()}function p(b){u=e.getPointAt(b/t,u);let _=o.normals[b],w=o.binormals[b];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,I=Math.sin(R),y=-Math.cos(R);c.x=y*_.x+I*w.x,c.y=y*_.y+I*w.y,c.z=y*_.z+I*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let w=(s+1)*(b-1)+(_-1),T=(s+1)*b+(_-1),R=(s+1)*b+_,I=(s+1)*(b-1)+_;g.push(w,T,I),g.push(T,R,I)}}function M(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ca=class extends Cn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},_i=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends _i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qc=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=e,a=2*t-n;break;case th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=e,c=2*n-t;break;case th:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+M*o[l+w]+b*o[c+w]+_*o[h+w];return r}},Kc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Jc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cc(t,this.TimeBufferType),this.values=Cc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cc(e.times,Array),values:Cc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&H0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ic,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=hr;as=class extends Hn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ur;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;Ia=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";Li=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Li.prototype.ValueTypeName="number";jc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Di=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;cs=class extends Hn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ur;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;Ni=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="vector";Pa=class{constructor(e="",t=-1,n=[],s=Mp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(X0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=G0(c);c=Vd(c,1,u),l=Vd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Li(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let p=[],m=[];zp(f,p,m,g),p.length!==0&&x.push(new h(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let p=[],m=[];for(let M=0;M!==d[g].morphTargets.length;++M){let b=d[g];p.push(b.time),m.push(b.morphTarget===x?1:0)}s.push(new Li(".morphTargetInfluence["+x+"]",p,m))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ni,f+".position",d,"pos",s),n(Di,f+".quaternion",d,"rot",s),n(Ni,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$c=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vp=new $c,Ui=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";ts={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},mo=class extends Ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ri.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ts[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,p=new ReadableStream({start(m){M();function M(){h.read().then(({done:b,value:_})=>{if(b)m.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,R=u.length;T<R;T++){let I=u[T];I.onProgress&&I.onProgress(w)}m.enqueue(_),M()}},b=>{m.error(b)})}}});return new Response(p)}else throw new ah(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ri.add(`file:${e}`,l);let u=ts[e];delete ts[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ts[e];if(u===void 0)throw this.manager.itemError(e),l;delete ts[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},$r=new WeakMap,Qc=class extends Ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=$r.get(o);h===void 0&&(h=[],$r.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=no("img");function c(){u(),t&&t(this);let h=$r.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}$r.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ri.remove(`image:${e}`);let d=$r.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}$r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ri.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},La=class extends Ui{constructor(e){super(e)}load(e,t,n,s){let r=new an,o=new Qc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_r=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yr=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ku=new it,Hd=new O,Gd=new O,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gd),t.updateMatrixWorld(),Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ch=class extends Da{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Na=class extends _r{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wd=new it,Jo=new O,Ju=new O,lh=class extends Da{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jo),Ju.copy(n.position),Ju.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ju),n.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd,n.coordinateSystem,n.reversedDepth)}},Ua=class extends _r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yi=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Da{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fa=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ju=new WeakMap,Oa=class extends Ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ju.has(o)===!0)s&&s(ju.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ri.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ju.set(c,l),Ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ri.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},el=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Uh="\\[\\]\\.:\\/",q0=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",Y0="[^"+Uh.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",Fh),K0=/(WCOD+)?/.source.replace("WCOD",Y0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),$0=new RegExp("^"+Z0+K0+J0+j0+"$"),Q0=["material","materials","bones","map"],hh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(e){let t=$0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=hh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];fM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function hm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nx(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function Oy(i,e,t,n,s,r,o){let a=new je(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,w=g(b);w===null?m(a,c):w&&w.isColor&&(m(w,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===Ba)?(u===void 0&&(u=new Tt(new Ns(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Sr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wr.copy(_.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(wr)),u.material.toneMapped=mt.getTransfer(w.colorSpace)!==wt,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Tt(new Pi(2,2),new Pn({name:"BackgroundMaterial",uniforms:Sr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(w.colorSpace)!==wt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,_){b.getRGB(Yl,Dh(i)),n.buffers.color.setClear(Yl.r,Yl.g,Yl.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:x,addToRenderList:p,dispose:M}}function By(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,A,P,F,N){let D=!1,k=h(F,P,A);r!==k&&(r=k,l(r.object)),D=f(v,F,P,N),D&&g(v,F,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(v,A,P,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,A,P){let F=P.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let D=N[A.id];D===void 0&&(D={},N[A.id]=D);let k=D[F];return k===void 0&&(k=d(c()),D[F]=k),k}function d(v){let A=[],P=[],F=[];for(let N=0;N<t;N++)A[N]=0,P[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,A,P,F){let N=r.attributes,D=A.attributes,k=0,W=P.getAttributes();for(let V in W)if(W[V].location>=0){let le=N[V],pe=D[V];if(pe===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),le===void 0||le.attribute!==pe||pe&&le.data!==pe.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(v,A,P,F){let N={},D=A.attributes,k=0,W=P.getAttributes();for(let V in W)if(W[V].location>=0){let le=D[V];le===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(le=v.instanceColor));let pe={};pe.attribute=le,le&&le.data&&(pe.data=le.data),N[V]=pe,k++}r.attributes=N,r.attributesNum=k,r.index=F}function x(){let v=r.newAttributes;for(let A=0,P=v.length;A<P;A++)v[A]=0}function p(v){m(v,0)}function m(v,A){let P=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;P[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),N[v]!==A&&(i.vertexAttribDivisor(v,A),N[v]=A)}function M(){let v=r.newAttributes,A=r.enabledAttributes;for(let P=0,F=A.length;P<F;P++)A[P]!==v[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function b(v,A,P,F,N,D,k){k===!0?i.vertexAttribIPointer(v,A,P,N,D):i.vertexAttribPointer(v,A,P,F,N,D)}function _(v,A,P,F){x();let N=F.attributes,D=P.getAttributes(),k=A.defaultAttributeValues;for(let W in D){let V=D[W];if(V.location>=0){let ie=N[W];if(ie===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){let le=ie.normalized,pe=ie.itemSize,Te=e.get(ie);if(Te===void 0)continue;let Fe=Te.buffer,tt=Te.type,Ce=Te.bytesPerElement,j=tt===i.INT||tt===i.UNSIGNED_INT||ie.gpuType===fl;if(ie.isInterleavedBufferAttribute){let te=ie.data,J=te.stride,he=ie.offset;if(te.isInstancedInterleavedBuffer){for(let ae=0;ae<V.locationSize;ae++)m(V.location+ae,te.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<V.locationSize;ae++)p(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ae=0;ae<V.locationSize;ae++)b(V.location+ae,pe/V.locationSize,tt,le,J*Ce,(he+pe/V.locationSize*ae)*Ce,j)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)m(V.location+te,ie.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<V.locationSize;te++)p(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let te=0;te<V.locationSize;te++)b(V.location+te,pe/V.locationSize,tt,le,pe*Ce,pe/V.locationSize*te*Ce,j)}}else if(k!==void 0){let le=k[W];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(V.location,le);break;case 3:i.vertexAttrib3fv(V.location,le);break;case 4:i.vertexAttrib4fv(V.location,le);break;default:i.vertexAttrib1fv(V.location,le)}}}}M()}function w(){I();for(let v in n){let A=n[v];for(let P in A){let F=A[P];for(let N in F)u(F[N].object),delete F[N];delete A[P]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let P in A){let F=A[P];for(let N in F)u(F[N].object),delete F[N];delete A[P]}delete n[v.id]}function R(v){for(let A in n){let P=n[A];if(P[v.id]===void 0)continue;let F=P[v.id];for(let N in F)u(F[N].object),delete F[N];delete P[v.id]}}function I(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function ky(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===_o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Mi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ti&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function Vy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ti,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let M=r?0:n,b=M*4,_=m.clippingState||null;c.value=_,_=u(g,d,b,f);for(let w=0;w!==b;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Hy(i){let e=new WeakMap;function t(o,a){return a===ll?o.mapping=vr:a===ul&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ll||a===ul)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Wy(i){let e=[],t=[],n=[],s=i,r=i-So+1+Hp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-So?c=Hp[o-i+So-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*f),b=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,I=T>2?0:-1,y=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];M.set(y,x*g*T),b.set(d,p*g*T);let v=[T,T,T,T,T,T];_.set(v,m*g*T)}let w=new Ft;w.setAttribute("position",new Gt(M,x)),w.setAttribute("uv",new Gt(b,p)),w.setAttribute("faceIndex",new Gt(_,m)),e.push(w),s>So&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xp(i,e,t){let n=new Ci(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Xy(i,e,t){let n=new Float32Array(Ar),s=new O(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function qp(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Yp(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function qy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ll||c===ul,u=c===vr||c===Mr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Jl(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Jl(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zy(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,_=M.length;b<_;b+=3){let w=M[b+0],T=M[b+1],R=M[b+2];d.push(w,T,T,R,R,w)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let w=b+0,T=b+1,R=b+2;d.push(w,T,T,R,R,w)}}else return;let p=new(Lh(d)?aa:oa)(d,1);p.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ky(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(d,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*x[M];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Jy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*w*4*h),R=new sa(T,_,w,h);R.type=ti,R.needsUpdate=!0;let I=b*4;for(let v=0;v<h;v++){let A=p[v],P=m[v],F=M[v],N=_*w*4*v;for(let D=0;D<A.count;D++){let k=D*I;f===!0&&(s.fromBufferAttribute(A,D),T[N+k+0]=s.x,T[N+k+1]=s.y,T[N+k+2]=s.z,T[N+k+3]=0),g===!0&&(s.fromBufferAttribute(P,D),T[N+k+4]=s.x,T[N+k+5]=s.y,T[N+k+6]=s.z,T[N+k+7]=0),x===!0&&(s.fromBufferAttribute(F,D),T[N+k+8]=s.x,T[N+k+9]=s.y,T[N+k+10]=s.z,T[N+k+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new Se(_,w)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $y(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function To(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=Jp[e];t===void 0&&(t=new Int32Array(e),Jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),tn(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;$p.set(n),i.uniformMatrix3fv(this.addr,!1,$p),tn(t,n)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;jp.set(n),i.uniformMatrix4fv(this.addr,!1,jp),tn(t,n)}}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zp.compareFunction=Rh,r=Zp):r=fm,t.setTexture2D(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pm,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mm,s)}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dm,s)}function _v(i){switch(i){case 5126:return Qy;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return hv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function yv(i,e){i.uniform1fv(this.addr,e)}function vv(i,e){let t=To(e,this.size,2);i.uniform2fv(this.addr,t)}function Mv(i,e){let t=To(e,this.size,3);i.uniform3fv(this.addr,t)}function bv(i,e){let t=To(e,this.size,4);i.uniform4fv(this.addr,t)}function Sv(i,e){let t=To(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wv(i,e){let t=To(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tv(i,e){let t=To(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ev(i,e){i.uniform1iv(this.addr,e)}function Av(i,e){i.uniform2iv(this.addr,e)}function Rv(i,e){i.uniform3iv(this.addr,e)}function Cv(i,e){i.uniform4iv(this.addr,e)}function Iv(i,e){i.uniform1uiv(this.addr,e)}function Pv(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Dv(i,e){i.uniform4uiv(this.addr,e)}function Nv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fm,r[o])}function Uv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pm,r[o])}function Fv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mm,r[o])}function Ov(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dm,r[o])}function Bv(i){switch(i){case 5126:return yv;case 35664:return vv;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Iv;case 36294:return Pv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function em(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){em(t,l===void 0?new Xh(a,i,e):new qh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Yh(a),em(t,h)),t=h}}}function tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Hv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Gv(i){mt._getMatrix(nm,mt.workingColorSpace,i);let e=`mat3( ${nm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function im(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hv(i.getShaderSource(e),a)}else return r}function Wv(i,e){let t=Gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xv(i,e){let t;switch(e){case dp:t="Linear";break;case pp:t="Reinhard";break;case mp:t="Cineon";break;case gp:t="ACESFilmic";break;case _p:t="AgX";break;case yp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qv(){mt.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Zv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wa(i){return i!==""}function sm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Zh(i){return i.replace(Jv,$v)}function $v(i,e){let t=at[e];if(t===void 0){let n=jv.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zh(t)}function om(i){return i.replace(Qv,e1)}function e1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function n1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case Mr:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function s1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xh:e="ENVMAP_BLENDING_MULTIPLY";break;case hp:e="ENVMAP_BLENDING_MIX";break;case fp:e="ENVMAP_BLENDING_ADD";break}return e}function r1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function o1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=t1(t),l=n1(t),u=i1(t),h=s1(t),d=r1(t),f=Yv(t),g=Zv(r),x=s.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(p=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?at.tonemapping_pars_fragment:"",t.toneMapping!==hs?Xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Wv("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),o=Zh(o),o=sm(o,t),o=rm(o,t),a=Zh(a),a=sm(a,t),a=rm(a,t),o=om(o),a=om(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=M+p+o,_=M+m+a,w=tm(s,s.VERTEX_SHADER,b),T=tm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(T)||"",D=P.trim(),k=F.trim(),W=N.trim(),V=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let le=im(s,w,"vertex"),pe=im(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+le+`
`+pe)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||W==="")&&(ie=!1);ie&&(A.diagnostics={runnable:V,programLog:D,vertexShader:{log:k,prefix:p},fragmentShader:{log:W,prefix:m}})}s.deleteShader(w),s.deleteShader(T),I=new wo(s,x),y=Kv(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,zv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}function c1(i,e,t,n,s,r,o){let a=new ra,c=new Kh,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,v,A,P,F){let N=P.fog,D=F.geometry,k=y.isMeshStandardMaterial?P.environment:null,W=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),V=W&&W.mapping===Ba?W.image.height:null,ie=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pe=le!==void 0?le.length:0,Te=0;D.morphAttributes.position!==void 0&&(Te=1),D.morphAttributes.normal!==void 0&&(Te=2),D.morphAttributes.color!==void 0&&(Te=3);let Fe,tt,Ce,j;if(ie){let $e=Oi[ie];Fe=$e.vertexShader,tt=$e.fragmentShader}else Fe=y.vertexShader,tt=y.fragmentShader,c.update(y),Ce=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);let te=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),he=F.isInstancedMesh===!0,ae=F.isBatchedMesh===!0,_e=!!y.map,ze=!!y.matcap,L=!!W,ne=!!y.aoMap,se=!!y.lightMap,re=!!y.bumpMap,ee=!!y.normalMap,oe=!!y.displacementMap,K=!!y.emissiveMap,de=!!y.metalnessMap,Ke=!!y.roughnessMap,Oe=y.anisotropy>0,E=y.clearcoat>0,S=y.dispersion>0,G=y.iridescence>0,U=y.sheen>0,X=y.transmission>0,H=Oe&&!!y.anisotropyMap,fe=E&&!!y.clearcoatMap,ue=E&&!!y.clearcoatNormalMap,Ae=E&&!!y.clearcoatRoughnessMap,Le=G&&!!y.iridescenceMap,me=G&&!!y.iridescenceThicknessMap,Ie=U&&!!y.sheenColorMap,Ve=U&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,be=!!y.specularColorMap,Ge=!!y.specularIntensityMap,z=X&&!!y.transmissionMap,ye=X&&!!y.thicknessMap,we=!!y.gradientMap,Ne=!!y.alphaMap,ge=y.alphaTest>0,ce=!!y.alphaHash,Be=!!y.extensions,nt=hs;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(nt=i.toneMapping);let yt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Fe,fragmentShader:tt,defines:y.defines,customVertexShaderID:Ce,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ae,batchingColor:ae&&F._colorsTexture!==null,instancing:he,instancingColor:he&&F.instanceColor!==null,instancingMorph:he&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:fn,alphaToCoverage:!!y.alphaToCoverage,map:_e,matcap:ze,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:V,aoMap:ne,lightMap:se,bumpMap:re,normalMap:ee,displacementMap:d&&oe,emissiveMap:K,normalMapObjectSpace:ee&&y.normalMapType===wp,normalMapTangentSpace:ee&&y.normalMapType===Ah,metalnessMap:de,roughnessMap:Ke,anisotropy:Oe,anisotropyMap:H,clearcoat:E,clearcoatMap:fe,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:S,iridescence:G,iridescenceMap:Le,iridescenceThicknessMap:me,sheen:U,sheenColorMap:Ie,sheenRoughnessMap:Ve,specularMap:Ee,specularColorMap:be,specularIntensityMap:Ge,transmission:X,transmissionMap:z,thicknessMap:ye,gradientMap:we,opaque:y.transparent===!1&&y.blending===cr&&y.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ge,alphaHash:ce,combine:y.combine,mapUv:_e&&x(y.map.channel),aoMapUv:ne&&x(y.aoMap.channel),lightMapUv:se&&x(y.lightMap.channel),bumpMapUv:re&&x(y.bumpMap.channel),normalMapUv:ee&&x(y.normalMap.channel),displacementMapUv:oe&&x(y.displacementMap.channel),emissiveMapUv:K&&x(y.emissiveMap.channel),metalnessMapUv:de&&x(y.metalnessMap.channel),roughnessMapUv:Ke&&x(y.roughnessMap.channel),anisotropyMapUv:H&&x(y.anisotropyMap.channel),clearcoatMapUv:fe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(y.sheenRoughnessMap.channel),specularMapUv:Ee&&x(y.specularMap.channel),specularColorMapUv:be&&x(y.specularColorMap.channel),specularIntensityMapUv:Ge&&x(y.specularIntensityMap.channel),transmissionMapUv:z&&x(y.transmissionMap.channel),thicknessMapUv:ye&&x(y.thicknessMap.channel),alphaMapUv:Ne&&x(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ee||Oe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(_e||Ne),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Te,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:_e&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===wt,decodeVideoTextureEmissive:K&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===wt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Kt,flipSided:y.side===Ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)v.push(A),v.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let v=g[y.type],A;if(v){let P=Oi[v];A=Up.clone(P.uniforms)}else A=y.uniforms;return A}function w(y,v){let A;for(let P=0,F=u.length;P<F;P++){let N=u[P];if(N.cacheKey===v){A=N,++A.usedTimes;break}}return A===void 0&&(A=new o1(i,v,y,r),u.push(A)),A}function T(y){if(--y.usedTimes===0){let v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),y.destroy()}}function R(y){c.remove(y)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:I}}function l1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,d){t.length>1&&t.sort(h||u1),n.length>1&&n.sort(d||cm),s.length>1&&s.sort(d||cm)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function h1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new lm,i.set(n,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function f1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new je};break;case"SpotLight":t={position:new O,direction:new O,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function m1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g1(i){let e=new f1,t=d1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new it,o=new it;function a(l){let u=0,h=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,M=0,b=0,_=0,w=0,T=0,R=0;l.sort(m1);for(let y=0,v=l.length;y<v;y++){let A=l[y],P=A.color,F=A.intensity,N=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=P.r*F,h+=P.g*F,d+=P.b*F;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],F);R++}else if(A.isDirectionalLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,V=t.get(A);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=A.shadow.matrix,M++}n.directional[f]=k,f++}else if(A.isSpotLight){let k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(P).multiplyScalar(F),k.distance=N,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let W=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,W.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=W.matrix,A.castShadow){let V=t.get(A);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=D,_++}x++}else if(A.isRectAreaLight){let k=e.get(A);k.color.copy(P).multiplyScalar(F),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=k,p++}else if(A.isPointLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let W=A.shadow,V=t.get(A);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=k,g++}else if(A.isHemisphereLight){let k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(F),k.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=R,n.version=p1++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let b=l[m];if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function um(i){let e=new g1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new um(i),e.set(s,[a])):r>=o.length?(a=new um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function v1(i,e,t){let n=new lo,s=new Se,r=new Se,o=new ut,a=new qc({depthPacking:Sp}),c=new Yc,l={},u=t.maxTextureSize,h={[Zn]:Ln,[Ln]:Zn,[Kt]:Kt},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let m=this.type;this.render=function(T,R,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(us),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==Fi&&this.type===Fi,N=m===Fi&&this.type!==Fi;for(let D=0,k=T.length;D<k;D++){let W=T[D],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||F===!0||N===!0){let pe=this.type!==Fi?{minFilter:hn,magFilter:hn}:{};V.map!==null&&V.map.dispose(),V.map=new Ci(s.x,s.y,pe),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let le=V.getViewportCount();for(let pe=0;pe<le;pe++){let Te=V.getViewport(pe);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),P.viewport(o),V.updateMatrices(W,pe),n=V.getFrustum(),_(R,I,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===Fi&&M(V,I),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,v,A)};function M(T,R){let I=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ci(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,f,x,null)}function b(T,R,I,y){let v=null,A=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)v=A;else if(v=I.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=v.uuid,F=R.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let D=N[F];D===void 0&&(D=v.clone(),N[F]=D,R.addEventListener("dispose",w)),v=D}if(v.visible=R.visible,v.wireframe=R.wireframe,y===Fi?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:h[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=I}return v}function _(T,R,I,y,v){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Fi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let F=e.update(T),N=T.material;if(Array.isArray(N)){let D=F.groups;for(let k=0,W=D.length;k<W;k++){let V=D[k],ie=N[V.materialIndex];if(ie&&ie.visible){let le=b(T,ie,y,v);T.onBeforeShadow(i,T,R,I,F,le,V),i.renderBufferDirect(I,null,F,le,T,V),T.onAfterShadow(i,T,R,I,F,le,V)}}}else if(N.visible){let D=b(T,N,y,v);T.onBeforeShadow(i,T,R,I,F,D,null),i.renderBufferDirect(I,null,F,D,T,null),T.onAfterShadow(i,T,R,I,F,D,null)}}let P=T.children;for(let F=0,N=P.length;F<N;F++)_(P[F],R,I,y,v)}function w(T){T.target.removeEventListener("dispose",w);for(let I in l){let y=l[I],v=T.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}function b1(i,e){function t(){let z=!1,ye=new ut,we=null,Ne=new ut(0,0,0,0);return{setMask:function(ge){we!==ge&&!z&&(i.colorMask(ge,ge,ge,ge),we=ge)},setLocked:function(ge){z=ge},setClear:function(ge,ce,Be,nt,yt){yt===!0&&(ge*=nt,ce*=nt,Be*=nt),ye.set(ge,ce,Be,nt),Ne.equals(ye)===!1&&(i.clearColor(ge,ce,Be,nt),Ne.copy(ye))},reset:function(){z=!1,we=null,Ne.set(-1,0,0,0)}}}function n(){let z=!1,ye=!1,we=null,Ne=null,ge=null;return{setReversed:function(ce){if(ye!==ce){let Be=e.get("EXT_clip_control");ce?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ye=ce;let nt=ge;ge=null,this.setClear(nt)}},getReversed:function(){return ye},setTest:function(ce){ce?te(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ce){we!==ce&&!z&&(i.depthMask(ce),we=ce)},setFunc:function(ce){if(ye&&(ce=M1[ce]),Ne!==ce){switch(ce){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=ce}},setLocked:function(ce){z=ce},setClear:function(ce){ge!==ce&&(ye&&(ce=1-ce),i.clearDepth(ce),ge=ce)},reset:function(){z=!1,we=null,Ne=null,ge=null,ye=!1}}}function s(){let z=!1,ye=null,we=null,Ne=null,ge=null,ce=null,Be=null,nt=null,yt=null;return{setTest:function($e){z||($e?te(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function($e){ye!==$e&&!z&&(i.stencilMask($e),ye=$e)},setFunc:function($e,Wn,On){(we!==$e||Ne!==Wn||ge!==On)&&(i.stencilFunc($e,Wn,On),we=$e,Ne=Wn,ge=On)},setOp:function($e,Wn,On){(ce!==$e||Be!==Wn||nt!==On)&&(i.stencilOp($e,Wn,On),ce=$e,Be=Wn,nt=On)},setLocked:function($e){z=$e},setClear:function($e){yt!==$e&&(i.clearStencil($e),yt=$e)},reset:function(){z=!1,ye=null,we=null,Ne=null,ge=null,ce=null,Be=null,nt=null,yt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,M=null,b=null,_=null,w=null,T=null,R=new je(0,0,0),I=0,y=!1,v=null,A=null,P=null,F=null,N=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=W>=2);let ie=null,le={},pe=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),Fe=new ut().fromArray(pe),tt=new ut().fromArray(Te);function Ce(z,ye,we,Ne){let ge=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<we;Be++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ye+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ce}let j={};j[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(lr),re(!1),ee(fh),te(i.CULL_FACE),ne(us);function te(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function J(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function he(z,ye){return h[z]!==ye?(i.bindFramebuffer(z,ye),h[z]=ye,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ye),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function ae(z,ye){let we=f,Ne=!1;if(z){we=d.get(ye),we===void 0&&(we=[],d.set(ye,we));let ge=z.textures;if(we.length!==ge.length||we[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Be=ge.length;ce<Be;ce++)we[ce]=i.COLOR_ATTACHMENT0+ce;we.length=ge.length,Ne=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(we)}function _e(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let ze={[Ls]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};ze[Jd]=i.MIN,ze[jd]=i.MAX;let L={[$d]:i.ZERO,[Qd]:i.ONE,[ep]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(z,ye,we,Ne,ge,ce,Be,nt,yt,$e){if(z===us){x===!0&&(J(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),z!==Yd){if(z!==p||$e!==y){if((m!==Ls||_!==Ls)&&(i.blendEquation(i.FUNC_ADD),m=Ls,_=Ls),$e)switch(z){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,b=null,w=null,T=null,R.set(0,0,0),I=0,p=z,y=$e}return}ge=ge||ye,ce=ce||we,Be=Be||Ne,(ye!==m||ge!==_)&&(i.blendEquationSeparate(ze[ye],ze[ge]),m=ye,_=ge),(we!==M||Ne!==b||ce!==w||Be!==T)&&(i.blendFuncSeparate(L[we],L[Ne],L[ce],L[Be]),M=we,b=Ne,w=ce,T=Be),(nt.equals(R)===!1||yt!==I)&&(i.blendColor(nt.r,nt.g,nt.b,yt),R.copy(nt),I=yt),p=z,y=!1}function se(z,ye){z.side===Kt?J(i.CULL_FACE):te(i.CULL_FACE);let we=z.side===Ln;ye&&(we=!we),re(we),z.blending===cr&&z.transparent===!1?ne(us):ne(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),K(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function ee(z){z!==Xd?(te(i.CULL_FACE),z!==A&&(z===fh?i.cullFace(i.BACK):z===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),A=z}function oe(z){z!==P&&(k&&i.lineWidth(z),P=z)}function K(z,ye,we){z?(te(i.POLYGON_OFFSET_FILL),(F!==ye||N!==we)&&(i.polygonOffset(ye,we),F=ye,N=we)):J(i.POLYGON_OFFSET_FILL)}function de(z){z?te(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Ke(z){z===void 0&&(z=i.TEXTURE0+D-1),ie!==z&&(i.activeTexture(z),ie=z)}function Oe(z,ye,we){we===void 0&&(ie===null?we=i.TEXTURE0+D-1:we=ie);let Ne=le[we];Ne===void 0&&(Ne={type:void 0,texture:void 0},le[we]=Ne),(Ne.type!==z||Ne.texture!==ye)&&(ie!==we&&(i.activeTexture(we),ie=we),i.bindTexture(z,ye||j[z]),Ne.type=z,Ne.texture=ye)}function E(){let z=le[ie];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(z){Fe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Fe.copy(z))}function Ve(z){tt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function Ee(z,ye){let we=l.get(ye);we===void 0&&(we=new WeakMap,l.set(ye,we));let Ne=we.get(z);Ne===void 0&&(Ne=i.getUniformBlockIndex(ye,z.name),we.set(z,Ne))}function be(z,ye){let Ne=l.get(ye).get(z);c.get(ye)!==Ne&&(i.uniformBlockBinding(ye,Ne,z.__bindingPointIndex),c.set(ye,Ne))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ie=null,le={},h={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,M=null,b=null,_=null,w=null,T=null,R=new je(0,0,0),I=0,y=!1,v=null,A=null,P=null,F=null,N=null,Fe.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:J,bindFramebuffer:he,drawBuffers:ae,useProgram:_e,setBlending:ne,setMaterial:se,setFlipSided:re,setCullFace:ee,setLineWidth:oe,setPolygonOffset:K,setScissorTest:de,activeTexture:Ke,bindTexture:Oe,unbindTexture:E,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Le,texImage3D:me,updateUBOMapping:Ee,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:U,texSubImage3D:X,compressedTexSubImage2D:H,compressedTexSubImage3D:fe,scissor:Ie,viewport:Ve,reset:Ge}}function S1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return f?new OffscreenCanvas(E,S):no("canvas")}function x(E,S,G){let U=1,X=Oe(E);if((X.width>G||X.height>G)&&(U=G/Math.max(X.width,X.height)),U<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor(U*X.width),fe=Math.floor(U*X.height);h===void 0&&(h=g(H,fe));let ue=S?g(H,fe):h;return ue.width=H,ue.height=fe,ue.getContext("2d").drawImage(E,0,0,H,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+H+"x"+fe+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,S,G,U,X=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=S;if(S===i.RED&&(G===i.FLOAT&&(H=i.R32F),G===i.HALF_FLOAT&&(H=i.R16F),G===i.UNSIGNED_BYTE&&(H=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.R8UI),G===i.UNSIGNED_SHORT&&(H=i.R16UI),G===i.UNSIGNED_INT&&(H=i.R32UI),G===i.BYTE&&(H=i.R8I),G===i.SHORT&&(H=i.R16I),G===i.INT&&(H=i.R32I)),S===i.RG&&(G===i.FLOAT&&(H=i.RG32F),G===i.HALF_FLOAT&&(H=i.RG16F),G===i.UNSIGNED_BYTE&&(H=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.RG8UI),G===i.UNSIGNED_SHORT&&(H=i.RG16UI),G===i.UNSIGNED_INT&&(H=i.RG32UI),G===i.BYTE&&(H=i.RG8I),G===i.SHORT&&(H=i.RG16I),G===i.INT&&(H=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.RGB8UI),G===i.UNSIGNED_SHORT&&(H=i.RGB16UI),G===i.UNSIGNED_INT&&(H=i.RGB32UI),G===i.BYTE&&(H=i.RGB8I),G===i.SHORT&&(H=i.RGB16I),G===i.INT&&(H=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),G===i.UNSIGNED_INT&&(H=i.RGBA32UI),G===i.BYTE&&(H=i.RGBA8I),G===i.SHORT&&(H=i.RGBA16I),G===i.INT&&(H=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),S===i.RGBA){let fe=X?na:mt.getTransfer(U);G===i.FLOAT&&(H=i.RGBA32F),G===i.HALF_FLOAT&&(H=i.RGBA16F),G===i.UNSIGNED_BYTE&&(H=fe===wt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function _(E,S){let G;return E?S===null||S===ks||S===yo?G=i.DEPTH24_STENCIL8:S===ti?G=i.DEPTH32F_STENCIL8:S===xo&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ks||S===yo?G=i.DEPTH_COMPONENT24:S===ti?G=i.DEPTH_COMPONENT32F:S===xo&&(G=i.DEPTH_COMPONENT16),G}function w(E,S){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){let S=E.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&u.delete(S)}function R(E){let S=E.target;S.removeEventListener("dispose",R),v(S)}function I(E){let S=n.get(E);if(S.__webglInit===void 0)return;let G=E.source,U=d.get(G);if(U){let X=U[S.__cacheKey];X.usedTimes--,X.usedTimes===0&&y(E),Object.keys(U).length===0&&d.delete(G)}n.remove(E)}function y(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let G=E.source,U=d.get(G);delete U[S.__cacheKey],o.memory.textures--}function v(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(S.__webglFramebuffer[U]))for(let X=0;X<S.__webglFramebuffer[U].length;X++)i.deleteFramebuffer(S.__webglFramebuffer[U][X]);else i.deleteFramebuffer(S.__webglFramebuffer[U]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[U])}else{if(Array.isArray(S.__webglFramebuffer))for(let U=0;U<S.__webglFramebuffer.length;U++)i.deleteFramebuffer(S.__webglFramebuffer[U]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let U=0;U<S.__webglColorRenderbuffer.length;U++)S.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[U]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=E.textures;for(let U=0,X=G.length;U<X;U++){let H=n.get(G[U]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(G[U])}n.remove(E)}let A=0;function P(){A=0}function F(){let E=A;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),A+=1,E}function N(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function D(E,S){let G=n.get(E);if(E.isVideoTexture&&de(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let U=E.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,E,S);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function k(E,S){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){j(G,E,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function W(E,S){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){j(G,E,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function V(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){te(G,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let ie={[Ds]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},le={[hn]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},pe={[Tp]:i.NEVER,[Pp]:i.ALWAYS,[Ep]:i.LESS,[Rh]:i.LEQUAL,[Ap]:i.EQUAL,[Ip]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function Te(E,S){if(S.type===ti&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===go||S.magFilter===br||S.magFilter===vi||S.minFilter===An||S.minFilter===go||S.minFilter===br||S.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ie[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ie[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ie[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,le[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,le[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==br&&S.minFilter!==vi||S.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(E,S){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let U=S.source,X=d.get(U);X===void 0&&(X={},d.set(U,X));let H=N(S);if(H!==E.__cacheKey){X[H]===void 0&&(X[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),X[H].usedTimes++;let fe=X[E.__cacheKey];fe!==void 0&&(X[E.__cacheKey].usedTimes--,fe.usedTimes===0&&y(S)),E.__cacheKey=H,E.__webglTexture=X[H].texture}return G}function tt(E,S,G){return Math.floor(Math.floor(E/G)/S)}function Ce(E,S,G,U){let H=E.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,U,S.data);else{H.sort((me,Ie)=>me.start-Ie.start);let fe=0;for(let me=1;me<H.length;me++){let Ie=H[fe],Ve=H[me],Ee=Ie.start+Ie.count,be=tt(Ve.start,S.width,4),Ge=tt(Ie.start,S.width,4);Ve.start<=Ee+1&&be===Ge&&tt(Ve.start+Ve.count-1,S.width,4)===be?Ie.count=Math.max(Ie.count,Ve.start+Ve.count-Ie.start):(++fe,H[fe]=Ve)}H.length=fe+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let me=0,Ie=H.length;me<Ie;me++){let Ve=H[me],Ee=Math.floor(Ve.start/4),be=Math.ceil(Ve.count/4),Ge=Ee%S.width,z=Math.floor(Ee/S.width),ye=be,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ge,z,ye,we,G,U,S.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function j(E,S,G){let U=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(U=i.TEXTURE_3D);let X=Fe(E,S),H=S.source;t.bindTexture(U,E.__webglTexture,i.TEXTURE0+G);let fe=n.get(H);if(H.version!==fe.__version||X===!0){t.activeTexture(i.TEXTURE0+G);let ue=mt.getPrimaries(mt.workingColorSpace),Ae=S.colorSpace===fs?null:mt.getPrimaries(S.colorSpace),Le=S.colorSpace===fs||ue===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let me=x(S.image,!1,s.maxTextureSize);me=Ke(S,me);let Ie=r.convert(S.format,S.colorSpace),Ve=r.convert(S.type),Ee=b(S.internalFormat,Ie,Ve,S.colorSpace,S.isVideoTexture);Te(U,S);let be,Ge=S.mipmaps,z=S.isVideoTexture!==!0,ye=fe.__version===void 0||X===!0,we=H.dataReady,Ne=w(S,me);if(S.isDepthTexture)Ee=_(S.format===vo,S.type),ye&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ee,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ee,me.width,me.height,0,Ie,Ve,null));else if(S.isDataTexture)if(Ge.length>0){z&&ye&&t.texStorage2D(i.TEXTURE_2D,Ne,Ee,Ge[0].width,Ge[0].height);for(let ge=0,ce=Ge.length;ge<ce;ge++)be=Ge[ge],z?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,be.width,be.height,Ie,Ve,be.data):t.texImage2D(i.TEXTURE_2D,ge,Ee,be.width,be.height,0,Ie,Ve,be.data);S.generateMipmaps=!1}else z?(ye&&t.texStorage2D(i.TEXTURE_2D,Ne,Ee,me.width,me.height),we&&Ce(S,me,Ie,Ve)):t.texImage2D(i.TEXTURE_2D,0,Ee,me.width,me.height,0,Ie,Ve,me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Ee,Ge[0].width,Ge[0].height,me.depth);for(let ge=0,ce=Ge.length;ge<ce;ge++)if(be=Ge[ge],S.format!==jn)if(Ie!==null)if(z){if(we)if(S.layerUpdates.size>0){let Be=Oh(be.width,be.height,S.format,S.type);for(let nt of S.layerUpdates){let yt=be.data.subarray(nt*Be/be.data.BYTES_PER_ELEMENT,(nt+1)*Be/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,nt,be.width,be.height,1,Ie,yt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,me.depth,Ie,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ee,be.width,be.height,me.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,me.depth,Ie,Ve,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ee,be.width,be.height,me.depth,0,Ie,Ve,be.data)}else{z&&ye&&t.texStorage2D(i.TEXTURE_2D,Ne,Ee,Ge[0].width,Ge[0].height);for(let ge=0,ce=Ge.length;ge<ce;ge++)be=Ge[ge],S.format!==jn?Ie!==null?z?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,be.width,be.height,Ie,be.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ee,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,be.width,be.height,Ie,Ve,be.data):t.texImage2D(i.TEXTURE_2D,ge,Ee,be.width,be.height,0,Ie,Ve,be.data)}else if(S.isDataArrayTexture)if(z){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Ee,me.width,me.height,me.depth),we)if(S.layerUpdates.size>0){let ge=Oh(me.width,me.height,S.format,S.type);for(let ce of S.layerUpdates){let Be=me.data.subarray(ce*ge/me.data.BYTES_PER_ELEMENT,(ce+1)*ge/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,me.width,me.height,1,Ie,Ve,Be)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,Ve,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,me.width,me.height,me.depth,0,Ie,Ve,me.data);else if(S.isData3DTexture)z?(ye&&t.texStorage3D(i.TEXTURE_3D,Ne,Ee,me.width,me.height,me.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,Ve,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,me.width,me.height,me.depth,0,Ie,Ve,me.data);else if(S.isFramebufferTexture){if(ye)if(z)t.texStorage2D(i.TEXTURE_2D,Ne,Ee,me.width,me.height);else{let ge=me.width,ce=me.height;for(let Be=0;Be<Ne;Be++)t.texImage2D(i.TEXTURE_2D,Be,Ee,ge,ce,0,Ie,Ve,null),ge>>=1,ce>>=1}}else if(Ge.length>0){if(z&&ye){let ge=Oe(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ne,Ee,ge.width,ge.height)}for(let ge=0,ce=Ge.length;ge<ce;ge++)be=Ge[ge],z?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie,Ve,be):t.texImage2D(i.TEXTURE_2D,ge,Ee,Ie,Ve,be);S.generateMipmaps=!1}else if(z){if(ye){let ge=Oe(me);t.texStorage2D(i.TEXTURE_2D,Ne,Ee,ge.width,ge.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ve,me)}else t.texImage2D(i.TEXTURE_2D,0,Ee,Ie,Ve,me);p(S)&&m(U),fe.__version=H.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function te(E,S,G){if(S.image.length!==6)return;let U=Fe(E,S),X=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let H=n.get(X);if(X.version!==H.__version||U===!0){t.activeTexture(i.TEXTURE0+G);let fe=mt.getPrimaries(mt.workingColorSpace),ue=S.colorSpace===fs?null:mt.getPrimaries(S.colorSpace),Ae=S.colorSpace===fs||fe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Le=S.isCompressedTexture||S.image[0].isCompressedTexture,me=S.image[0]&&S.image[0].isDataTexture,Ie=[];for(let ce=0;ce<6;ce++)!Le&&!me?Ie[ce]=x(S.image[ce],!0,s.maxCubemapSize):Ie[ce]=me?S.image[ce].image:S.image[ce],Ie[ce]=Ke(S,Ie[ce]);let Ve=Ie[0],Ee=r.convert(S.format,S.colorSpace),be=r.convert(S.type),Ge=b(S.internalFormat,Ee,be,S.colorSpace),z=S.isVideoTexture!==!0,ye=H.__version===void 0||U===!0,we=X.dataReady,Ne=w(S,Ve);Te(i.TEXTURE_CUBE_MAP,S);let ge;if(Le){z&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ge,Ve.width,Ve.height);for(let ce=0;ce<6;ce++){ge=Ie[ce].mipmaps;for(let Be=0;Be<ge.length;Be++){let nt=ge[Be];S.format!==jn?Ee!==null?z?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,0,0,nt.width,nt.height,Ee,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,Ge,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,0,0,nt.width,nt.height,Ee,be,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be,Ge,nt.width,nt.height,0,Ee,be,nt.data)}}}else{if(ge=S.mipmaps,z&&ye){ge.length>0&&Ne++;let ce=Oe(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ge,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(me){z?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ie[ce].width,Ie[ce].height,Ee,be,Ie[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ge,Ie[ce].width,Ie[ce].height,0,Ee,be,Ie[ce].data);for(let Be=0;Be<ge.length;Be++){let yt=ge[Be].image[ce].image;z?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,0,0,yt.width,yt.height,Ee,be,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,Ge,yt.width,yt.height,0,Ee,be,yt.data)}}else{z?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ee,be,Ie[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ge,Ee,be,Ie[ce]);for(let Be=0;Be<ge.length;Be++){let nt=ge[Be];z?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,0,0,Ee,be,nt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Be+1,Ge,Ee,be,nt.image[ce])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),H.__version=X.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function J(E,S,G,U,X,H){let fe=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),Ae=b(G.internalFormat,fe,ue,G.colorSpace),Le=n.get(S),me=n.get(G);if(me.__renderTarget=S,!Le.__hasExternalTextures){let Ie=Math.max(1,S.width>>H),Ve=Math.max(1,S.height>>H);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,H,Ae,Ie,Ve,S.depth,0,fe,ue,null):t.texImage2D(X,H,Ae,Ie,Ve,0,fe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),K(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,X,me.__webglTexture,0,oe(S)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,X,me.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(E,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let U=S.depthTexture,X=U&&U.isDepthTexture?U.type:null,H=_(S.stencilBuffer,X),fe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=oe(S);K(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,H,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,H,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,H,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,E)}else{let U=S.textures;for(let X=0;X<U.length;X++){let H=U[X],fe=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),Ae=b(H.internalFormat,fe,ue,H.colorSpace),Le=oe(S);G&&K(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ae,S.width,S.height):K(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(S.depthTexture);U.__renderTarget=S,(!U.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let X=U.__webglTexture,H=oe(S);if(S.depthTexture.format===to)K(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(S.depthTexture.format===vo)K(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function _e(E){let S=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let U=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),U){let X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,U.removeEventListener("dispose",X)};U.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=U}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let U=E.texture.mipmaps;U&&U.length>0?ae(S.__webglFramebuffer[0],E):ae(S.__webglFramebuffer,E)}else if(G){S.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[U]),S.__webglDepthbuffer[U]===void 0)S.__webglDepthbuffer[U]=i.createRenderbuffer(),he(S.__webglDepthbuffer[U],E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=S.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,H)}}else{let U=E.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),he(S.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(E,S,G){let U=n.get(E);S!==void 0&&J(U.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&_e(E)}function L(E){let S=E.texture,G=n.get(E),U=n.get(S);E.addEventListener("dispose",R);let X=E.textures,H=E.isWebGLCubeRenderTarget===!0,fe=X.length>1;if(fe||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=S.version,o.memory.textures++),H){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)G.__webglFramebuffer[ue][Ae]=i.createFramebuffer()}else G.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)G.__webglFramebuffer[ue]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ue=0,Ae=X.length;ue<Ae;ue++){let Le=n.get(X[ue]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&K(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<X.length;ue++){let Ae=X[ue];G.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);let Le=r.convert(Ae.format,Ae.colorSpace),me=r.convert(Ae.type),Ie=b(Ae.internalFormat,Le,me,Ae.colorSpace,E.isXRRenderTarget===!0),Ve=oe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),he(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Te(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)J(G.__webglFramebuffer[ue][Ae],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else J(G.__webglFramebuffer[ue],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ue=0,Ae=X.length;ue<Ae;ue++){let Le=X[ue],me=n.get(Le),Ie=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ie=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,me.__webglTexture),Te(Ie,Le),J(G.__webglFramebuffer,E,Le,i.COLOR_ATTACHMENT0+ue,Ie,0),p(Le)&&m(Ie)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,U.__webglTexture),Te(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)J(G.__webglFramebuffer[Ae],E,S,i.COLOR_ATTACHMENT0,ue,Ae);else J(G.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,ue,0);p(S)&&m(ue),t.unbindTexture()}E.depthBuffer&&_e(E)}function ne(E){let S=E.textures;for(let G=0,U=S.length;G<U;G++){let X=S[G];if(p(X)){let H=M(E),fe=n.get(X).__webglTexture;t.bindTexture(H,fe),m(H),t.unbindTexture()}}}let se=[],re=[];function ee(E){if(E.samples>0){if(K(E)===!1){let S=E.textures,G=E.width,U=E.height,X=i.COLOR_BUFFER_BIT,H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(E),ue=S.length>1;if(ue)for(let Le=0;Le<S.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let Ae=E.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Le=0;Le<S.length;Le++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Le]);let me=n.get(S[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,G,U,0,0,G,U,X,i.NEAREST),c===!0&&(se.length=0,re.length=0,se.push(i.COLOR_ATTACHMENT0+Le),E.depthBuffer&&E.resolveDepthBuffer===!1&&(se.push(H),re.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Le=0;Le<S.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Le]);let me=n.get(S[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(E){return Math.min(s.maxSamples,E.samples)}function K(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function de(E){let S=o.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function Ke(E,S){let G=E.colorSpace,U=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==fn&&G!==fs&&(mt.getTransfer(G)===wt?(U!==jn||X!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Oe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=ze,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=J,this.useMultisampledRTT=K}function w1(i,e){function t(n,s=fs){let r,o=mt.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===vh)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===_o)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===wh)return i.RGB;if(n===jn)return i.RGBA;if(n===to)return i.DEPTH_COMPONENT;if(n===vo)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===ka||n===za||n===Va||n===Ha)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===wl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Vl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function R1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Dh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),b=M.envMap,_=M.envMapRotation;b&&(p.envMap.value=b,Tr.copy(_),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),p.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Tr)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function l(M,b){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(M,w);let T=e.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function u(M){let b=h();M.__bindingPointIndex=b;let _=i.createBuffer(),w=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,R=_.length;T<R;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,v=I.length;y<v;y++){let A=I[y];if(f(A,T,y,w)===!0){let P=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],N=0;for(let D=0;D<F.length;D++){let k=F[D],W=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,P+N,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,_,w){let T=M.value,R=b+"_"+_;if(w[R]===void 0)return typeof T=="number"||typeof T=="boolean"?w[R]=T:w[R]=T.clone(),!0;{let I=w[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){let b=M.uniforms,_=0,w=16;for(let R=0,I=b.length;R<I;R++){let y=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,A=y.length;v<A;v++){let P=y[v],F=Array.isArray(P.value)?P.value:[P.value];for(let N=0,D=F.length;N<D;N++){let k=F[N],W=x(k),V=_%w,ie=V%W.boundary,le=V+ie;_+=ie,le!==0&&w-le<W.storage&&(_+=w-le),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=W.storage}}}let T=_%w;return T>0&&(_+=w-T),M.__size=_,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function p(M){let b=M.target;b.removeEventListener("dispose",p);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var ix,sx,rx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,_x,yx,vx,Mx,bx,Sx,wx,Tx,Ex,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,Yx,Zx,Kx,Jx,jx,$x,Qx,e_,t_,n_,i_,s_,r_,o_,a_,c_,l_,u_,h_,f_,d_,p_,m_,g_,x_,__,y_,v_,M_,b_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,V_,H_,G_,W_,X_,q_,Y_,Z_,K_,J_,j_,$_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,uy,hy,fy,dy,py,my,gy,xy,_y,yy,vy,My,by,Sy,wy,Ty,Ey,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,at,Pe,Oi,Yl,wr,Fy,So,Hp,Ar,kh,Gp,zh,Vh,Hh,Gh,Er,bo,Wp,Gy,Jl,fm,Zp,dm,pm,mm,Kp,Jp,jp,$p,Qp,Xh,qh,Yh,Wh,wo,zv,Vv,nm,Kl,Jv,jv,Qv,a1,Kh,Jh,p1,_1,y1,M1,T1,E1,jh,$h,Tr,A1,jl,Bi=un(()=>{Bh();Bh();ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ex=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#endif`,Kx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Iy=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:cx,aomap_fragment:lx,aomap_pars_fragment:ux,batching_pars_vertex:hx,batching_vertex:fx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Sx,color_pars_vertex:wx,color_vertex:Tx,common:Ex,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Kx,envmap_vertex:kx,fog_vertex:zx,fog_pars_vertex:Vx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Zx,lights_toon_fragment:Jx,lights_toon_pars_fragment:jx,lights_phong_fragment:$x,lights_phong_pars_fragment:Qx,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:c_,map_fragment:l_,map_pars_fragment:u_,map_particle_fragment:h_,map_particle_pars_fragment:f_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:__,morphtarget_vertex:y_,normal_fragment_begin:v_,normal_fragment_maps:M_,normal_pars_fragment:b_,normal_pars_vertex:S_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:I_,packing:P_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:k_,shadowmap_vertex:z_,shadowmask_pars_fragment:V_,skinbase_vertex:H_,skinning_pars_vertex:G_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:K_,transmission_fragment:J_,transmission_pars_fragment:j_,uv_pars_fragment:$_,uv_pars_vertex:Q_,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:cy,depth_frag:ly,distanceRGBA_vert:uy,distanceRGBA_frag:hy,equirect_vert:fy,equirect_frag:dy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:_y,meshlambert_frag:yy,meshmatcap_vert:vy,meshmatcap_frag:My,meshnormal_vert:by,meshnormal_frag:Sy,meshphong_vert:wy,meshphong_frag:Ty,meshphysical_vert:Ey,meshphysical_frag:Ay,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:Iy,points_frag:Py,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Ny,sprite_frag:Uy},Pe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Oi={basic:{uniforms:vn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:vn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:vn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:vn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:vn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:vn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:vn([Pe.points,Pe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:vn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:vn([Pe.common,Pe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:vn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:vn([Pe.sprite,Pe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:vn([Pe.common,Pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:vn([Pe.lights,Pe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Oi.physical={uniforms:vn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};Yl={r:0,b:0,g:0},wr=new Kn,Fy=new it;So=4,Hp=[.125,.215,.35,.446,.526,.582],Ar=20,kh=new yi,Gp=new je,zh=null,Vh=0,Hh=0,Gh=!1,Er=(1+Math.sqrt(5))/2,bo=1/Er,Wp=[new O(-Er,bo,0),new O(Er,bo,0),new O(-bo,0,Er),new O(bo,0,Er),new O(0,Er,-bo),new O(0,Er,bo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Gy=new O,Jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gy}=r;zh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,Vh,Hh),this._renderer.xr.enabled=Gh,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:_o,format:jn,colorSpace:fn,depthBuffer:!1},s=Xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wy(r)),this._blurMaterial=Xy(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,kh)}_sceneToCubeUV(e,t,n,s,r){let c=new on(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gp),h.toneMapping=hs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new In({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),p=new Tt(new Ns,x),m=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,m=!0):(x.color.copy(Gp),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;Zl(s,_*w,b>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vr||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Zl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,kh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wp[(s-r-1)%Wp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Tt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ar-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Ar;p>Ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ar}`);let m=[],M=0;for(let R=0;R<Ar;++R){let I=R/x,y=Math.exp(-I*I/2);m.push(y),R===0?M+=y:R<p&&(M+=2*y)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],w=3*_*(s>b-So?s-b+So:0),T=4*(this._cubeSize-_);Zl(t,w,T,3*_,2*_),c.setRenderTarget(t),c.render(h,kh)}};fm=new an,Zp=new ma(1,1),dm=new sa,pm=new Fc,mm=new la,Kp=[],Jp=[],jp=new Float32Array(16),$p=new Float32Array(9),Qp=new Float32Array(4);Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_v(t.type)}},qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},Yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);kv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};zv=37297,Vv=0;nm=new rt;Kl=new O;Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;jv=new Map;Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;a1=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jh(e),t.set(e,n)),n}},Jh=class{constructor(e){this.id=a1++,this.code=e,this.usedTimes=0}};p1=0;_1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;M1={[nl]:il,[sl]:al,[rl]:cl,[lr]:ol,[il]:nl,[al]:sl,[cl]:rl,[ol]:lr};T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends is{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new jh,m={},M=t.getContextAttributes(),b=null,_=null,w=[],T=[],R=new Se,I=null,y=new on;y.viewport=new ut;let v=new on;v.viewport=new ut;let A=[y,v],P=new el,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=w[j];return te===void 0&&(te=new ro,w[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=w[j];return te===void 0&&(te=new ro,w[j]=te),te.getGripSpace()},this.getHand=function(j){let te=w[j];return te===void 0&&(te=new ro,w[j]=te),te.getHandSpace()};function D(j){let te=T.indexOf(j.inputSource);if(te===-1)return;let J=w[te];J!==void 0&&(J.update(j.inputSource,j.frame,l||o),J.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let j=0;j<w.length;j++){let te=T[j];te!==null&&(T[j]=null,w[j].disconnect(te))}F=null,N=null,p.reset();for(let j in m)delete m[j];e.setRenderTarget(b),f=null,d=null,h=null,s=null,_=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,he=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=M.stencil?vo:to,he=M.stencil?yo:ks);let _e={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ci(d.textureWidth,d.textureHeight,{format:jn,type:Mi,depthTexture:new ma(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ci(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(j){for(let te=0;te<j.removed.length;te++){let J=j.removed[te],he=T.indexOf(J);he>=0&&(T[he]=null,w[he].disconnect(J))}for(let te=0;te<j.added.length;te++){let J=j.added[te],he=T.indexOf(J);if(he===-1){for(let _e=0;_e<w.length;_e++)if(_e>=T.length){T.push(J),he=_e;break}else if(T[_e]===null){T[_e]=J,he=_e;break}if(he===-1)break}let ae=w[he];ae&&ae.connect(J)}}let V=new O,ie=new O;function le(j,te,J){V.setFromMatrixPosition(te.matrixWorld),ie.setFromMatrixPosition(J.matrixWorld);let he=V.distanceTo(ie),ae=te.projectionMatrix.elements,_e=J.projectionMatrix.elements,ze=ae[14]/(ae[10]-1),L=ae[14]/(ae[10]+1),ne=(ae[9]+1)/ae[5],se=(ae[9]-1)/ae[5],re=(ae[8]-1)/ae[0],ee=(_e[8]+1)/_e[0],oe=ze*re,K=ze*ee,de=he/(-re+ee),Ke=de*-re;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ke),j.translateZ(de),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ae[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Oe=ze+de,E=L+de,S=oe-Ke,G=K+(he-Ke),U=ne*L/E*Oe,X=se*L/E*Oe;j.projectionMatrix.makePerspective(S,G,U,X,Oe,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pe(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,J=j.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(J=p.depthFar)),P.near=v.near=y.near=te,P.far=v.far=y.far=J,(F!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,N=P.far),P.layers.mask=j.layers.mask|6,y.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let he=j.parent,ae=P.cameras;pe(P,he);for(let _e=0;_e<ae.length;_e++)pe(ae[_e],he);ae.length===2?le(P,y,v):P.projectionMatrix.copy(y.projectionMatrix),Te(j,P,he)};function Te(j,te,J){J===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(J.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(j){return m[j]};let Fe=null;function tt(j,te){if(u=te.getViewerPose(l||o),g=te,u!==null){let J=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let he=!1;J.length!==P.cameras.length&&(P.cameras.length=0,he=!0);for(let L=0;L<J.length;L++){let ne=J[L],se=null;if(f!==null)se=f.getViewport(ne);else{let ee=h.getViewSubImage(d,ne);se=ee.viewport,L===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let re=A[L];re===void 0&&(re=new on,re.layers.enable(L),re.viewport=new ut,A[L]=re),re.matrix.fromArray(ne.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ne.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(se.x,se.y,se.width,se.height),L===0&&(P.matrix.copy(re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),he===!0&&P.cameras.push(re)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let L=h.getDepthInformation(J[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<J.length;L++){let ne=J[L].camera;if(ne){let se=m[ne];se||(se=new ga,m[ne]=se);let re=h.getCameraImage(ne);se.sourceTexture=re}}}}for(let J=0;J<w.length;J++){let he=T[J],ae=w[J];he!==null&&ae!==void 0&&ae.update(he,te,l||o)}Fe&&Fe(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ce=new hm;Ce.setAnimationLoop(tt),this.setAnimationLoop=function(j){Fe=j},this.dispose=function(){}}},Tr=new Kn,A1=new it;jl=class{constructor(e={}){let{canvas:t=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Qt;let T=0,R=0,I=null,y=-1,v=null,A=new ut,P=new ut,F=null,N=new je(0),D=0,k=t.width,W=t.height,V=1,ie=null,le=null,pe=new ut(0,0,k,W),Te=new ut(0,0,k,W),Fe=!1,tt=new lo,Ce=!1,j=!1,te=new it,J=new O,he=new ut,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ze(){return I===null?V:1}let L=n;function ne(C,q){return t.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ge,!1),L===null){let q="webgl2";if(L=ne(q,C),L===null)throw ne(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let se,re,ee,oe,K,de,Ke,Oe,E,S,G,U,X,H,fe,ue,Ae,Le,me,Ie,Ve,Ee,be,Ge;function z(){se=new Yy(L),se.init(),Ee=new w1(L,se),re=new zy(L,se,e,Ee),ee=new b1(L,se),re.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),oe=new Jy(L),K=new l1,de=new S1(L,se,ee,K,re,Ee,oe),Ke=new Hy(_),Oe=new qy(_),E=new nx(L),be=new By(L,E),S=new Zy(L,E,oe,be),G=new $y(L,S,E,oe),me=new jy(L,re,de),ue=new Vy(K),U=new c1(_,Ke,Oe,se,re,be,ue),X=new R1(_,K),H=new h1,fe=new x1(se),Le=new Oy(_,Ke,Oe,ee,G,f,c),Ae=new v1(_,G,re),Ge=new C1(L,oe,re,ee),Ie=new ky(L,se,oe),Ve=new Ky(L,se,oe),oe.programs=U.programs,_.capabilities=re,_.extensions=se,_.properties=K,_.renderLists=H,_.shadowMap=Ae,_.state=ee,_.info=oe}z();let ye=new $h(_,L);this.xr=ye,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(k,W,!1))},this.getSize=function(C){return C.set(k,W)},this.setSize=function(C,q,$=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,W=q,t.width=Math.floor(C*V),t.height=Math.floor(q*V),$===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(k*V,W*V).floor()},this.setDrawingBufferSize=function(C,q,$){k=C,W=q,V=$,t.width=Math.floor(C*$),t.height=Math.floor(q*$),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(pe)},this.setViewport=function(C,q,$,Q){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,q,$,Q),ee.viewport(A.copy(pe).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,q,$,Q){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,q,$,Q),ee.scissor(P.copy(Te).multiplyScalar(V).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){ee.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,$=!0){let Q=0;if(C){let Y=!1;if(I!==null){let ve=I.texture.format;Y=ve===_l||ve===xl||ve===gl}if(Y){let ve=I.texture.type,Re=ve===Mi||ve===ks||ve===xo||ve===yo||ve===dl||ve===pl,De=Le.getClearColor(),Ue=Le.getClearAlpha(),et=De.r,Qe=De.g,Xe=De.b;Re?(g[0]=et,g[1]=Qe,g[2]=Xe,g[3]=Ue,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=et,x[1]=Qe,x[2]=Xe,x[3]=Ue,L.clearBufferiv(L.COLOR,0,x))}else Q|=L.COLOR_BUFFER_BIT}q&&(Q|=L.DEPTH_BUFFER_BIT),$&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Le.dispose(),H.dispose(),fe.dispose(),K.dispose(),Ke.dispose(),Oe.dispose(),G.dispose(),be.dispose(),Ge.dispose(),U.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",On),ye.removeEventListener("sessionend",bi),qi.stop()};function we(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=oe.autoReset,q=Ae.enabled,$=Ae.autoUpdate,Q=Ae.needsUpdate,Y=Ae.type;z(),oe.autoReset=C,Ae.enabled=q,Ae.autoUpdate=$,Ae.needsUpdate=Q,Ae.type=Y}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let q=C.target;q.removeEventListener("dispose",ce),Be(q)}function Be(C){nt(C),K.remove(C)}function nt(C){let q=K.get(C).programs;q!==void 0&&(q.forEach(function($){U.releaseProgram($)}),C.isShaderMaterial&&U.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,$,Q,Y,ve){q===null&&(q=ae);let Re=Y.isMesh&&Y.matrixWorld.determinant()<0,De=Nr(C,q,$,Q,Y);ee.setMaterial(Q,Re);let Ue=$.index,et=1;if(Q.wireframe===!0){if(Ue=S.getWireframeAttribute($),Ue===void 0)return;et=2}let Qe=$.drawRange,Xe=$.attributes.position,ct=Qe.start*et,ke=(Qe.start+Qe.count)*et;ve!==null&&(ct=Math.max(ct,ve.start*et),ke=Math.min(ke,(ve.start+ve.count)*et)),Ue!==null?(ct=Math.max(ct,0),ke=Math.min(ke,Ue.count)):Xe!=null&&(ct=Math.max(ct,0),ke=Math.min(ke,Xe.count));let Nt=ke-ct;if(Nt<0||Nt===1/0)return;be.setup(Y,Q,De,$,Ue);let At,vt=Ie;if(Ue!==null&&(At=E.get(Ue),vt=Ve,vt.setIndex(At)),Y.isMesh)Q.wireframe===!0?(ee.setLineWidth(Q.wireframeLinewidth*ze()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(Y.isLine){let Je=Q.linewidth;Je===void 0&&(Je=1),ee.setLineWidth(Je*ze()),Y.isLineSegments?vt.setMode(L.LINES):Y.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else Y.isPoints?vt.setMode(L.POINTS):Y.isSprite&&vt.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Je=Y._multiDrawStarts,Dt=Y._multiDrawCounts,st=Y._multiDrawCount,Ht=Ue?E.get(Ue).bytesPerElement:1,Bn=K.get(Q).currentProgram.getUniforms();for(let Yt=0;Yt<st;Yt++)Bn.setValue(L,"_gl_DrawID",Yt),vt.render(Je[Yt]/Ht,Dt[Yt])}else if(Y.isInstancedMesh)vt.renderInstances(ct,Nt,Y.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Dt=Math.min($.instanceCount,Je);vt.renderInstances(ct,Nt,Dt)}else vt.render(ct,Nt)};function yt(C,q,$){C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,Ks(C,q,$),C.side=Zn,C.needsUpdate=!0,Ks(C,q,$),C.side=Kt):Ks(C,q,$)}this.compile=function(C,q,$=null){$===null&&($=C),m=fe.get($),m.init(q),b.push(m),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==$&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let Q=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ve=Y.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){let De=ve[Re];yt(De,$,Y),Q.add(De)}else yt(ve,$,Y),Q.add(ve)}),m=b.pop(),Q},this.compileAsync=function(C,q,$=null){let Q=this.compile(C,q,$);return new Promise(Y=>{function ve(){if(Q.forEach(function(Re){K.get(Re).currentProgram.isReady()&&Q.delete(Re)}),Q.size===0){Y(C);return}setTimeout(ve,10)}se.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let $e=null;function Wn(C){$e&&$e(C)}function On(){qi.stop()}function bi(){qi.start()}let qi=new hm;qi.setAnimationLoop(Wn),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(C){$e=C,ye.setAnimationLoop(C),C===null?qi.stop():qi.start()},ye.addEventListener("sessionstart",On),ye.addEventListener("sessionend",bi),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(q),q=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,q,I),m=fe.get(C,b.length),m.init(q),b.push(m),te.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),tt.setFromProjectionMatrix(te,gi,q.reversedDepth),j=this.localClippingEnabled,Ce=ue.init(this.clippingPlanes,j),p=H.get(C,M.length),p.init(),M.push(p),ye.enabled===!0&&ye.isPresenting===!0){let ve=_.xr.getDepthSensingMesh();ve!==null&&Ys(ve,q,-1/0,_.sortObjects)}Ys(C,q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ie,le),_e=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,_e&&Le.addToRenderList(p,C),this.info.render.frame++,Ce===!0&&ue.beginShadows();let $=m.state.shadowsArray;Ae.render($,C,q),Ce===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,Y=p.transmissive;if(m.setupLights(),q.isArrayCamera){let ve=q.cameras;if(Y.length>0)for(let Re=0,De=ve.length;Re<De;Re++){let Ue=ve[Re];Zs(Q,Y,C,Ue)}_e&&Le.render(C);for(let Re=0,De=ve.length;Re<De;Re++){let Ue=ve[Re];_s(p,C,Ue,Ue.viewport)}}else Y.length>0&&Zs(Q,Y,C,q),_e&&Le.render(C),_s(p,C,q);I!==null&&R===0&&(de.updateMultisampleRenderTarget(I),de.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,q),be.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],Ce===!0&&ue.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Ys(C,q,$,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){Q&&he.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);let Re=G.update(C),De=C.material;De.visible&&p.push(C,Re,De,$,he.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||tt.intersectsObject(C))){let Re=G.update(C),De=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),he.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),he.copy(Re.boundingSphere.center)),he.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray(De)){let Ue=Re.groups;for(let et=0,Qe=Ue.length;et<Qe;et++){let Xe=Ue[et],ct=De[Xe.materialIndex];ct&&ct.visible&&p.push(C,Re,ct,$,he.z,Xe)}}else De.visible&&p.push(C,Re,De,$,he.z,null)}}let ve=C.children;for(let Re=0,De=ve.length;Re<De;Re++)Ys(ve[Re],q,$,Q)}function _s(C,q,$,Q){let Y=C.opaque,ve=C.transmissive,Re=C.transparent;m.setupLightsView($),Ce===!0&&ue.setGlobalState(_.clippingPlanes,$),Q&&ee.viewport(A.copy(Q)),Y.length>0&&ys(Y,q,$),ve.length>0&&ys(ve,q,$),Re.length>0&&ys(Re,q,$),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Zs(C,q,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Ci(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?_o:Mi,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[Q.id],Re=Q.viewport||A;ve.setSize(Re.z*_.transmissionResolutionScale,Re.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Ue=_.getActiveCubeFace(),et=_.getActiveMipmapLevel();_.setRenderTarget(ve),_.getClearColor(N),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),_e&&Le.render($);let Qe=_.toneMapping;_.toneMapping=hs;let Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),Ce===!0&&ue.setGlobalState(_.clippingPlanes,Q),ys(C,$,Q),de.updateMultisampleRenderTarget(ve),de.updateRenderTargetMipmap(ve),se.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let ke=0,Nt=q.length;ke<Nt;ke++){let At=q[ke],vt=At.object,Je=At.geometry,Dt=At.material,st=At.group;if(Dt.side===Kt&&vt.layers.test(Q.layers)){let Ht=Dt.side;Dt.side=Ln,Dt.needsUpdate=!0,No(vt,$,Q,Je,Dt,st),Dt.side=Ht,Dt.needsUpdate=!0,ct=!0}}ct===!0&&(de.updateMultisampleRenderTarget(ve),de.updateRenderTargetMipmap(ve))}_.setRenderTarget(De,Ue,et),_.setClearColor(N,D),Xe!==void 0&&(Q.viewport=Xe),_.toneMapping=Qe}function ys(C,q,$){let Q=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ve=C.length;Y<ve;Y++){let Re=C[Y],De=Re.object,Ue=Re.geometry,et=Re.group,Qe=Re.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),De.layers.test($.layers)&&No(De,q,$,Ue,Qe,et)}}function No(C,q,$,Q,Y,ve){C.onBeforeRender(_,q,$,Q,Y,ve),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(_,q,$,Q,C,ve),Y.transparent===!0&&Y.side===Kt&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,_.renderBufferDirect($,q,Q,Y,C,ve),Y.side=Zn,Y.needsUpdate=!0,_.renderBufferDirect($,q,Q,Y,C,ve),Y.side=Kt):_.renderBufferDirect($,q,Q,Y,C,ve),C.onAfterRender(_,q,$,Q,Y,ve)}function Ks(C,q,$){q.isScene!==!0&&(q=ae);let Q=K.get(C),Y=m.state.lights,ve=m.state.shadowsArray,Re=Y.state.version,De=U.getParameters(C,Y.state,ve,q,$),Ue=U.getProgramCacheKey(De),et=Q.programs;Q.environment=C.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(C.isMeshStandardMaterial?Oe:Ke).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,et===void 0&&(C.addEventListener("dispose",ce),et=new Map,Q.programs=et);let Qe=et.get(Ue);if(Qe!==void 0){if(Q.currentProgram===Qe&&Q.lightsStateVersion===Re)return Dr(C,De),Qe}else De.uniforms=U.getUniforms(C),C.onBeforeCompile(De,_),Qe=U.acquireProgram(De,Ue),et.set(Ue,Qe),Q.uniforms=De.uniforms;let Xe=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=ue.uniform),Dr(C,De),Q.needsLights=Fo(C),Q.lightsStateVersion=Re,Q.needsLights&&(Xe.ambientLightColor.value=Y.state.ambient,Xe.lightProbe.value=Y.state.probe,Xe.directionalLights.value=Y.state.directional,Xe.directionalLightShadows.value=Y.state.directionalShadow,Xe.spotLights.value=Y.state.spot,Xe.spotLightShadows.value=Y.state.spotShadow,Xe.rectAreaLights.value=Y.state.rectArea,Xe.ltc_1.value=Y.state.rectAreaLTC1,Xe.ltc_2.value=Y.state.rectAreaLTC2,Xe.pointLights.value=Y.state.point,Xe.pointLightShadows.value=Y.state.pointShadow,Xe.hemisphereLights.value=Y.state.hemi,Xe.directionalShadowMap.value=Y.state.directionalShadowMap,Xe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xe.spotShadowMap.value=Y.state.spotShadowMap,Xe.spotLightMatrix.value=Y.state.spotLightMatrix,Xe.spotLightMap.value=Y.state.spotLightMap,Xe.pointShadowMap.value=Y.state.pointShadowMap,Xe.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=Qe,Q.uniformsList=null,Qe}function Js(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=wo.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Dr(C,q){let $=K.get(C);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function Nr(C,q,$,Q,Y){q.isScene!==!0&&(q=ae),de.resetTextureUnits();let ve=q.fog,Re=Q.isMeshStandardMaterial?q.environment:null,De=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fn,Ue=(Q.isMeshStandardMaterial?Oe:Ke).get(Q.envMap||Re),et=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qe=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!$.morphAttributes.position,ct=!!$.morphAttributes.normal,ke=!!$.morphAttributes.color,Nt=hs;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=At!==void 0?At.length:0,Je=K.get(Q),Dt=m.state.lights;if(Ce===!0&&(j===!0||C!==v)){let nn=C===v&&Q.id===y;ue.setState(Q,C,nn)}let st=!1;Q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Dt.state.version||Je.outputColorSpace!==De||Y.isBatchedMesh&&Je.batching===!1||!Y.isBatchedMesh&&Je.batching===!0||Y.isBatchedMesh&&Je.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Je.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Je.instancing===!1||!Y.isInstancedMesh&&Je.instancing===!0||Y.isSkinnedMesh&&Je.skinning===!1||!Y.isSkinnedMesh&&Je.skinning===!0||Y.isInstancedMesh&&Je.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Je.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Je.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Je.instancingMorph===!1&&Y.morphTexture!==null||Je.envMap!==Ue||Q.fog===!0&&Je.fog!==ve||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ue.numPlanes||Je.numIntersection!==ue.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==Qe||Je.morphTargets!==Xe||Je.morphNormals!==ct||Je.morphColors!==ke||Je.toneMapping!==Nt||Je.morphTargetsCount!==vt)&&(st=!0):(st=!0,Je.__version=Q.version);let Ht=Je.currentProgram;st===!0&&(Ht=Ks(Q,q,Y));let Bn=!1,Yt=!1,vs=!1,Rt=Ht.getUniforms(),Ot=Je.uniforms;if(ee.useProgram(Ht.program)&&(Bn=!0,Yt=!0,vs=!0),Q.id!==y&&(y=Q.id,Yt=!0),Bn||v!==C){ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rt.setValue(L,"projectionMatrix",C.projectionMatrix),Rt.setValue(L,"viewMatrix",C.matrixWorldInverse);let Jt=Rt.map.cameraPosition;Jt!==void 0&&Jt.setValue(L,J.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&Rt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Rt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Yt=!0,vs=!0)}if(Y.isSkinnedMesh){Rt.setOptional(L,Y,"bindMatrix"),Rt.setOptional(L,Y,"bindMatrixInverse");let nn=Y.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Rt.setValue(L,"boneTexture",nn.boneTexture,de))}Y.isBatchedMesh&&(Rt.setOptional(L,Y,"batchingTexture"),Rt.setValue(L,"batchingTexture",Y._matricesTexture,de),Rt.setOptional(L,Y,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",Y._indirectTexture,de),Rt.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Rt.setValue(L,"batchingColorTexture",Y._colorsTexture,de));let wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&me.update(Y,$,Ht),(Yt||Je.receiveShadow!==Y.receiveShadow)&&(Je.receiveShadow=Y.receiveShadow,Rt.setValue(L,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ot.envMap.value=Ue,Ot.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(Ot.envMapIntensity.value=q.environmentIntensity),Yt&&(Rt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&Uo(Ot,vs),ve&&Q.fog===!0&&X.refreshFogUniforms(Ot,ve),X.refreshMaterialUniforms(Ot,Q,V,W,m.state.transmissionRenderTarget[C.id]),wo.upload(L,Js(Je),Ot,de)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(wo.upload(L,Js(Je),Ot,de),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Rt.setValue(L,"center",Y.center),Rt.setValue(L,"modelViewMatrix",Y.modelViewMatrix),Rt.setValue(L,"normalMatrix",Y.normalMatrix),Rt.setValue(L,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let nn=Q.uniformsGroups;for(let Jt=0,Ms=nn.length;Jt<Ms;Jt++){let ci=nn[Jt];Ge.update(ci,Ht),Ge.bind(ci,Ht)}}return Ht}function Uo(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Fo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,q,$){let Q=K.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),K.get(C.texture).__webglTexture=q,K.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let $=K.get(C);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};let Oo=L.createFramebuffer();this.setRenderTarget=function(C,q=0,$=0){I=C,T=q,R=$;let Q=!0,Y=null,ve=!1,Re=!1;if(C){let Ue=K.get(C);if(Ue.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Ue.__webglFramebuffer===void 0)de.setupRenderTarget(C);else if(Ue.__hasExternalTextures)de.rebindTextures(C,K.get(C.texture).__webglTexture,K.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xe=C.depthTexture;if(Ue.__boundDepthTexture!==Xe){if(Xe!==null&&K.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(C)}}let et=C.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Re=!0);let Qe=K.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[q])?Y=Qe[q][$]:Y=Qe[q],ve=!0):C.samples>0&&de.useMultisampledRTT(C)===!1?Y=K.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[$]:Y=Qe,A.copy(C.viewport),P.copy(C.scissor),F=C.scissorTest}else A.copy(pe).multiplyScalar(V).floor(),P.copy(Te).multiplyScalar(V).floor(),F=Fe;if($!==0&&(Y=Oo),ee.bindFramebuffer(L.FRAMEBUFFER,Y)&&Q&&ee.drawBuffers(C,Y),ee.viewport(A),ee.scissor(P),ee.setScissorTest(F),ve){let Ue=K.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ue.__webglTexture,$)}else if(Re){let Ue=q;for(let et=0;et<C.textures.length;et++){let Qe=K.get(C.textures[et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+et,Qe.__webglTexture,$,Ue)}}else if(C!==null&&$!==0){let Ue=K.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,$)}y=-1},this.readRenderTargetPixels=function(C,q,$,Q,Y,ve,Re,De=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=K.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue){ee.bindFramebuffer(L.FRAMEBUFFER,Ue);try{let et=C.textures[De],Qe=et.format,Xe=et.type;if(!re.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&$>=0&&$<=C.height-Y&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De),L.readPixels(q,$,Q,Y,Ee.convert(Qe),Ee.convert(Xe),ve))}finally{let et=I!==null?K.get(I).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(C,q,$,Q,Y,ve,Re,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=K.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue)if(q>=0&&q<=C.width-Q&&$>=0&&$<=C.height-Y){ee.bindFramebuffer(L.FRAMEBUFFER,Ue);let et=C.textures[De],Qe=et.format,Xe=et.type;if(!re.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De),L.readPixels(q,$,Q,Y,Ee.convert(Qe),Ee.convert(Xe),0);let ke=I!==null?K.get(I).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,ke);let Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dp(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.deleteBuffer(ct),L.deleteSync(Nt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,$=0){let Q=Math.pow(2,-$),Y=Math.floor(C.image.width*Q),ve=Math.floor(C.image.height*Q),Re=q!==null?q.x:0,De=q!==null?q.y:0;de.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Re,De,Y,ve),ee.unbindTexture()};let js=L.createFramebuffer(),Xn=L.createFramebuffer();this.copyTextureToTexture=function(C,q,$=null,Q=null,Y=0,ve=null){ve===null&&(Y!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=Y,Y=0):ve=0);let Re,De,Ue,et,Qe,Xe,ct,ke,Nt,At=C.isCompressedTexture?C.mipmaps[ve]:C.image;if($!==null)Re=$.max.x-$.min.x,De=$.max.y-$.min.y,Ue=$.isBox3?$.max.z-$.min.z:1,et=$.min.x,Qe=$.min.y,Xe=$.isBox3?$.min.z:0;else{let wn=Math.pow(2,-Y);Re=Math.floor(At.width*wn),De=Math.floor(At.height*wn),C.isDataArrayTexture?Ue=At.depth:C.isData3DTexture?Ue=Math.floor(At.depth*wn):Ue=1,et=0,Qe=0,Xe=0}Q!==null?(ct=Q.x,ke=Q.y,Nt=Q.z):(ct=0,ke=0,Nt=0);let vt=Ee.convert(q.format),Je=Ee.convert(q.type),Dt;q.isData3DTexture?(de.setTexture3D(q,0),Dt=L.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(de.setTexture2DArray(q,0),Dt=L.TEXTURE_2D_ARRAY):(de.setTexture2D(q,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);let st=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Bn=L.getParameter(L.UNPACK_SKIP_PIXELS),Yt=L.getParameter(L.UNPACK_SKIP_ROWS),vs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,At.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,At.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,et),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);let Rt=C.isDataArrayTexture||C.isData3DTexture,Ot=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let wn=K.get(C),nn=K.get(q),Jt=K.get(wn.__renderTarget),Ms=K.get(nn.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let ci=0;ci<Ue;ci++)Rt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(C).__webglTexture,Y,Xe+ci),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(q).__webglTexture,ve,Nt+ci)),L.blitFramebuffer(et,Qe,Re,De,ct,ke,Re,De,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||K.has(C)){let wn=K.get(C),nn=K.get(q);ee.bindFramebuffer(L.READ_FRAMEBUFFER,js),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xn);for(let Jt=0;Jt<Ue;Jt++)Rt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wn.__webglTexture,Y,Xe+Jt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wn.__webglTexture,Y),Ot?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,ve,Nt+Jt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,ve),Y!==0?L.blitFramebuffer(et,Qe,Re,De,ct,ke,Re,De,L.COLOR_BUFFER_BIT,L.NEAREST):Ot?L.copyTexSubImage3D(Dt,ve,ct,ke,Nt+Jt,et,Qe,Re,De):L.copyTexSubImage2D(Dt,ve,ct,ke,et,Qe,Re,De);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ot?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Dt,ve,ct,ke,Nt,Re,De,Ue,vt,Je,At.data):q.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,ve,ct,ke,Nt,Re,De,Ue,vt,At.data):L.texSubImage3D(Dt,ve,ct,ke,Nt,Re,De,Ue,vt,Je,At):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,ct,ke,Re,De,vt,Je,At.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,ct,ke,At.width,At.height,vt,At.data):L.texSubImage2D(L.TEXTURE_2D,ve,ct,ke,Re,De,vt,Je,At);L.pixelStorei(L.UNPACK_ROW_LENGTH,st),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vs),ve===0&&q.generateMipmaps&&L.generateMipmap(Dt),ee.unbindTexture()},this.initRenderTarget=function(C){K.get(C).__webglFramebuffer===void 0&&de.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?de.setTextureCube(C,0):C.isData3DTexture?de.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?de.setTexture2DArray(C,0):de.setTexture2D(C,0),ee.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,ee.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}});function _t(i,e={}){return new _i({color:i,roughness:.75,side:Kt,...e})}function xm(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}function Pt(i,e,t,n){return xm(i,new Ut,e,t,n)}function Dn(i,e,t,n,s,r){let o=xm(i,new Tt(e,t.isMaterial?t:_t(t)),n,s,r);return o.castShadow=!o.material.transparent,o.receiveShadow=!0,o}function He(i,e,t,n,s,r,o,a){let c=Dn(i,new xi(1,36,22),e,t,n,s);return c.scale.set(r,o,a),c}function pn(i,e,t,n,s=38){let r=new rs(Array.from({length:s+1},(o,a)=>n(a/s)));return Dn(i,new Os(r,s,t,8),e,0,0,0)}function zi(i,e,t,n=56,s=22){let r=new Pi(1,1,n,s),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=a%(n+1)/n,l=Math.floor(a/(n+1))/s;o.setXYZ(a,...t(c,l).toArray())}return r.computeVertexNormals(),Dn(i,r,e,0,0,0)}function ni(i,e,t,n,s,r){let o=new Fs;for(let a=0;a<10;a++){let c=Mn*a/10,l=a%2?.55*r:r;o[a?"lineTo":"moveTo"](zt(c)*l,Et(c)*l)}return o.closePath(),Dn(i,new Ea(o,{depth:.012,bevelThickness:.008,bevelSize:.01,bevelSegments:3}),e,t,n,s)}function _m(i,e,t,n){function s(x){let p=Pt(i[x]);return p.quaternion.copy(e[x].rot).invert(),p.position.copy(e[x].pos).multiplyScalar(-1).applyQuaternion(p.quaternion),p}let r=s("Head"),o=s("Spine"),a=[[],[],[]],c=_t(16773053),l=_t(16757802,{metalness:.22,roughness:.38}),u=[],h=["ArmL","ArmR"].map(s),d=x=>{let p=_t(x);return p.onBeforeCompile=m=>{m.vertexShader=`varying vec3 textile;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
textile=position;`),m.fragmentShader=`varying vec3 textile;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 st=textile*143.;float knit=.042*sin(st.y*1.7+cos(st.x)*2.)+.031*cos(st.x*2.+sin(st.z*2.));diffuseColor.rgb*=.97+knit;`)},p};for(let x=0;x<7;x++){let I=function(y,v,A=0){let P=.615+1.347*v,F=(P-1.099)/1.113,N=y*Mn,D=I1(Math.max(.001,1-F*F)),k=.009*zt(22*N+.9*v)+.005*Et(27*v+N),W=.785*D*(1-.215*F+.054*zt(4*F+.3))+.084+k+A,V=.746*D*(1-.22*F)+.099+k+A;return new kt(W*zt(N),P+.018*Et(N*2),-.035+.105*(1-F*F)+V*Et(N))},p=Pt(r);if(a[0].push(p),x===0){let y=_t(15019588),v=_t(11603498);He(p,y,0,3.53,.06,.956,.65,.911),He(p,v,0,3.548,.741,.902,.073,.605).rotation.x=.063,He(p,y,0,3.57,.738,.913,.066,.608).rotation.x=.063,He(p,v,0,4.178,.045,.103,.06,.103);for(let A=0;A<6;A++)pn(p,v,.011,P=>new kt(.958*zt(P*1.54)*zt(A*ki/3+.52),3.53+.651*Et(P*1.54),.06+.914*zt(P*1.54)*Et(A*ki/3+.52)));ni(p,c,0,3.804,.901,.145).rotation.x=-.5}else if(x===1){let y=_t(3509714),v=_t(8252893);He(p,y,0,3.59,.06,.969,.672,.96);for(let A=0;A<58;A++){let P=Mn*A/58;He(p,v,.951*zt(P),3.601,.059+.941*Et(P),.071,.15,.074).rotation.x=-.1*Et(P)}He(p,c,0,4.351,.06,.21,.216,.21);for(let A=0;A<13;A++)He(p,c,.16*zt(A*2.4),4.35+.144*Et(A*3.4),.119*Et(A*2.4),.083,.092,.082)}else if(x===2){let y=Pt(p,.025,3.863,.03);y.rotation.z=-.117,zi(y,l,(v,A)=>{let P=Mn*v,F=.684+.08*A;return new kt(F*zt(P),-.14+A*(.29+.296*gm(Ql(Et(P*3.5)),3)),F*Et(P))}),pn(y,c,.062,v=>new kt(.674*zt(v*Mn),-.138,.674*Et(v*Mn)),72);for(let v=0;v<7;v++)He(y,l,.767*zt(Mn*v/7),.436,.767*Et(Mn*v/7),.065,.065,.065);He(y,15610971,0,.075,.742,.116,.143,.061)}else if(x===3){let y=d(16231764);He(p,y,0,3.65,.045,.879,.61,.876),He(p,y,0,3.562,.054,1.26,.088,1.11),pn(p,3632007,.081,v=>new kt(.866*zt(v*Mn),3.716,.05+.857*Et(v*Mn)),72);for(let v=0;v<7;v++)He(p,c,.55+zt(v*Mn/7)*.123,3.767+.123*Et(v*Mn/7),.827,.067,.078,.062);He(p,16745249,.55,3.767,.884,.081,.081,.053)}else if(x===4){for(let y of[-1,1])He(p,16753090,.585*y,4.073,.025,.211,.501,.18).rotation.z=-y*.4,He(p,c,.585*y,4.093,.157,.134,.389,.057).rotation.z=-y*.4;pn(p,16609448,.081,y=>new kt(.98*Et(y*ki),3.017+.967*zt(y*ki),.39),68)}else if(x===5){let y=d(4797542);He(p,y,0,3.599,.077,1.126,.094,1.084);let v=Dn(p,new Us(.806,.76,.725,64),y,0,3.974,.05);Dn(p,new Us(.8,.803,.185,64),14174581,0,3.755,.05),ni(p,l,0,3.745,.86,.144)}else{let y=d(3716242);He(p,y,0,3.667,0,.957,.596,.93);for(let v of[-1,1])He(p,y,v*.496,4.104,.39,.257,.262,.217),He(p,c,v*.496,4.109,.521,.193,.18,.133),He(p,2173004,v*.496,4.092,.637,.089,.11,.064);pn(p,1397577,.021,v=>new kt((v-.5)*.683,3.744-.069*zt(v*ki),.939-.053*(v*2-1)**2))}let m=Pt(r);a[1].push(m);let M=_t([1340636,15348585,16753428,5584512,2801800,12878905,16733792][x],{roughness:.25}),b=x===2||x===3||x===6,_=_t(b?[0,0,1321042,4399715,0,0,8066877][x]:11266558,{transparent:!0,opacity:b?.7:.048,depthWrite:!1,roughness:.15});for(let y of[-1,1]){let v=Pt(m,y*.407,3.061,1.16);v.rotation.y=y*.214;let A=D=>{let k=D*Mn,W=Et(k),V=zt(k);return x===1||x===6?new kt(.369*zt(k)**3,.021*(13*Et(k)-5*Et(2*k)-2*Et(3*k)-Et(4*k))+.021,0):x===3||x===4?new kt(.361*Math.sign(W)*Ql(W)**.54,.29*Math.sign(V)*Ql(V)**.53,0):new kt(.351*W,(x===2?.306:.345)*V,0)};pn(v,M,x===5?.023:.041,A,76);let P=new Fs(Array.from({length:92},(D,k)=>{let W=A(k/92);return new Se(W.x,W.y)}));Dn(v,new Aa(P),_,0,0,0);let F=[new kt(.733*y,3.097,1.093),new kt(.902*y,3.135,.908),new kt(1.011*y,3.173,.574),new kt(1.04*y,3.179,.294),new kt(1.044*y,3.11,.058),new kt(.976*y,2.933,.026)],N=new rs(F);Dn(m,new Os(N,36,.027,10),M),He(m,M,.98*y,2.964,.031,.045,.072,.044),He(m,l,.766*y,3.107,1.082,.047,.044,.037),x===4&&ni(v,l,.331*y,.235,.053,.089),b&&pn(v,_t(16774625,{transparent:!0,opacity:.5}),.012,D=>new kt(-.192+.109*D,.021+.144*D,.024))}pn(m,M,.033,y=>new kt(-.111+y*.222,3.073+.051*zt(y*ki),1.234));let w=Pt(o);a[2].push(w);let T=d([2738088,15751046,3241686,16757805,7885245,14042424,4490178][x]),R=d([755055,11741008,1589881,5779489,4728709,16770220,2244194][x]);u[x]=h.map((y,v)=>{let A=v?1:-1,P=Pt(y,A*.645,1.765,0),F=e[v?"ElbowR":"ElbowL"].pos.clone().sub(e[v?"ArmR":"ArmL"].pos).normalize();return P.quaternion.setFromUnitVectors(new kt(0,1,0),F),He(P,T,0,.134,0,.364,.454,.365),Dn(P,new Us(.352,.378,.39,44),T,0,.284,0),Dn(P,new Us(.36,.364,.086,44),R,0,.475,0),Dn(P,new Ra(.337,.023,8,40),c,0,.522,0).rotation.x=ki/2,P}),zi(w,T,I,90,36);for(let y of[0,.045,.94,1])pn(w,R,.039,v=>I(v,y,.005),80);if(x===2)for(let y=1;y<=5;y++)zi(w,c,(v,A)=>I(v,.14*y+.063*A,.009),86,4);else if(x===3){for(let y=0;y<3;y++)zi(w,R,(v,A)=>I(v,.12+.246*y+.104*A,.012),88,4);for(let y of[-1,1])He(w,c,.131*y,1.433,.919,.091,.139,.027).rotation.z=-y*.76}else if(x===4){for(let y=0;y<12;y++){let v=(y%4-1.5)*.071+.008*zt(y),A=.196+.218*P1(y/4),P=I(v,A,.022);ni(w,y%2?l:c,P.x,P.y,P.z,.056).rotation.y=v*Mn}pn(w,R,.095,y=>I(y,.97,.037),68)}else if(x===5){for(let y of[-1,1])He(w,c,y*.146,1.65,.79,.198,.117,.068).rotation.z=.39*y,He(w,R,y*.144,1.552,.851,.177,.102,.069).rotation.z=.32*y;for(let y=0;y<3;y++){let v=I(0,.17+y*.139,.018);He(w,c,0,v.y,v.z,.048,.048,.034)}He(w,l,0,1.575,.885,.076,.076,.064)}else if(x===6){for(let y of[-1,1]){pn(w,16772794,.024,A=>I(y*.089,.09+.753*A,.016));let v=I(y*.089,.69,.047);He(w,l,v.x,v.y,v.z,.065,.065,.048)}zi(w,R,(y,v)=>I((y-.5)*.134,.272+.211*v,.039),32,9),pn(w,c,.014,y=>I((y-.5)*.134,.47,.046))}else if(He(w,c,0,1.224,.918,.232,.225,.036),x===0)ni(w,l,0,1.224,.956,.158);else{for(let y of[-1,1])He(w,R,.056*y,1.256,.953,.071,.109,.031).rotation.z=-y*.64;He(w,R,0,1.181,.952,.077,.062,.037)}}let f=new Map;function g(x){a.forEach((p,m)=>p.forEach((M,b)=>M.visible=b+1===x[m])),u.forEach((p,m)=>p.forEach(M=>M.visible=m+1===x[2])),t.uniforms.clothes.value=x[2]?1:0,t.uniforms.hat.value=x[0]?1:0}return g.preview=(x,p)=>{let m=x*10+p;if(f.has(m))return f.get(m);let M=new pr,b=Pt(M);for(let W of[a[x][p],...x===2?u[p]:[]]){let V=W.clone();V.visible=!0,b.add(V)}let _=new Rn().setFromObject(b),w=_.getCenter(new kt);b.position.sub(w);let T=new Bs(16773592,2.16);T.position.set(-2,4,4),M.add(T,new yr(16776434,16764588,2.04));let R=_.getSize(new kt),I=L1(R.x,R.y)*.55,y=new yi(-I,I,I,-I,.01,18);y.position.set(.84,x===2?1.21:2.28,8),y.lookAt(0,0,0);let v=n.getViewport(new ut),A=n.shadowMap.enabled,P=document.createElement("canvas");P.width=P.height=184;let F=n.getPixelRatio(),N=n.domElement,D=D1(184,N.width,N.height);try{n.shadowMap.enabled=!1,n.setViewport(0,0,D/F,D/F),n.render(M,y),P.getContext("2d").drawImage(N,0,N.height-D,D,D,0,0,184,184)}finally{n.shadowMap.enabled=A,n.setViewport(v)}let k=P.toDataURL("image/png");return f.set(m,k),k},g}function ym(i){let e=Pt(i),t=_t(16770506),n=_t(16032919),s=_t(16773589),r=Pt(e,-.38,2.709,-.776),o=He(r,t,0,0,0,1.515,1.109,.476),a=o.geometry.attributes.position,c=h=>Math.sign(h)*gm(Ql(h),.53);for(let h=0;h<a.count;h++)a.setXYZ(h,c(a.getX(h)),c(a.getY(h)),c(a.getZ(h)));o.geometry.computeVertexNormals(),pn(r,n,.034,h=>new kt(1.522*c(Et(h*Mn)),1.122*c(zt(h*Mn)),0),88),r.rotation.z=.187;let l=Pt(e);function u(h,d,f=0){let g=h*2-1,x=.29*Math.sin(d*ki),p=.24*Math.exp(-((d-.32)**2)/.1),m=.21+1.56*Math.sqrt(1-.945*g**4)+.54*(1-d)+p+.085*Et(19*g+d*3)+.052*Et(9*d-g*4)+x;return new kt(g*(1.912-.278*d)-.079*d,-.213+d*(1.937-.347*g*g+.106*Et(6*g))-.106*g+.08*Et(4*g)+f*.12,m+f)}zi(l,_t(5539275),u,84,48),zi(l,_t(8769520),(h,d)=>u(h,.846+.154*d,.018),78,9);for(let h of[.018,.841,1])pn(l,s,h===1?.065:.024,d=>u(d,h,.025),96);for(let h=0;h<12;h++){let d=u(.178+h%4*.207+Math.floor(h/4)%2*.068,.174+Math.floor(h/4)*.256,.035),f=ni(l,h%3===0?s:16763495,d.x,d.y,d.z,.081+.028*zt(h*31));f.rotation.z=h*.58,f.rotation.y=d.x*.41}return(h,d)=>{e.visible=h>.004;let f=Math.max(0,Math.min(1,(h-.1)/.89)),g=f*f*(3-2*f);r.position.y=2.72-(1-h)*2.42,r.scale.setScalar(.001+.999*h),l.scale.set(1,.065+g*(1+.012*zt(d*1.55)),1.01+.004*Et(d*1.55)),l.position.y=-.345*(1-g),l.visible=g>.07}}function vm(i,e,t){e.shadowMap.enabled=!0,e.shadowMap.type=tl;let n=new Bs(16773593,2.14);n.position.set(-3.25,6,3),n.castShadow=!0,n.shadow.mapSize.set(768,768),Object.assign(n.shadow.camera,{left:-4.2,right:4.2,top:4.8,bottom:-3.4,near:.15,far:19}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-9e-4,n.shadow.normalBias=.023,i.add(n),t.traverse(r=>{r.isMesh&&["Coat","Velour","Apricot","Palm"].includes(r.name)&&(r.castShadow=!0)});let s=new Tt(new Pi(15,14),new Ca({color:4397320,opacity:.205,depthWrite:!1}));s.rotation.x=-ki/2,s.receiveShadow=!0,i.add(s)}var zt,Et,ki,I1,Ql,gm,P1,L1,D1,kt,Mn,eu=un(()=>{Bi();({sin:zt,cos:Et,PI:ki,sqrt:I1,abs:Ql,pow:gm,floor:P1,max:L1,min:D1}=Math),kt=O,Mn=ki*2});function ii(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xa.copy(e),Xa[n]=0,Xa.normalize();let l=.5*o/(o+a),u=1-Xa.angleTo(i)/c;return Math.sign(Xa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Xa,Ao,ef=un(()=>{Bi();Xa=new O;Ao=class i extends Ns{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new O,p=.5/o;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[M+0]=ii(x,l,"z","y",r,n),f[M+1]=1-ii(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-ii(x,l,"z","y",r,n),f[M+1]=1-ii(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-ii(x,l,"x","z",r,e),f[M+1]=ii(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-ii(x,l,"x","z",r,e),f[M+1]=1-ii(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-ii(x,l,"x","y",r,e),f[M+1]=1-ii(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=ii(x,l,"x","y",r,e),f[M+1]=1-ii(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function U1(i){let e=_t(5162183,{roughness:.31}),t=_t(16775921,{roughness:.23}),n=_t(16758597,{metalness:.17,roughness:.35}),s=_t(8894165,{metalness:.23,roughness:.23}),r=(d,f,g)=>new Mm(mn(tf*d)*f*1.89,g,ds(tf*d)*f*2.041);zi(i,e,(d,f)=>r(d,.628+.372*Math.pow(mn(f*1.56),.38),.115+f*1.135),88,27),zi(i,t,(d,f)=>r(d,.94-.27*f,1.258-f),84,12);for(let[d,f,g,x]of[[1,1.26,.124,t],[.998,1.107,.03,n],[.751,.176,.067,t]])pn(i,x,g,p=>r(p,d,f),90);for(let d of[-1,1]){He(i,t,d*1.04,.052,.83,.21,.17,.223);for(let f=0;f<3;f++)He(i,12317931,d*(.67+f*.26),.69+.118*mn(f*3.8),1.87-.245*f,.096,.095,.038)}He(i,t,0,.686,1.974,.326,.301,.062),ni(i,n,0,.7,2.049,.192);let o=Pt(i,-1.47,1.217,-.804);pn(o,s,.071,d=>new Mm(.552*(.5-.5*ds(d*Sm)),.59*mn(d*2.41)+.069,.38*d)),He(o,n,.56,.474,.382,.132,.067,.14);for(let d of[-1,1])He(o,s,d*.157,.191,.018,.192,.063,.079);let a=He(i,_t(4709359,{roughness:.14}),0,1.13,0,1.824,.094,1.94),c=Pt(i,1.173,1.419,1.15),l=_t(16761632,{roughness:.4});He(c,l,0,0,0,.218,.167,.17),He(c,l,-.081,.155,.041,.14,.14,.139),He(c,15828258,-.187,.143,.146,.111,.043,.072),He(c,3481637,-.064,.196,.173,.026,.032,.02),He(c,t,-.06,.205,.189,.01,.012,.013),He(c,16768338,.093,.009,.12,.119,.062,.06).rotation.z=.4;let u=new ss(new xi(1,13,9),_t(14874879,{roughness:.36}),144);i.add(u),u.frustumCulled=!1;let h=new It;for(let d=0;d<144;d++)u.setColorAt(d,new je([16776191,13234175,14483455][d%3]));return(d,f)=>{c.position.y=1.422+.052*mn(d*3),c.rotation.z=.117*mn(d*2.7),a.position.y=1.136+.016*mn(d*5.6);for(let g=0;g<144;g++){let x=tf*g/144,p=1.54+.187*ds(g*34.2+d*.54),m=.076+.046*(1+mn(g*23.18))+.05*f;h.position.set(p*ds(x),1.247+.044*mn(g*3+d*3.3)+f*.085,p*1.09*mn(x)),h.scale.setScalar(m),h.updateMatrix(),u.setMatrixAt(g,h.matrix)}u.instanceMatrix.needsUpdate=!0}}function F1(i){let e=_t(13662170),t=_t(16762092),n=_t(16760147);He(i,e,0,-.426,0,.094,.348,.078),He(i,t,0,-.692,.023,.105,.108,.09),He(i,e,0,0,0,.258,.339,.152),He(i,t,0,0,.065,.243,.296,.129),ni(i,n,0,0,.202,.116);for(let s=-2;s<=2;s++)for(let r=-3;r<=3;r++)s*s*.18+r*r*.081>1||He(i,n,s*.089,r*.078,-.155,.026,.026,.112)}function Em(i,e){let t,n,s,r,o,a,c,l=!1,u=new It,h=[];function d(){t=Pt(i),s=U1(t),r=Pt(i),Dn(r,new Ao(.612,.415,.266,4,.105),16761914);for(let M=0;M<18;M++)He(r,M%4?14651176:16768870,.213*mn(M*31.2),.129*ds(M*61),.132,.026,.022,.009);o=Pt(i),He(o,7982318,.17,.219,0,.08,.359,.067).rotation.z=-.74,He(o,11920639,0,0,0,.29,.145,.164),He(o,5606069,0,-.05,.053,.267,.097,.15),c=new ss(new xi(1,7,6),_t(9824255,{transparent:!0,opacity:.76,depthWrite:!1}),80),c.frustumCulled=!1,i.add(c),a=new ss(new xi(1,12,9),_t(16777215,{roughness:.26}),390),a.frustumCulled=!1,e.add(a);for(let M=0;M<390;M++)a.setColorAt(M,new je([15990783,12971775,16777215,14221311][M%4]))}let f=0,g=0,x=0,p=0;function m(M,b,_,w){M.position.set(b,_+3*.147,3),M.rotation.z=w}return(M,b,_,w,T,R,I)=>{let y=M.mode==="bath",v=M.mode==="brush";if(y&&!t&&d(),v&&!n&&(n=Pt(i),F1(n)),n&&(n.visible=v),t&&(t.visible=a.visible=y),r&&(r.visible=y&&M.phase===1,o.visible=c.visible=y&&M.phase===2),!y&&!v){l=!1;return}let A=((M.toolX??.64)-.5)*T/w,P=(I-R*(M.toolY??.48))/w;l||(f=A,g=P,x=0,p=0,h.length=0),l=!0,p+=_;let F=1-N1(-_*24);if(f+=(A-f)*F,g+=(P-g)*F,x+=((M.dirX||0)*.44-x)*F,v){m(n,f+.054,g,-.49+x),n.rotation.y=-.63-.17*M.stroke,n.rotation.x=.12+Ro(M.dirY||0)*.27;return}t.position.y=-1.62*(1-bm(p*2.8))**2,s(b,M.soap),m(r,f+.046,g,-.29+x);let N=wm(g+.82,2.635);if(m(o,f+.084,N,-.245),M.phase===2){for(let W=0;W<80;W++){let V=(b*1.52+W*.087)%1;u.position.set(f+(.194+.18*V)*mn(W*24.15),N+.302-V*(N-.91),2.76),u.scale.set(.013,.06+V*.06,.013),u.updateMatrix(),c.setMatrixAt(W,u.matrix)}c.instanceMatrix.needsUpdate=!0}if(M.phase===1&&M.stroke>.49&&h.length<388){let W=f/.89,V=(g-.15)/.89;if(V>3.56&&V<3.99&&Ro(W)<.81||V>2.27&&Ro(W)>.69&&Ro(W)<1.18||V<2.17&&Ro(W)<1.22)for(let ie=0;ie<3;ie++)h.push([W+.24*mn(ie*2.37+b*33),V+.13*ds(ie*7.99+b*25),.076+.043*mn(b*43+ie*3.4)])}let D=0;function k(W,V,ie,le){D>=390||le<=.002||(u.position.set(W,V+.012*mn(b*4+D),ie),u.scale.setScalar(le),u.updateMatrix(),a.setMatrixAt(D++,u.matrix))}for(let W=0;W<174;W++){let V=W*2.4114,ie=bm(M.soap*2.26-W/135),le=W%3===0,pe=(le?.76:1.12)*mn(V),Te=le?3.61+.296*ds(V)**2:1.405+.477*Ro(ds(W*5.8)),Fe=le?.61+.166*mn(W*4.51):1.08-.317*pe*pe;k(pe,Te,Fe,(.106+.058*ds(W*22.7))*ie)}for(let[W,V,ie]of h)k(W,V,.975-.092*W*W,ie*Tm(1,M.soap*3));a.count=D,a.instanceMatrix.needsUpdate=!0}}var mn,ds,Sm,KS,wm,Tm,N1,Ro,tf,Mm,bm,Am=un(()=>{Bi();eu();ef();({sin:mn,cos:ds,PI:Sm,sqrt:KS,max:wm,min:Tm,exp:N1,abs:Ro}=Math),tf=Sm*2,Mm=O,bm=i=>wm(0,Tm(1,i))});function Gn(i,e,t,n,s,r,o=1){i.beginPath(),i.arc(e,t,Nn(0,n),0,sf),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=o,i.stroke())}function Vi(i,e,t,n,s=15,r="#fff9e4"){i.font="950 "+s+"px Nunito, sans-serif",i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function O1(i){if(nf[i])return nf[i];let e=document.createElement("canvas");e.width=e.height=142;let t=e.getContext("2d"),n=gs[i],s=t.createRadialGradient(47,34,1,66,66,70);return s.addColorStop(0,n[0]),s.addColorStop(.48,n[1]),s.addColorStop(.86,n[2]),s.addColorStop(1,n[1]),Gn(t,71,70,66,s,n[0],3),t.save(),t.translate(46,31),t.rotate(-.55),t.scale(1,.51),Gn(t,0,0,23,"#ffffffe8"),t.restore(),Gn(t,25,56,5,"#fff"),Gn(t,112,93,4,"#fff9"),t.beginPath(),t.arc(71,68,54,.73,1.92),t.lineWidth=6,t.strokeStyle=n[0]+"86",t.lineCap="round",t.stroke(),Vi(t,Pm[i],71,73,48,"#ffffffac"),nf[i]=e,e}function $n(i,e,t,n,s,r=1){if(n<.2)return;let o=n*ms(r,.35,1.55),a=n*ms(2-r,.48,1.4);Gn(i,e,t+n*.105,n*.981,"#110f4a42"),i.drawImage(O1(s),e-a,t-o,a*2,o*2)}function Im(i,e){let t=i[0];for(let n of i.slice(1)){if(n.t>=e){let s=ms((e-t.t)/Nn(.001,n.t-t.t));return{x:t.x+s*(n.x-t.x),y:t.y+s*(n.y-t.y)}}t=n}return t}function B1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let a=new rf(t,e),c=a.r,l=0,u=null,h=a.next(),d=a.next(),f=0,g=!1,x=0,p=0,m=()=>o("\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+a.nodes.size+" \xB7 \u041E\u0447\u043A\u0438 "+f);m();function M({x:T,y:R}){l=ms(Math.atan2(T-200,Nn(46,a.oy-R)),-1.16,1.16)}function b(T){if(!(u||x>0)){if(Po(T.x-75,T.y-a.oy)<39){[h,d]=[d,h],n.play("pat",.17);return}g=!0,M(T)}}function _(T){g&&(g=!1,M(T),u={...a.trace(l),travel:0},n.play("turn",.11,1.6))}function w(T,R){if(x-=T,p*=Math.exp(-T*11),u&&(u.travel+=T*1050,u.travel>=u.len)){let I=a.top,y=a.land(u.target,h);p=I-a.top,y.burst.length?(y.burst.forEach((A,P)=>s(A.x,A.y,A.color,0,P*.032,c)),y.fall.forEach((A,P)=>s(A.x,A.y,A.color,1,.14+P*.019,c)),f+=10*y.burst.length+25*y.fall.length,x=.27):n.play("pop",.15,.72),u=null,h=[...a.nodes.values()].some(A=>A.color===d)?d:a.next(),d=a.next(),m(),y.win&&r(!0,"\u0432\u0441\u0435 \u0448\u0430\u0440\u0438\u043A\u0438 \u043B\u043E\u043F\u043D\u0443\u043B\u0438! \u041E\u0447\u043A\u043E\u0432 "+f+".",.93),y.loss&&r(!1,"\u0448\u0430\u0440\u0438\u043A\u0438 \u0434\u043E\u0448\u043B\u0438 \u0434\u043E \u0447\u0435\u0440\u0442\u044B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451?",.48)}i.save(),i.translate(0,p),i.fillStyle="#d0faff55",i.fillRect(15,a.top-c-3,370,4);for(let I of a.nodes.values()){let y=I.wave;I.wave=Nn(0,y-T),y>0&&!I.wave&&(I.bounce=.29),I.bounce=Nn(0,(I.bounce||0)-T),$n(i,I.x,I.y,c,I.color,1+Io(I.bounce*22)*I.bounce*.65)}if(i.restore(),i.save(),i.setLineDash([5,7]),i.strokeStyle="#ffadbaaa",i.lineWidth=2,i.beginPath(),i.moveTo(14,a.deadline),i.lineTo(386,a.deadline),i.stroke(),i.restore(),!u&&x<=0){let I=a.trace(l);for(let y=38+R*37%18;y<I.len;y+=18){let v=Im(I.line,y);Gn(i,v.x,v.y,g?3:2,"#fff9ea")}I.target&&Gn(i,I.target.x,I.target.y,c-1,gs[h][1]+"66",gs[h][0],2)}if(Gn(i,200,a.oy,38,"#ffffff21","#bde5ff77",2),Gn(i,75,a.oy,29,"#07163566","#dbeaff44",1.5),$n(i,75,a.oy,c*.83,d),Vi(i,"\u0421\u043C\u0435\u043D\u0438\u0442\u044C",75,a.oy+43,13),u){let I=Im(u.line,u.travel);$n(i,I.x,I.y,c,h)}else $n(i,200,a.oy,c,h,1+.045*Io(R*4));Vi(i,"\u0414\u043E \u0441\u043F\u0443\u0441\u043A\u0430",321,a.oy-17,13);for(let I=0;I<a.period;I++)Gn(i,321+(I-(a.period-1)*.5)*13,a.oy+5,4.6,I<a.period-a.misses?"#ffe171":"#657399");Vi(i,"\u0426\u0435\u043B\u044C\u0441\u044F \u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439 \xB7 \u0421\u043E\u0431\u0435\u0440\u0438 \u043E\u0442 \u0442\u0440\u0451\u0445",200,e-31,15)}return{step:w,down:b,move:T=>{g&&M(T)},up:_,cancel:()=>g=!1}}function k1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let a=[],c=[18,24,32,42,55,70,89],l=ri(6,4+si((t-1)/2)),u=e-83,h=200,d=0,f=0,g=1,x=0,p=0,m=0,M=!1,b=()=>o("\u0421\u043E\u0431\u0435\u0440\u0438 "+Pm[l]+" \xB7 \u041E\u0447\u043A\u0438 "+m);b();let _=R=>{M&&(h=ms(R.x,15+c[f],385-c[f]))};function w(R){!M||d>0||(_(R),M=!1,a.push({x:h,y:162,a:0,vx:0,vy:65,r:c[f],color:f,k:1}),f=g,g=si(zs()*3),d=.42,n.play("turn",.08,1.25))}function T(R,I){d-=R;let y=Math.ceil(R*180),v=R/y;for(let A=0;A<y;A++){for(let P of a)P.a+=v,P.vy+=v*1120,P.x+=P.vx*v,P.y+=P.vy*v,P.vx*=Math.exp(-v*.9),P.y>u-P.r&&(P.y=u-P.r,P.vy=-ps(P.vy)*.25,P.vx*=.965),(P.x<14+P.r||P.x>386-P.r)&&(P.x=ms(P.x,14+P.r,386-P.r),P.vx*=-.47),P.k+=(1-P.k)*v*12;for(let P=0;P<a.length;P++)for(let F=P+1;F<a.length;F++){let N=a[F],D=a[P],k=N.x-D.x,W=N.y-D.y,V=Po(k,W)||.001,ie=N.r+D.r-V;if(ie<=0)continue;if(N.color===D.color&&N.color<6){D.x=(N.x+D.x)/2,D.y=(N.y+D.y)/2,D.vx=(N.vx+D.vx)*.42,D.vy=-109,D.r=c[++D.color],D.k=.7,D.a=0,p=Nn(p,D.color),a.splice(F--,1),s(D.x,D.y,D.color,2),m+=2**D.color,b(),p>=l&&r(!0,"\u0442\u044B \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u0431\u043E\u043B\u044C\u0448\u0443\u044E \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u0443!",.85);continue}let le=k/V,pe=W/V,Te=(N.vx-D.vx)*le+(N.vy-D.vy)*pe,Fe=D.r*D.r/(N.r*N.r+D.r*D.r);N.x+=ie*le*Fe,N.y+=ie*pe*Fe,D.x-=ie*le*(1-Fe),D.y-=ie*pe*(1-Fe),Te<0&&(N.vx-=1.2*le*Te*Fe,N.vy-=1.2*pe*Te*Fe,D.vx+=1.2*le*Te*(1-Fe),D.vy+=1.2*pe*Te*(1-Fe))}}x=a.some(A=>A.a>1.05&&A.y-A.r<202)?x+R:0,x>1.2&&r(!1,"\u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B \u0443\u0436\u0435 \u0443 \u043A\u0440\u0430\u044F! \u0421\u043C\u0435\u0448\u0430\u0435\u043C \u0438\u0445 \u0441\u043D\u043E\u0432\u0430?"),i.fillStyle="#17224f66",i.fillRect(14,202,372,u-202),i.strokeStyle="#b3e5ff9a",i.lineWidth=5,i.beginPath(),i.moveTo(12,195),i.lineTo(12,u+2),i.lineTo(388,u+2),i.lineTo(388,195),i.stroke(),i.fillStyle=x?"#ff5a6a":"#fff5",i.fillRect(12,201,376,2);for(let A of a)$n(i,A.x,A.y,A.r,A.color,A.k);d<=0&&(i.fillStyle="#fff3",i.fillRect(h,166,1.5,u-168),$n(i,h,152,c[f],f)),Vi(i,"\u0414\u0430\u043B\u044C\u0448\u0435",72,u+29,15),$n(i,133,u+29,16,g),Vi(i,"\u0426\u0435\u043B\u044C",280,u+29,15),$n(i,337,u+29,20,l),Vi(i,"\u0411\u0440\u043E\u0441\u0430\u0439 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u043F\u0430\u0440\u044B \u0432\u043C\u0435\u0441\u0442\u0435",200,e-19,14)}return{step:T,down:R=>{d<=0&&(M=!0,_(R))},move:_,up:w,cancel:()=>M=!1}}function z1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let c=ri(9,si((e-213)/59)),l=60,u=ri(68,(e-210)/c),h=(e-c*u)/2+22,d=[],f=[],g=!1,x=null,p=0,m=14,M=27+t*4,b=()=>si(zs()*ri(5,3+si(t/4)));for(let y=0;y<c;y++){d[y]=[];for(let v=0;v<6;v++)d[y].push({x:50+l*v,y:h+y*u,c:b(),i:v,j:y,off:0})}let _=()=>o(p+" \u0438\u0437 "+M+" \xB7 \u0425\u043E\u0434\u043E\u0432 "+m);function w(){let y=d.flat();y.some(v=>y.some(A=>v!==A&&Po(v.x-A.x,v.y-A.y)<75&&v.c===A.c))||(d[0][1].c=d[0][0].c)}w(),_();function T(y){if(!g)return;let v=d.flat().find(A=>Po(y.x-A.x,y.y-A.y)<29);if(v){if(v===f.at(-2)){f.pop(),x=f.at(-1);return}f.includes(v)||x&&(x.c!==v.c||ps(v.i-x.i)+ps(v.j-x.j)>1)||(f.push(v),x=v,n.play("pop",.12,1+f.length*.04))}}function R(){if(f.length>=2){for(let[y,v]of f.entries())s(v.x,v.y,v.c,0,.038*y,23);for(let y=0;y<6;y++){let v=d.map(A=>A[y]).filter(A=>!f.includes(A));for(let A=c-1;A>=0;A--){let P=v.pop(),F=d[A][y];F.off=P?(P.j-A)*u:-u*(A+1),F.c=P?P.c:b()}}m--,p+=f.length+Nn(0,f.length-3)*2,_(),w(),p>=M?r(!0,"\u0434\u043B\u0438\u043D\u043D\u0430\u044F \u0446\u0435\u043F\u043E\u0447\u043A\u0430 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0430\u0441\u044C!",.65):m||r(!1,"\u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0437\u0430 \u0440\u0430\u0437.")}f=[],g=!1,x=null}function I(y){i.lineWidth=12,i.lineJoin=i.lineCap="round",i.strokeStyle=x?gs[x.c][0]:"#fff",i.beginPath(),f.forEach(v=>i.lineTo(v.x,v.y)),i.stroke();for(let v of d.flat()){v.off*=Math.exp(-y*12);let A=f.includes(v);A&&Gn(i,v.x,v.y,26,"#fffefa"),$n(i,v.x,v.y+v.off,A?22:23,v.c)}Vi(i,g&&f.length?"\u0426\u0435\u043F\u043E\u0447\u043A\u0430 \xD7 "+f.length:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438 \u0441\u043E\u0441\u0435\u0434\u0435\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430",200,e-70,17),Vi(i,"\u041E\u0442 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0432 \u0440\u044F\u0434 \u2014 \u0431\u043E\u043D\u0443\u0441",200,e-43,14,"#beefff")}return{step:I,down:y=>{g=!0,T(y)},move:T,up:R,cancel:()=>{g=!1,f=[],x=null}}}function V1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let a=[],l=ri(8,3+si(t/2)),u=ri(684,382+t*26),h=52,d=e-110,f=3,g=200,x=d-14,p=0,m=0,M=200,b=200,_=!1,w=Nn(33,60-t*2);for(let y=0;y<l;y++)for(let v=0;v<7;v++)(y!==2||v%3!==0)&&a.push({x:44+v*h,y:149+y*32,col:(v+y*2)%6});let T=()=>o("\u041F\u043B\u0438\u0442\u043E\u043A "+a.length+" \xB7 \u0416\u0438\u0437\u043D\u0438 "+f);T();function R(y){let v=Math.ceil(y*180),A=y/v;for(let P=0;P<v;P++){if(M+=(b-M)*ri(1,A*24),!_){g=M,x=d-14;continue}if(g+=p*A,x+=m*A,(g<23||g>377)&&(g=ms(g,23,377),p=-p),x<113&&(x=113,m=ps(m)),x>d-13&&m>0&&x<d+5&&ps(g-M)<w+9){let N=ms((g-M)/w,-1,1)*1.1;m=-of(N)*u,p=Io(N)*u,n.play("bounce",.19)}if(x>e-60){_=!1,f--,T(),f<=0&&r(!1,"\u043E\u0442\u0431\u0435\u0439 \u043C\u044F\u0447 \u043A\u0440\u0430\u0435\u043C \u0440\u0430\u043A\u0435\u0442\u043A\u0438, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0443\u0433\u043E\u043B.");break}let F=a.findIndex(N=>ps(N.x-g)<34&&ps(N.y-x)<22);if(F!==-1){let[N]=a.splice(F,1);if(s(N.x,N.y,N.col,2),ps(N.y-x)<ps(N.x-g)-12?p*=-1:m*=-1,T(),!a.length){r(!0,"\u0432\u0441\u0435 \u043F\u043B\u0438\u0442\u043A\u0438 \u0440\u0430\u0437\u0431\u0438\u0442\u044B!",.55);break}}}for(let P of a){let F=i.createLinearGradient(0,P.y-14,0,P.y+15);F.addColorStop(0,gs[P.col][0]),F.addColorStop(.36,gs[P.col][1]),F.addColorStop(1,gs[P.col][2]),i.beginPath(),i.roundRect(P.x-24,P.y-13,48,26,8),i.fillStyle=F,i.fill(),i.fillStyle="#fff8",i.fillRect(P.x-15,P.y-10,30,2)}i.beginPath(),i.roundRect(M-w,d,w*2,17,9),i.fillStyle="#fff4a0",i.fill(),$n(i,g,x,12,2),Vi(i,_?"\u0412\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C":"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u043E\u043B\u044F, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043C\u044F\u0447",200,e-48)}let I=y=>b=ms(y.x,14+w,386-w);return{step:R,move:I,down:y=>{_||(_=!0,m=-.93675*u,p=.35*u),I(y)}}}function Lm(i,{field:e,level:t,sound:n,text:s,finish:r,width:o,height:a}){let c=document.createElement("canvas");e.append(c);let l=Nn(1.45,a/o),u=l*400,h=a/u,d=ri(2,window.devicePixelRatio||1);c.width=400*d,c.height=u*d,c.style.cssText="display:block;margin:auto;height:100%;width:"+400*h+"px";let f=c.getContext("2d");f.scale(d,d);let g=[],x=!1,p=(w,T,R,I=0,y=0,v=24)=>g.push({x:w,y:T,color:R,kind:I,age:-y,r:v,spin:zs()*sf,played:!1}),m=(w,T,R)=>{x||(x=!0,r(w,T,R))},M=Vs[i]({c:f,H:u,fx:p,level:t,sound:n,text:s,finish:m}),b=w=>({x:200+(w.x-o/2)/h,y:w.y/h});function _(w,T){f.clearRect(0,0,400,u);for(let R=1;R<43;R++)Gn(f,R*141.779%400,(R*R*93.13+u-7*T%u)%u,R%3+.48,"#fff1");M.step(w,T);for(let R of g){let{x:I,y,color:v,spin:A,r:P,kind:F}=R;R.age+=w;let N=R.age;if(N<0){F!==2&&$n(f,I,y,P,v);continue}if(R.played||(R.played=!0,n.play("pop",F===1?.09:.22,.95+.26*zs())),F===1){$n(f,I+Io(A)*N*126,y+935*N*N-80*N,P*Nn(0,1-N*.82),v);continue}if(N<.082&&F===0&&$n(f,I,y,P*(1+N*2),v),!(N>.51)){f.save(),f.globalAlpha=1-N/.52,Gn(f,I,y,P*(.92+N*2),null,gs[v][0],Nn(.1,4-9*N));for(let D=0;D<9;D++){let k=A+sf*D/9,W=P*(.61+3.51*N*(1-.83*N));Gn(f,I+of(k)*W,y+Io(k)*W+59*N*N,4.6*(1-N*1.65),D%3?gs[v][0]:"#fff")}f.restore()}}g=g.filter(R=>R.age<(R.kind===1?1.28:.56))}return{step:_,down:w=>M.down?.(b(w)),move:w=>M.move?.(b(w)),up:w=>M.up?.(b(w)),cancel:M.cancel}}var sf,Io,of,Rm,Po,ri,Nn,ps,zs,jS,si,ms,Cm,gs,Pm,nf,Co,rf,Vs,Dm=un(()=>{sf=2*Math.PI,{sin:Io,cos:of,sqrt:Rm,hypot:Po,min:ri,max:Nn,abs:ps,random:zs,round:jS,floor:si}=Math,ms=(i,e=0,t=1)=>Nn(e,ri(t,i)),Cm=i=>i[si(zs()*i.length)],gs=[["#ffb9ce","#ff3a64","#a30039"],["#b6faff","#21b2ff","#2452b7"],["#fff8a6","#ffbe12","#cf5c06"],["#b9ff9c","#35d663","#007f6a"],["#f7c6ff","#ad62ff","#5925bd"],["#ffd294","#ff8233","#d0310b"],["#bdfff0","#1ed8cb","#1174a4"]],Pm=["\u2665","\u25C6","\u2605","\u273F","\u263E","\u2726","\u271A"];nf=[];Co=(i,e)=>i*16+e,rf=class{constructor(e,t){this.height=t,this.level=e,this.cols=e>=7?10:9,this.step=372/this.cols,this.r=this.step/2,this.row=this.step*Rm(.75),this.top=120+this.r,this.oy=t-101,this.deadline=this.oy-78,this.nodes=new Map,this.colors=ri(6,3+si(e/3)),this.misses=0,this.period=Nn(3,6-si(e/4)),this.rowCount=Nn(3,ri(4+si(e/2),si((this.deadline-this.top)/this.row)-2,8));for(let n=0;n<this.rowCount;n++)for(let s=0;s<this.cols-n%2;s++){if(n===this.rowCount-1&&zs()<.21)continue;let r=Cm([this.nodes.get(Co(n,s-1)),this.nodes.get(Co(n-1,s))]);this.add(n,s,r&&zs()<.42?r.color:si(zs()*this.colors))}}pos(e,t){return{x:14+this.r+(t+.5*(e%2))*this.step,y:this.top+e*this.row}}add(e,t,n){let s={r:e,c:t,...this.pos(e,t),color:n,id:Co(e,t),wave:0};return this.nodes.set(s.id,s),s}cells(e){let{r:t,c:n}=e,s=t%2?1:-1;return[[t,n-1],[t,n+1],[t-1,n],[t-1,n+s],[t+1,n],[t+1,n+s]].filter(([r,o])=>r>=0&&o>=0&&o<this.cols-r%2)}cluster(e,t){let n=new Set(e);for(let s of n)for(let[r,o]of this.cells(s)){let a=this.nodes.get(Co(r,o));a&&(t===void 0||a.color===t)&&n.add(a)}return n}next(){let e=[...new Set([...this.nodes.values()].map(t=>t.color))];return Cm(e)??0}trace(e){let t=Io(e),n=-of(e),s=200,r=this.oy,o=0,a=[{x:s,y:r,t:0}],c=null;for(let d=0;d<10;d++){let f=t>0?(386-this.r-s)/t:t<0?(14+this.r-s)/t:1e6,g=(this.top-r)/n,x=ri(f,g);c=null;for(let p of this.nodes.values()){let m=p.x-s,M=p.y-r,b=m*t+M*n,_=b**2-(m*m+M*M-this.step**2*.98);if(_<0||b<=0)continue;let w=b-Rm(_);w>=-.01&&w<x&&(x=Nn(0,w),c=p)}if(s+=t*x,r+=n*x,o+=x,a.push({x:s,y:r,t:o}),c||g<=f)break;t=-t}let l=c?this.cells(c):Array.from({length:this.cols},(d,f)=>[0,f]),u=null,h=1/0;for(let[d,f]of l){if(this.nodes.has(Co(d,f)))continue;let g=this.pos(d,f),x=Po(s-g.x,r-g.y);x<h&&(u={r:d,c:f,...g},h=x)}return{line:a,target:u,len:o}}land(e,t){let n=[],s=[];if(!e||this.nodes.has(Co(e.r,e.c)))return{burst:n,fall:s,loss:!0};let r=this.add(e.r,e.c,t),o=this.cluster([r],t);for(let a of this.nodes.values())a.wave=.001+Po(r.x-a.x,r.y-a.y)/1020;if(o.size>=3){for(let c of o)this.nodes.delete(c.id),n.push(c);let a=this.cluster([...this.nodes.values()].filter(c=>c.r===0));for(let c of this.nodes.values())a.has(c)||(s.push(c),this.nodes.delete(c.id))}else if(++this.misses>=this.period){this.misses=0,this.top+=this.row;for(let a of this.nodes.values())a.y+=this.row}return{burst:n,fall:s,win:!this.nodes.size,loss:[...this.nodes.values()].some(a=>a.y+this.r>this.deadline)}}};Vs={bubbles:B1,merge:k1,link:z1,bricks:V1}});function af(i){i.removeFromParent();let e=new Set,t=new Set;i.traverse(n=>{n.isMesh&&(e.add(n.material),t.add(n.geometry))});for(let n of t)n.dispose();for(let n of e)n.dispose()}function Um(i,e){let{s:t,scene:n,metrics:s,width:r,height:o}=e,{unit:a,ground:c}=s(),l=Pt(n),u=t.actor={x:0,y:0,size:1,roll:0,yaw:0,hop:0,run:0},h={...e,root:l,actor:u,W:r/a,H:o/a,top:(c-o*.16)/a,left:f=>(f.x-r/2)/a};return{...{skate:G1,tower:W1,clouds:X1}[i](h),dispose(){af(l),t.actor=null,t.focus=!1}}}function G1({s:i,root:e,actor:t,W:n,H:s,top:r,left:o,level:a,sound:c,finish:l,text:u,tip:h}){let d=Pt(e),f=Pt(e),g=Hi(.31*n,1.43),x=-.088*s,p=_t(16760385),m=_t(5421111),M=_t(16768914),b=Ce=>x+Ce*(r-x);function _(Ce,j,te){let J=1-j*.735;Ce.scale.setScalar(J),Ce.position.set(g*te*J,b(j),-.3-j*2.55)}let w=[];for(let Ce=0;Ce<26;Ce++){let j=Pt(d);w.push(j),oi(j,Ce%2?15504988:16102761,0,0,0,g*3.31,.321,.105);for(let te of[-1,1])if(oi(j,p,te*g*1.54,.038,.245,.151,.341,.143),Ce%2&&oi(j,M,te*g*.5,0,.32,.035,.146,.03),Ce%5===0)for(let J=0;J<3;J++)He(j,m,te*(g*1.65+J*.119),.075,.018,.135,.38,.09).rotation.z=te*(-.05+J*.56)}oi(f,691623,0,.062,.015,1.37,.123,.75),oi(f,8515029,0,.128,.021,1.29,.057,.72);for(let Ce of[-1,1]){for(let j of[-1,1])He(f,3612753,.459*Ce,-.04,.254*j,.099,.111,.093);He(f,p,.459*Ce,-.04,.337,.063,.068,.035)}let T=Hi(23,6+a),R=[],I=Hi(.62,.293+.031*a),y=0,v=0,A=0,P=0,F=0,N=.05,D=0,k=3,W=!1,V=0,ie=0,le=()=>u(D+" / "+T+" \u0437\u0432\u0451\u0437\u0434 \xB7 \u0416\u0438\u0437\u043D\u0438 "+k);le(),h("\u0412\u0435\u0434\u0438 \u0441\u043A\u0435\u0439\u0442 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041A\u043E\u0441\u043D\u0438\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C");function pe(){let Ce=H1(tu()*3)-1,j=tu()<.74,te=Pt(e);if(j)ni(te,p,0,0,0,.328),He(te,16774553,-.072,.095,.018,.064,.043,.02);else{oi(te,14372162,0,0,0,.817,.537,.42,.086);for(let J of[-1,1])oi(te,16772567,.164*J,0,.229,.106,.507,.045,.022).rotation.z=-.35}R.push({idx:Ce,bonus:j,el:te,t:1})}function Te(Ce){v=Rr(o(Ce)/g,-1,1)*g}function Fe(Ce){Te(Ce),W=!0,h(""),P<=0&&(A=5.12,c.play("turn",.16,1.22))}function tt(Ce,j){W&&(F+=Ce*I,F>=N&&(pe(),N=F+Cr(.264,.375-.009*a)));let te=y;Lo(i.tilt)>.13&&(v=Rr(v+i.tilt*Ce*4.3,-g,g)),y+=(v-y)*(1-Hs(-Ce*14)),A-=Ce*14.2,P=Cr(0,P+A*Ce),V-=Ce,ie+=(Rr((te-y)/Ce,-4,4)*.052-ie)*(1-Hs(-Ce*12)),w.forEach((J,he)=>{let ae=(he/26-F%1+1)%1,ze=1-(Hs(ae*1.6)-1)/3.953;_(J,ze,0),J.scale.y=s*.051*Hs(ae*1.6)});for(let J=R.length-1;J>=0;J--){let he=R[J];he.t-=Ce*I;let ae=he.t,_e=1-(Hs((1-ae)*1.6)-1)/3.953,{el:ze,idx:L,bonus:ne}=he;_(ze,_e,L),ze.position.y+=ne?.76:.29,ze.position.z+=.83,ne&&(ze.rotation.y=qa(j*4.1)*.77),_e<.165&&_e>.026&&Lo(y-L*g)<.545&&(ne||P<.34)&&(ne?(D++,i.joy=1,c.play("coin",.21),D>=T&&l(!0,"\u043C\u044B \u0441\u043E\u0431\u0440\u0430\u043B\u0438 \u0432\u0441\u0435 \u0437\u0432\u0451\u0437\u0434\u044B!")):V<=0&&(k--,V=.86,A=3.5,c.play("soft",.29),k||l(!1,"\u043F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0435\u043C \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u0443 \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0440\u0430\u0437!")),le(),he.t=-1),he.t<0&&(af(ze),R.splice(J,1))}f.position.set(y,.055+P,.06),f.rotation.z=ie-.12*P,Object.assign(t,{x:y,y:.208+P,size:.36,roll:ie+.061*qa(j*4)+.12*Cr(0,V)*qa(33*j),yaw:-ie*1.4,hop:P,run:.71})}return{down:Fe,move:Te,step:tt}}function W1({s:i,root:e,actor:t,level:n,sound:s,finish:r,text:o,tip:a,W:c,H:l,top:u}){let h=[16745111,6477774,13143543,16757082,10014561],d=Pt(e),f=Hi(24,6+n),g=.178,x=(F,N,D,k)=>{let W=Pt(d,D,k,0);return oi(W,h[N%5],0,0,0,F,.297,1.046,.065),oi(W,16774105,0,.078,0,F+.021,.101,1.071,.04),oi(W,16770472,0,-.063,0,F,.051,1.055,.017),W},p=.46,m=2.25,M,b=g+.32,_=0,w=0,T=0,R=0,I=0,y=[];oi(d,8968405,p,g,.05,3.12,.21,1.65,.103),x(m,0,p,b);function v(){M=x(m,_+1,p,b+1.66),w=0,T=0,o("\u0421\u043B\u043E\u0438 "+_+" \u0438\u0437 "+f)}v(),a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C, \u043A\u043E\u0433\u0434\u0430 \u0441\u043B\u043E\u0439 \u043D\u0430\u0434 \u0442\u043E\u0440\u0442\u043E\u043C");function A(){!w&&T>.22&&(w=.01,a(""),s.play("turn",.098,1.25))}function P(F,N){if(T+=F,I=Cr(0,I-F),R+=(Cr(0,b-(u-2.61))-R)*(1-Hs(-F*7)),d.position.y=-R,!w)M.position.x=qa(T*(1.66+Hi(2.9,n*.167+_*.087))+_*2.85)*Hi(c*.405,1.98);else if(w<2&&(w+=F*4.3,M.position.y=b+1.66-1.347*Hi(1,w**2),w>=1)){let D=M.position.x-p,k=Lo(D)<.096?0:Lo(D);k>=m-.05?(y.push({g:M,vy:0,vx:Math.sign(D)*.83}),w=3,r(!1,"\u0441\u043B\u043E\u0439 \u0441\u043E\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0443\u043B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u043F\u043E\u0439\u043C\u0430\u0442\u044C \u0446\u0435\u043D\u0442\u0440?",.75)):(k>.025&&y.push({g:x(k,_+1,p+Math.sign(D)*(m+k)*.5,b+.315),vx:Math.sign(D)*1.84,vy:.52}),af(M),m-=k,p+=k?D*.5:0,_++,b+=.313,M=x(m,_,p,b),i.joy=1,s.play(k?"pop":"coin",.2),I=.45,k||a("\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E!"),o("\u0421\u043B\u043E\u0438 "+_+" \u0438\u0437 "+f),_>=f?(r(!0,"\u043A\u0430\u043A\u043E\u0439 \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u0442\u043E\u0440\u0442!",.92),w=3):v())}y.forEach(D=>{D.vy-=F*9,D.g.position.y+=F*D.vy,D.g.position.x+=F*D.vx,D.g.rotation.z-=F*D.vx*3}),Object.assign(t,{size:.305,x:-1.357,y:g+.08+I*.46,yaw:.31,hop:I,roll:.08*Nm(N*2)}),i.focus=!0,i.px=.5+M.position.x/c,i.py=.3}return{step:P,down:A}}function X1({s:i,root:e,actor:t,level:n,sound:s,finish:r,text:o,tip:a,W:c,H:l,top:u,left:h}){let d=6+Hi(14,n),f=[],g=Hi(1.22,l*.142),x=.044,p=0,m=0,M=0,b=0,_=0,w=0,T=!1,R=3,I=0,y=()=>o("\u0412\u044B\u0441\u043E\u0442\u0430 "+_+" / "+d+" \xB7 \u0416\u0438\u0437\u043D\u0438 "+R);y(),a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0438 \u0432\u0435\u0434\u0438 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u043E\u0431\u043B\u0430\u043A\u0443");let v=Cr(.446,.696-.026*n);for(let N=0;N<=d;N++){let D=Pt(e),k=N?Rr(f[N-1].x+(tu()>.5?1:-1)*(.87+tu()*.58),-c*.34,c*.34):0;oi(D,N===d?16764493:11327999,0,0,0,v*2.14,.217,.847,.098);for(let W=-2;W<=2;W++)He(D,16775669,W*.42*v,.026,-.048,.34*v,.155+.038*Nm(W*3),.501);N&&ni(D,16622631,0,.471,-.272,.155),f.push({el:D,x:k})}function A(N){m=Rr(h(N),-c*.43,c*.43)}function P(N){T=!0,a(""),A(N),b||(b=6.92)}function F(N,D){for(let k=0;k<f.length;k++){let W=f[k];W.el.position.set(W.x+(k>_&&n>2?.24*qa(D*1.67+k*2):0),x+k*g-w,0),W.el.visible=k*g-w<u+.2&&k*g-w>-l*.25,k&&(W.el.children.at(-1).visible=k>_)}if(T&&I<=0){p+=(m-p)*(1-Hs(-N*10)),p+=i.tilt*N*2.24;let k=M;b-=N*14.6,M+=N*b;let W=(_+1)*g;b<0&&k>=W&&M<=W&&Lo(p-f[_+1].el.position.x)<v+.19?(_++,M=W,s.play("pop",.21),i.joy=.84,y(),b=6.92,_===d&&(r(!0,"\u043C\u044B \u0432\u044B\u0448\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\u0432!"),T=!1,b=0)):M<g*_-.62&&(--R===0?(r(!1,"\u043E\u0431\u043B\u0430\u0447\u043A\u043E \u0443\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0443\u043B\u043E. \u0414\u0430\u0432\u0430\u0439 \u0435\u0449\u0451!"),T=!1):(s.play("soft",.22),I=.36,T=!1,a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u044B\u0436\u043A\u0430"),p=m=f[_].x,M=g*_,b=0),y())}I-=N,w+=(g*_-w)*(1-Hs(-5*N)),Object.assign(t,{x:p,y:x+M-w+.164,size:.283,hop:Rr(Lo(b)*.127,0,1),yaw:(m-p)*.21,roll:Rr((p-m)*.13,-.25,.25)})}return{step:F,down:P,move:A}}var qa,Nm,Lo,Hs,Hi,Cr,nw,tu,H1,Rr,oi,Fm=un(()=>{ef();eu();({sin:qa,cos:Nm,abs:Lo,exp:Hs,min:Hi,max:Cr,PI:nw,random:tu,floor:H1}=Math),Rr=(i,e,t)=>Hi(t,Cr(e,i)),oi=(i,e,t,n,s,r,o,a,c=.05)=>Dn(i,new Ao(r,o,a,2,c),e,t,n,s)});function Om(i,{photo:e,scene:t,metrics:n,wardrobe:s,o:r,icon:o,sound:a,won:c,care:l,play:u,say:h,close:d}){let f=Za("#stage"),g,x,p,m,M,b,_,w,T,R,I,y,v,A,P,F=!1,N=!1,D;function k(){p=f.clientWidth,m=f.clientHeight,M=Math.min(p,m*.59)}function W(J,he=""){let ae=document.createElement("div");return ae.className=J,ae.innerHTML=he,R.append(ae),ae}function V(J,he,ae,_e=0){J.style.transform="translate3d("+he+"px,"+ae+"px,0) translate(-50%,-50%) rotate("+_e+"deg)"}function ie(J,he,ae=10){let _e=W("spark",o(ae));_e.style.left=J+"px",_e.style.top=he+"px",_e.animate([{scale:.6,opacity:0},{scale:1.1,opacity:1,offset:.2},{translate:(Math.random()-.5)*51+"px -86px",scale:.6,opacity:0}],{duration:790}).onfinish=()=>_e.remove()}function le(){g?.dispose?.(),g=null,s?.(r.outfit),I=null,f.hidden=!0,f.replaceChildren(),w=i.mode="",i.focus=!1,i.pose=0,i.stroke=0,i.px=.5,i.py=.5,d()}function pe(J,he){if(N)return;N=!0,i.pose=0,i.focus=!1;let ae=J?c(w):0;J&&(i.joy=1,Vs[w]||u("wave")),R.innerHTML="";let _e=W("result cream",o(J?14:13)+"<h2>"+(J?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+b+" \u043F\u0440\u043E\u0439\u0434\u0435\u043D!":"\u0415\u0449\u0451 \u043F\u043E\u043F\u044B\u0442\u043A\u0430?")+"</h2><p>\u041B\u0438\u0437\u0430, "+he+"</p>"+(J?"<strong>+"+ae+' <i class="coin"></i> \xB7 +15 \u043E\u043F\u044B\u0442\u0430</strong>':"")+'<button class="ok">'+(J?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+(b+1):"\u0415\u0449\u0451 \u0440\u0430\u0437")+'</button><button class="back">\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C</button>');_e.querySelector(".ok").onclick=()=>Te(w),_e.querySelector(".back").onclick=le}function Te(J){if(g?.dispose?.(),g=null,i.toolX=.72,i.toolY=.511,i.stroke=i.phase=i.soap=0,i.px=.5,i.py=.48,i.dirX=i.dirY=0,F=!1,N=!1,_=0,D=0,x=[!0,"\u0432\u043E\u0442 \u044D\u0442\u043E \u043F\u0430\u043C\u044F\u0442\u044C!"],w=i.mode=J,b=r.scores[J]||0,y=v=A=P=null,I=null,i.focus=!1,i.pose=0,f.hidden=!1,f.innerHTML='<div class="field"></div><div class="hud cream"><b>'+q1[J]+(b?" \xB7 "+b:"")+'</b><span></span></div><button class="cream circle stop" aria-label="\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C"><svg><use href="#close"/></svg></button>',f.dataset.mode=J,f.className=Vs[J]?"board":b&&J!=="memory"?"travel":"",R=Za(".field"),T=Za(".hud span"),k(),Za(".stop").onclick=le,J==="memory"){Ce();return}if(!b){if(J!=="toilet"&&e){let _e=document.createElement("button");_e.className="cream circle actionPhoto",_e.setAttribute("aria-label","\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0444\u043E\u0442\u043E"),_e.innerHTML='<svg><use href="#camera"/></svg>',_e.onclick=e,f.append(_e)}tt();return}let he=W("gameTip");he.hidden=!0;let ae={s:i,scene:t,metrics:n,width:p,height:Vs[J]&&R.clientHeight||m,field:R,level:b,sound:a,text:_e=>T.textContent=_e,tip:_e=>{he.textContent=_e,he.hidden=!_e},finish:(_e,ze,L=.64)=>{D||(D=_+L,x=[_e,ze])}};g=Vs[J]?Lm(J,ae):Um(J,ae),v=g.down,y=g.move,A=g.up,P=_e=>g.step(_e,_)}function Fe(J){let he=(Vs[w]?R:f).getBoundingClientRect(),ae=Ya(J.clientX-he.left,0,p),_e=Ya(J.clientY-he.top,0,m);return{x:ae,y:_e,t:J.timeStamp*.001}}f.onpointerdown=J=>{J.target.closest("button")||N||D||I!=null||J.button!==0||(I=J.pointerId,f.setPointerCapture(I),v?.(Fe(J)))},f.onpointermove=J=>{I===J.pointerId&&!N&&!D&&y?.(Fe(J))},f.onpointerup=f.onpointercancel=f.onlostpointercapture=J=>{I===J.pointerId&&(I=null,!N&&!D&&(J.type==="pointercancel"?g?.cancel?.():A?.(Fe(J))))};function tt(){let J=0,he,ae=0,_e=0,ze=!1;if(w==="toilet"){W("curtain left"),W("curtain right"),W("privacy",o("pot")+"<b>\u041B\u0438\u0437\u0430, \u044F \u0441\u0430\u043C!</b>"),T.textContent="\u0417\u0430\u043A\u0440\u043E\u0435\u043C \u0448\u0442\u043E\u0440\u043A\u0443",P=()=>{_>2.55&&!D&&(R.classList.add("opening"),a.play("splash",.21),D=_+.91)};return}let L=w==="bath",ne=w==="tickle",se=new Set;L&&(s?.([0,0,0]),a.play("splash",.32));let re=ne?W("groomTool",o(7)):null;re&&V(re,p*.68,m*.58,-17);let ee=W("progress","<i></i>").firstChild;T.textContent=ne?"\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0451\u0440\u044B\u0448\u043A\u043E\u043C \u043F\u043E \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0443":L?"\u0423\u0441\u0430\u0436\u0438\u0432\u0430\u0435\u043C\u0441\u044F \u0432 \u0432\u043E\u0434\u0443\u2026":"\u0420\u0430\u0441\u0447\u0435\u0448\u0438 \u043C\u0430\u043A\u0443\u0448\u043A\u0443, \u0449\u0451\u043A\u0438 \u0438 \u0436\u0438\u0432\u043E\u0442",L&&W("bathSteps","<b>1 \xB7 \u041F\u0435\u043D\u0430</b><b>2 \xB7 \u0414\u0443\u0448</b>"),P=K=>{L&&_>.94&&!i.phase&&(i.phase=1,T.textContent="\u041D\u0430\u043C\u044B\u043B\u044C \u0433\u043E\u043B\u043E\u0432\u0443, \u043F\u043B\u0435\u0447\u0438 \u0438 \u0436\u0438\u0432\u043E\u0442",R.classList.add("foam")),L&&_>.65&&_-K<=.65&&a.play("splash",.36),ze&&i.stroke>.16&&(_e+=K)};function oe(K){if(D||L&&!i.phase)return;re&&V(re,K.x+M*.048,K.y+M*.035,-14+Math.sin(_*9)*9);let de=K.x-he.x,Ke=K.y-he.y,Oe=Math.min(Math.hypot(de,Ke),p*.065);he=K,i.toolX=K.x/p,i.toolY=K.y/m;let{unit:E,ground:S}=n(),G=(K.x-p/2)/E,U=(S-K.y)/E;if(!(ne?Math.hypot(G/.81,(U-1.108)/.59)<1:Math.hypot(G/1.1,(U-2.67)/1.18)<1||U>.39&&U<1.97&&Math.abs(G)<1.54)||Oe<.37)return;i.stroke=1,i.px=K.x/p,i.py=K.y/m,i.dirX=Ya(de/Oe,-1,1),i.dirY=Ya(-Ke/Oe,-1,1),se.add(U>2.38?"head":"body"),J=Ya(J+Oe/M/(ne?2.45:L?i.phase===1?8.75:6.2:4.5));let H=Math.min(J,_e/(ne?1.05:L?i.phase===1?5.5:3.75:2.42),!ne&&se.size===1?.91:1);L&&(i.soap=i.phase===1?H:1-H),ee.style.width=H*100+"%",ne?(i.joy=1,a.play("laugh",.39)):L||a.play("groom",.48,.84),_-ae>.137&&(ae=_,ie(K.x,K.y,L?"soap":ne?"heart":10),L&&a.play(i.phase===1?"pop":"splash",i.phase===1?.11:.18)),H>=.9&&se.size<2&&!ne&&(T.textContent=se.has("head")?"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0443":"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u043C\u0430\u043A\u0443\u0448\u043A\u0435"),H>=1&&(L&&i.phase===1?(i.phase=2,J=_e=0,se.clear(),R.classList.add("rinsing"),ee.style.width="0%",T.textContent="\u0421\u043C\u043E\u0439 \u043F\u0435\u043D\u0443 \u0434\u0443\u0448\u0435\u043C \u0441 \u0433\u043E\u043B\u043E\u0432\u044B \u0438 \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0430",a.play("splash",.29)):(D=_+(L?1.1:.59),T.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!",i.joy=1))}v=K=>{he=K,ze=!0,oe(K)},y=oe,A=()=>ze=!1}function Ce(){let J=Math.min(11,b+2),he=Array.from({length:J},()=>Math.floor(Math.random()*4)),ae=W("keys"),_e=[],ze=Math.max(.56,1-b*.033),L=!1,ne=0,se=-1,re=0;for(let oe=0;oe<4;oe++){let K=document.createElement("button");K.innerHTML=o(13,oe*87)+"<b>"+(oe+1)+"</b>",ae.append(K),_e.push(K),K.onclick=()=>{if(!(!L||N||D)){if(ee(oe),re=_+.33,he[ne]!==oe){pe(!1,"\u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437! \u0412\u0435\u0440\u043D\u044B\u0445 \u043B\u0430\u043F\u043E\u043A \u0443 \u043D\u0430\u0441 "+ne+" \u0438\u0437 "+J+".");return}ne++,i.joy=.75,T.textContent="\u0412\u0435\u0440\u043D\u043E \xB7 "+ne+" \u0438\u0437 "+J,ne>=J&&(D=_+.61)}}}function ee(oe){se=oe,i.pose=oe+1,_e.forEach((K,de)=>K.classList.toggle("lit",oe===de)),oe>=0&&(a.play("bounce",.15,1.24),_e[oe].animate([{scale:1},{scale:1.18},{scale:1.1}],{duration:240}))}T.textContent="\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \xB7 "+J+" "+(J<5?"\u043A\u0430\u0441\u0430\u043D\u0438\u044F":"\u043A\u0430\u0441\u0430\u043D\u0438\u0439"),P=()=>{if(L){_>re&&se!==-1&&ee(-1);return}let oe=(_-.95)/ze,K=Math.floor(oe);if(K>=J){L=!0,ee(-1),T.textContent="\u041B\u0438\u0437\u0430, \u0442\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u044F \u043E\u0447\u0435\u0440\u0435\u0434\u044C!";return}let de=oe>=0&&oe-K<.68?he[K]:-1;de!==se&&ee(de)}}function j(){!w||N||(F=!0,I=null,g?.cancel?.())}function te(J){if(!(!w||N||!Za("#scrim").hidden)){if(F&&(F=!1,w==="memory")){Te(w);return}if(f.clientWidth!==p||f.clientHeight!==m){Te(w);return}if(_+=J,(!D||Vs[w]||!b)&&P?.(J),D&&_>=D)if(b)pe(...x);else{let he=w;le(),l(he)}}}return window.addEventListener("keydown",J=>{J.key==="Escape"&&w&&le()}),{start:Te,step:te,pause:j}}var Ya,Za,nu,q1,Bm=un(()=>{Dm();Fm();Ya=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Za=i=>document.querySelector(i),nu={bubbles:"\u041F\u0443\u0437\u044B\u0440\u044C\u043A\u0438",skate:"\u0421\u043A\u0435\u0439\u0442-\u043F\u0430\u0440\u043A",merge:"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B",tower:"\u0422\u043E\u0440\u0442 \u0434\u043E \u043D\u0435\u0431\u0430",clouds:"\u041E\u0431\u043B\u0430\u0447\u043A\u0430",link:"\u0426\u0435\u043F\u043E\u0447\u043A\u0438",bricks:"\u0420\u0438\u043A\u043E\u0448\u0435\u0442",memory:"\u041F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430 \u043C\u043D\u043E\u0439"},q1={...nu,bath:"\u041A\u0443\u043F\u0430\u043D\u0438\u0435",brush:"\u0420\u0430\u0441\u0447\u0451\u0441\u043A\u0430",tickle:"\u0429\u0435\u043A\u043E\u0442\u043A\u0430",toilet:"\u041C\u0438\u043D\u0443\u0442\u043E\u0447\u043A\u0443\u2026"}});function km(i,e,t,n,s,r,o){let a=0,c="",l,u,h,d,f,g,x;function p(_){c=_,i.dataset.phase=_,i.classList.toggle("recording",!!_),i.setAttribute("aria-label",_==="in"?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":_?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C":"\u041F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C")}function m(){clearTimeout(g),cancelAnimationFrame(x),h&&(h.onaudioprocess=null),h?.disconnect(),d?.disconnect(),u?.disconnect(),l?.getTracks().forEach(_=>_.stop()),l=h=u=d=null}function M(){c&&(a++,m(),f&&(f.onended=null,f.stop(),f.disconnect(),f=null),e.voice=0,p(""),s.mute(!1),n())}let b;return i.onclick=async()=>{if(c==="in")return b();if(c)return M();if(r(),!o.sound||!o.volume)return t("\u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445, \u0438 \u044F \u043F\u043E\u0432\u0442\u043E\u0440\u044E \u0437\u0430 \u0442\u043E\u0431\u043E\u0439!");let _=s.unlock();if(!_||!navigator.mediaDevices?.getUserMedia||!isSecureContext)return t("\u0434\u043B\u044F \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0430 \u043D\u0443\u0436\u0435\u043D HTTPS \u0438\u043B\u0438 localhost.",5e3);let w=++a;s.mute(!0),p("asking"),t("\u0440\u0430\u0437\u0440\u0435\u0448\u0438 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D. \u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",12e3);try{let T=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(w!==a){T.getTracks().forEach(P=>P.stop());return}if(l=T,await _.resume(),w!==a)return;u=_.createMediaStreamSource(l),h=_.createScriptProcessor(2048,1,1),d=_.createGain(),d.gain.value=0,u.connect(h),h.connect(d),d.connect(_.destination);let R=[],I=[],y=_.sampleRate,v=-1,A=-1;p("in"),t("\u0433\u043E\u0432\u043E\u0440\u0438, \u044F \u0441\u043B\u0443\u0448\u0430\u044E!",6900),b=()=>{if(w!==a||c!=="in")return;if(m(),v<0){M(),t("\u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0440\u0430\u0441\u0441\u043B\u044B\u0448\u0430\u043B. \u0415\u0449\u0451 \u0440\u0430\u0437?");return}let P=Math.max(0,v-4),F=Math.min(R.length,A+6),N=_.createBuffer(1,(F-P)*2048,y);for(let V=P;V<F;V++)N.copyToChannel(R[V],0,(V-P)*2048);f=_.createBufferSource(),f.buffer=N,f.playbackRate.value=1.39;let D=_.createGain();D.gain.value=Math.min(3,.139/Math.max(...I))*o.volume/100,f.connect(D),D.connect(_.destination),p("out"),n(),f.onended=()=>{a===w&&(f=null,M(),t("\u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0442\u0435\u0431\u044F?"))},f.start();let k=_.currentTime;function W(){if(w!==a)return;let V=I[P+Math.floor((_.currentTime-k)*y*1.39/2048)]||0;e.voice+=.6*(Math.min(1,V*18)-e.voice),x=requestAnimationFrame(W)}W()},h.onaudioprocess=P=>{if(w!==a||c!=="in")return;let F=P.inputBuffer.getChannelData(0).slice(),N=0;for(let k of F)N+=k*k;let D=Math.sqrt(N/F.length);I.push(D),R.push(F),D>.009&&(A=R.length-1,v<0&&(v=A)),(A>=0&&R.length-A>y*.83/2048||R.length>y*6/2048)&&b()},g=setTimeout(b,6700)}catch{w===a&&(M(),t("\u043D\u0435 \u0441\u043B\u044B\u0448\u0443 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443.",4700))}},{cancel:M,get busy(){return!!c}}}var zm=un(()=>{});function xs(i,e=0){return typeof i=="string"?'<i class="toy '+i+'"></i>':'<i class="ico" style="background-position:'+i%4*100/3+"% "+Math.floor(i/4)*100/3+"%;filter:hue-rotate("+e+'deg)"></i>'}function Ir(i,e,t,n="",s=0,r=!1){return'<button data-act="'+i+'" class="card" aria-pressed="'+r+'">'+xs(t,s)+"<span>"+e+"</span>"+n+"</button>"}function uf(i,e=i.length){return'<div class="cards" style="--n:'+e+'">'+i.join("")+"</div>"}function Hm(i){let e=Date.now();i.nameUpdate4||((!i.name||/^(стас|момо)$/i.test(i.name.trim()))&&(i.name="\u041C\u0430\u043A\u0430\u043A\u0430"),i.nameUpdate4=!0);for(let[t,n]of Object.entries({born:e,last:e,coins:40,volume:75,xp:0,bond:0,needs:{food:77,clean:80,joy:83,energy:85,wc:91},outfit:[0,0,0],owned:[],scores:{ball:1,catch:1,memory:1},wins:0,sleeping:!1}))i[t]??=n;for(let t of Object.keys(nu))i.scores[t]??=1;i.defaults5||(i.tilt=!0,i.sound=!0,i.volume===0&&(i.volume=75),i.defaults5=!0),ru[i.theme]||(i.theme="loft")}function Gm(i,e){let{app:t,store:n,play:s,panel:r,close:o,selectTheme:a,sound:c,wardrobe:l}=e,u=Wt("#talk"),h=Wt("#menu"),d=Wt("#items"),f=Wt("#mic"),g=Wt("#dream"),x={mode:"",stroke:0,px:.5,py:.5,joy:0,tilt:0,voice:0,pose:0,focus:!1,lean:0,food:0,tired:0,affection:0},p,m="",M=0,b=-1,_=0,w=0,T={},R=-1,I=()=>1+Math.floor((Math.sqrt(1+i.xp/10)-1)*.5),y=U=>40*U*(U-1),v=()=>Math.max(1,Ka(Date.now())-Ka(i.born)+1),A=()=>Math.min(1,(I()-1)*.07+(v()-1)*.032),P=()=>!!x.mode||!Wt("#scrim").hidden||i.sleeping||!!ee.busy,F=()=>Object.keys(iu).sort((U,X)=>i.needs[U]-i.needs[X])[0],N=()=>i.sleeping?"\u0421\u043B\u0430\u0434\u043A\u043E \u0441\u043F\u043B\u044E":i.needs[F()]<24?"\u0425\u043E\u0447\u0443 \u0437\u0430\u0431\u043E\u0442\u044B":i.bond>60&&i.needs.joy>70?"\u0421\u0447\u0430\u0441\u0442\u044C\u0435!":i.needs.joy>70?"\u0420\u0430\u0434\u0443\u044E\u0441\u044C":"\u0412\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E";function D(U,X=3550){U&&(_=Date.now(),clearTimeout(p),u.textContent="\u041B\u0438\u0437\u0430, "+U,u.hidden=!1,t.classList.add("speaking"),matchMedia("(prefers-reduced-motion:reduce)").matches||u.animate([{opacity:0,transform:"translateY(7px) scale(.94)"},{opacity:1,transform:"none"}],{duration:225}),p=setTimeout(k,X))}function k(){u.hidden=!0,t.classList.remove("speaking"),clearTimeout(p)}u.onclick=k;function W(){if(!document.hidden&&!P()&&Date.now()-_>17e3&&!t.classList.contains("lifting")){let U=F();D(i.needs[U]<38?iu[U][1]:cf(["\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u0431\u0435 \u043A\u0443\u0432\u044B\u0440\u043E\u043A?","\u0430 \u0442\u044B \u0443\u043C\u0435\u0435\u0448\u044C \u0449\u0435\u043A\u043E\u0442\u0430\u0442\u044C\u0441\u044F?","\u0441\u044B\u0433\u0440\u0430\u0435\u043C \u0432 \u0448\u0430\u0440\u0438\u043A\u0438?","\u043F\u043E\u0433\u043B\u0430\u0434\u044C \u043C\u0435\u043D\u044F \u0437\u0430 \u0443\u0448\u043A\u043E\u043C!","\u043F\u043E\u0439\u0434\u0451\u043C \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B?","\u043A\u0430\u043A \u0445\u043E\u0440\u043E\u0448\u043E, \u0447\u0442\u043E \u0442\u044B \u0437\u0434\u0435\u0441\u044C!","\u0434\u0430\u0432\u0430\u0439 \u043F\u0440\u0438\u043C\u0435\u0440\u0438\u043C \u0447\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C?","\u0445\u043E\u0447\u0435\u0448\u044C, \u043F\u043E\u0432\u0442\u043E\u0440\u044E \u0437\u0430 \u0442\u043E\u0431\u043E\u0439?",...i.bond>25?["\u043B\u044E\u0431\u043B\u044E \u043D\u0430\u0448\u0438 \u043E\u0431\u043D\u0438\u043C\u0430\u0448\u043A\u0438!","\u0442\u044B \u043C\u043E\u0439 \u043B\u0443\u0447\u0448\u0438\u0439 \u0434\u0440\u0443\u0433!"]:[]]))}setTimeout(W,27e3+Math.random()*19e3)}function V(){Wt("#cash").textContent=i.coins,Wt("#lvl").textContent="\u0423\u0440. "+I(),Wt("#friend").title="\u0414\u0435\u043D\u044C "+v()+" \xB7 "+N(),Wt("#room span").textContent=ru[i.theme],Wt("#sleep span").textContent=i.sleeping?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0421\u043E\u043D";for(let[U,X]of Object.entries({feed:i.needs.food,care:Math.min(i.needs.clean,i.needs.wc),sleep:i.needs.energy,games:i.needs.joy})){let H=Wt("#"+U),fe=Math.round(X);H.style.setProperty("--fill",fe+"%"),H.style.setProperty("--water",fe<28?"#ff6556":fe<55?"#ffbd38":"#6dd663"),H.querySelector("em").textContent=fe+"%",H.setAttribute("aria-label",H.querySelector("span").textContent+" \xB7 "+fe+"%")}n()}function ie(){let U=Date.now(),X=Math.min(100,Math.max(0,(U-i.last)/36e5));i.last=U;let H=i.needs;for(let[fe,ue]of Object.entries({food:-6.7,joy:-4.7,clean:-3.4,wc:-5.2,energy:-5.9}))H[fe]=Un(H[fe]+X*(i.sleeping?fe==="energy"?360:ue*.22:ue));i.today!==Ka(U)&&(i.today=Ka(U),i.tasks=[],i.claimed=!1),i.bond=Un(i.bond-X*.18),V()}function le(U,X,H=0){let fe=Date.now();if(Ka(fe)!==i.today&&ie(),!H&&T[U]&&fe-T[U]<(U==="pet"?18e3:1e4))return;T[U]=fe;let ue=I();i.xp+=X,i.bond=Un(i.bond+X*.24),i.coins+=H,H&&c.play("coin",.22),I()>ue&&(i.coins+=15,setTimeout(()=>{P()||D("\u0443 \u043D\u0430\u0441 \u0443\u0436\u0435 "+I()+"-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C! +15 \u043C\u043E\u043D\u0435\u0442")},2e3)),i.tasks.includes(U)||i.tasks.push(U),V()}function pe(U){let X=i.needs;U==="pet"&&(X.joy=Un(X.joy+1),le(U,2),Date.now()-w>14e3&&Date.now()-_>4800&&!P()&&(D(cf(["\u043E\u0439, \u0449\u0435\u043A\u043E\u0442\u043D\u043E!","\u0437\u0430 \u0443\u0448\u043A\u043E\u043C \u0442\u043E\u0436\u0435!","\u043E\u0431\u043D\u0438\u043C\u0438 \u043C\u0435\u043D\u044F!","\u043A\u0430\u043A\u0438\u0435 \u0443 \u0442\u0435\u0431\u044F \u0442\u0451\u043F\u043B\u044B\u0435 \u0440\u0443\u043A\u0438!"])),w=Date.now())),U==="feed"&&(i.coins=Math.max(0,i.coins-lf[x.food][2]),X.food=Un(X.food+[24,26,20,16][x.food]),X.wc=Un(X.wc-9),X.joy=Un(X.joy+4+x.food*2),le(U,8),D(["\u043E\u0431\u043E\u0436\u0430\u044E \u0431\u0430\u043D\u0430\u043D\u044B!","\u043A\u0430\u043A \u0445\u0440\u0443\u0441\u0442\u0438\u0442!","\u0441\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043B\u0443\u0431\u043D\u0438\u0447\u043A\u0430!","\u0435\u0449\u0451 \u043A\u0440\u043E\u0448\u043A\u0430 \u043D\u0430 \u043D\u043E\u0441\u0443!"][x.food])),(U==="hug"||U==="flip")&&(X.joy=Un(X.joy+11),le(U,6),D(U==="hug"?cf(["\u043E\u0431\u043D\u0438\u043C\u0430\u044E \u043A\u0440\u0435\u043F\u043A\u043E-\u043A\u0440\u0435\u043F\u043A\u043E!","\u0441 \u0442\u043E\u0431\u043E\u0439 \u0442\u0430\u043A \u0443\u044E\u0442\u043D\u043E!","\u0442\u044B \u043C\u043E\u0451 \u0441\u043E\u043B\u043D\u044B\u0448\u043A\u043E!"]):"\u0434\u0430\u0432\u0430\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437!")),(U==="brush"||U==="bath"||U==="tickle"||U==="toilet")&&(U==="bath"&&(X.clean=100),U==="toilet"&&(X.wc=100),U==="brush"&&(X.clean=Un(X.clean+22)),X.joy=Un(X.joy+(U==="tickle"?22:9)),le(U,10),D({bath:"\u043F\u0430\u0445\u043D\u0443 \u043C\u044B\u043B\u044C\u043D\u044B\u043C\u0438 \u043F\u0443\u0437\u044B\u0440\u044F\u043C\u0438!",brush:"\u043A\u0430\u043A\u0430\u044F \u043C\u044F\u0433\u043A\u0430\u044F \u0448\u0451\u0440\u0441\u0442\u043A\u0430!",tickle:"\u0445\u0430-\u0445\u0430, \u0441\u0434\u0430\u044E\u0441\u044C!",toilet:"\u0441\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0437\u0430\u0431\u043E\u0442\u0443!"}[U])),V()}function Te(U){ie(),i.sleeping=U,U?(i.beforeBed=i.theme,i.sleepStart=Date.now(),a("bedroom"),D("\u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438!",2400)):(Date.now()-i.sleepStart>15e3&&le("nap",8),i.beforeBed&&ru[i.beforeBed]&&a(i.beforeBed),g.hidden=!0,D("\u044F \u0443\u0436\u0435 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u044E\u0441\u044C!",2100)),V()}function Fe(){if(!i.sleeping||Date.now()-i.sleepStart<3100||document.hidden||!Wt("#scrim").hidden){g.hidden=!0;return}let U=Math.floor((Date.now()-i.sleepStart-3100)/4800)%6;(U!==R||g.hidden)&&(R=U,g.innerHTML=xs(["banana",2,5,"heart",8,6][U]),g.hidden=!1)}function tt(U){i.sleeping&&e.wake(),i.theme!==U&&a(U),V()}function Ce(U){let X=i.needs;X.joy=Un(X.joy+18),X.energy=Un(X.energy-4),X.clean=Un(X.clean-3);let H=6+Math.min(i.scores[U],12);return i.scores[U]++,i.wins++,le("game",15,H),H}function j(){ee.cancel(),k(),x.mode!=="bath"&&l(i.outfit),t.classList.remove("fitting")}function te(){x.mode!=="bath"&&l(i.outfit),t.classList.remove("fitting"),m=""}function J(U){x.mode||(i.sleeping&&U!=="friend"&&e.wake(),j(),ie(),m=U,b=-1,(U==="shop"||U==="style")&&(M=0),ze(),r("menu"))}let he={feed:"\u0427\u0435\u043C \u0443\u0433\u043E\u0441\u0442\u0438\u0442\u044C?",care:"\u0417\u0430\u0431\u043E\u0442\u0430",style:"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431",games:"\u0418\u0433\u0440\u043E\u0442\u0435\u043A\u0430",room:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u043D",friend:"\u041D\u0430\u0448\u0430 \u0434\u0440\u0443\u0436\u0431\u0430",shop:"\u041C\u0430\u0433\u0430\u0437\u0438\u043D"},ae=()=>'<div class="tabs">'+["\u0428\u0430\u043F\u043A\u0438","\u041E\u0447\u043A\u0438","\u041E\u0434\u0435\u0436\u0434\u0430"].map((U,X)=>'<button data-act="tab'+X+'" aria-pressed="'+(X===M)+'">'+U+"</button>").join("")+"</div>",_e=()=>'<small class="balance"><i class="coin"></i>'+i.coins+"</small>";function ze(){let U=m;h.dataset.page=U,h.querySelector("h2").innerHTML=he[U]+(["style","shop","feed"].includes(U)?_e():"");let X="";if(U==="room")X='<div class="roomlist">'+Object.entries(ru).map(([H,fe])=>'<button data-act="@'+H+'" aria-pressed="'+(i.theme===H)+'"><img src="'+H+'.png" alt="">'+fe+"</button>").join("")+"</div>";else if(U==="feed")X=uf(lf.map(([H,fe,ue],Ae)=>Ir("food"+Ae,H,fe,ue?Vm(ue):"<small>\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E</small>")))+L("food","\u0421\u044B\u0442\u043E\u0441\u0442\u044C",i.needs.food);else if(U==="care")X=uf([Ir("brush","\u0420\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C",0),Ir("tickle","\u0429\u0435\u043A\u043E\u0442\u0430\u0442\u044C",7),Ir("bath","\u0418\u0441\u043A\u0443\u043F\u0430\u0442\u044C","suds"),Ir("toilet","\u0413\u043E\u0440\u0448\u043E\u043A","pot")],2);else if(U==="style"||U==="shop"){t.classList.add("fitting");let H=b>=0?b:i.outfit[M]-1;if(X=ae()+uf([Ir("remove","\u0421\u043D\u044F\u0442\u044C","off","",0,H<0),...su[M].map(([fe,ue,Ae],Le)=>{let me=l.preview?.(M,Le);return Ir("try"+Le,fe,ue,ne(Le)?"":Vm(Ae),0,Le===H).replace(xs(ue),me?'<img class="garment" src="'+me+'" alt="">':xs(ue))})],4),b>=0){let fe=su[M][b][2];X+='<button class="ok" data-act="buy">'+(i.coins>=fe?"\u041A\u0443\u043F\u0438\u0442\u044C \xB7 "+fe+" \u2605":"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442 \xB7 \u0412 \u0438\u0433\u0440\u044B")+"</button>"}}else if(U==="games")X='<div class="arcadeMenu">'+Object.entries(nu).map(([H,fe],ue)=>'<button class="tile '+H+'" data-act="'+H+'"><div class="mini">'+(H==="memory"?xs(13):H==="skate"?xs(10):H==="clouds"?xs(11):"<i></i><i></i><i></i><i></i><i></i><i></i>")+"</div><b>"+fe+"</b><small>"+Y1[H]+"</small><em>\u0423\u0440. "+i.scores[H]+"</em></button>").join("")+"</div>";else if(U==="friend"){let H=I(),fe=[["feed","\u041F\u043E\u043A\u043E\u0440\u043C\u0438\u0442\u044C"],["brush","\u0420\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C"],["game","\u0412\u044B\u0438\u0433\u0440\u0430\u0442\u044C \u0440\u0430\u0443\u043D\u0434"]],ue=fe.every(([Ae])=>i.tasks.includes(Ae));X='<div class="summary">'+xs(14)+"<div>\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u041B\u0438\u0437\u043E\u0439 \xB7 \u0414\u0435\u043D\u044C "+v()+"<small>"+N()+" \xB7 \u041F\u043E\u0431\u0435\u0434 "+i.wins+"</small></div></div>"+L("size","\u0420\u043E\u0441\u0442",24+76*A(),A()>=1?"\u0412\u044B\u0440\u043E\u0441":A()>.45?"\u041F\u043E\u0434\u0440\u043E\u0441\u0442\u043E\u043A":"\u041C\u0430\u043B\u044B\u0448")+L("xp","\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+H,100*(i.xp-y(H))/(y(H+1)-y(H)),i.xp-y(H)+" / "+(y(H+1)-y(H)))+Object.entries(iu).map(([Ae,[Le]])=>L(Ae,Le,i.needs[Ae])).join("")+L("bond","\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0441\u0442\u044C",i.bond)+'<h3>\u041D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F</h3><div class="daily">'+fe.map(([Ae,Le])=>'<button data-act="goal'+Ae+'" class="'+(i.tasks.includes(Ae)?"done":"")+'">'+(i.tasks.includes(Ae)?"\u2713 ":"")+Le+"</button>").join("")+'</div><button data-act="claim" class="ok" '+(!ue||i.claimed?"disabled":"")+">"+(i.claimed?"\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430":ue?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C 20 \u043C\u043E\u043D\u0435\u0442":"\u0417\u0430 \u0442\u0440\u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \xB7 20 \u043C\u043E\u043D\u0435\u0442")+"</button>"}d.innerHTML=X}function L(U,X,H,fe=Math.round(H)+"%"){return'<div class="meter '+U+'"><span>'+X+'</span><div><i style="width:'+H+'%"></i></div><small>'+fe+"</small></div>"}function ne(U){return!su[M][U][2]||i.owned.includes(M+":"+U)}let se=Om(x,{photo:e.photo,scene:e.scene,metrics:e.metrics,wardrobe:l,icon:xs,play:s,sound:c,won:Ce,care:pe,o:i,say:D,close:()=>{t.classList.remove("playing"),delete t.dataset.activity,V()}});function re(U){(U==="bath"||U==="toilet")&&tt("bath"),k(),t.classList.add("playing"),t.dataset.activity=U,se.start(U)}d.onclick=U=>{let X=U.target.closest("[data-act]")?.dataset.act;if(!X)return;let H=Number(X.at(-1));if(X.startsWith("@")){o(),tt(X.slice(1));return}if(X.startsWith("goal")){J({goalgame:"games",goalfeed:"feed",goalbrush:"care"}[X]);return}if(X==="claim"){if(i.claimed||!["feed","game","brush"].every(fe=>i.tasks.includes(fe)))return;i.claimed=!0,i.coins+=20,c.play("coin",.21),V(),ze();return}if(X.startsWith("food")){let fe=lf[H][2];if(i.coins<fe){o(),D("\u0434\u0430\u0432\u0430\u0439 \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u043C\u043E\u043D\u0435\u0442\u043A\u0438 \u0432 \u0438\u0433\u0440\u0430\u0445!");return}if(!s("feed")){o(),D("\u043E\u0434\u043D\u0443 \u0441\u0435\u043A\u0443\u043D\u0434\u043E\u0447\u043A\u0443, \u044F \u0435\u0449\u0451 \u0437\u0430\u043D\u044F\u0442!");return}x.food=H,o(),tt("kitchen");return}if(X.startsWith("tab")||X.startsWith("try")||X==="buy"||X==="remove"){if(X.startsWith("tab")&&(M=H,b=-1),X==="remove"&&(i.outfit[M]=0,b=-1),X.startsWith("try")&&(ne(H)?(i.outfit[M]=H+1,b=-1):b=H),X==="buy"&&b>=0){let ue=su[M][b][2];if(ue>i.coins){J("games");return}i.owned.push(M+":"+b),i.coins-=ue,c.play("coin",.19),i.outfit[M]=b+1,b=-1}let fe=i.outfit.slice();b>=0&&(fe[M]=b+1),l(fe),V(),ze();return}o(),X==="flip"?s("flip"):re(X)};for(let U of Object.keys(he))Wt("#"+U).onclick=()=>{U==="room"&&o(),J(U)};Wt("#flip").onclick=()=>{ee.cancel(),s("flip")},Wt("#home").onclick=()=>{if(ee.cancel(),i.theme==="loft"&&!i.sleeping){s("wave"),D("\u043C\u044B \u0434\u043E\u043C\u0430!");return}tt("loft"),D("\u0434\u043E\u043C\u0430 \u0442\u0430\u043A \u0443\u044E\u0442\u043D\u043E!")},Wt("#sleep").onclick=()=>{ee.cancel(),s("sleep")},Wt("#hug").onclick=()=>{ee.cancel(),s("hug")};let ee=km(f,x,D,k,c,e.wake,i),oe=Wt("#tilt"),K=Wt("#sensor"),de=!1,Ke,Oe=0;function E(U){if(!de||U.gamma==null)return;Oe++;let X=U.gamma;Math.abs(X)>90||(Ke===void 0&&(Ke=X),x.lean=Math.max(-1,Math.min(1,(X-Ke)/31)),K.textContent="")}function S(U){de=i.tilt=oe.checked=U,Ke=void 0,x.lean=0,U?(Oe=0,window.addEventListener("deviceorientation",E),setTimeout(()=>{de&&!Oe&&(K.textContent="\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E\u0442 \u0434\u0430\u0442\u0447\u0438\u043A\u0430 \u043D\u0430\u043A\u043B\u043E\u043D\u0430.")},3300)):window.removeEventListener("deviceorientation",E),n()}if(oe.onchange=async()=>{if(K.textContent="",!oe.checked)return S(!1);try{if(!window.DeviceOrientationEvent||!window.isSecureContext||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted")throw Error();S(!0)}catch{S(!1),K.textContent="\u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u043F\u043E HTTPS \u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E."}},oe.checked=!!i.tilt,i.tilt&&window.DeviceOrientationEvent&&window.isSecureContext)if(window.DeviceOrientationEvent.requestPermission){let U=()=>{!i.tilt||de||oe.onchange()};t.addEventListener("pointerup",U,{once:!0})}else S(!0);else i.tilt&&(K.textContent="\u041D\u0430\u043A\u043B\u043E\u043D \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0441 \u0434\u0430\u0442\u0447\u0438\u043A\u043E\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438 HTTPS.");Wt("#volume").value=i.volume,Wt("#volume").oninput=U=>{i.volume=+U.target.value,c.volume(),n()};function G(U){let X=Un((33-i.needs.energy)*3)*.01,H=Un(i.bond*.6+i.needs.joy*.4)*.01;x.tired+=(X-x.tired)*(1-Math.exp(-U*2)),x.affection+=(H-x.affection)*(1-Math.exp(-U*2)),x.tilt+=(x.lean-x.tilt)*(1-Math.exp(-U*6)),x.joy*=Math.exp(-U*2.5),x.stroke*=Math.exp(-U*6),se.step(U)}return ie(),l(i.outfit),setInterval(ie,3e4),setInterval(Fe,600),document.addEventListener("visibilitychange",()=>{ie(),document.hidden&&(ee.cancel(),se.pause())}),window.addEventListener("pagehide",()=>{ee.cancel(),ie()}),setTimeout(()=>{if(!P()){let U=F();D(i.needs[U]<27?iu[U][1]:i.bond>8?"\u043A\u0430\u043A \u044F \u0440\u0430\u0434 \u0442\u0435\u0431\u044F \u0432\u0438\u0434\u0435\u0442\u044C!":"\u043F\u0440\u0438\u0432\u0435\u0442! \u0414\u0430\u0432\u0430\u0439 \u043E\u0431\u043D\u0438\u043C\u0435\u043C\u0441\u044F?")}},i.tutorial>=3?1400:5300),setTimeout(W,24500),{state:x,step:G,care:pe,sleep:Te,active:P,beforeOpen:j,afterClose:te,growth:A}}var Wt,Un,cf,ru,iu,su,lf,Y1,Ka,Vm,Wm=un(()=>{Bm();zm();Wt=i=>document.querySelector(i),Un=i=>Math.min(100,Math.max(0,i)),cf=i=>i[Math.floor(Math.random()*i.length)],ru={loft:"\u0414\u043E\u043C\u0438\u043A",kitchen:"\u041A\u0443\u0445\u043D\u044F",bath:"\u0412\u0430\u043D\u043D\u0430\u044F",bedroom:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",forest:"\u0414\u0436\u0443\u043D\u0433\u043B\u0438",garden:"\u0421\u0430\u043A\u0443\u0440\u0430",winter:"\u0421\u0438\u044F\u043D\u0438\u0435"},iu={food:["\u0421\u044B\u0442\u043E\u0441\u0442\u044C","\u0443\u0433\u043E\u0441\u0442\u0438\u0448\u044C \u043C\u0435\u043D\u044F \u0447\u0435\u043C-\u043D\u0438\u0431\u0443\u0434\u044C?"],clean:["\u0427\u0438\u0441\u0442\u043E\u0442\u0430","\u043F\u0443\u0441\u0442\u0438\u043C \u0432 \u0432\u0430\u043D\u043D\u0435 \u043F\u0443\u0437\u044B\u0440\u0438?"],energy:["\u0411\u043E\u0434\u0440\u043E\u0441\u0442\u044C","\u0443\u0436\u0435 \u0437\u0435\u0432\u0430\u044E. \u0423\u043A\u0440\u043E\u0435\u0448\u044C \u043C\u0435\u043D\u044F?"],wc:["\u041A\u043E\u043C\u0444\u043E\u0440\u0442","\u043C\u043D\u0435 \u043F\u043E\u0440\u0430 \u043D\u0430 \u0433\u043E\u0440\u0448\u043E\u043A!"],joy:["\u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435","\u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u0438\u0433\u0440\u0430\u0435\u043C \u0432\u043C\u0435\u0441\u0442\u0435!"]},su=[[["\u041A\u0435\u043F\u043A\u0430",8,0],["\u041F\u043E\u043C\u043F\u043E\u043D",8,25],["\u041A\u043E\u0440\u043E\u043D\u0430",10,85],["\u041F\u0430\u043D\u0430\u043C\u0430",8,0],["\u0417\u0430\u0439\u043A\u0430",8,46],["\u0426\u0438\u043B\u0438\u043D\u0434\u0440",8,62],["\u041B\u044F\u0433\u0443\u0448\u043A\u0430",8,72]],[["\u041E\u043A\u0435\u0430\u043D",9,0],["\u0421\u0435\u0440\u0434\u0435\u0447\u043A\u0438",9,22],["\u0421\u043E\u043B\u043D\u0446\u0435",9,38],["\u0421\u043B\u0438\u0432\u0430",9,28],["\u0417\u0432\u0451\u0437\u0434\u044B",9,45],["\u0420\u0435\u0442\u0440\u043E",9,0],["\u0412\u0438\u0448\u043D\u044F",9,67]],[["\u041C\u044F\u0442\u0430",1,0],["\u041C\u0430\u043B\u0438\u043D\u0430",1,35],["\u041C\u043E\u0440\u0435",1,55],["\u041F\u0447\u0451\u043B\u043A\u0430",1,30],["\u041A\u043E\u0441\u043C\u043E\u0441",1,68],["\u0411\u0430\u043D\u0442\u0438\u043A",1,0],["\u0414\u0436\u0438\u043D\u0441\u044B",1,85]]],lf=[["\u0411\u0430\u043D\u0430\u043D","banana",0],["\u042F\u0431\u043B\u043E\u043A\u043E",4,2],["\u041A\u043B\u0443\u0431\u043D\u0438\u043A\u0430",5,3],["\u041F\u0435\u0447\u0435\u043D\u044C\u0435",6,5]],Y1={bubbles:"\u0426\u0435\u043B\u044C\u0441\u044F \u0438 \u043B\u043E\u043F\u0430\u0439",skate:"\u041B\u043E\u0432\u0438 \u0437\u0432\u0451\u0437\u0434\u044B",merge:"\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u0439 \u043F\u0430\u0440\u044B",tower:"\u0421\u043B\u043E\u0436\u0438 \u0434\u0435\u0441\u0435\u0440\u0442",clouds:"\u041F\u0440\u044B\u0433\u0430\u0439 \u0432\u044B\u0448\u0435",link:"\u0420\u0438\u0441\u0443\u0439 \u0446\u0435\u043F\u043E\u0447\u043A\u0438",bricks:"\u0420\u0430\u0437\u0431\u0435\u0439 \u043F\u043B\u0438\u0442\u043A\u0438",memory:"\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u043B\u0430\u043F\u043A\u0438"},Ka=i=>{let e=new Date(i);return Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5};Vm=i=>i?'<small><i class="coin"></i>'+i+"</small>":""});function Xm(i,e){let t=(e-2.441)/.492,n=i/.677/(1+.165*t),s=.016*Math.exp(-n*n*650),r=.044*Math.exp(-500*((Math.abs(n)-.704)**2+(t+.104)**2));return .878+.411*(Math.sqrt(Math.max(.001,1-n*n-t*t))-s-r-.036*t)}function qm(i,e){let t=new Ut,n=44,s=9;t.quaternion.copy(e.rot).invert(),t.position.copy(e.pos).multiplyScalar(-1).applyQuaternion(t.quaternion),i.add(t);function r(c){let l=new Ft,u=new gt(new Float32Array((n+1)*s*3),3),h=[];for(let f=0;f<n;f++)for(let g=0;g<s-1;g++){let x=f*s+g;h.push(x,x+1,x+s+1,x,x+s+1,x+s)}l.setAttribute("position",u),l.setIndex(h);let d=new Tt(l,new In({color:c,side:Kt}));return d.frustumCulled=!1,t.add(d),u}let o=r(4858135),a=r(14846845);return(c,l,u)=>{let h=.46+.018*c-.25*u;for(let d=0;d<=n;d++){let f=2*d/n-1,g=f*h,x=Math.sqrt(Math.max(0,1-f*f)),p=2.28+.123*f*f+.012*Math.sin((f+1)*Math.PI)+c*(.075*f*f-.016)-.129*u*f*f,m=p+(.014+.063*l*x+.04*u)*Math.min(1,x*4),M=p-(.015+(.108*l+.018*u)*x)*Math.min(1,x*4),b=M+.47*(m-M)*Math.max(0,1-f*f*1.99)*l;for(let _=0;_<s;_++){let w=_/(s-1),T=M+(m-M)*w,R=M+.014,I=R+(Math.max(R,b)-R)*w;o.setXYZ(s*d+_,g,T,Xm(g,T)+.009),a.setXYZ(s*d+_,g,I,Xm(g,I)+.013)}}o.needsUpdate=a.needsUpdate=!0}}var Ym=un(()=>{Bi()});function Zm(i,e){let t,n,s=!1,r={},o={},a={},c=(g,x)=>Array.from({length:x},(p,m)=>g+m),l={laugh:c("laugh",3),groom:c("groom",6),pop:c("pop",3),pat:c("touch",8),brush:c("comb",8),snug:c("comb",8),soft:c("fluff",6),splash:c("splash",3)};for(let g of["bounce","bite","chew","turn","coin"])l[g]=[g];let u=new Map([...new Set(Object.values(l).flat())].map(g=>[g,fetch("foley/"+g+".wav").then(x=>x.ok?x.arrayBuffer():null).catch(()=>null)]));function h(){n&&n.gain.setTargetAtTime((e.sound&&!s?e.volume:0)/100,t.currentTime,.026)}function d(){if(!t){let g=window.AudioContext||window.webkitAudioContext;if(!g)return;t=new g,n=t.createGain(),n.connect(t.destination),h();for(let[x,p]of u)r[x]=p.then(m=>m?t.decodeAudioData(m):null).catch(()=>null)}return t.state!=="running"&&t.resume().catch(()=>{}),t}i.addEventListener("pointerdown",d,!0),i.addEventListener("keydown",d,!0);async function f(g,x=.2,p=1){if(!t||!e.sound||document.hidden||s)return;let m=t.currentTime,M=l[g],b=g==="snug"?"brush":g;if(m<(o[b]??-1))return;o[b]=m+({pat:1+Math.random()*.5,brush:.62,soft:.72,splash:.42,bounce:.17,groom:.243,laugh:1.18,pop:.084}[b]||.25);let _=a[b];if(!_?.length){_=a[b]=M.slice();for(let y=_.length-1;y>0;y--){let v=Math.floor(Math.random()*(y+1));[_[y],_[v]]=[_[v],_[y]]}_.at(-1)===o[b+"#"]&&_.unshift(_.pop())}let w=o[b+"#"]=_.pop(),T=await r[w];if(!T||s||t.currentTime-m>.34)return;let R=t.createBufferSource(),I=t.createGain();R.buffer=T,R.playbackRate.value=p*(g==="laugh"?.83+Math.random()*.073:.88+Math.random()*.21),I.gain.value=x*(.71+.28*Math.random())*({pat:.51,soft:.47,brush:.72}[b]||1),R.connect(I),I.connect(n),R.start()}return{play:f,unlock:d,volume:h,mute(g){s=g,h()},toggle(){d(),h(),e.sound&&f("pat",.32)}}}var Km=un(()=>{});function Jm(i){let e=new Ut,t=new Ut,n=O;i.add(e),e.add(t);let s=p=>new _i({color:p,roughness:.61,side:Kt}),r=s(16759566),o=s(16771493),a=s(8800021);function c(p,m,M,b,_=1){let w=[],T=[];for(let A=0;A<=18;A++){let P=A/18,F=M(P),N=M(P+1e-4).sub(M(P-1e-4)).normalize(),D=N.clone().cross(new n(0,0,1)).normalize(),k=D.clone().cross(N);for(let W=0;W<24;W++){let V=W/24*Math.PI*2,ie=b(P)*(1+.021*Math.cos(5*V));if(w.push(...F.clone().addScaledVector(D,ie*Math.cos(V)*_).addScaledVector(k,ie*Math.sin(V)).toArray()),A){let le=A*24+W,pe=A*24+(W+1)%24;T.push(le-24,le,pe,pe,pe-24,le-24)}}}let y=new Ft;y.setIndex(T),y.setAttribute("position",new gt(w,3)),y.computeVertexNormals();let v=new Tt(y,m);p.add(v)}c(e,r,p=>new n(.105*(p-1)**2,p*.43-.27,0),p=>.024+.079*Math.sin(p*1.96)),c(e,a,p=>new n(.107-.013*p,-.285+.034*p,0),p=>.034*Math.sin(1.8*p)),t.position.y=.145,c(t,o,p=>new n(.046*p*p,p*.31,0),p=>.087*Math.sqrt(Math.max(1e-4,1-p**4)));for(let[p,m]of[0,2.25,4.37].entries()){let M=new Ut;e.add(M),M.rotation.y=m,c(M,r,b=>new n(.072+.155*Math.sin(1.95*b),.125+.083*Math.sin(b*4.64)-.078*b,0),b=>.085*(1-b**4)+.001,.44)}i.add(new yr(16776434,16764588,2.04));let l=[e,...Array.from({length:3},()=>{let p=new Ut;return i.add(p),p.visible=!1,p})];function u(p,m,M,b,_,w,T,R){let I=new Tt(new xi(1,24,18),s(m));return I.position.set(M,b,_),I.scale.set(w,T,R),p.add(I),I}let[,h,d,f]=l;for(let p of[-1,1])u(h,16202038,.056*p,.125,0,.178,.205,.214);u(h,6369303,0,.344,0,.016,.108,.016).rotation.z=-.26,u(h,8701465,.076,.373,0,.107,.047,.052).rotation.z=.56;let g=u(d,16131143,0,.118,0,.19,.243,.19),x=g.geometry.attributes.position;for(let p=0;p<x.count;p++){let m=1+.36*x.getY(p);x.setXYZ(p,x.getX(p)*m,x.getY(p),x.getZ(p)*m)}g.geometry.computeVertexNormals();for(let p=0;p<6;p++){let m=p*6.283/6;u(d,4630562,.066*Math.sin(m),.351,.066*Math.cos(m),.055,.036,.106).rotation.y=m}for(let p=0;p<4;p++)for(let m=0;m<10;m++){let M=m*.628+p*.357,b=p*.4-.64,_=.19*(1+.36*b)*Math.sqrt(1-b*b);u(d,16768637,_*Math.sin(M),.118+b*.243,_*Math.cos(M),.012,.019,.012)}u(f,16755784,0,.122,0,.231,.241,.072);for(let p=0;p<11;p++){let m=p*2.4,M=.188*Math.sqrt(p/11);u(f,7482642,M*Math.sin(m),.122+M*Math.cos(m),.071-M*M*.8,.029,.031,.016)}return e.visible=!1,(p,m,M,b,_=0)=>{if(l.forEach((T,R)=>T.visible=M>.02&&R===_),M<=.02)return;let w=l[_];w.position.copy(p),w.rotation.set(.06,0,m),w.scale.setScalar(M*(_?.26+.74*b:1)),t.scale.y=b}}var jm=un(()=>{Bi()});function hf(i,e){if(e===Eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mo||e===Ga){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var $m=un(()=>{Bi()});function Z1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function j1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _i({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function Pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Q1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eM(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pf(t.attributes):e=i.indices+":"+pf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pf(i.targets[n]);return e}function pf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function iM(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=kf(Do[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=kf(Do[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ng(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Bf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Gi(i,e),iM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$1(i,e.targets,t):i})}var ou,ht,mf,gf,xf,_f,yf,vf,Mf,bf,Sf,wf,Tf,Ef,Af,Rf,Cf,If,Pf,Lf,ig,Ja,Qm,Df,Nf,Uf,Ff,au,K1,Of,ai,Do,eg,tg,ff,Bf,Gs,J1,df,nM,zf,sg=un(()=>{Bi();$m();ou=class extends Ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ls.extractUrlBase(e);o=ls.resolveURL(l,this.path)}else o=ls.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new mo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ig){try{o[ht.KHR_BINARY_GLTF]=new Df(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:o[h]=new gf;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new Nf(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[h]=new Uf;break;case ht.KHR_MESH_QUANTIZATION:o[h]=new Ff;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mf=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new je(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],fn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ua(u),l.distance=h;break;case"spot":l=new Na(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gf=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(e,t,n){let s=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(a,a)}return Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],fn),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Qt)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cf=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},If=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Pf=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Lf=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new it,p=new O,m=new dn,M=new O(1,1,1),b=new ss(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&M.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,x.compose(p,m,M));for(let _ in c)if(_==="_COLOR_0"){let w=c[_];b.instanceColor=new Ii(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);It.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ig="glTF",Ja=12,Qm={JSON:1313821514,BIN:5130562},Df=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ja,r=new DataView(e,Ja),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Qm.JSON){let l=new Uint8Array(e,Ja+o,a);this.content=n.decode(l)}else if(c===Qm.BIN){let l=Ja+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Bf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Bf[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Do[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}h(f)},a,l,fn,d)})})}},Uf=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ff=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},au=class extends os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,p=-2*f+3*d,m=f-d,M=1-p,b=m-d+h;for(let _=0;_!==a;_++){let w=o[x+_+a],T=o[x+_+c]*u,R=o[g+_+a],I=o[g+_]*u;r[_]=M*w+b*T+p*R+m*I}return r}},K1=new dn,Of=class extends au{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return K1.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eg={9728:hn,9729:An,9984:hl,9985:go,9986:br,9987:vi},tg={33071:Ei,33648:eo,10497:Ds},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J1={CUBICSPLINE:void 0,LINEAR:hr,STEP:ur},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};nM=new it,zf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new La(this.options.manager):this.textureLoader=new Oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Pr(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ls.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ff[s.type],a=Do[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Gt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ff[s.type],l=Do[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(f&&f!==h){let m=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(M);b||(x=new l(a,m*f,s.count*f/u),b=new oo(x,f/u),t.cache.add(M,b)),p=new ao(b,c,d%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),p=new Gt(x,c,g);if(s.sparse!==void 0){let m=ff.SCALAR,M=Do[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new M(o[1],b,s.sparse.count*m),T=new l(o[2],_,s.sparse.count*c);a!==null&&(p=new Gt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,I=w.length;R<I;R++){let y=w[R];if(p.setX(y,T[R*c]),c>=2&&p.setY(y,T[R*c+1]),c>=3&&p.setZ(y,T[R*c+2]),c>=4&&p.setW(y,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=eg[d.magFilter]||An,u.minFilter=eg[d.minFilter]||vi,u.wrapS=tg[d.wrapS]||Ds,u.wrapT=tg[d.wrapT]||Ds,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hn&&u.minFilter!==An,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let p=new an(x);p.needsUpdate=!0,d(p)}),t.load(ls.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Gi(h,o),h.userData.mimeType=o.mimeType||tM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ho,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new uo,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _i}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){let h=s[ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],fn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Qt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let u=r.alphaMode||df.OPAQUE;if(u===df.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===df.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==In&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==In&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==In){let h=r.emissiveFactor;a.emissive=new je().setRGB(h[0],h[1],h[2],fn)}return r.emissiveTexture!==void 0&&o!==In&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Pr(s,h,r),h})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ng(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=eM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ng(new Ft,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?j1(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],p=o[f],m,M=l[f];if(p.mode===ai.TRIANGLES||p.mode===ai.TRIANGLE_STRIP||p.mode===ai.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new mr(x,M):new Tt(x,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ai.TRIANGLE_STRIP?m.geometry=hf(m.geometry,Ga):p.mode===ai.TRIANGLE_FAN&&(m.geometry=hf(m.geometry,Mo));else if(p.mode===ai.LINES)m=new fa(x,M);else if(p.mode===ai.LINE_STRIP)m=new gr(x,M);else if(p.mode===ai.LINE_LOOP)m=new da(x,M);else if(p.mode===ai.POINTS)m=new pa(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Q1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Gi(m,r),p.extensions&&Pr(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Pr(s,h[0],r),h[0];let d=new Ut;r.extensions&&Pr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Ph.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new yi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new it;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ha(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let b=0,_=d.length;b<_;b++){let w=d[b],T=f[b],R=g[b],I=x[b],y=p[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let v=n._createAnimationTracks(w,T,R,I,y);if(v)for(let A=0;A<v.length;A++)m.push(v[A])}let M=new Pa(r,void 0,m);return Gi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,nM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new co:l.length>1?u=new Ut:l.length===1?u=l[0]:u=new It,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&Pr(n,u,r),r.matrix!==void 0){let h=new it;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ut;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&Pr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Cn||d instanceof an)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Gs[r.path]===Gs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Gs[r.path]){case Gs.weights:l=Li;break;case Gs.rotation:l=Di;break;case Gs.translation:case Gs.scale:l=Ni;break;default:n.itemSize===1?l=Li:l=Ni;break}let u=s.interpolation!==void 0?J1[s.interpolation]:hr,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Gs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Di?Of:au;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function og(i,e,t){return new Pn({defines:{[i]:1},side:i==="STRAND"?Kt:Zn,uniforms:{...t,dye:{value:new je(e)}},vertexShader:sM,fragmentShader:rM})}function rg(i,e,t,n){let s=72819;function r(){return s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296}let o=i.geometry,a=o.index.array,{position:c,normal:l,cavity:u,skinIndex:h,skinWeight:d}=o.attributes,f=new Fa;f.setAttribute("position",new gt([-1,0,0,1,0,0,-.68,.54,0,.68,.54,0,0,1,0],3)),f.setIndex([0,1,2,1,3,2,2,3,4]);let g=0,x=new bn,p=new bn,m=new bn,M=new bn,b=new bn,_=new bn,w=new bn,T=Math.ceil((e?5:40)*t),R={};for(let[F,N]of Object.entries({torso:1,upperArm:1,root:3,normal:3,cavity:1,lay:3,gene:3,skinIndex:4,skinWeight:4}))R[F]=new Float32Array(T*N),f.setAttribute(F,new Ii(R[F],N));let{sin:I,cos:y}=Math,v=(F,N,D)=>{let k=Math.min(1,Math.max(0,(D-F)/(N-F)));return k*k*(3-2*k)},A=Array.from({length:a.length/3},(F,N)=>N*3);for(let F=A.length-1;F>0;F--){let N=Math.floor(r()*(F+1));[A[F],A[N]]=[A[N],A[F]]}for(let F of A){let N=a[F],D=a[F+1],k=a[F+2];x.fromBufferAttribute(c,N),p.fromBufferAttribute(c,D).sub(x),m.fromBufferAttribute(c,k).sub(x);let W=Math.floor(t*.5*_.crossVectors(p,m).length()+r());for(let V=0;V<W&&g<T;V++){let ie=Math.sqrt(r()),le=r()*ie;b.copy(x).addScaledVector(p,ie-le).addScaledVector(m,le);let{x:pe,y:Te,z:Fe}=b,tt=i.skeleton.bones[h.getX(N)].name,Ce=1-ie,j=ie-le,te=le,he=(K=>K.getX(N)*Ce+K.getX(D)*j+K.getX(k)*te)(u),ae=tt==="Head",_e=Math.abs(pe),ze=e?.039:.157;if(ae){let K=v(.42,.76,Fe)*v(2.04,2.4,Te)*(1-v(3.32,3.77,Te))*(1-v(.57,.78,_e)),de=(_e-.94)**2+(Te-2.9)**2*.55+(Fe-.32)**2;e?ze*=1-.39*(1-v(.07,.104,(_e-.348)**2+(Te-3.045)**2)):(ze*=1-.87*K,ze*=.37+.63*v(.025,.113,de),ze*=1+.13*v(3.59,3.94,Te))}/Hand|Elbow/.test(tt)&&(ze*=.46+.54*v(.07,.32,Math.hypot(_e-1.48,Te-.225,Fe-.637))),/Knee|Foot/.test(tt)&&(ze*=.56+.44*v(.07,.32,Math.hypot(_e-.785,Te-.297,Fe-1.468))),M.fromBufferAttribute(l,N).multiplyScalar(Ce).addScaledVector(_.fromBufferAttribute(l,D),j).addScaledVector(_.fromBufferAttribute(l,k),te).normalize();let L=I(36*pe+I(Te*14)*2+Fe*9)*I(Te*24+Fe*26+pe*4),ne=.3*I(19*Te+pe*9+I(Fe*19))+.24*L;w.set(.21*I(pe*13+Fe*6)+ne,-.71+.21*I(15*pe+Fe*20),.28*y(16*pe+Te*15)+.24*L);let se=v(3.26,3.99,Te)*v(-.79,.33,Fe);w.x+=se*.335+v(2.08,2.58,Te)*(1-v(2.62,3.02,Te))*.16*Math.sign(pe),w.y+=se*(1.01+.2*L),w.z-=.38*se,/Arm|Elbow|Hand/.test(tt)&&(w.z+=.27),/Foot|Knee|Thigh/.test(tt)&&(w.z+=.48),w.addScaledVector(M,-.95*w.dot(M)),w.x+=(r()-.5)*.58,w.z+=(r()-.5)*.56,w.y+=(r()-.5)*.38,b.toArray(R.root,3*g),M.toArray(R.normal,3*g),w.toArray(R.lay,3*g),R.torso[g]=tt==="Spine"||tt==="Base"?1:0,R.upperArm[g]=tt.startsWith("Arm")?1-v(.49,.592,(_e-.645)*.551+(1.765-Te)*.82+Fe*.173):0,R.cavity[g]=Math.max(.69,he),R.gene[3*g]=ze*(.49+.68*r()+.145*L),R.gene[3*g+1]=(e?.0068:.0095)*(.53+.72*r()),R.gene[3*g+2]=.675+.72*r()+.107*L+.047*y(54*Te+14*pe);let re=h.getX(N),ee=0,oe=re;for(let K=0;K<3;K++){let de=K===0?N:K===1?D:k,Ke=K===0?Ce:K===1?j:te;for(let Oe=0;Oe<2;Oe++){let E=h.array[de*4+Oe],S=d.array[de*4+Oe]*Ke;E===re?ee+=S:S>0&&(oe=E)}}R.skinWeight[4*g]=ee,R.skinWeight[4*g+1]=1-ee,R.skinIndex[4*g]=re,R.skinIndex[4*g+1]=oe,g++}}f.instanceCount=g;let P=new mr(f,og("STRAND",16777215,n));return P.bind(i.skeleton,i.bindMatrix),P.frustumCulled=!1,P.name=e?"Nap":"Fur",i.parent.add(P),P}function ag(i){let e=Array.from({length:36},()=>new bn),t=e.map(()=>new bn),n=new ut(0,0,0,0),s={styling:{value:0},strokes:{value:Array.from({length:6},()=>new ut(0,0,0,0))},clothes:{value:0},hat:{value:0},brush:{value:new Se},time:{value:0},thickness:{value:1},accel:{value:e},whirl:{value:t},touch:{value:n}},r={};i.traverse(x=>{if(!x.isSkinnedMesh)return;r[x.name]=x,x.frustumCulled=!1;let p=x.geometry,m=p.attributes,M=new Float32Array(m.position.count);for(let _=0;_<M.length;_++)if(M[_]=m.color?.getX(_)??1,x.name==="Velour"){let w=Math.abs(m.position.getX(_))-.348,T=m.position.getY(_)-3.045;w*w+T*T<.113&&m.position.getZ(_)>.59&&(M[_]=Math.max(.934,M[_]))}if(x.name==="Floss"){let _=p.index.array,w=[];for(let T=0;T<_.length;T+=3)m.position.getY(_[T])>2.58&&w.push(_[T],_[T+1],_[T+2]);p.setIndex(w)}p.setAttribute("cavity",new Gt(M,1));let b={Jet:"GLASS",Silk:"GLINT",Velour:"PILE",Coat:"PILE"}[x.name]||"FABRIC";x.material=og(b,x.material.color,s)}),r.Fur=rg(r.Coat,!1,4820,s),r.Nap=rg(r.Velour,!0,7200,s);let o=x=>{for(let[p,m]of[["Coat","Fur"],["Velour","Nap"],["Palm"]].entries())for(let M of m)r[M].material.uniforms.dye.value.set(Vf[x][p+1])},a=r.Coat.skeleton.bones.map(x=>({b:x,p:x.getWorldPosition(new bn),speed:new bn,v:new bn,q:x.getWorldQuaternion(new dn),av:new bn,last:new bn})),c=new bn,l=new dn,u=new bn,h=!0;function d(x,p){s.time.value=x;for(let m=0;m<a.length;m++){let{b:M,p:b,v:_,speed:w}=a[m],T=e[m],R=M.getWorldPosition(c).sub(b).multiplyScalar(1/p).clampLength(0,15),{q:I,av:y,last:v}=a[m],A=t[m];M.getWorldQuaternion(l).multiply(I.invert()),u.set(l.x,l.y,l.z).multiplyScalar((l.w<0?-2:2)/p).clampLength(0,18),M.getWorldQuaternion(I),h?(u.setScalar(0),R.setScalar(0)):(y.addScaledVector(u,-.84).addScaledVector(v,.84),_.addScaledVector(R,-2.19).addScaledVector(w,2.19)),w.copy(R),v.copy(u),M.getWorldPosition(b);let P=Math.ceil(p*125),F=p/P;for(let N=0;N<P;N++)_.addScaledVector(T,-205*F).multiplyScalar(Math.exp(-11.8*F)),T.addScaledVector(_,F).clampLength(0,.94),y.addScaledVector(A,-133*F).multiplyScalar(Math.exp(-10.4*F)),A.addScaledVector(y,F).clampLength(0,.64)}h=!1}let f=[r.Fur,r.Nap].map(x=>x.geometry.instanceCount);function g(x){[r.Fur,r.Nap].forEach((p,m)=>p.geometry.instanceCount=Math.floor(f[m]*x)),s.thickness.value=Math.pow(x,-.54)}return{uniforms:s,step:d,setDye:o,touch:n,setLevel:g,strands:f[0]+f[1]}}var bn,sM,rM,Vf,cg=un(()=>{Bi();bn=O,sM=`
#include <common>
#include <skinning_pars_vertex>
uniform vec3 dye,accel[36],whirl[36];
uniform float time,thickness,clothes,hat;
uniform vec2 brush;
uniform vec4 strokes[6];
uniform float styling;
uniform vec4 touch;
varying vec3 shade,tex;
attribute float cavity;
#ifdef STRAND
attribute vec3 root;
attribute vec3 lay;
attribute vec3 gene;
attribute float torso;
attribute float upperArm;
#endif
void main(){
 mat4 skin=skinWeight.x*getBoneMatrix(skinIndex.x)+skinWeight.y*getBoneMatrix(skinIndex.y);
 #ifndef STRAND
 if(skinWeight.z>0.) skin+=skinWeight.z*getBoneMatrix(skinIndex.z);
 if(skinWeight.w>0.) skin+=skinWeight.w*getBoneMatrix(skinIndex.w);
 #endif
 mat4 basis=modelMatrix*bindMatrixInverse*skin*bindMatrix;
 vec3 n=normalize(mat3(basis)*normal);
 #ifdef STRAND
 vec3 p=(basis*vec4(root,1.)).xyz;
 tex=root;
 #else
 vec3 p=(basis*vec4(position,1.)).xyz;
 tex=position;
 #endif
 // A soft indentation follows the finger on the front of the toy.
 vec2 gap=p.xy-touch.xy;
 float pressure=touch.w*exp(-dot(gap,gap)*7.8)*smoothstep(-.06,.49,p.z);
 pressure*=1.-.91*smoothstep(1.99,2.27,tex.y)*smoothstep(.39,.78,tex.z);
 p.z-=pressure*.106;
 p.xy-=gap*pressure*.156;
 n=normalize(n-vec3(gap,0.)*pressure*1.76);
 vec3 light=normalize(vec3(-.65,.82,.72));
 vec3 eye=normalize(cameraPosition-p);
 float ao=cavity;
 float sky=n.y*.5+.5;
 float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
 float key=clamp((dot(light,n)+.45)/1.45,0.,1.);
 float high=pow(max(0.,dot(n,normalize(vec3(-.9,.83,-.5)))),2.);
 float sunny=max(0.,dot(n,normalize(vec3(.7,.5,-.6))));
 vec3 illumination=vec3(.295,.238,.223)+mix(vec3(.16,.065,.03),vec3(.09,.18,.3),sky)+key*vec3(.72,.68,.60);
 vec3 sheen=vec3(1.,.56,.18)*(high*1.1+sunny*.48);
 float occlusion=pow(ao,1.32)*(.85+.15*clamp(p.y*2.6,0.,1.));
 shade=dye*illumination*occlusion;
 #ifdef STRAND
 float h=position.y;
 vec3 flow=mat3(basis)*lay;
 vec3 force=mix(accel[int(skinIndex.y)],accel[int(skinIndex.x)],skinWeight.x);
 vec3 turn=mix(whirl[int(skinIndex.y)],whirl[int(skinIndex.x)],skinWeight.x);
 float spring=clamp(gene.x*5.5,.18,1.12);
 force=(force+cross(turn,n)*.9)*spring;
 force+=vec3(.034*sin(time*1.8+p.x*3.5+p.y),-.22,.018*cos(p.x*6.+time));
 if(styling>0.01){
  for(int j=0;j<6;j++){
   vec4 stroke=strokes[j];vec2 g=p.xy-stroke.xy;
   float k=exp(-dot(g,g)*10.)*smoothstep(-.08,.42,p.z);
   flow=mix(flow,vec3(stroke.zw,-.12),k*min(1.,length(stroke.zw))*styling);
  }
  flow-=n*dot(flow,n);
 }
 force+=vec3(brush,0.)*touch.w*exp(-dot(gap,gap)*4.8)*smoothstep(-.2,.4,p.z);
 force-=n*dot(force,n)*.93;
 force=clamp(force,vec3(-.72),vec3(.72));
 float comb=touch.w*(1.-smoothstep(.01,.39,distance(touch.xy,p.xy)))*smoothstep(-.25,.7,p.z);
 vec3 rub=vec3(p.xy-touch.xy,0.)*comb;
 vec3 bend=(flow+force*.8+rub*3.5)*h*h;
 vec3 d=n*((1.10*h-.24*h*h)*(1.-.54*comb)-.04)+bend;
 vec3 side=normalize(cross(eye,n+2.*h*(flow+force*.8)+vec3(.0001)));
 float under=clothes*torso*smoothstep(.45,.64,tex.y)*(1.-smoothstep(1.90,2.05,tex.y));
 under=max(under,upperArm*clothes);
 under=max(under,hat*smoothstep(3.33,3.60,tex.y));
 p+=d*gene.x*(1.-under*.97)+side*position.x*gene.y*thickness;
 p.y=max(p.y,.001);
 float hairLight=.68+h*.45+max(0.,dot(flow,light))*.14;
 shade*=gene.z*hairLight;
 shade+=occlusion*(sheen*.49+vec3(.29,.17,.08)*rim*(.65+sky))*(.24+h*.76)*gene.z;
 #elif defined(PILE)
 shade=shade*.79+occlusion*sheen*.18;
 #elif defined(GLASS)
 shade=dye+vec3(.06,.045,.047)*rim+vec3(.055,.08,.115)*smoothstep(.44,1.,n.y)*max(.1,n.z);
 #elif defined(GLINT)
 shade=dye;
 #else
 shade+=occlusion*(sheen*.21+rim*.14);
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,rM=`
varying vec3 shade,tex;
float hash(vec3 p){
 p=fract(p*.1031);
 p+=dot(p,p.yxz+33.33);
 return fract((p.x+p.y)*p.z);
}
void main(){
 vec3 color=shade;
 #ifdef FABRIC
 float f=hash(floor(tex*182.));
 color*=.91+.18*f;
 #endif
 #ifdef PILE
 color*=.76+.46*hash(floor(tex*119.));
 #endif
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`,Vf=[["\u0420\u044B\u0436\u0438\u0439","#a64c21","#a75226","#c68059"],["\u041A\u0430\u043A\u0430\u043E","#79412e","#94553b","#bb7857"],["\u041C\u0451\u0434","#e99943","#d8893a","#da9863"],["\u0420\u043E\u0437\u043E\u0432\u044B\u0439","#ec83a7","#dc7299","#d98d86"],["\u0421\u0438\u0440\u0435\u043D\u044C","#9883db","#9478d1","#c18799"],["\u041C\u044F\u0442\u0430","#44b9a5","#4db19b","#bb8868"]]});var cM=Sg(()=>{sd();Am();Wm();eu();Ym();Km();jm();Bi();sg();cg();var ft=i=>document.querySelector(i),gn=ft("#app"),Fn=ft("#pet"),Ze=O,Ws=dn;"scrollRestoration"in history&&(history.scrollRestoration="manual");if(!Fn.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))throw document.getElementById("load").textContent="\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u043D\u0443\u0436\u0435\u043D WebGL 2",Error("WebGL 2");var Xs=new jl({canvas:Fn,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),qs=new pr,Lr=new yi(-2,2,4,-4,.01,100),lu=new Ut,$a=new Ut,Xi=new Ut;qs.add(lu);lu.add($a);$a.add(Xi);Xi.position.y=-1.82;Xi.position.z=-.26;var Vt,Sn,Lt,Wi;function lg(){Vt=gn.clientWidth,Sn=gn.clientHeight,Lt=Math.min(Vt/4.12,Sn/8.46),Wi=Sn*.695;let i=Vt/Lt/2,e=Sn/Lt/2;Object.assign(Lr,{left:-i,right:i,top:e,bottom:-e});let t=new Ze(0,(Wi-Sn/2)/Lt,0);Lr.position.copy(t).add(new Ze(0,2.36,16)),Lr.lookAt(t),Lr.updateProjectionMatrix(),Xs.setPixelRatio(Math.min(2.6,Math.max(devicePixelRatio,1.75),1180/Vt)),Xs.setSize(Vt,Sn,!1)}new ResizeObserver(lg).observe(gn);lg();function oM(){let i=new Pi(2,2),e=new Pn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.55}},vertexShader:"varying vec2 f; void main(){f=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float opacity;varying vec2 f;void main(){float d=dot(f,f);gl_FragColor=vec4(.28,.073,.02,opacity*max(0.,exp(-d*3.55)-.029));}"}),t=new Tt(i,e);return t.rotation.x=-Math.atan2(16,2.36),qs.add(t),t}var ja=Array.from({length:6},oM);function cu(i,e,t,n,s,r){let o=ja[i];o.position.set(e,t,-2),o.scale.set(n,s,1),o.material.uniforms.opacity.value=r}async function aM(){let i=new ou,t=(window.embedded?await i.parseAsync(Uint8Array.from(atob(window.embedded),B=>B.charCodeAt(0)).buffer,""):await i.loadAsync("./Momo.glb?v=2")).scene;t.updateMatrixWorld(!0);let n=ag(t),{sin:s,cos:r,abs:o,max:a,min:c,PI:l,exp:u,atan2:h,hypot:d}=Math,f=l*2,g=(B,Z=0,xe=1)=>a(Z,c(xe,B)),x=B=>(B=g(B),B*B*(3-2*B)),p=(B=0,Z=0,xe=0)=>new Ws().setFromEuler(new Kn(B,Z,xe,"YXZ")),m=(B,Z,xe)=>B+(Z-B)*xe,M=(B,Z,xe,Me)=>m(B,Z,1-u(-xe*Me)),b=matchMedia("(prefers-reduced-motion: reduce)").matches,_={name:"\u041C\u0430\u043A\u0430\u043A\u0430",dye:0,spring:50,points:0,sound:!0,theme:"loft",tutorial:0},w=await id(_,gn);Hm(_);let T=null,R=9;function I(){ft("#title").textContent=_.name,ft("#nickname").value=_.name,ft("#rename").style.fontSize=_.name.length<=5?"":"min("+c(11.2,67/_.name.length)+"cqw,6cqh)",document.title=_.name+" \xB7 \u041F\u043B\u044E\u0448\u0435\u0432\u044B\u0439 \u043E\u0440\u0430\u043D\u0433\u0443\u0442\u0430\u043D"}I();let y=Zm(gn,_),v=ft("#sound");v.checked=_.sound,v.onchange=()=>{_.sound=v.checked,y.toggle(),w()};let A=[...document.querySelectorAll("[data-world]")];function P(B){T&&B!==_.theme&&!b&&(R=0,gn.classList.add("arrive"),clearTimeout(P.timer),P.timer=setTimeout(()=>gn.classList.remove("arrive"),790)),document.body.dataset.theme=_.theme=B,document.body.style.setProperty("--scene","url("+B+".png)");let Z=ft("#forest");if(Z.getAttribute("src")!==B+".png"){let xe=Z.cloneNode(!1);if(xe.removeAttribute("id"),xe.className="transition-scene",!b&&Z.complete&&Z.naturalWidth){Z.after(xe);let Me=()=>xe.animate([{opacity:1,filter:"blur(0)"},{opacity:.61,filter:"blur(9px)"},{opacity:0,filter:"blur(13px)"}],{duration:620,easing:"ease-in-out"}).onfinish=()=>xe.remove();Z.addEventListener("load",Me,{once:!0}),setTimeout(()=>xe.remove(),2200)}Z.src=B+".png"}for(let xe of A)xe.setAttribute("aria-pressed",xe.dataset.world===B);w()}for(let B of A)B.onclick=()=>P(B.dataset.world);P(_.theme);function F(B){_.dye=B,n.setDye(B),[...ft("#palette").children].forEach((Z,xe)=>Z.setAttribute("aria-pressed",B===xe)),w()}Vf.forEach(([B,Z],xe)=>{let Me=document.createElement("button");Me.type="button",Me.className="swatch",Me.setAttribute("aria-label",B),Me.title=B,Me.style.setProperty("--dye",Z),Me.onclick=()=>F(xe),ft("#palette").append(Me)}),F(_.dye);let N=ft("#spring");N.value=_.spring,N.oninput=()=>{_.spring=Number(N.value),ft("#springVal").textContent=_.spring<33?"\u041C\u044F\u0433\u043A\u0430\u044F":_.spring<67?"\u0421\u0440\u0435\u0434\u043D\u044F\u044F":"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",w()},N.oninput();let D=ft("#scrim"),k=ft("#sheet"),W=null;function V(B){B!=="menu"&&T?.beforeOpen(),D.hidden&&(W=document.activeElement);for(let xe of["settings","picture","menu"])ft("#"+xe).hidden=B!==xe;let Z=ft("#"+B+" h2");Z.id||(Z.id="heading-"+B),k.setAttribute("aria-labelledby",Z.id),D.hidden=!1,k.scrollTop=0,ft("#dismiss").focus({preventScroll:!0})}function ie(){D.hidden||(ft("#settings").hidden||(_.name=ft("#nickname").value.trim()||"\u041C\u0430\u043A\u0430\u043A\u0430",I(),w()),T?.afterClose(),D.hidden=!0,W?.focus({preventScroll:!0}),gn.scrollTo(0,0),window.scrollTo(0,0))}ft("#config").onclick=()=>V("settings"),ft("#rename").onclick=()=>{V("settings"),ft("#nickname").focus({preventScroll:!0}),ft("#nickname").select()},ft("#settings").onsubmit=B=>{B.preventDefault(),ie()},ft("#dismiss").onclick=ie,D.onclick=B=>{B.target===D&&ie()};let le;k.onpointerdown=B=>{le=B.target.closest("input,button,a")?null:B.clientY},k.onpointerup=B=>{le!==null&&B.clientY-le>58&&k.scrollTop===0&&ie(),le=null},window.addEventListener("keydown",B=>{if(B.key==="Escape"&&ie(),B.key==="Tab"&&!D.hidden){let Z=[...k.querySelectorAll("button,input,a")].filter(xe=>xe.offsetHeight>0);B.shiftKey&&document.activeElement===Z[0]&&(B.preventDefault(),Z.at(-1).focus()),!B.shiftKey&&document.activeElement===Z.at(-1)&&(B.preventDefault(),Z[0].focus())}}),window.visualViewport?.addEventListener("resize",()=>{D.style.bottom=a(0,gn.getBoundingClientRect().bottom-visualViewport.height-visualViewport.offsetTop)+"px"});let pe=ft("#points");function Te(){pe.textContent=_.points<1e4?_.points:Math.floor(_.points/1e3)+"\u043A",pe.closest(".score").setAttribute("aria-label","\u0414\u0440\u0443\u0436\u0431\u0430 \u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u0438. \u0421\u0435\u0440\u0434\u0435\u0447\u0435\u043A \u0441\u043E\u0431\u0440\u0430\u043D\u043E "+_.points)}Te();for(let B=0;B<14;B++){let Z=document.createElement("i"),xe=2+Math.random()*4;Z.style.cssText="left:"+Math.random()*100+"%;top:"+(14+Math.random()*51)+"%;width:"+xe+"px;height:"+xe+"px;animation-delay:-"+Math.random()*8+"s",ft("#motes").append(Z)}let Fe=ft("#effects");function tt(B,Z,xe=!1,Me=0){let qe=document.createElement(xe?"b":"i");xe?qe.textContent="z":qe.className="toy bubble heart";let ot=(xe?1:(Math.random()-.5)*2)*Vt*.14;Fe.append(qe),qe.style.left=B+"px",qe.style.top=Z+"px",qe.animate([{opacity:0,transform:"translate(-50%,-50%) scale(.2)"},{offset:.28,opacity:1,transform:"translate(-50%,-105%) rotate(-14deg) scale(1.1)"},{opacity:0,transform:"translate(calc(-50% + "+ot+"px),-350%) rotate(17deg) scale(.63)"}],{duration:b?450:xe?2100:1160,delay:Me,easing:"ease-out",fill:"both"}).onfinish=()=>qe.remove()}function Ce(B=1,Z=Vt*.5,xe=Sn*.39){_.points+=B,w(),Te(),ft(".score").animate([{scale:1},{scale:1.14},{scale:1}],{duration:400});for(let Me=0;Me<B;Me++)tt(Z+(Me-(B-1)/2)*Vt*.09,xe+s(Me*4)*24,!1,Me*85)}let j=ft("#hint");function te(B){B<_.tutorial||(j.setAttribute("aria-hidden",B>=3?"true":"false"),_.tutorial=B,w(),j.classList.toggle("gone",B>=3),B<3&&(j.querySelector("span").textContent=["\u041F\u043E\u0442\u044F\u043D\u0438 \u0437\u0430 \u043B\u0430\u043F\u043A\u0443","\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u0437\u0430 \u0436\u0438\u0432\u043E\u0442","\u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438"][B]),clearTimeout(te.timer),B<2&&(te.timer=setTimeout(()=>j.classList.add("gone"),5e3)),B===2&&setTimeout(()=>te(3),5e3))}te(_.tutorial===2?3:_.tutorial);function J(){Xs.render(qs,Lr);let B=document.createElement("canvas"),Z=B.getContext("2d"),xe=B.width=Fn.width,Me=B.height=Fn.height;Z.drawImage(ft("#forest"),0,0,xe,Me),S&&(Z.fillStyle="#292359a6",Z.fillRect(0,0,xe,Me)),Z.drawImage(Fn,0,0);let qe=gn.querySelector(".groomTool");if(qe){let ot=qe.getBoundingClientRect(),Mt=gn.getBoundingClientRect(),bt=new Image;if(bt.src="icon.png",bt.complete&&bt.naturalWidth){let Tn=bt.naturalWidth/4,cn=bt.naturalHeight/4,Si=xe*.224;Z.save(),Z.translate((ot.left+ot.width/2-Mt.left)*xe/Mt.width,(ot.top+ot.height/2-Mt.top)*Me/Mt.height),Z.rotate(-.26),Z.drawImage(bt,3*Tn,cn,Tn,cn,-Si*.5,-Si*.5,Si,Si),Z.restore()}}Z.font="1000 "+xe*.122+"px Nunito, sans-serif",Z.textAlign="center",Z.fillStyle=getComputedStyle(ft("#rename")).color,Z.strokeStyle="#fffae8",Z.lineWidth=xe*.019,Z.lineJoin="round",Z.translate(xe/2,Me*.15),Z.rotate(-.064),Z.strokeText(_.name,0,0,xe*.8),Z.fillText(_.name,0,0,xe*.8),ft("#preview").src=ft("#save").href=B.toDataURL("image/png"),ft("#save").download=_.name+".png",V("picture")}ft("#photo").onclick=J;let he={},ae={};t.traverse(B=>{B.isBone&&(he[B.name]=B,ae[B.name]={q:B.quaternion.clone(),local:B.position.clone(),rot:B.getWorldQuaternion(new Ws),pos:B.getWorldPosition(new Ze),parentInv:B.parent.getWorldQuaternion(new Ws).invert()})});function _e(B,Z){let xe=ae[B];he[B].quaternion.copy(xe.parentInv).multiply(Z).multiply(xe.rot)}function ze(B,Z=new Ze){let xe=ae[B];return he[B].localToWorld(Z.applyQuaternion(xe.rot.clone().invert()))}function L(B){let Z=B.clone().project(Lr);return{x:Vt*.5*(1+Z.x),y:Sn*.5*(1-Z.y)}}let ne=[];for(let B of["L","R"]){let Z=new In({color:3347468}),xe=new rs(Array.from({length:9},(ot,Mt)=>new Ze((Mt-4)*.044,-.018+.0049*(Mt-4)**2,.105-.0013*(Mt-4)**2))),Me=new Tt(new Os(xe,20,.021,8),Z);ne.push(Me);let qe=new Ut;qe.position.copy(ae["Eye"+B].pos).sub(ae.Head.pos).applyQuaternion(ae.Head.rot.clone().invert()),qe.quaternion.copy(ae.Head.rot).invert().multiply(p(0,B==="L"?-.17:.17,0)),qe.add(Me),he.Head.add(qe)}Xi.add(t),lu.position.y=1.82;let se=_m(he,ae,n,Xs),re=ym(Xi),ee=Em(qs,Xi);vm(qs,Xs,t);let oe=[];for(let B of["L","R"])for(let Z of[!0,!1]){let xe=B==="L"?-1:1,[Me,qe,ot]=(Z?["Arm","Elbow","Hand"]:["Thigh","Knee","Foot"]).map(Tn=>Tn+B),Mt=ae[qe].pos.clone().sub(ae[Me].pos),bt=ae[ot].pos.clone().sub(ae[qe].pos);oe.push({side:B,s:xe,arm:Z,a:Me,b:qe,c:ot,d1:Mt,d2:bt,r1:Mt.length(),r2:bt.length(),mix:0,v:new Ze,end:ae[ot].pos.clone(),offset:new Ze,goal:new Ze,id:null})}let K=new Map,de=qm(he.Head,ae.Head),Ke=Jm(qs),Oe=null,E=0,S=!1,G=0,U=0,X=2.77,H=0,fe=0,ue=0,Ae=0,Le=0,me=0,Ie=0,Ve=0,Ee=0,be=0,Ge=0,z=0,ye=0,we=0,Ne=0,ge=0,ce=0,Be=0,nt=0,yt=0,$e="",Wn=-10,On=!1,bi=7.7,qi=0,Ys=-10,_s=-10,Zs=0,ys=-10,No=0,Ks=0,Js=0,Dr=0,Nr=0,Uo=0,Fo=0,Oo=0,js=0,Xn=0,C=_.sleeping?1:0,q={x:0,v:0},$=0,Q=0,Y=0,ve=.95;S=_.sleeping,G=C,gn.classList.toggle("asleep",S);let Re=()=>performance.now()*.001,De=(B,Z,xe,Me=Z)=>x(B/Z)*x((xe-B)/Me),Ue=["scratch","wave","peek"],et={flip:1.69,feed:3.02,hug:2.86,scratch:2.96,wave:2.84,peek:2.89},Qe=B=>f*Math.round(B/f);function Xe(){S&&(S=!1,gn.classList.remove("asleep"),T?.sleep(!1),y.play("brush",.17,.93),bi=E+8)}function ct(B){if(!($e==="flip"||K.size)){if(B==="sleep"&&S){Xe(),bi=E+7;return}if(!(B===$e||!Ue.includes($e)&&$e&&E-Wn<.46&&B!=="sleep"))return Xe(),$e=B,Wn=E,On=!1,bi=E+10,Xn=0,js=0,B==="sleep"&&($e="",S=!0,gn.classList.add("asleep"),U=E+2,T.sleep(!0),y.play("snug",.21,.78)),(B==="hug"||B==="feed")&&y.play("pat",.21,.85),B==="flip"&&y.play("brush",.24,.86),!0}}T=Gm(_,{photo:J,scene:qs,metrics:()=>({unit:Lt,ground:Wi}),app:gn,store:w,play:ct,panel:V,close:ie,selectTheme:P,sound:y,wardrobe:se,wake:Xe});let ke=T.state;ve=.942+.073*T.growth();function Nt(B){let Z=Fn.getBoundingClientRect();return{x:B.clientX-Z.left,y:B.clientY-Z.top}}function At(B,Z){let xe=1,Me=null;function qe(ot,Mt,bt){let Tn=L(ot),cn=d(Tn.x-B,Tn.y-Z)/(Mt*Lt);cn<xe&&(xe=cn,Me=bt)}for(let ot of oe){let Mt=ze(ot.c,ot.arm?new Ze(ot.s*.05,-.05,.22):new Ze(ot.s*.08,.066,.146)),bt=ze(ot.b);qe(Mt,ot.arm?.44:.46,ot),qe(bt,ot.arm?.39:.32,ot),qe(bt.clone().lerp(Mt,.55),.38,ot),ot.arm&&qe(ze(ot.a).lerp(bt,.54),.36,ot)}return qe(ze("Head",new Ze(0,1.04,.28)),1.18,"head"),qe(ze("Spine",new Ze(0,.39,.1)),.88,"body"),qe(ze("Base",new Ze(0,.11,.02)),.76,"body"),Me||"turn"}function vt(){let[B,Z]=K.values();!B||!Z||B.l&&Z.l&&B.l!==Z.l||(B.l&&(B.l.id=null),Z.l&&(Z.l.id=null),Oe={angle:h(Z.y-B.y,Z.x-B.x),r:z},B.cancelled=Z.cancelled=!0)}Fn.onpointerdown=B=>{if(B.button!==0||K.size>=2||!D.hidden||$e==="flip")return;Fn.setPointerCapture(B.pointerId);let{x:Z,y:xe}=Nt(B),Me=At(Z,xe);if(bi=E+8,S){Xe();return}Be=0;let qe=typeof Me=="object"?Me:null,ot={x:Z,y:xe,x0:Z,y0:xe,type:Me,l:qe,tm:Re(),xx:Ve,yy:Ee,yaw:we,pitch:ye,dist:0,cancelled:!1};K.set(B.pointerId,ot),qe&&(qe.id=B.pointerId,qe.offset.copy(ze(qe.c)),qe.end.copy(qe.offset),qe.goal.copy(qe.offset),qe.v.set(0,0,0)),Me!=="turn"&&(n.touch.x=(Z-Vt*.5)/Lt,n.touch.y=(Wi-xe)/Lt,y.play("pat",.18,.86+.24*Math.random()),_s=E),vt()},Fn.onpointermove=B=>{let{x:Z,y:xe}=Nt(B);me=g((Z-Vt*.5)/Vt*2,-1,1),Ie=g((Sn*.365-xe)/Sn*2,-1,1);let Me=K.get(B.pointerId);if(!Me)return;let qe=Z-Me.x,ot=xe-Me.y;if(Me.dist+=d(qe,ot),Me.x=Z,Me.y=xe,Me.dist>10&&$e!=="flip"&&($e=""),Oe){let[Mt,bt]=K.values();if(!bt)return;let Tn=h(bt.y-Mt.y,bt.x-Mt.x),cn=Oe.r+Oe.angle-Tn;ce=cn+Qe(ce-cn),o(cn-Oe.r)>.28&&_.tutorial===2&&te(3);return}Me.cancelled||(Me.type!=="turn"&&Me.dist>24&&E-_s>.61&&(y.play("brush",.14,.9+.23*Math.random()),_s=E),Me.l?(Me.l.goal.copy(Me.l.offset).add(new Ze((Z-Me.x0)/Lt,(Me.y0-xe)/Lt*1.012,0)),Me.l.goal.y-=(Me.l.arm?.19:.075)*x((Me.y0-xe)/Lt),_.tutorial===0&&d(Z-Me.x0,xe-Me.y0)>Lt*.26&&te(1)):Me.type==="turn"?(Ne=Me.yaw+(Z-Me.x0)*f/(Vt*.85),ge=Me.pitch+(xe-Me.y0)*f/(Sn*.72),Be=g(qe/Vt*7,-.35,.35),_.tutorial===2&&Me.dist>45&&te(3)):Me.type==="head"?Me.dist>Vt*.45&&!Me.scored&&(Me.scored=!0,Ce(2,Z,xe)):Me.type==="body"&&_.tutorial===1&&Me.y0-xe>Lt*.42&&te(2))};function Je(B){let Z=K.get(B.pointerId);if(Z){if(K.delete(B.pointerId),bi=E+6.9,Z.l&&(Z.l.id=null),!Z.cancelled&&B.type==="pointerup"&&Z.type!=="turn"&&(Z.scored||Ce(1,Z.x,Z.y),Z.dist<16&&Re()-Z.tm<.51&&(E-Ys>.23&&(q.v+=a(0,1-q.x)*3.9),Ys=E,$=c(1,$+.8),T.care("pet")),Ge=g(Ge,-5.5,4.1),be=g(be,-4.7,4.7)),Oe){Oe=null;for(let xe of K.values())xe.cancelled=!0}K.size||(ce=Qe(z))}}Fn.onpointerup=Fn.onpointercancel=Fn.onlostpointercapture=Je,Fn.onpointerleave=()=>{me=Ie=0},window.addEventListener("blur",()=>{for(let B of K.keys())Je({pointerId:B})}),Fn.addEventListener("contextmenu",B=>B.preventDefault());for(let B of["gesturestart","gesturechange"])Fn.addEventListener(B,Z=>Z.preventDefault(),{passive:!1});function Dt(B,Z){let xe=B.s,Me=Math.min(1.74,Vt/Lt*.5-.275);if(B.arm){Z.y=g(Z.y,.224,3.45);let qe=x((Z.y-.23)/.6),ot=x((1.54-xe*Z.x)/.83),Mt=oe.find(jt=>jt.s===xe&&!jt.arm),bt=Mt.mix>.1?Xi.worldToLocal(Mt.end.clone()):ae[Mt.c].pos,Tn=Math.min(1.41,Math.abs(bt.x)+.584),cn=a(.48+.52*x((Z.y-1.74)/.76),Tn*(1-x((Z.y-a(.38,bt.y))/.68)));Z.x=xe*g(xe*Z.x,cn,Me);let Si=Math.sqrt(a(0,1.1**2-(Z.x/.96)**2-((Z.y-1.23)/1.54)**2)),wi=Math.sqrt(a(0,1.32**2-(Z.x*.95)**2-(Z.y-2.89)**2)),kn=1.33-.42*x((Z.y-.37)/.94);Z.z=a(.637+qe*.345,kn*ot+.56,wi+.52*x((Z.y-1.72)/.78),Si+.27),Z.z=c(Z.z,1.52)}else{Z.y=g(Z.y,.268,1.35);let qe=x((Z.y-.28)/1.08);Z.x=xe*g(xe*Z.x,.474+.23*qe,1.42),Z.z=1.46-.34*qe}return Z}function st(B,Z,xe,Me,qe){let{s:ot,arm:Mt,a:bt,b:Tn,c:cn,d1:Si,d2:wi,r1:kn,r2:jt}=B,uu=ae[bt].pos,bs=Z.clone().sub(uu),xt=g(bs.length(),.48,kn+jt-.008);bs.normalize();let li=Me.addScaledVector(bs,-Me.dot(bs));li.lengthSq()<.004&&li.set(ot,0,0),li.normalize();let ui=g((xt*xt+kn*kn-jt*jt)/(2*xt*kn),-.98,.999),Ur=bs.clone().multiplyScalar(ui*kn).addScaledVector(li,kn*Math.sqrt(1-ui*ui)),Fr=bs.multiplyScalar(xt).sub(Ur),Bo=new Ws().setFromUnitVectors(Si.clone().normalize(),Ur.normalize()),Qa=new Ws().setFromUnitVectors(wi.clone().normalize(),Fr.normalize()),ko=(xn,ln,hu)=>{let $s=ae[xn].parentInv.clone().multiply(hu.clone().invert()).multiply(ln).multiply(ae[xn].rot);he[xn].quaternion.slerp($s,qe)};ko(bt,Bo,new Ws),ko(Tn,Qa,Bo),ko(cn,xe,Qa)}function Ht(B,Z,xe){let Me=Z.normalize(),qe=new Ze().crossVectors(Me,xe).normalize(),ot=new Ze().crossVectors(qe,Me).normalize();return new Ws().setFromRotationMatrix(new it().makeBasis(qe,Me,ot)).multiply(p(1.79,B*.115,0).invert())}let Bn={theta:{x:0,v:0},arm:{x:0,v:0},leg:{x:0,v:0},neck:{x:0,v:0},down:{x:0,v:0}};function Yt(B,Z,xe,Me,qe){return B.v+=(Me*(Z-B.x)-qe*B.v)*xe,B.x+=B.v*xe,B.x}for(let B of oe)B.old=[B.a,B.b,B.c].map(Z=>he[Z].quaternion.clone());let vs=0,Rt=0,Ot=0,wn=0,nn=0,Jt=0,Ms=1;function ci(B){B<.81||E-ys<.164||(ys=E,No=g(B*.14),yt-=c(2.38,B*.3),Bn.neck.v+=B*.135,Bn.arm.v+=B*.2,y.play("soft",.12+.46*No,.91+Math.random()*.1))}function ug(B){E+=B,T.step(B),R+=B;let Z=ke.actor,xe=Z?.run||0,Me=Z?.hop||0,qe=ke.mode==="bath";ee(ke,E,B,Lt,Vt,Sn,Wi),R<.61&&R+B>=.61&&!Z&&!S&&ci(2.4);let ot=R<.61?.786*(1-(R/.61)**2):0,Mt=ke.mode==="brush",bt=n.uniforms;bt.styling.value=M(bt.styling.value,Mt?1:0,Mt?6:1.5,B),Mt&&ke.stroke>.45&&E>vs&&(bt.strokes.value[Rt].set((ke.px-.5)*Vt/Lt,(Wi-ke.py*Sn)/Lt,ke.dirX||0,ke.dirY||0),vs=E+.046,Rt=(Rt+1)%6),ve=M(ve,.942+.073*T.growth(),1.26,B);let Tn=ke.tilt*(1-G),cn=(ke.tired||0)*(1-G),Si=ke.affection||0,wi=ke.mode==="tickle"?ke.stroke:0;Q=M(Q,ke.joy,10,B),Y=M(Y,Tn,6,B);let kn=Array.from(K.values()).filter(dt=>!dt.cancelled),jt=kn.find(dt=>dt.type==="body"&&dt.dist>6||dt.type==="head"&&d(dt.x-dt.x0,dt.y-dt.y0)>Lt*.7),uu=kn.some(dt=>dt.type==="turn"),bs=kn.find(dt=>dt.type==="head");E>bi&&!S&&!$e&&!K.size&&!T.active()&&!b&&Ee<.02&&(ct(Ue[qi++%Ue.length]),bi=E+9.8+Math.random()*4);let xt=E-Wn,li=b?.16:1;uu||(Ne+=Be*B*8,Be*=u(-9*B),Ne=M(Ne,Qe(Ne),2.84,B),ge=M(ge,Qe(ge),2.84,B)),we=M(we,Ne,14,B),ye=M(ye,ge,14,B),z=M(z,ce,14,B);let ui=_.spring/100;Ot=M(Ot,jt?1:0,10,B);let Ur=Math.ceil(B*180),Fr=B/Ur,Bo=a(.42,c(.885,Vt/Lt*.5-1.4)),Qa=jt?g(jt.xx+(jt.x-jt.x0)/Lt,-Bo,Bo):0,ko=jt?g(jt.yy+(jt.y0-jt.y)/Lt,-.24,a(.65,Wi/Lt-4.3)):0;for(let dt=0;dt<Ur;dt++){let We=Fr,sn=be;$*=u(-We*4.1),Yt(q,g($*2.38),We,103,18.7),jt?(be+=((Qa-Ve)*197-be*22)*We,Ge+=((ko-Ee)*219-Ge*23)*We):(Ee>.05?be+=(-Ve*5.6-be*2.65)*We:be+=(-Ve*35-be*(10.8-2.6*ui))*We,(Ee>0||Ge>0)&&(Ge-=We*(16.1+.33*Ge))),Ve+=be*We,Ee+=Ge*We,!jt&&Ee<0&&(ci(-Ge),Ge=Ge<-.89?-Ge*(.095+.24*ui):0,Ee=0),o(Ve)>.93&&(Ve=Math.sign(Ve)*.93,be*=-.115),Ee>Wi/Lt-4.07&&Ge>0&&(Ge*=.81);let hi=g((be-sn)/We,-22,22),er=g(.058*be+.008*hi,-.34,.34);Zs=Yt(Bn.theta,-er*.7,We,86,11.4),Ks=Yt(Bn.arm,-er*.91,We,62,8.2),Js=Yt(Bn.leg,-er*.77,We,43,7.8),Dr=Yt(Bn.neck,g(Ge*.029,-.11,.15),We,96,11);let tr=g(a(0,Ee)/1.32);Nr=Yt(Bn.down,tr,We,123,15.7),yt+=(-nt*(101+91*ui)-yt*(14.6-4.3*ui))*We,nt=g(nt+yt*We,-.155,.099)}let xn=$e==="hug"?De(xt,.88,2.86,.88):0,ln=$e==="feed"?De(xt,.92,3.02,.89):0,hu=$e==="feed"?De(xt-.78,.19,1.46,.2):0,$s=$e==="feed"?a(De(xt-.82,.16,.48,.25),De(xt-1.46,.165,.54,.34)):0,Yi=$e==="scratch"?De(xt,.76,2.96,.85):0,Qs=$e==="wave"?De(xt,.82,2.84,.8):0,zo=$e==="peek"?De(xt,.85,2.89,.86):0,Or=$e==="flip",ec=Or?g((xt-.24)/1.21):0,Xt=4*ec*(1-ec),hg=Or?f*(ec-s(ec*f)*.119):0,fg=Or?De(xt,.184,.371,.187):0;Or&&xt>.29&&Xn===0&&(y.play("turn",.49,.72),Xn++),Or&&xt>=1.45&&Xn<2&&(ci(5.3),Xn=2),xn&&xt>.48&&Xn===0&&(y.play("snug",.26,.76),Xn++),ln&&xt>=1.02&&!Xn&&(y.play("bite",.23,1.16),Xn++),ln&&xt>=1.7&&Xn===1&&(y.play("chew",.23,1.14),Xn++),Yi&&xt>.88&&xt<2.07&&E-_s>.43&&(y.play("brush",.09,1.23),_s=E),!On&&(ln&&xt>1.025||xn&&xt>.84||Or&&xt>=1.42)&&(On=!0,T.care($e),Ce(ln?2:xn?4:3,Vt*.51,Sn*.32)),xt>et[$e]&&($e=""),C=g(C+B*(S?.366:-.57)),G=C**3*(10+C*(6*C-15)),re(G,E),S&&U<E&&(tt(Vt*.72,Sn*.363,!0),U=E+1.16);let Vo=g(q.x);fe=M(fe,bs&&!jt?1:0,9.1,B),H=M(H,a(fe,Vo),10,B),ue=M(ue,a(fe,Vo,xn*.8,Qs*.73,Yi*.67,Q,wi),10,B);let tc=kn[0];if(n.uniforms.brush.value.set(ke.dirX||0,ke.dirY||0).multiplyScalar(ke.mode==="brush"?ke.stroke:0),ke.stroke>.024)n.touch.set((ke.px-.5)*Vt/Lt,(Wi-ke.py*Sn)/Lt,0,M(n.touch.w,ke.stroke,18,B));else if(tc&&tc.type!=="turn"){let dt=(tc.x-Vt*.5)/Lt,We=(Wi-tc.y)/Lt;n.touch.set(dt,We,0,M(n.touch.w,1,13,B))}else n.touch.w=M(n.touch.w,Vo*.43,13,B);gn.classList.toggle("lifting",Ee>.24||Xt>.16||o(s(z))>.3);let dg=g(Nr,0,1),fu=1+nt-.059*xn-.039*G+c(0,Ee)*.52-.073*Xt-.054*fg-.026*Vo+.027*wi*s(15*E),Wf=.26*(o(s(z))+o(s(ye)))+.207*(1-r(ye)*r(z)),Xf=Z?Z.size:ve*(qe?.943:1),qf=Z?Z.x:Ve-.097*G,pg=Z?Z.y:a(0,Ee)+Xt*(b?.47:1.12)+Wf+ot+(qe?.15:0);lu.position.set(qf,1.82*fu*Xf+pg,0),$a.rotation.set(ye+hg-.156*G,we,z+.106*G-.081*Y+.039*wi*s(E*12)+Zs*(.18+.82*x(Ee/.53))+.057*Xt,"ZXY"),Z&&$a.rotation.set(-Me*.079,Z.yaw,Z.roll,"ZXY");let du=1-.06*Xt;$a.scale.set(du*(1-(fu-1)*.38),fu*du,du).multiplyScalar(Xf);let mg=.014*li*((1-G)*s(E*1.92)+G*s(E*1.45));he.Spine.scale.y=1+mg,_e("Spine",p(.087*G+.029*ln+.012*Vo,.021*s(E*1.1)*li+.072*Ve*Ot,Zs*.17-.022*Qs+.014*Yi)),E>X+.31&&(X=E+2.52+Math.random()*3.03);let gg=Yi*.86+x(C*1.84)+(qe&&ke.phase===2?.97*ke.stroke:0)+.275*cn*(.68+.32*r(E*1.26)),pu=a(De(E-X,.112,.272,.134),gg,xn,hu*.72+js*.28,H),xg=a(.012,1-pu*1.16),Yf=g(a(dg,Ee*.73)),Zf=g(.86*Ve+be*.25,-1,1),mu=zo*s((xt-.42)*2.77),Kf=ke.focus||ke.stroke>.1,_g=Kf?(ke.px-.5)*2.2:me,yg=Kf?(.37-ke.py)*2:Ie;Ae=M(Ae,g(m(_g,Zf,Ot)+.6*Y+mu+.28*ln,-1,1),7.7,B),Le=M(Le,g(yg*(1-Ot)-.97*Yf-.46*ln+.29*zo,-1,1),8.1,B),Uo=M(Uo,.091*G+.11*cn+.073*ln-.072*Q+.088*$s-.135*H+.19*Yf+.16*Xt+.054*zo,9,B),Oo=M(Oo,.258*G-.116*Y+.167*xn+.076*wi*s(10*E)+.088*H-.13*Yi+.068*Qs+.058*mu,8.8,B),Fo=M(Fo,.156*Ae+.204*Zf*Ot+.195*mu+.078*ln,7,B);let vg=li*(1-.66*G)*(.049*s(E*.98+.511)+.037*s(E*1.54+.53));_e("Head",p(-.087+.026*s(E*2.07)*li-.062*Le+Uo+Dr,Fo+.032*s(E*1.17)*li,vg+.024+Oo-.55*Zs)),js=M(js,$s,15,B);let gu=g(.62*Xt+.19*zo+.49*x((-Ge-1.54)/3.26));de(ue+.21*Si-.45*G-.3*cn,g(ke.voice*.96+wi*.48+js*.91+.42*ue+.25*gu+.35*Xt+.18*zo),gu),ne.forEach(dt=>dt.visible=pu>.704);for(let dt of["L","R"]){let We=dt==="R"?1:-1,sn=he["Eye"+dt];sn.scale.y=xg,sn.position.copy(ae[sn.name].local).add(new Ze(0,0,-.26*x((pu-.61)/.137)).applyQuaternion(ae.Head.rot.clone().invert()));let hi=he["Look"+dt];hi.position.copy(ae[hi.name].local).add(new Ze(.035*Ae,.024*Le+.009,0)),hi.scale.setScalar(1+.069*gu-.036*ue),_e("Ear"+dt,p(.08*s(E*3)*H,We*(s(E*8)*.064*H+.11*yt),We*g(Ge*.042,-.24,.24)))}let Jf=new Ze;for(let[dt,We]of oe.entries()){let{arm:sn,a:hi,b:er,c:tr,side:jf,s:Ye}=We,nc=0,xu=li*(s(E*1.87+dt*1.61)+1)*.011,$f=g(Ee+c(Ge,0)*.084,0,1.45),Zi=c(g(Nr,0,1.09),x($f/.68)*1.09),Br=g($f*2.25),_u=g(Ks,-.34,.34);if(sn){let pt=xu-.196*Zi-.078*Xt+.013*H+.37*xe+.48*Me+.092*xe*s(6*E+Ye*2);_e(hi,p(-.068*Zi-.55*Xt,.082*Ye*Xt,Ye*pt+_u*.58*Br)),_e(er,p(.36*Zi-.59*Xt,0,Ye*(-.155*Zi-.113*Xt)+_u*.29*Br)),_e(tr,p(.77*Zi-.34*Xt+.059*Dr,.087*Ye*Ot,-Ye*.048*Ot+_u*.19*Br))}else{let pt=g(Nr*1.44,0,1.43),qt=g((Ee+c(0,Ge)*.041)/1.04),$t=c(pt,qt*1.39),ws=s(4.1*E+.29)*Zi*Ye+wi*s(11*E)*Ye*2.43;_e(hi,p(.73*$t-.38*Xt+.056*ws-.21*Me-.076*xe*s(9*E+Ye),Ye*.064*Ot,Js*.59*Br-Ye*.078*Zi)),_e(er,p(.35*$t-.375*Xt+.046*ws,.05*Ye*Xt,Js*.37*Br-Ye*.056*Zi)),_e(tr,p(xu-.41*$t+.16*Xt,.055*Ye*Ot,-Ye*(xu+.16*Xt)+Js*.21*Br))}let Qf=kn.find(pt=>pt.l===We),ed=Qf&&Qf.dist>5;if(ed){let pt=Xi.worldToLocal(We.goal.clone());Dt(We,pt);let qt=Xi.localToWorld(pt);for(let $t=0;$t<Ur;$t++)We.v.addScaledVector(qt.clone().sub(We.end),Fr*(312+105*ui)),We.v.multiplyScalar(u(-Fr*(30-5*ui))),We.end.addScaledVector(We.v,Fr);We.mix=M(We.mix,1,13,B)}else We.mix>.004&&(We.end.addScaledVector(We.v,B*.6),We.v.multiplyScalar(u(-10.3*B)),We.v.y-=B*5.2),We.mix=M(We.mix,0,4.65+1.2*ui,B);let nr=jf==="R",Ss=.021+H*.083+.057*Zi,td=s(xt*9.1)*Qs,yu=Yi*s(xt*15.2);if(sn&&qe){let pt=.14*ke.stroke*s(E*7.2+Ye);st(We,new Ze(Ye*(1.192+.058*s(E*3.3)),1.62+pt+.072*s(E*2.76+Ye),1.319),Ht(Ye,new Ze(Ye*.31,-.09,.886),new Ze(0,-1,-.212)),new Ze(Ye*1.25,-.34,.08),1),Ss+=.12}else if(ke.pose===(sn?Ye<0?1:4:Ye<0?2:3))sn?st(We,new Ze(1.37*Ye,2.518,.69),Ht(Ye,new Ze(.23*Ye,1,.1),new Ze(0,0,1)),new Ze(Ye,-.34,.04),1):st(We,new Ze(.878*Ye,.955,1.29),p(-.18,.11*Ye,.19*Ye),new Ze(Ye,.74,-.2),1);else if(We.mix>.004){let pt=Dt(We,Xi.worldToLocal(We.end.clone())),qt=x((pt.y-.2)/.91),$t=sn?Ht(Ye,new Ze(.16*Ye,.98,.08),new Ze(.28*Ye,0,1)):p(-.21,.12*Ye,.13*Ye);sn&&$t.slerp(new Ws,1-qt);let ws=sn?new Ze(Ye*.95,-.45,.28):new Ze(Ye*.82,.64,-.21);st(We,pt,$t,ws,We.mix),Ss+=.14*We.mix}else if(sn){if(G>.001){let pt=Ht(Ye,new Ze(-Ye,.38,-.12),new Ze(-Ye*.22,-.7,-.61));st(We,new Ze(.586*Ye,1.29,.974),pt,new Ze(1.08*Ye,-.42,.24),G),Ss+=.28*G}else if(xn>1e-4){let pt=nr?-.15:.155,qt=new Ze(.188*Ye,1.414+pt+.012*s(E*4),1.243+(nr?.08:0)),$t=Ht(Ye,new Ze(-Ye,.28+.06*Ye,-.21),new Ze(-.24*Ye,-.13,-1));st(We,qt,$t,new Ze(1.08*Ye,-.53,.34),xn),Ss+=.19*xn}else if(ln>1e-4&&nr){let pt=new Ze(.528-.06*$s,1.788+.095*$s,1.685),qt=Ht(Ye,new Ze(-.72,.691,.072),new Ze(-.36,-.33,-1));st(We,pt,qt,new Ze(.95,-.71,.06),ln),Ss+=.72*ln}else if(Yi>.001&&!nr){let pt=new Ze(-1.21-.024*yu,2.65+.105*yu,.64-.03*yu),qt=Ht(Ye,new Ze(.34,.91,-.099),new Ze(.75,-.14,-.81));st(We,pt,qt,new Ze(-1,-.1,-.14),Yi),Ss+=.65*Yi}else if(Qs>.001&&nr){let pt=new Ze(1.39+td*.075,2.494+.053*r(9.1*xt),.68),qt=Ht(Ye,new Ze(.34*td,1,.11),new Ze(-.12,0,1));st(We,pt,qt,new Ze(.98,-.4,.07),Qs),Ss+=Qs*(.114+.11*r(xt*9.1))}}let vu=sn?a(xn,nr?ln:0):0;if(vu>0){let pt=4*vu*(1-vu)*(xn?.9:.58),qt=ae[hi].parentInv,$t=qt.clone().multiply(p(-.39*pt,0,.174*Ye*pt)).multiply(qt.clone().invert());he[hi].quaternion.premultiply($t)}for(let[pt,qt]of[hi,er,tr].entries()){let $t=he[qt].quaternion,ws=We.old[pt],Mg=1-u(-(ed?23:21)*B),bg=c(Mg,B*(pt===2?7.2:5.7)/a(.001,ws.angleTo($t)));ws.slerp($t,bg),$t.copy(ws)}if(sn){We.curl=M(We.curl||0,Ss,14,B);for(let pt=0;pt<5;pt++){let qt="Digit"+jf+pt,$t=pt===4?We.curl*.51:We.curl*(.86+pt*.082);he[qt].quaternion.copy(ae[qt].q).multiply(p($t,0,pt===4?Ye*We.curl*.45:0))}nr&&(Jf=ze(tr,new Ze(.057,-.31,.221)))}let Mu=ze(tr,sn?new Ze(.05*Ye,-.13,.27):new Ze(.04*Ye,-.21,.14));nc=g(Mu.y,0,1.3),cu(dt+2,Mu.x,-.301-.144*Mu.z,(sn?.55:.76)+nc*.28,.155+nc*.19,.89*u(-3.8*nc))}if(Ke(Jf,-.015+.508*ln+.023*$s,x(xt/.51)*x((2.37-xt)/.49)*+(ln>0),1-.38*x((xt-1.06)/.16)-.51*x((xt-1.68)/.2),ke.food),cu(0,Ve*.75,-.35,2.56+Ee*.13,.54+Ee*.08,.67*u(-.76*(Ee+Xt))),cu(1,Ve,-.306,1.48,.26,.93*u(-3.25*(Ee+Xt+Wf))),Z){for(let dt=2;dt<6;dt++)ja[dt].visible=!1;cu(0,qf,-.306+Z.y-.26*Me,Z.size*2.17,Z.size*.448,.78*u(-Me*1.5)),ja[1].visible=!1}else{for(let dt=1;dt<6;dt++)ja[dt].visible=!0;ja[0].material.uniforms.opacity.value*=u(-ot*1.24)}t.updateWorldMatrix(!0,!0),n.step(E,B)}function Hf(){requestAnimationFrame(Hf);let B=Re(),Z=B-Gf,xe=R<1.2||K.size||ke.mode||ke.voice||$e||Ee||o(be)>.1||E<wn||E<2||E-Ys<1.14||o(E-X)<.34||E-ys<.75||o(G-Number(S))>.03;if(document.hidden||Z<1/(xe?76:S?27:49))return;Gf=B,K.size&&(wn=E+1.15),nn++>16&&Z<.3&&!document.hidden&&(Jt=g(Jt+(Z>.055?1:-.5),0,34),Jt>30&&Ms>.32&&(Ms=Math.max(.32,Ms*.69),n.setLevel(Ms),Xs.setPixelRatio(Math.max(1.32,Xs.getPixelRatio()*.86)),Jt=0));let Me=g(Z,.001,.066);ug(Me),["bubbles","link","bricks","merge"].includes(ke.mode)||Xs.render(qs,Lr),nn===1&&(gn.classList.remove("pending"),ft("#load").hidden=!0)}let Gf=Re();Hf()}aM().catch(i=>{console.error(i),ft("#load").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."})});cM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
