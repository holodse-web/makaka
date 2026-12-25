(()=>{var dn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Lg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function ud(i){if(!i||typeof i!="object"||typeof i.name!="string"||!i.needs||!i.scores||!Number.isFinite(i.born))throw Error("format");let e=Date.now(),t={name:i.name.trim().slice(0,14)||"\u041C\u0430\u043A\u0430\u043A\u0430",needs:{},scores:{},nameUpdate4:!0,defaults5:!0};for(let n of["xp","wins","coins","points"])t[n]=Math.floor($i(i[n],0,1e9,0));for(let n of["food","clean","energy","wc","joy"])t.needs[n]=$i(i.needs[n],0,100,80);for(let n of["volume","spring","bond"])t[n]=$i(i[n],0,100,50);for(let n of Ng)t.scores[n]=Math.floor($i(i.scores[n],1,1e5,1));for(let n of["tilt","sound","sleeping","claimed"])t[n]=i[n]===!0;for(let n of["born","last","sleepStart"])t[n]=$i(i[n],1,e,e);for(let n of["theme","beforeBed"])t[n]=Dg.includes(i[n])?i[n]:"loft";return t.today=$i(i.today,0,1e5,0),t.tasks=["pet","brush","tickle","game","feed","hug","bath","toilet","flip","nap"].filter(n=>Array.isArray(i.tasks)&&i.tasks.includes(n)),t.owned=Array.isArray(i.owned)?[...new Set(i.owned.filter(n=>typeof n=="string"&&/^[0-2]:[0-6]$/.test(n)))]:[],t.outfit=[0,1,2].map(n=>Math.floor($i(i.outfit?.[n],0,7,0))),t.dye=Math.floor($i(i.dye,0,5,0)),t.tutorial=Math.floor($i(i.tutorial,0,3,3)),t}function Ug(i){return JSON.stringify({format:"makaka-1",pet:ud(i)})}function Fg(i){if(i.length>32768)throw Error("size");let e=JSON.parse(i);if(e?.format!=="makaka-1")throw Error("format");return ud(e.pet)}function Og(){return new Promise(i=>{if(typeof indexedDB>"u"){i(null);return}let e=indexedDB.open("makaka-saves",1);e.onupgradeneeded=()=>e.result.createObjectStore("game"),e.onblocked=e.onerror=()=>i(null),e.onsuccess=()=>i(e.result),setTimeout(()=>i(null),1350)}).catch(()=>null)}async function hd(i,e){let t=!1,n=await Og(),s,r=0,o=!1,a=document.getElementById("saveNote"),c=f=>{a&&(a.textContent=f)};try{s=JSON.parse(localStorage.getItem(Xo))}catch{}let u=n?await new Promise(f=>{try{let m=n.transaction("game").objectStore("game").get(Xo);m.onsuccess=()=>f(m.result),m.onerror=()=>f(null),setTimeout(()=>f(null),950)}catch{f(null)}}):null;u&&(!s||(u.savedOn||0)>(s.savedOn||0))&&(s=u),s&&typeof s.name=="string"&&(Object.assign(i,s),r=i.savedOn||0);function h(f=!1){if(t&&!f)return;let m=!1;try{let x=JSON.parse(localStorage.getItem(Xo));if(!f&&x?.savedOn>r){!document.hidden&&!o&&(o=!0,window.location.reload());return}}catch{}i.savedOn=r=Math.max(r+1,Date.now());try{localStorage.setItem(Xo,JSON.stringify(i)),m=!0}catch{}try{if(n){let x=n.transaction("game","readwrite");return x.objectStore("game").put(i,Xo),m||(x.onabort=()=>c("\u0410\u0432\u0442\u043E\u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u043A\u0430\u0447\u0430\u0439 \u043A\u043E\u043F\u0438\u044E \u0438\u0433\u0440\u044B.")),x}}catch{}return m||c("\u0410\u0432\u0442\u043E\u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u043A\u0430\u0447\u0430\u0439 \u043A\u043E\u043F\u0438\u044E \u0438\u0433\u0440\u044B."),m}e.addEventListener("pointerdown",()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}},{once:!0}),window.addEventListener("pageshow",f=>{f.persisted&&h()});let d=document.getElementById("bringFile");return document.getElementById("backup").onclick=()=>{let f=document.getElementById("nickname").value.trim(),m=new Blob([Ug({...i,name:f||i.name})],{type:"application/json"}),x=document.createElement("a");x.href=URL.createObjectURL(m),x.download="makaka-"+new Date().toISOString().slice(0,10)+".json",document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(x.href),45e3),c("\u0421\u043E\u0445\u0440\u0430\u043D\u0438 \u0444\u0430\u0439\u043B \u0432 \xAB\u0424\u0430\u0439\u043B\u044B\xBB, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0442\u043E\u043C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u0433\u0440\u0443.")},document.getElementById("bring").onclick=()=>d.click(),d.onchange=async()=>{let f=d.files?.[0];if(d.value="",!!f)try{if(f.size>32768)throw Error();let m=Fg(await f.text());if(!window.confirm("\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0438\u0433\u0440\u0443 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u043C \xAB"+m.name+"\xBB? \u0412 \u043D\u0451\u043C "+m.coins+" \u043C\u043E\u043D\u0435\u0442."))return;let x={...i};t=!0,Object.assign(i,m);let g=h(!0);if(!g){Object.assign(i,x),t=!1,c("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435.");return}g===!0?window.location.reload():g.oncomplete=g.onabort=()=>window.location.reload()}catch{t=!1,c("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043F\u0438\u044E. \u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0430\u0439\u043B makaka \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 JSON.")}},()=>h()}var Xo,$i,Dg,Ng,fd=dn(()=>{Xo="momo-v1",$i=(i,e,t,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(t,Math.max(i,e)):n,Dg=["loft","forest","garden","winter","kitchen","bath","bedroom"],Ng=["skate","clouds","memory","tower","merge","bubbles","link","bricks"]});function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function kh(i,e){return(i%e+e)%e}function Bg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function kg(i,e,t){return i!==e?(t-i)/(e-i):0}function na(i,e,t){return(1-t)*i+t*e}function zg(i,e,t,n){return na(i,e,1-Math.exp(-t*n))}function Vg(i,e=1){return e-Math.abs(kh(i,e*2)-e)}function Hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xg(i,e){return i+Math.random()*(e-i)}function qg(i){return i*(.5-Math.random())}function Yg(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zg(i){return i*ta}function Kg(i){return i*ur}function Jg(i){return(i&i-1)===0&&i!==0}function jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $g(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=ro("canvas");return i.style.display="block",i}function oo(i){i in md||(md[i]=!0,console.warn(i))}function zp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function e0(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:At,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function no(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Uu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=e.dot(nr),l=t.dot(nr),u=n.dot(nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function d0(i,e,t,n,s,r,o,a){let c;if(e.side===Un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Kn,a),c===null)return null;Sc.copy(a),Sc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sc);return l<t.near||l>t.far?null:{distance:l,point:Sc.clone(),object:i}}function wc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,yc),i.getVertexPosition(c,vc),i.getVertexPosition(l,Mc);let u=d0(i,e,t,n,yc,vc,Mc,Rd);if(u){let h=new B;Ls.getBarycoord(Rd,yc,vc,Mc,h),s&&(u.uv=Ls.getInterpolatedAttribute(s,a,c,l,h,new we)),r&&(u.uv1=Ls.getInterpolatedAttribute(r,a,c,l,h,new we)),o&&(u.normal=Ls.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};Ls.getNormal(yc,vc,Mc,d.normal),u.face=d,u.barycoord=h}return u}function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function p0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function Cc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Xc.fromBufferAttribute(a,s),qc.fromBufferAttribute(a,r),t.distanceSqToSegment(Xc,qc,eh,zd)>n)return;eh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eh);if(!(l<e.near||l>e.far))return{distance:l,point:zd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Wd(i,e,t,n,s,r,o){let a=fh.distanceSqToPoint(i);if(a<t){let c=new B;fh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Gh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Xd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function w0(i,e){let t=1-i;return t*t*e}function T0(i,e){return 2*(1-i)*i*e}function E0(i,e){return i*i*e}function ia(i,e,t,n){return w0(i,e)+T0(i,t)+E0(i,n)}function A0(i,e){let t=1-i;return t*t*t*e}function R0(i,e){let t=1-i;return 3*t*t*i*e}function C0(i,e){return 3*(1-i)*i*i*e}function I0(i,e){return i*i*i*e}function sa(i,e,t,n,s){return A0(i,e)+R0(i,t)+C0(i,n)+I0(i,s)}function P0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=F0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ea(r,o,t,a,c,l,0),o}function Gp(i,e,t,n,s){let r;if(s===Y0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qd(o/n|0,i[o],i[o+1],r);return r&&xo(r,r.next)&&(Ra(r),r=r.next),r}function mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xo(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ea(i,e,t,n,s,r,o){if(!i)return;!o&&r&&V0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?D0(i,n,s,r):L0(i)){e.push(c.i,i.i,l.i),Ra(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=N0(mr(i),e),Ea(i,e,t,n,s,r,2)):o===2&&U0(i,e,t,n,s,r):Ea(mr(i),e,t,n,s,r,1);break}}}function L0(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&ea(s,a,r,c,o,l,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function D0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),x=Math.max(a,c,l),g=Math.max(u,h,d),p=dh(f,m,e,t,n),b=dh(x,g,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&ea(a,u,c,h,l,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&ea(a,u,c,h,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&ea(a,u,c,h,l,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&ea(a,u,c,h,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!xo(n,s)&&Xp(n,t,t.next,s)&&Aa(n,s)&&Aa(s,n)&&(e.push(n.i,t.i,s.i),Ra(t),Ra(t.next),t=i=s),t=t.next}while(t!==i);return mr(t)}function U0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W0(o,a)){let c=qp(o,a);o=mr(o,o.next),c=mr(c,c.next),Ea(o,e,t,n,s,r,0),Ea(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Gp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(G0(l))}s.sort(O0);for(let r=0;r<s.length;r++)t=B0(s[r],t);return t}function O0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function B0(i,e){let t=k0(i,e);if(!t)return e;let n=qp(t,i);return mr(n,n.next),mr(t,t.next)}function k0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(xo(i,t))return t;do{if(xo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Wp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Aa(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&z0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function z0(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function V0(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H0(s)}function H0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ea(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Wp(i,e,t,n,s,r,o,a)}function W0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X0(i,e)&&(Aa(i,e)&&Aa(e,i)&&q0(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||xo(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xo(i,e){return i.x===e.x&&i.y===e.y}function Xp(i,e,t,n){let s=Nc(Ot(i,e,t)),r=Nc(Ot(i,e,n)),o=Nc(Ot(t,n,i)),a=Nc(Ot(t,n,e));return!!(s!==r&&o!==a||s===0&&Dc(i,t,e)||r===0&&Dc(i,n,e)||o===0&&Dc(t,i,n)||a===0&&Dc(t,e,n))}function Dc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nc(i){return i>0?1:i<0?-1:0}function X0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Aa(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function q0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qp(i,e){let t=ph(i.i,i.x,i.y),n=ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Yd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function K0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function J0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Uc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Kd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Yp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function Q0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Da;case"quaternion":return Fi;case"bool":case"boolean":return us;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ex(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Q0(i.type);if(i.times===void 0){let t=[],n=[];Yp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function qh(i,e,t,n){let s=lx(n);switch(t){case Lh:return i*e;case vl:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case Nh:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Al:return Math.max(i,16)*Math.max(e,8)/4;case wl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(i){switch(i){case Mi:case Rh:return{byteLength:1,components:1};case Mo:case Ch:case bo:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case zs:case xl:case ni:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Qd,Mh,ep,bh,ol,ki,Kn,Un,Zt,ds,or,Sh,wh,Th,tp,Ds,np,ip,sp,rp,op,ap,cp,lp,Oc,Bc,up,hp,fp,dp,pp,mp,gp,xp,_p,al,cl,ll,ar,ul,hl,fl,dl,Eh,yp,vp,ps,Mp,bp,Sp,wp,Tp,Ep,Ap,ah,Rp,Ah,_r,yr,pl,ml,Va,Ns,Ci,io,pn,gl,vr,In,vo,vi,Mi,Rh,Ch,Mo,xl,zs,ni,bo,_l,yl,So,Ih,Ph,Lh,Dh,$n,so,wo,vl,Ml,Nh,bl,Sl,Ha,Ga,Wa,Xa,wl,Tl,El,Al,Rl,Cl,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,Bl,kl,zl,Vl,Hl,Gl,Wl,Xl,ql,Yl,Zl,Kl,Jl,jl,cr,lr,Fc,ch,lh,uh,Cp,Uh,qa,To,Ip,$l,Fh,Pp,ms,$t,mn,ra,At,rr,hh,Lp,Dp,Np,Oh,Up,Fp,Op,Bp,kc,Bh,gi,oa,os,Mn,dd,ta,ur,zh,we,an,B,Pu,pd,nt,Lu,md,gd,xd,ft,Hr,zc,t0,ao,n0,Nu,cn,ct,Vc,Li,aa,Hc,Pn,Qi,fi,lc,Gr,Wr,Xr,Es,As,tr,qo,uc,hc,nr,i0,Yo,Fu,Gn,es,Ou,fc,Rs,Bu,dc,ku,hr,tt,qr,di,s0,r0,Cs,pc,Yn,_d,yd,Jn,ca,o0,vd,Yr,ts,mc,Zo,a0,c0,Md,bd,Sd,wd,l0,Zr,zu,Lt,pi,ns,Vu,is,Kr,Jr,Td,Hu,Gu,Wu,Xu,qu,Yu,Ls,Vp,Is,gc,Je,bn,u0,Ln,Dn,Yt,xc,h0,Ht,la,ua,dt,f0,ei,Ku,jr,Zn,Ko,rn,Ft,Ed,ir,_c,Ad,yc,vc,Mc,Ju,bc,Rd,Sc,Rt,Us,Hp,m0,g0,Nn,ha,Ps,Cd,Id,on,$r,Qr,Gc,fa,Wc,Bt,x0,co,fr,lo,Cn,uo,Pd,Ld,Dd,_0,Nd,Tc,ju,Ud,$u,dr,ho,da,Fd,y0,pa,Di,eo,Od,Ec,Bd,v0,Jo,jo,as,Qu,M0,b0,Ri,sr,S0,Ac,fo,po,Xc,qc,kd,$o,Rc,eh,zd,pr,Vd,Hd,ma,ga,mo,Gd,fh,Ic,Pc,xa,_a,ya,Fs,jn,go,Yc,Lc,th,nh,ih,cs,va,Zc,Ma,Kc,ba,Sa,wa,Jc,jc,Ta,Os,mh,Ii,Ca,Z0,Ni,Ia,xi,Pa,Bs,La,_i,Wn,_o,$c,ls,Qc,el,tl,Xn,us,Da,Ui,nl,Fi,hs,Oi,Na,Pi,il,Zp,Bi,ss,gh,yo,to,sl,Ua,gr,xr,sh,Jd,jd,Fa,xh,Oa,$d,Qo,rh,_h,Ba,yi,yh,ks,fs,ka,oh,za,rl,Wh,tx,Xh,nx,ix,sx,rx,ox,ax,cx,vh,Pt,MM,Yh=dn(()=>{Qd=0,Mh=1,ep=2,bh=1,ol=2,ki=3,Kn=0,Un=1,Zt=2,ds=0,or=1,Sh=2,wh=3,Th=4,tp=5,Ds=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,Oc=204,Bc=205,up=206,hp=207,fp=208,dp=209,pp=210,mp=211,gp=212,xp=213,_p=214,al=0,cl=1,ll=2,ar=3,ul=4,hl=5,fl=6,dl=7,Eh=0,yp=1,vp=2,ps=0,Mp=1,bp=2,Sp=3,wp=4,Tp=5,Ep=6,Ap=7,ah="attached",Rp="detached",Ah=300,_r=301,yr=302,pl=303,ml=304,Va=306,Ns=1e3,Ci=1001,io=1002,pn=1003,gl=1004,vr=1005,In=1006,vo=1007,vi=1008,Mi=1009,Rh=1010,Ch=1011,Mo=1012,xl=1013,zs=1014,ni=1015,bo=1016,_l=1017,yl=1018,So=1020,Ih=35902,Ph=35899,Lh=1021,Dh=1022,$n=1023,so=1026,wo=1027,vl=1028,Ml=1029,Nh=1030,bl=1031,Sl=1033,Ha=33776,Ga=33777,Wa=33778,Xa=33779,wl=35840,Tl=35841,El=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Vl=37818,Hl=37819,Gl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,Zl=36283,Kl=36284,Jl=36285,jl=36286,cr=2300,lr=2301,Fc=2302,ch=2400,lh=2401,uh=2402,Cp=2500,Uh=0,qa=1,To=2,Ip=3200,$l=3201,Fh=0,Pp=1,ms="",$t="srgb",mn="srgb-linear",ra="linear",At="srgb",rr=7680,hh=519,Lp=512,Dp=513,Np=514,Oh=515,Up=516,Fp=517,Op=518,Bp=519,kc=35044,Bh="300 es",gi=2e3,oa=2001,os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,ta=Math.PI/180,ur=180/Math.PI;zh={DEG2RAD:ta,RAD2DEG:ur,generateUUID:ti,clamp:at,euclideanModulo:kh,mapLinear:Bg,inverseLerp:kg,lerp:na,damp:zg,pingpong:Vg,smoothstep:Hg,smootherstep:Gg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:Zg,radToDeg:Kg,isPowerOfTwo:Jg,ceilPowerOfTwo:jg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:Qg,normalize:Et,denormalize:mi},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==m){let g=1-a,p=c*d+l*f+u*m+h*x,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),T=Math.atan2(S,p*b);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let v=a*b;if(c=c*g+d*v,l=l*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pu=new B,pd=new an,nt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],M=s[4],v=s[7],S=s[2],T=s[5],A=s[8];return r[0]=o*x+a*b+c*S,r[3]=o*g+a*M+c*T,r[6]=o*p+a*v+c*A,r[1]=l*x+u*b+h*S,r[4]=l*g+u*M+h*T,r[7]=l*p+u*v+h*A,r[2]=d*x+f*b+m*S,r[5]=d*g+f*M+m*T,r[8]=d*p+f*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Lu.makeScale(e,t)),this}rotate(e){return this.premultiply(Lu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new nt;md={};gd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=e0();zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=ro("canvas")),Hr.width=e.width,Hr.height=e.height;let s=Hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Du(s[o].image)):r.push(Du(s[o]))}else r=Du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};n0=0,Nu=new B,cn=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=In,o=vi,a=$n,c=Mi,l=i.DEFAULT_ANISOTROPY,u=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ti(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ns:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ns:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ah;cn.DEFAULT_ANISOTROPY=1;ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(f+1)/2,S=(p+1)/2,T=(u+d)/4,A=(h+x)/4,R=(m+g)/4;return M>v&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=R/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new cn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hc=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),uc.subVectors(this.max,qo),Gr.subVectors(e.a,qo),Wr.subVectors(e.b,qo),Xr.subVectors(e.c,qo),Es.subVectors(Wr,Gr),As.subVectors(Xr,Wr),tr.subVectors(Gr,Xr);let t=[0,-Es.z,Es.y,0,-As.z,As.y,0,-tr.z,tr.y,Es.z,0,-Es.x,As.z,0,-As.x,tr.z,0,-tr.x,-Es.y,Es.x,0,-As.y,As.x,0,-tr.y,tr.x,0];return!Uu(t,Gr,Wr,Xr,uc)||(t=[1,0,0,0,1,0,0,0,1],!Uu(t,Gr,Wr,Xr,uc))?!1:(hc.crossVectors(Es,As),t=[hc.x,hc.y,hc.z],Uu(t,Gr,Wr,Xr,uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,lc=new Pn,Gr=new B,Wr=new B,Xr=new B,Es=new B,As=new B,tr=new B,qo=new B,uc=new B,hc=new B,nr=new B;i0=new Pn,Yo=new B,Fu=new B,Gn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Fu)),this.expandByPoint(Yo.copy(e.center).sub(Fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},es=new B,Ou=new B,fc=new B,Rs=new B,Bu=new B,dc=new B,ku=new B,hr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ou.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),Rs.copy(this.origin).sub(Ou);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fc),a=Rs.dot(this.direction),c=-Rs.dot(fc),l=Rs.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ou).addScaledVector(fc,d),f}intersectSphere(e,t){es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){Bu.subVectors(t,e),dc.subVectors(n,e),ku.crossVectors(Bu,dc);let o=this.direction.dot(ku),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,e);let c=a*this.direction.dot(dc.crossVectors(Rs,dc));if(c<0)return null;let l=a*this.direction.dot(Bu.cross(Rs));if(l<0||c+l>o)return null;let u=-a*Rs.dot(ku);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,x,g)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),o=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Cs.crossVectors(n,Yn),Cs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Cs.crossVectors(n,Yn)),Cs.normalize(),pc.crossVectors(Yn,Cs),s[0]=Cs.x,s[4]=pc.x,s[8]=Yn.x,s[1]=Cs.y,s[5]=pc.y,s[9]=Yn.y,s[2]=Cs.z,s[6]=pc.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],M=n[7],v=n[11],S=n[15],T=s[0],A=s[4],R=s[8],_=s[12],y=s[1],E=s[5],I=s[9],O=s[13],D=s[2],N=s[6],k=s[10],H=s[14],G=s[3],ee=s[7],ue=s[11],de=s[15];return r[0]=o*T+a*y+c*D+l*G,r[4]=o*A+a*E+c*N+l*ee,r[8]=o*R+a*I+c*k+l*ue,r[12]=o*_+a*O+c*H+l*de,r[1]=u*T+h*y+d*D+f*G,r[5]=u*A+h*E+d*N+f*ee,r[9]=u*R+h*I+d*k+f*ue,r[13]=u*_+h*O+d*H+f*de,r[2]=m*T+x*y+g*D+p*G,r[6]=m*A+x*E+g*N+p*ee,r[10]=m*R+x*I+g*k+p*ue,r[14]=m*_+x*O+g*H+p*de,r[3]=b*T+M*y+v*D+S*G,r[7]=b*A+M*E+v*N+S*ee,r[11]=b*R+M*I+v*k+S*ue,r[15]=b*_+M*O+v*H+S*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=h*g*l-x*d*l+x*c*f-a*g*f-h*c*p+a*d*p,M=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,v=u*x*l-m*h*l+m*a*f-o*x*f-u*a*p+o*h*p,S=m*h*c-u*x*c-m*a*d+o*x*d+u*a*g-o*h*g,T=t*b+n*M+s*v+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=b*A,e[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*A,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*A,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*A,e[4]=M*A,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*A,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*A,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=v*A,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*A,e[12]=S*A,e[13]=(u*x*s-m*h*s+m*n*d-t*x*d-u*n*g+t*h*g)*A,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,b=c*l,M=c*u,v=c*h,S=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*S,s[1]=(f+v)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+M)*A,s[9]=(g-b)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),a=qr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],di.copy(this);let l=1/r,u=1/o,h=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,t.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===gi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oa)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===gi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===oa)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qr=new B,di=new tt,s0=new B(0,0,0),r0=new B(1,1,1),Cs=new B,pc=new B,Yn=new B,_d=new tt,yd=new an,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o0=0,vd=new B,Yr=new an,ts=new tt,mc=new B,Zo=new B,a0=new B,c0=new an,Md=new B(1,0,0),bd=new B(0,1,0),Sd=new B(0,0,1),wd={type:"added"},l0={type:"removed"},Zr={type:"childadded",child:null},zu={type:"childremoved",child:null},Lt=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Jn,n=new an,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mc.copy(e):mc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Zo,mc,this.up):ts.lookAt(mc,Zo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(ts),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l0),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new B(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pi=new B,ns=new B,Vu=new B,is=new B,Kr=new B,Jr=new B,Td=new B,Hu=new B,Gu=new B,Wu=new B,Xu=new ct,qu=new ct,Yu=new ct,Ls=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),ns.subVectors(n,t),Vu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(ns),c=pi.dot(Vu),l=ns.dot(ns),u=ns.dot(Vu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xu.setScalar(0),qu.setScalar(0),Yu.setScalar(0),Xu.fromBufferAttribute(e,t),qu.fromBufferAttribute(e,n),Yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),ns.subVectors(e,t),pi.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),pi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,n),Jr.subVectors(r,n),Hu.subVectors(e,n);let c=Kr.dot(Hu),l=Jr.dot(Hu);if(c<=0&&l<=0)return t.copy(n);Gu.subVectors(e,s);let u=Kr.dot(Gu),h=Jr.dot(Gu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Kr,o);Wu.subVectors(e,r);let f=Kr.dot(Wu),m=Jr.dot(Wu);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Jr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Td.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Td,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Kr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},gc={h:0,s:0,l:0};Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=kh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zu(o,r,e+1/3),this.g=Zu(o,r,e),this.b=Zu(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ft.workingToColorSpace(bn.copy(this),e),Math.round(at(bn.r*255,0,255))*65536+Math.round(at(bn.g*255,0,255))*256+Math.round(at(bn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=$t){ft.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(gc);let n=na(Is.h,gc.h,t),s=na(Is.s,gc.s,t),r=na(Is.l,gc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Je;Je.NAMES=Vp;u0=0,Ln=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=or,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yt=new B,xc=new we,h0=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}},la=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ua=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}},dt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},f0=0,ei=new tt,Ku=new Lt,jr=new B,Zn=new Pn,Ko=new Pn,rn=new B,Ft=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vh(e)?ua:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Zn.min,Ko.min),Zn.expandByPoint(rn),rn.addVectors(Zn.max,Ko.max),Zn.expandByPoint(rn)):(Zn.expandByPoint(Ko.min),Zn.expandByPoint(Ko.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&(jr.fromBufferAttribute(e,l),rn.add(jr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new B,c[R]=new B;let l=new B,u=new B,h=new B,d=new we,f=new we,m=new we,x=new B,g=new B;function p(R,_,y){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,y),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(E),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(E),a[R].add(x),a[_].add(x),a[y].add(x),c[R].add(g),c[_].add(g),c[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,_=b.length;R<_;++R){let y=b[R],E=y.start,I=y.count;for(let O=E,D=E+I;O<D;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new B,v=new B,S=new B,T=new B;function A(R){S.fromBufferAttribute(s,R),T.copy(S);let _=a[R];M.copy(_),M.sub(S.multiplyScalar(S.dot(_))).normalize(),v.crossVectors(T,_);let E=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,_=b.length;R<_;++R){let y=b[R],E=y.start,I=y.count;for(let O=E,D=E+I;O<D;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new Ht(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new tt,ir=new hr,_c=new Gn,Ad=new B,yc=new B,vc=new B,Mc=new B,Ju=new B,bc=new B,Rd=new B,Sc=new B,Rt=class extends Lt{constructor(e=new Ft,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Ju.fromBufferAttribute(h,e),o?bc.addScaledVector(Ju,u):bc.addScaledVector(Ju.sub(t),u))}t.add(bc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(_c.containsPoint(ir.origin)===!1&&(ir.intersectSphere(_c,Ad)===null||ir.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Ed.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,S=M;v<S;v+=3){let T=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=wc(this,p,e,n,l,u,h,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=wc(this,o,e,n,l,u,h,b,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,S=M;v<S;v+=3){let T=v,A=v+1,R=v+2;s=wc(this,p,e,n,l,u,h,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,M=g+1,v=g+2;s=wc(this,o,e,n,l,u,h,b,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Us=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function m(x,g,p,b,M,v,S,T,A,R,_){let y=v/A,E=S/R,I=v/2,O=S/2,D=T/2,N=A+1,k=R+1,H=0,G=0,ee=new B;for(let ue=0;ue<k;ue++){let de=ue*E-O;for(let Re=0;Re<N;Re++){let Ee=Re*y-I;ee[x]=Ee*b,ee[g]=de*M,ee[p]=D,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Re/A),h.push(1-ue/R),H+=1}}for(let ue=0;ue<R;ue++)for(let de=0;de<A;de++){let Re=d+de+N*ue,Ee=d+de+N*(ue+1),Ye=d+(de+1)+N*(ue+1),$e=d+(de+1)+N*ue;c.push(Re,Ee,$e),c.push(Ee,Ye,$e),G+=6}a.addGroup(f,G,_),f+=G,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Hp={clone:Mr,merge:Sn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ha=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new B,Cd=new we,Id=new we,on=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Id),t.subVectors(Id,Cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Qr=1,Gc=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on($r,Qr,e,t);s.layers=this.layers,this.add(s);let r=new on($r,Qr,e,t);r.layers=this.layers,this.add(r);let o=new on($r,Qr,e,t);o.layers=this.layers,this.add(o);let a=new on($r,Qr,e,t);a.layers=this.layers,this.add(a);let c=new on($r,Qr,e,t);c.layers=this.layers,this.add(c);let l=new on($r,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fa=class extends cn{constructor(e=[],t=_r,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wc=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:ds});r.uniforms.tEquirect.value=t;let o=new Rt(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=In),new Gc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Bt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fr=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new B,uo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pd=new B,Ld=new ct,Dd=new ct,_0=new B,Nd=new tt,Tc=new B,ju=new Gn,Ud=new tt,$u=new hr,dr=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(s),e.ray.intersectsSphere(ju)!==!1&&(Ud.copy(s).invert(),$u.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&$u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,e),Dd.fromBufferAttribute(s.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Dd.getComponent(r);if(o!==0){let a=Ld.getComponent(r);Nd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_0.copy(Pd).applyMatrix4(Nd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ho=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},da=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,u=pn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new tt,y0=new tt,pa=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:y0;Fd.multiplyMatrices(a,t[r]),Fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new da(t,e,e,$n,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ho),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Di=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new tt,Od=new tt,Ec=[],Bd=new Pn,v0=new tt,Jo=new Rt,jo=new Gn,as=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),Bd.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),jo.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),Od.multiplyMatrices(n,eo),Jo.matrixWorld=Od,Jo.raycast(e,Ec);for(let o=0,a=Ec.length;o<a;o++){let c=Ec[o];c.instanceId=r,c.object=this,t.push(c)}Ec.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,vl,ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qu=new B,M0=new B,b0=new nt,Ri=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qu.subVectors(n,t).cross(M0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||b0.getNormalMatrix(e),s=this.coplanarPoint(Qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Gn,S0=new we(.5,.5),Ac=new B,fo=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-o,f-u,p-m,S-b).normalize(),s[1].setComponents(l+o,f+u,p+m,S+b).normalize(),s[2].setComponents(l+a,f+h,p+x,S+M).normalize(),s[3].setComponents(l-a,f-h,p-x,S-M).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,p-g,S-v).normalize();else if(s[4].setComponents(l-c,f-d,p-g,S-v).normalize(),t===gi)s[5].setComponents(l+c,f+d,p+g,S+v).normalize();else if(t===oa)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=S0.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ac.x=s.normal.x>0?e.max.x:e.min.x,Ac.y=s.normal.y>0?e.max.y:e.min.y,Ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},po=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xc=new B,qc=new B,kd=new tt,$o=new hr,Rc=new Gn,eh=new B,zd=new B,pr=class extends Lt{constructor(e=new Ft,t=new po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xc.fromBufferAttribute(t,s-1),qc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xc.distanceTo(qc);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;kd.copy(s).invert(),$o.copy(e.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=u.getX(x),b=u.getX(x+1),M=Cc(this,e,$o,c,p,b,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=Cc(this,e,$o,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Cc(this,e,$o,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Cc(this,e,$o,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Vd=new B,Hd=new B,ma=class extends pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Hd);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ga=class extends pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mo=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new tt,fh=new hr,Ic=new Gn,Pc=new B,xa=class extends Lt{constructor(e=new Ft,t=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;Gd.copy(s).invert(),fh.copy(e.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Pc.fromBufferAttribute(h,g),Wd(Pc,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Pc.fromBufferAttribute(h,m),Wd(Pc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};_a=class extends cn{constructor(e,t,n=zs,s,r,o,a=pn,c=pn,l,u=so,h=1){if(u!==so&&u!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ya=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fs=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function b(){let v=new B,S=new B,T=0,A=(t-e)/n;for(let R=0;R<=r;R++){let _=[],y=R/r,E=y*(t-e)+e;for(let I=0;I<=s;I++){let O=I/s,D=O*c+a,N=Math.sin(D),k=Math.cos(D);S.x=E*N,S.y=-y*n+g,S.z=E*k,h.push(S.x,S.y,S.z),v.set(N,A,k).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-y),_.push(m++)}x.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let y=x[_][R],E=x[_+1][R],I=x[_+1][R+1],O=x[_][R+1];(e>0||_!==0)&&(u.push(y,E,O),T+=3),(t>0||_!==r-1)&&(u.push(E,I,O),T+=3)}l.addGroup(p,T,0),p+=T}function M(v){let S=m,T=new we,A=new B,R=0,_=v===!0?e:t,y=v===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let E=m;for(let I=0;I<=s;I++){let D=I/s*c+a,N=Math.cos(D),k=Math.sin(D);A.x=_*k,A.y=g*y,A.z=_*N,h.push(A.x,A.y,A.z),d.push(0,y,0),T.x=N*.5+.5,T.y=k*.5*y+.5,f.push(T.x,T.y),m++}for(let I=0;I<s;I++){let O=S+I,D=E+I;v===!0?u.push(D,D+1,O):u.push(D+1,D,O),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new we:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},go=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends go{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Lc=new B,th=new Gh,nh=new Gh,ih=new Gh,cs=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Lc.subVectors(s[0],s[1]).add(s[0]),l=Lc);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),th.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,g),nh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,g),ih.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(th.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),nh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ih.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(th.calc(c),nh.calc(c),ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};va=class extends jn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,s.x,r.x,o.x,a.x),sa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends jn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,s.x,r.x,o.x,a.x),sa(e,s.y,r.y,o.y,a.y),sa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends jn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends jn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends jn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,s.x,r.x,o.x),ia(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends jn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,s.x,r.x,o.x),ia(e,s.y,r.y,o.y),ia(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Xd(a,c.x,l.x,u.x,h.x),Xd(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:cs,CubicBezierCurve:va,CubicBezierCurve3:Zc,EllipseCurve:go,LineCurve:Ma,LineCurve3:Kc,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Sa,SplineCurve:wa}),jc=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jc[s.type]().fromJSON(s))}return this}},Ta=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ba(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new va(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new go(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Os=class extends Ta{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ta().fromJSON(s))}return this}};mh=class{static triangulate(e,t,n=2){return P0(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yd(e),Zd(n,e);let o=e.length;t.forEach(Yd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Zd(n,t[c]);let a=mh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Ca=class i extends Ft{constructor(e=new Os([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Z0,M,v=!1,S,T,A,R;p&&(M=p.getSpacedPoints(u),v=!0,d=!1,S=p.computeFrenetFrames(u,!1),T=new B,A=new B,R=new B),d||(g=0,f=0,m=0,x=0);let _=a.extractPoints(l),y=_.shape,E=_.holes;if(!Ii.isClockWise(y)){y=y.reverse();for(let J=0,Q=E.length;J<Q;J++){let ie=E[J];Ii.isClockWise(ie)&&(E[J]=ie.reverse())}}function O(J){let ie=10000000000000001e-36,te=J[0];for(let me=1;me<=J.length;me++){let oe=me%J.length,se=J[oe],Oe=se.x-te.x,Ue=se.y-te.y,P=Oe*Oe+Ue*Ue,w=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(te.x),Math.abs(te.y)),Y=ie*w*w;if(P<=Y){J.splice(oe,1),me--;continue}te=se}}O(y),E.forEach(O);let D=E.length,N=y;for(let J=0;J<D;J++){let Q=E[J];y=y.concat(Q)}function k(J,Q,ie){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(Q,ie)}let H=y.length;function G(J,Q,ie){let te,me,oe,se=J.x-Q.x,Oe=J.y-Q.y,Ue=ie.x-J.x,P=ie.y-J.y,w=se*se+Oe*Oe,Y=se*P-Oe*Ue;if(Math.abs(Y)>Number.EPSILON){let U=Math.sqrt(w),F=Math.sqrt(Ue*Ue+P*P),W=Q.x-Oe/U,ae=Q.y+se/U,fe=ie.x-P/F,Ce=ie.y+Ue/F,Ae=((fe-W)*P-(Ce-ae)*Ue)/(se*P-Oe*Ue);te=W+se*Ae-J.x,me=ae+Oe*Ae-J.y;let xe=te*te+me*me;if(xe<=2)return new we(te,me);oe=Math.sqrt(xe/2)}else{let U=!1;se>Number.EPSILON?Ue>Number.EPSILON&&(U=!0):se<-Number.EPSILON?Ue<-Number.EPSILON&&(U=!0):Math.sign(Oe)===Math.sign(P)&&(U=!0),U?(te=-Oe,me=se,oe=Math.sqrt(w)):(te=se,me=Oe,oe=Math.sqrt(w/2))}return new we(te/oe,me/oe)}let ee=[];for(let J=0,Q=N.length,ie=Q-1,te=J+1;J<Q;J++,ie++,te++)ie===Q&&(ie=0),te===Q&&(te=0),ee[J]=G(N[J],N[ie],N[te]);let ue=[],de,Re=ee.concat();for(let J=0,Q=D;J<Q;J++){let ie=E[J];de=[];for(let te=0,me=ie.length,oe=me-1,se=te+1;te<me;te++,oe++,se++)oe===me&&(oe=0),se===me&&(se=0),de[te]=G(ie[te],ie[oe],ie[se]);ue.push(de),Re=Re.concat(de)}let Ee;if(g===0)Ee=Ii.triangulateShape(N,E);else{let J=[],Q=[];for(let ie=0;ie<g;ie++){let te=ie/g,me=f*Math.cos(te*Math.PI/2),oe=m*Math.sin(te*Math.PI/2)+x;for(let se=0,Oe=N.length;se<Oe;se++){let Ue=k(N[se],ee[se],oe);ne(Ue.x,Ue.y,-me),te===0&&J.push(Ue)}for(let se=0,Oe=D;se<Oe;se++){let Ue=E[se];de=ue[se];let P=[];for(let w=0,Y=Ue.length;w<Y;w++){let U=k(Ue[w],de[w],oe);ne(U.x,U.y,-me),te===0&&P.push(U)}te===0&&Q.push(P)}}Ee=Ii.triangulateShape(J,Q)}let Ye=Ee.length,$e=m+x;for(let J=0;J<H;J++){let Q=d?k(y[J],Re[J],$e):y[J];v?(A.copy(S.normals[0]).multiplyScalar(Q.x),T.copy(S.binormals[0]).multiplyScalar(Q.y),R.copy(M[0]).add(A).add(T),ne(R.x,R.y,R.z)):ne(Q.x,Q.y,0)}for(let J=1;J<=u;J++)for(let Q=0;Q<H;Q++){let ie=d?k(y[Q],Re[Q],$e):y[Q];v?(A.copy(S.normals[J]).multiplyScalar(ie.x),T.copy(S.binormals[J]).multiplyScalar(ie.y),R.copy(M[J]).add(A).add(T),ne(R.x,R.y,R.z)):ne(ie.x,ie.y,h/u*J)}for(let J=g-1;J>=0;J--){let Q=J/g,ie=f*Math.cos(Q*Math.PI/2),te=m*Math.sin(Q*Math.PI/2)+x;for(let me=0,oe=N.length;me<oe;me++){let se=k(N[me],ee[me],te);ne(se.x,se.y,h+ie)}for(let me=0,oe=E.length;me<oe;me++){let se=E[me];de=ue[me];for(let Oe=0,Ue=se.length;Oe<Ue;Oe++){let P=k(se[Oe],de[Oe],te);v?ne(P.x,P.y+M[u-1].y,M[u-1].x+ie):ne(P.x,P.y,h+ie)}}}re(),$();function re(){let J=s.length/3;if(d){let Q=0,ie=H*Q;for(let te=0;te<Ye;te++){let me=Ee[te];ce(me[2]+ie,me[1]+ie,me[0]+ie)}Q=u+g*2,ie=H*Q;for(let te=0;te<Ye;te++){let me=Ee[te];ce(me[0]+ie,me[1]+ie,me[2]+ie)}}else{for(let Q=0;Q<Ye;Q++){let ie=Ee[Q];ce(ie[2],ie[1],ie[0])}for(let Q=0;Q<Ye;Q++){let ie=Ee[Q];ce(ie[0]+H*u,ie[1]+H*u,ie[2]+H*u)}}n.addGroup(J,s.length/3-J,0)}function $(){let J=s.length/3,Q=0;pe(N,Q),Q+=N.length;for(let ie=0,te=E.length;ie<te;ie++){let me=E[ie];pe(me,Q),Q+=me.length}n.addGroup(J,s.length/3-J,1)}function pe(J,Q){let ie=J.length;for(;--ie>=0;){let te=ie,me=ie-1;me<0&&(me=J.length-1);for(let oe=0,se=u+g*2;oe<se;oe++){let Oe=H*oe,Ue=H*(oe+1),P=Q+te+Oe,w=Q+me+Oe,Y=Q+me+Ue,U=Q+te+Ue;Ne(P,w,Y,U)}}}function ne(J,Q,ie){c.push(J),c.push(Q),c.push(ie)}function ce(J,Q,ie){be(J),be(Q),be(ie);let te=s.length/3,me=b.generateTopUV(n,s,te-3,te-2,te-1);L(me[0]),L(me[1]),L(me[2])}function Ne(J,Q,ie,te){be(J),be(Q),be(te),be(Q),be(ie),be(te);let me=s.length/3,oe=b.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);L(oe[0]),L(oe[1]),L(oe[3]),L(oe[1]),L(oe[2]),L(oe[3])}function be(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function L(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jc[s.type]().fromJSON(s)),new i(n,e.options)}},Z0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new we(r,o),new we(a,c),new we(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new we(o,1-c),new we(l,1-h),new we(d,1-m),new we(x,1-p)]:[new we(a,1-c),new we(u,1-h),new we(f,1-m),new we(g,1-p)]}};Ni=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*d-o;for(let M=0;M<l;M++){let v=M*h-r;m.push(v,-b,0),x.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,v=b+l*(p+1),S=b+1+l*(p+1),T=b+1+l*p;f.push(M,v,T),f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class i extends Ft{constructor(e=new Os([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Ii.isClockWise(b)===!0&&(m[g]=b.reverse())}let x=Ii.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=x.length;g<p;g++){let b=x[g],M=b[0]+h,v=b[1]+h,S=b[2]+h;n.push(M,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return J0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};xi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,d=new B,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let T=S/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(T+v,1-M),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let M=u[p][b+1],v=u[p][b],S=u[p+1][b],T=u[p+1][b+1];(p!==0||o>0)&&f.push(M,v,T),(p!==n-1||c<Math.PI)&&f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pa=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new B,h=new B,d=new B;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bs=class i extends Ft{constructor(e=new Sa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new we,u=new B,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),b(),p()}function g(M){u=e.getPointAt(M/t,u);let v=o.normals[M],S=o.binormals[M];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,R=Math.sin(A),_=-Math.cos(A);c.x=_*v.x+R*S.x,c.y=_*v.y+R*S.y,c.z=_*v.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let S=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),A=(s+1)*M+v,R=(s+1)*(M-1)+v;m.push(S,T,R),m.push(T,A,R)}}function b(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},La=class extends Ln{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},_i=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends _i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_o=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qc=class extends ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-n;break;case uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*n-t;break;case uh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+b*o[l+S]+M*o[c+S]+v*o[h+S];return r}},el=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},tl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uc(t,this.TimeBufferType),this.values=Uc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uc(e.times,Array),values:Uc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case Fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&j0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=lr;us=class extends Xn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=cr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;Da=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";Ui=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Ui.prototype.ValueTypeName="number";nl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fi=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;hs=class extends Xn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=cr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;Oi=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";Na=class{constructor(e="",t=-1,n=[],s=Cp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ex(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=$0(c);c=Kd(c,1,u),l=Kd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ui(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,x){if(f.length!==0){let g=[],p=[];Yp(f,g,p,m),g.length!==0&&x.push(new h(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let b=0;b!==d[m].morphTargets.length;++b){let M=d[m];g.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new Ui(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(Oi,f+".position",d,"pos",s),n(Fi,f+".quaternion",d,"rot",s),n(Oi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zp=new il,Bi=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";ss={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},yo=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:n,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ss[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){b();function b(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let T=0,A=u.length;T<A;T++){let R=u[T];R.onProgress&&R.onProgress(S)}p.enqueue(v),b()}},M=>{p.error(M)})}}});return new Response(g)}else throw new gh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Pi.add(`file:${e}`,l);let u=ss[e];delete ss[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ss[e];if(u===void 0)throw this.manager.itemError(e),l;delete ss[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},to=new WeakMap,sl=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=to.get(o);h===void 0&&(h=[],to.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ro("img");function c(){u(),t&&t(this);let h=to.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}to.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Pi.remove(`image:${e}`);let d=to.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}to.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Ua=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},gr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xr=class extends gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sh=new tt,Jd=new B,jd=new B,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xh=class extends Fa{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oa=class extends gr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$d=new tt,Qo=new B,rh=new B,_h=class extends Fa{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qo),rh.copy(n.position),rh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rh),n.updateMatrixWorld(),s.makeTranslation(-Qo.x,-Qo.y,-Qo.z),$d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d,n.coordinateSystem,n.reversedDepth)}},Ba=class extends gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yi=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Fa{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ka=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},oh=new WeakMap,za=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(oh.has(o)===!0)s&&s(oh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Pi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),oh.set(c,l),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Wh="\\[\\]\\.:\\/",tx=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",nx="[^"+Wh.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Xh),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=vh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];MM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function _m(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hx(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function qy(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,S=m(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===Va)?(u===void 0&&(u=new Rt(new Us(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Mr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),br.copy(v.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(br)),u.material.toneMapped=ft.getTransfer(S.colorSpace)!==At,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Rt(new Ni(2,2),new Nn({name:"BackgroundMaterial",uniforms:Mr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(S.colorSpace)!==At,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Ql,Hh(i)),n.buffers.color.setClear(Ql.r,Ql.g,Ql.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:g,dispose:b}}function Yy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,E,I,O,D){let N=!1,k=h(O,I,E);r!==k&&(r=k,l(r.object)),N=f(y,O,I,D),N&&m(y,O,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(y,E,I,O),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,E,I){let O=I.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let N=D[E.id];N===void 0&&(N={},D[E.id]=N);let k=N[O];return k===void 0&&(k=d(c()),N[O]=k),k}function d(y){let E=[],I=[],O=[];for(let D=0;D<t;D++)E[D]=0,I[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,E,I,O){let D=r.attributes,N=E.attributes,k=0,H=I.getAttributes();for(let G in H)if(H[G].location>=0){let ue=D[G],de=N[G];if(de===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),ue===void 0||ue.attribute!==de||de&&ue.data!==de.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function m(y,E,I,O){let D={},N=E.attributes,k=0,H=I.getAttributes();for(let G in H)if(H[G].location>=0){let ue=N[G];ue===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor));let de={};de.attribute=ue,ue&&ue.data&&(de.data=ue.data),D[G]=de,k++}r.attributes=D,r.attributesNum=k,r.index=O}function x(){let y=r.newAttributes;for(let E=0,I=y.length;E<I;E++)y[E]=0}function g(y){p(y,0)}function p(y,E){let I=r.newAttributes,O=r.enabledAttributes,D=r.attributeDivisors;I[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),D[y]!==E&&(i.vertexAttribDivisor(y,E),D[y]=E)}function b(){let y=r.newAttributes,E=r.enabledAttributes;for(let I=0,O=E.length;I<O;I++)E[I]!==y[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function M(y,E,I,O,D,N,k){k===!0?i.vertexAttribIPointer(y,E,I,D,N):i.vertexAttribPointer(y,E,I,O,D,N)}function v(y,E,I,O){x();let D=O.attributes,N=I.getAttributes(),k=E.defaultAttributeValues;for(let H in N){let G=N[H];if(G.location>=0){let ee=D[H];if(ee===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){let ue=ee.normalized,de=ee.itemSize,Re=e.get(ee);if(Re===void 0)continue;let Ee=Re.buffer,Ye=Re.type,$e=Re.bytesPerElement,re=Ye===i.INT||Ye===i.UNSIGNED_INT||ee.gpuType===xl;if(ee.isInterleavedBufferAttribute){let $=ee.data,pe=$.stride,ne=ee.offset;if($.isInstancedInterleavedBuffer){for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce,$.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ce=0;ce<G.locationSize;ce++)M(G.location+ce,de/G.locationSize,Ye,ue,pe*$e,(ne+de/G.locationSize*ce)*$e,re)}else{if(ee.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)p(G.location+$,ee.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let $=0;$<G.locationSize;$++)g(G.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let $=0;$<G.locationSize;$++)M(G.location+$,de/G.locationSize,Ye,ue,de*$e,de/G.locationSize*$*$e,re)}}else if(k!==void 0){let ue=k[H];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(G.location,ue);break;case 3:i.vertexAttrib3fv(G.location,ue);break;case 4:i.vertexAttrib4fv(G.location,ue);break;default:i.vertexAttrib1fv(G.location,ue)}}}}b()}function S(){R();for(let y in n){let E=n[y];for(let I in E){let O=E[I];for(let D in O)u(O[D].object),delete O[D];delete E[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let I in E){let O=E[I];for(let D in O)u(O[D].object),delete O[D];delete E[I]}delete n[y.id]}function A(y){for(let E in n){let I=n[E];if(I[y.id]===void 0)continue;let O=I[y.id];for(let D in O)u(O[D].object),delete O[D];delete I[y.id]}}function R(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Zy(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ky(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Mi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ni&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:T}}function Jy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ri,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let b=r?0:n,M=b*4,v=p.clippingState||null;c.value=v,v=u(m,d,M,f);for(let S=0;S!==M;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function jy(i){let e=new WeakMap;function t(o,a){return a===pl?o.mapping=_r:a===ml&&(o.mapping=yr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Qy(i){let e=[],t=[],n=[],s=i,r=i-Ao+1+Kp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ao?c=Kp[o-i+Ao-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,R=T>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(_,x*m*T),M.set(d,g*m*T);let y=[T,T,T,T,T,T];v.set(y,p*m*T)}let S=new Ft;S.setAttribute("position",new Ht(b,x)),S.setAttribute("uv",new Ht(M,g)),S.setAttribute("faceIndex",new Ht(v,p)),e.push(S),s>Ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $p(i,e,t){let n=new Li(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eu(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ev(i,e,t){let n=new Float32Array(Tr),s=new B(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Qp(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function em(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function lf(){return`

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
	`}function tv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===pl||c===ml,u=c===_r||c===yr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new nu(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new nu(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function iv(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let M=0,v=b.length;M<v;M+=3){let S=b[M+0],T=b[M+1],A=b[M+2];d.push(S,T,T,A,A,S)}}else if(m!==void 0){let b=m.array;x=m.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let S=M+0,T=M+1,A=M+2;d.push(S,T,T,A,A,S)}}else return;let g=new(Vh(d)?ua:la)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function sv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ov(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*h),A=new aa(T,v,S,h);A.type=ni,A.needsUpdate=!0;let R=M*4;for(let y=0;y<h;y++){let E=g[y],I=p[y],O=b[y],D=v*S*4*y;for(let N=0;N<E.count;N++){let k=N*R;f===!0&&(s.fromBufferAttribute(E,N),T[D+k+0]=s.x,T[D+k+1]=s.y,T[D+k+2]=s.z,T[D+k+3]=0),m===!0&&(s.fromBufferAttribute(I,N),T[D+k+4]=s.x,T[D+k+5]=s.y,T[D+k+6]=s.z,T[D+k+7]=0),x===!0&&(s.fromBufferAttribute(O,N),T[D+k+8]=s.x,T[D+k+9]=s.y,T[D+k+10]=s.z,T[D+k+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new we(v,S)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function av(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function Co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function su(i,e){let t=im[e];t===void 0&&(t=new Int32Array(e),im[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;om.set(n),i.uniformMatrix2fv(this.addr,!1,om),en(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;rm.set(n),i.uniformMatrix3fv(this.addr,!1,rm),en(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;sm.set(n),i.uniformMatrix4fv(this.addr,!1,sm),en(t,n)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tm.compareFunction=Oh,r=tm):r=ym,t.setTexture2D(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mm,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bm,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vm,s)}function Av(i){switch(i){case 5126:return cv;case 35664:return lv;case 35665:return uv;case 35666:return hv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return vv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=Co(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){let t=Co(e,this.size,3);i.uniform3fv(this.addr,t)}function Pv(i,e){let t=Co(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dv(i,e){let t=Co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=Co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function kv(i,e){i.uniform1uiv(this.addr,e)}function zv(i,e){i.uniform2uiv(this.addr,e)}function Vv(i,e){i.uniform3uiv(this.addr,e)}function Hv(i,e){i.uniform4uiv(this.addr,e)}function Gv(i,e,t){let n=this.cache,s=e.length,r=su(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ym,r[o])}function Wv(i,e,t){let n=this.cache,s=e.length,r=su(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mm,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=su(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bm,r[o])}function qv(i,e,t){let n=this.cache,s=e.length,r=su(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vm,r[o])}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function am(i,e){i.seq.push(e),i.map[e.id]=e}function Zv(i,e,t){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){am(t,l===void 0?new ef(a,i,e):new tf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new nf(a),am(t,h)),t=h}}}function cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function jv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function $v(i){ft._getMatrix(lm,ft.workingColorSpace,i);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jv(i.getShaderSource(e),a)}else return r}function Qv(i,e){let t=$v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e1(i,e){let t;switch(e){case Mp:t="Linear";break;case bp:t="Reinhard";break;case Sp:t="Cineon";break;case wp:t="ACESFilmic";break;case Ep:t="AgX";break;case Ap:t="Neutral";break;case Tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function t1(){ft.getLuminanceCoefficients(tu);let i=tu.x.toFixed(4),e=tu.y.toFixed(4),t=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function i1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ya(i){return i!==""}function hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function sf(i){return i.replace(r1,a1)}function a1(i,e){let t=ot[e];if(t===void 0){let n=o1.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sf(t)}function dm(i){return i.replace(c1,l1)}function l1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function u1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ol?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function h1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case yr:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yr&&(e="ENVMAP_MODE_REFRACTION"),e}function d1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function p1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function m1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=u1(t),l=h1(t),u=f1(t),h=d1(t),d=p1(t),f=n1(t),m=i1(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ya).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(g=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?ot.tonemapping_pars_fragment:"",t.toneMapping!==ps?e1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),t1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=sf(o),o=hm(o,t),o=fm(o,t),a=sf(a),a=hm(a,t),a=fm(a,t),o=dm(o),a=dm(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+o,v=b+p+a,S=cm(s,s.VERTEX_SHADER,M),T=cm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(T)||"",N=I.trim(),k=O.trim(),H=D.trim(),G=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let ue=um(s,S,"vertex"),de=um(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+ue+`
`+de)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(ee=!1);ee&&(E.diagnostics={runnable:G,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(S),s.deleteShader(T),R=new Ro(s,x),_=s1(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Kv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}function x1(i,e,t,n,s,r,o){let a=new ca,c=new rf,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,E,I,O){let D=I.fog,N=O.geometry,k=_.isMeshStandardMaterial?I.environment:null,H=(_.isMeshStandardMaterial?t:e).get(_.envMap||k),G=H&&H.mapping===Va?H.image.height:null,ee=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ue=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=ue!==void 0?ue.length:0,Re=0;N.morphAttributes.position!==void 0&&(Re=1),N.morphAttributes.normal!==void 0&&(Re=2),N.morphAttributes.color!==void 0&&(Re=3);let Ee,Ye,$e,re;if(ee){let pt=zi[ee];Ee=pt.vertexShader,Ye=pt.fragmentShader}else Ee=_.vertexShader,Ye=_.fragmentShader,c.update(_),$e=c.getVertexShaderID(_),re=c.getFragmentShaderID(_);let $=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),ne=O.isInstancedMesh===!0,ce=O.isBatchedMesh===!0,Ne=!!_.map,be=!!_.matcap,L=!!H,J=!!_.aoMap,Q=!!_.lightMap,ie=!!_.bumpMap,te=!!_.normalMap,me=!!_.displacementMap,oe=!!_.emissiveMap,se=!!_.metalnessMap,Oe=!!_.roughnessMap,Ue=_.anisotropy>0,P=_.clearcoat>0,w=_.dispersion>0,Y=_.iridescence>0,U=_.sheen>0,F=_.transmission>0,W=Ue&&!!_.anisotropyMap,ae=P&&!!_.clearcoatMap,fe=P&&!!_.clearcoatNormalMap,Ce=P&&!!_.clearcoatRoughnessMap,Ae=Y&&!!_.iridescenceMap,xe=Y&&!!_.iridescenceThicknessMap,Ie=U&&!!_.sheenColorMap,je=U&&!!_.sheenRoughnessMap,Ve=!!_.specularMap,Pe=!!_.specularColorMap,et=!!_.specularIntensityMap,V=F&&!!_.transmissionMap,he=F&&!!_.thicknessMap,ye=!!_.gradientMap,Te=!!_.alphaMap,ge=_.alphaTest>0,le=!!_.alphaHash,ke=!!_.extensions,Qe=ps;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let _t={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:Ye,defines:_.defines,customVertexShaderID:$e,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ce,batchingColor:ce&&O._colorsTexture!==null,instancing:ne,instancingColor:ne&&O.instanceColor!==null,instancingMorph:ne&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:mn,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:be,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:G,aoMap:J,lightMap:Q,bumpMap:ie,normalMap:te,displacementMap:d&&me,emissiveMap:oe,normalMapObjectSpace:te&&_.normalMapType===Pp,normalMapTangentSpace:te&&_.normalMapType===Fh,metalnessMap:se,roughnessMap:Oe,anisotropy:Ue,anisotropyMap:W,clearcoat:P,clearcoatMap:ae,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:w,iridescence:Y,iridescenceMap:Ae,iridescenceThicknessMap:xe,sheen:U,sheenColorMap:Ie,sheenRoughnessMap:je,specularMap:Ve,specularColorMap:Pe,specularIntensityMap:et,transmission:F,transmissionMap:V,thicknessMap:he,gradientMap:ye,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:ge,alphaHash:le,combine:_.combine,mapUv:Ne&&x(_.map.channel),aoMapUv:J&&x(_.aoMap.channel),lightMapUv:Q&&x(_.lightMap.channel),bumpMapUv:ie&&x(_.bumpMap.channel),normalMapUv:te&&x(_.normalMap.channel),displacementMapUv:me&&x(_.displacementMap.channel),emissiveMapUv:oe&&x(_.emissiveMap.channel),metalnessMapUv:se&&x(_.metalnessMap.channel),roughnessMapUv:Oe&&x(_.roughnessMap.channel),anisotropyMapUv:W&&x(_.anisotropyMap.channel),clearcoatMapUv:ae&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(_.sheenRoughnessMap.channel),specularMapUv:Ve&&x(_.specularMap.channel),specularColorMapUv:Pe&&x(_.specularColorMap.channel),specularIntensityMapUv:et&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:he&&x(_.thicknessMap.channel),alphaMapUv:Te&&x(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(te||Ue),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(Ne||Te),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Re,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:oe&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(b(y,_),M(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function b(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=m[_.type],E;if(y){let I=zi[y];E=Hp.clone(I.uniforms)}else E=_.uniforms;return E}function S(_,y){let E;for(let I=0,O=u.length;I<O;I++){let D=u[I];if(D.cacheKey===y){E=D,++E.usedTimes;break}}return E===void 0&&(E=new m1(i,y,_,r),u.push(E)),E}function T(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function A(_){c.remove(_)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function _1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||y1),n.length>1&&n.sort(d||mm),s.length>1&&s.sort(d||mm)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function v1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new gm,i.set(n,[o])):s>=r.length?(o=new gm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function M1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Je};break;case"SpotLight":t={position:new B,direction:new B,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function b1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function w1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T1(i){let e=new M1,t=b1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new tt,o=new tt;function a(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,M=0,v=0,S=0,T=0,A=0;l.sort(w1);for(let _=0,y=l.length;_<y;_++){let E=l[_],I=E.color,O=E.intensity,D=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=I.r*O,h+=I.g*O,d+=I.b*O;else if(E.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(E.sh.coefficients[k],O);A++}else if(E.isDirectionalLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,G=t.get(E);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=k,f++}else if(E.isSpotLight){let k=e.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(I).multiplyScalar(O),k.distance=D,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[x]=k;let H=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,H.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=H.matrix,E.castShadow){let G=t.get(E);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=N,v++}x++}else if(E.isRectAreaLight){let k=e.get(E);k.color.copy(I).multiplyScalar(O),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=k,g++}else if(E.isPointLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let H=E.shadow,G=t.get(E);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=k,m++}else if(E.isHemisphereLight){let k=e.get(E);k.skyColor.copy(E.color).multiplyScalar(O),k.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=A,n.version=S1++)}function c(l,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function xm(i){let e=new T1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function E1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new xm(i),e.set(s,[a])):r>=o.length?(a=new xm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function C1(i,e,t){let n=new fo,s=new we,r=new we,o=new ct,a=new _o({depthPacking:$l}),c=new $c,l={},u=t.maxTextureSize,h={[Kn]:Un,[Un]:Kn,[Zt]:Zt},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ds),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=p!==ki&&this.type===ki,D=p===ki&&this.type!==ki;for(let N=0,k=T.length;N<k;N++){let H=T[N],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();if(s.multiply(ee),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y)),G.map===null||O===!0||D===!0){let de=this.type!==ki?{minFilter:pn,magFilter:pn}:{};G.map!==null&&G.map.dispose(),G.map=new Li(s.x,s.y,de),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let ue=G.getViewportCount();for(let de=0;de<ue;de++){let Re=G.getViewport(de);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),I.viewport(o),G.updateMatrices(H,de),n=G.getFrustum(),v(A,R,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===ki&&b(G,R),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,y,E)};function b(T,A){let R=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Li(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,f,x,null)}function M(T,A,R,_){let y=null,E=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)y=E;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=y.uuid,O=A.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let N=D[O];N===void 0&&(N=y.clone(),D[O]=N,A.addEventListener("dispose",S)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,_===ki?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=R}return y}function v(T,A,R,_,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===ki)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let O=e.update(T),D=T.material;if(Array.isArray(D)){let N=O.groups;for(let k=0,H=N.length;k<H;k++){let G=N[k],ee=D[G.materialIndex];if(ee&&ee.visible){let ue=M(T,ee,_,y);T.onBeforeShadow(i,T,A,R,O,ue,G),i.renderBufferDirect(R,null,O,ue,T,G),T.onAfterShadow(i,T,A,R,O,ue,G)}}}else if(D.visible){let N=M(T,D,_,y);T.onBeforeShadow(i,T,A,R,O,N,null),i.renderBufferDirect(R,null,O,N,T,null),T.onAfterShadow(i,T,A,R,O,N,null)}}let I=T.children;for(let O=0,D=I.length;O<D;O++)v(I[O],A,R,_,y)}function S(T){T.target.removeEventListener("dispose",S);for(let R in l){let _=l[R],y=T.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}function P1(i,e){function t(){let V=!1,he=new ct,ye=null,Te=new ct(0,0,0,0);return{setMask:function(ge){ye!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),ye=ge)},setLocked:function(ge){V=ge},setClear:function(ge,le,ke,Qe,_t){_t===!0&&(ge*=Qe,le*=Qe,ke*=Qe),he.set(ge,le,ke,Qe),Te.equals(he)===!1&&(i.clearColor(ge,le,ke,Qe),Te.copy(he))},reset:function(){V=!1,ye=null,Te.set(-1,0,0,0)}}}function n(){let V=!1,he=!1,ye=null,Te=null,ge=null;return{setReversed:function(le){if(he!==le){let ke=e.get("EXT_clip_control");le?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),he=le;let Qe=ge;ge=null,this.setClear(Qe)}},getReversed:function(){return he},setTest:function(le){le?$(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(le){ye!==le&&!V&&(i.depthMask(le),ye=le)},setFunc:function(le){if(he&&(le=I1[le]),Te!==le){switch(le){case al:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=le}},setLocked:function(le){V=le},setClear:function(le){ge!==le&&(he&&(le=1-le),i.clearDepth(le),ge=le)},reset:function(){V=!1,ye=null,Te=null,ge=null,he=!1}}}function s(){let V=!1,he=null,ye=null,Te=null,ge=null,le=null,ke=null,Qe=null,_t=null;return{setTest:function(pt){V||(pt?$(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(pt){he!==pt&&!V&&(i.stencilMask(pt),he=pt)},setFunc:function(pt,zn,Tn){(ye!==pt||Te!==zn||ge!==Tn)&&(i.stencilFunc(pt,zn,Tn),ye=pt,Te=zn,ge=Tn)},setOp:function(pt,zn,Tn){(le!==pt||ke!==zn||Qe!==Tn)&&(i.stencilOp(pt,zn,Tn),le=pt,ke=zn,Qe=Tn)},setLocked:function(pt){V=pt},setClear:function(pt){_t!==pt&&(i.clearStencil(pt),_t=pt)},reset:function(){V=!1,he=null,ye=null,Te=null,ge=null,le=null,ke=null,Qe=null,_t=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,M=null,v=null,S=null,T=null,A=new Je(0,0,0),R=0,_=!1,y=null,E=null,I=null,O=null,D=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=H>=2);let ee=null,ue={},de=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Ee=new ct().fromArray(de),Ye=new ct().fromArray(Re);function $e(V,he,ye,Te){let ge=new Uint8Array(4),le=i.createTexture();i.bindTexture(V,le),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ye;ke++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(he+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return le}let re={};re[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(ar),ie(!1),te(Mh),$(i.CULL_FACE),J(ds);function $(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function pe(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ne(V,he){return h[V]!==he?(i.bindFramebuffer(V,he),h[V]=he,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=he),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=he),!0):!1}function ce(V,he){let ye=f,Te=!1;if(V){ye=d.get(he),ye===void 0&&(ye=[],d.set(he,ye));let ge=V.textures;if(ye.length!==ge.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let le=0,ke=ge.length;le<ke;le++)ye[le]=i.COLOR_ATTACHMENT0+le;ye.length=ge.length,Te=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Te=!0);Te&&i.drawBuffers(ye)}function Ne(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let be={[Ds]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};be[sp]=i.MIN,be[rp]=i.MAX;let L={[op]:i.ZERO,[ap]:i.ONE,[cp]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[fp]:i.DST_COLOR,[up]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function J(V,he,ye,Te,ge,le,ke,Qe,_t,pt){if(V===ds){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),V!==tp){if(V!==g||pt!==_){if((p!==Ds||v!==Ds)&&(i.blendEquation(i.FUNC_ADD),p=Ds,v=Ds),pt)switch(V){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,M=null,S=null,T=null,A.set(0,0,0),R=0,g=V,_=pt}return}ge=ge||he,le=le||ye,ke=ke||Te,(he!==p||ge!==v)&&(i.blendEquationSeparate(be[he],be[ge]),p=he,v=ge),(ye!==b||Te!==M||le!==S||ke!==T)&&(i.blendFuncSeparate(L[ye],L[Te],L[le],L[ke]),b=ye,M=Te,S=le,T=ke),(Qe.equals(A)===!1||_t!==R)&&(i.blendColor(Qe.r,Qe.g,Qe.b,_t),A.copy(Qe),R=_t),g=V,_=!1}function Q(V,he){V.side===Zt?pe(i.CULL_FACE):$(i.CULL_FACE);let ye=V.side===Un;he&&(ye=!ye),ie(ye),V.blending===or&&V.transparent===!1?J(ds):J(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Te=V.stencilWrite;a.setTest(Te),Te&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),oe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(V){y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),y=V)}function te(V){V!==Qd?($(i.CULL_FACE),V!==E&&(V===Mh?i.cullFace(i.BACK):V===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),E=V}function me(V){V!==I&&(k&&i.lineWidth(V),I=V)}function oe(V,he,ye){V?($(i.POLYGON_OFFSET_FILL),(O!==he||D!==ye)&&(i.polygonOffset(he,ye),O=he,D=ye)):pe(i.POLYGON_OFFSET_FILL)}function se(V){V?$(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Oe(V){V===void 0&&(V=i.TEXTURE0+N-1),ee!==V&&(i.activeTexture(V),ee=V)}function Ue(V,he,ye){ye===void 0&&(ee===null?ye=i.TEXTURE0+N-1:ye=ee);let Te=ue[ye];Te===void 0&&(Te={type:void 0,texture:void 0},ue[ye]=Te),(Te.type!==V||Te.texture!==he)&&(ee!==ye&&(i.activeTexture(ye),ee=ye),i.bindTexture(V,he||re[V]),Te.type=V,Te.texture=he)}function P(){let V=ue[ee];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function U(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function F(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(V){Ee.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ee.copy(V))}function je(V){Ye.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Ye.copy(V))}function Ve(V,he){let ye=l.get(he);ye===void 0&&(ye=new WeakMap,l.set(he,ye));let Te=ye.get(V);Te===void 0&&(Te=i.getUniformBlockIndex(he,V.name),ye.set(V,Te))}function Pe(V,he){let Te=l.get(he).get(V);c.get(he)!==Te&&(i.uniformBlockBinding(he,Te,V.__bindingPointIndex),c.set(he,Te))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ue={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,M=null,v=null,S=null,T=null,A=new Je(0,0,0),R=0,_=!1,y=null,E=null,I=null,O=null,D=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:pe,bindFramebuffer:ne,drawBuffers:ce,useProgram:Ne,setBlending:J,setMaterial:Q,setFlipSided:ie,setCullFace:te,setLineWidth:me,setPolygonOffset:oe,setScissorTest:se,activeTexture:Oe,bindTexture:Ue,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:Y,texImage2D:Ae,texImage3D:xe,updateUBOMapping:Ve,uniformBlockBinding:Pe,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:U,texSubImage3D:F,compressedTexSubImage2D:W,compressedTexSubImage3D:ae,scissor:Ie,viewport:je,reset:et}}function L1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return f?new OffscreenCanvas(P,w):ro("canvas")}function x(P,w,Y){let U=1,F=Ue(P);if((F.width>Y||F.height>Y)&&(U=Y/Math.max(F.width,F.height)),U<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let W=Math.floor(U*F.width),ae=Math.floor(U*F.height);h===void 0&&(h=m(W,ae));let fe=w?m(W,ae):h;return fe.width=W,fe.height=ae,fe.getContext("2d").drawImage(P,0,0,W,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+W+"x"+ae+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,w,Y,U,F=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let W=w;if(w===i.RED&&(Y===i.FLOAT&&(W=i.R32F),Y===i.HALF_FLOAT&&(W=i.R16F),Y===i.UNSIGNED_BYTE&&(W=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(W=i.R8UI),Y===i.UNSIGNED_SHORT&&(W=i.R16UI),Y===i.UNSIGNED_INT&&(W=i.R32UI),Y===i.BYTE&&(W=i.R8I),Y===i.SHORT&&(W=i.R16I),Y===i.INT&&(W=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(W=i.RG32F),Y===i.HALF_FLOAT&&(W=i.RG16F),Y===i.UNSIGNED_BYTE&&(W=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(W=i.RG8UI),Y===i.UNSIGNED_SHORT&&(W=i.RG16UI),Y===i.UNSIGNED_INT&&(W=i.RG32UI),Y===i.BYTE&&(W=i.RG8I),Y===i.SHORT&&(W=i.RG16I),Y===i.INT&&(W=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(W=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(W=i.RGB16UI),Y===i.UNSIGNED_INT&&(W=i.RGB32UI),Y===i.BYTE&&(W=i.RGB8I),Y===i.SHORT&&(W=i.RGB16I),Y===i.INT&&(W=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),Y===i.UNSIGNED_INT&&(W=i.RGBA32UI),Y===i.BYTE&&(W=i.RGBA8I),Y===i.SHORT&&(W=i.RGBA16I),Y===i.INT&&(W=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),w===i.RGBA){let ae=F?ra:ft.getTransfer(U);Y===i.FLOAT&&(W=i.RGBA32F),Y===i.HALF_FLOAT&&(W=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(W=ae===At?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(P,w){let Y;return P?w===null||w===zs||w===So?Y=i.DEPTH24_STENCIL8:w===ni?Y=i.DEPTH32F_STENCIL8:w===Mo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zs||w===So?Y=i.DEPTH_COMPONENT24:w===ni?Y=i.DEPTH_COMPONENT32F:w===Mo&&(Y=i.DEPTH_COMPONENT16),Y}function S(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),R(w),w.isVideoTexture&&u.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),y(w)}function R(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Y=P.source,U=d.get(Y);if(U){let F=U[w.__cacheKey];F.usedTimes--,F.usedTimes===0&&_(P),Object.keys(U).length===0&&d.delete(Y)}n.remove(P)}function _(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Y=P.source,U=d.get(Y);delete U[w.__cacheKey],o.memory.textures--}function y(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(w.__webglFramebuffer[U]))for(let F=0;F<w.__webglFramebuffer[U].length;F++)i.deleteFramebuffer(w.__webglFramebuffer[U][F]);else i.deleteFramebuffer(w.__webglFramebuffer[U]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[U])}else{if(Array.isArray(w.__webglFramebuffer))for(let U=0;U<w.__webglFramebuffer.length;U++)i.deleteFramebuffer(w.__webglFramebuffer[U]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let U=0;U<w.__webglColorRenderbuffer.length;U++)w.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[U]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=P.textures;for(let U=0,F=Y.length;U<F;U++){let W=n.get(Y[U]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(Y[U])}n.remove(P)}let E=0;function I(){E=0}function O(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function D(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function N(P,w){let Y=n.get(P);if(P.isVideoTexture&&se(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let U=P.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(Y,P,w);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function k(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){re(Y,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function H(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){re(Y,P,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function G(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){$(Y,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let ee={[Ns]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},ue={[pn]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},de={[Lp]:i.NEVER,[Bp]:i.ALWAYS,[Dp]:i.LESS,[Oh]:i.LEQUAL,[Np]:i.EQUAL,[Op]:i.GEQUAL,[Up]:i.GREATER,[Fp]:i.NOTEQUAL};function Re(P,w){if(w.type===ni&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===vo||w.magFilter===vr||w.magFilter===vi||w.minFilter===In||w.minFilter===vo||w.minFilter===vr||w.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ue[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,de[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==vr&&w.minFilter!==vi||w.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ee(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let U=w.source,F=d.get(U);F===void 0&&(F={},d.set(U,F));let W=D(w);if(W!==P.__cacheKey){F[W]===void 0&&(F[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),F[W].usedTimes++;let ae=F[P.__cacheKey];ae!==void 0&&(F[P.__cacheKey].usedTimes--,ae.usedTimes===0&&_(w)),P.__cacheKey=W,P.__webglTexture=F[W].texture}return Y}function Ye(P,w,Y){return Math.floor(Math.floor(P/Y)/w)}function $e(P,w,Y,U){let W=P.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,U,w.data);else{W.sort((xe,Ie)=>xe.start-Ie.start);let ae=0;for(let xe=1;xe<W.length;xe++){let Ie=W[ae],je=W[xe],Ve=Ie.start+Ie.count,Pe=Ye(je.start,w.width,4),et=Ye(Ie.start,w.width,4);je.start<=Ve+1&&Pe===et&&Ye(je.start+je.count-1,w.width,4)===Pe?Ie.count=Math.max(Ie.count,je.start+je.count-Ie.start):(++ae,W[ae]=je)}W.length=ae+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let xe=0,Ie=W.length;xe<Ie;xe++){let je=W[xe],Ve=Math.floor(je.start/4),Pe=Math.ceil(je.count/4),et=Ve%w.width,V=Math.floor(Ve/w.width),he=Pe,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,et,V,he,ye,Y,U,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function re(P,w,Y){let U=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=i.TEXTURE_3D);let F=Ee(P,w),W=w.source;t.bindTexture(U,P.__webglTexture,i.TEXTURE0+Y);let ae=n.get(W);if(W.version!==ae.__version||F===!0){t.activeTexture(i.TEXTURE0+Y);let fe=ft.getPrimaries(ft.workingColorSpace),Ce=w.colorSpace===ms?null:ft.getPrimaries(w.colorSpace),Ae=w.colorSpace===ms||fe===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let xe=x(w.image,!1,s.maxTextureSize);xe=Oe(w,xe);let Ie=r.convert(w.format,w.colorSpace),je=r.convert(w.type),Ve=M(w.internalFormat,Ie,je,w.colorSpace,w.isVideoTexture);Re(U,w);let Pe,et=w.mipmaps,V=w.isVideoTexture!==!0,he=ae.__version===void 0||F===!0,ye=W.dataReady,Te=S(w,xe);if(w.isDepthTexture)Ve=v(w.format===wo,w.type),he&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ve,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Ie,je,null));else if(w.isDataTexture)if(et.length>0){V&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Ve,et[0].width,et[0].height);for(let ge=0,le=et.length;ge<le;ge++)Pe=et[ge],V?ye&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Pe.width,Pe.height,Ie,je,Pe.data):t.texImage2D(i.TEXTURE_2D,ge,Ve,Pe.width,Pe.height,0,Ie,je,Pe.data);w.generateMipmaps=!1}else V?(he&&t.texStorage2D(i.TEXTURE_2D,Te,Ve,xe.width,xe.height),ye&&$e(w,xe,Ie,je)):t.texImage2D(i.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Ie,je,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){V&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ve,et[0].width,et[0].height,xe.depth);for(let ge=0,le=et.length;ge<le;ge++)if(Pe=et[ge],w.format!==$n)if(Ie!==null)if(V){if(ye)if(w.layerUpdates.size>0){let ke=qh(Pe.width,Pe.height,w.format,w.type);for(let Qe of w.layerUpdates){let _t=Pe.data.subarray(Qe*ke/Pe.data.BYTES_PER_ELEMENT,(Qe+1)*ke/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Qe,Pe.width,Pe.height,1,Ie,_t)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Pe.width,Pe.height,xe.depth,Ie,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ve,Pe.width,Pe.height,xe.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Pe.width,Pe.height,xe.depth,Ie,je,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ve,Pe.width,Pe.height,xe.depth,0,Ie,je,Pe.data)}else{V&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Ve,et[0].width,et[0].height);for(let ge=0,le=et.length;ge<le;ge++)Pe=et[ge],w.format!==$n?Ie!==null?V?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ve,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ye&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Pe.width,Pe.height,Ie,je,Pe.data):t.texImage2D(i.TEXTURE_2D,ge,Ve,Pe.width,Pe.height,0,Ie,je,Pe.data)}else if(w.isDataArrayTexture)if(V){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ve,xe.width,xe.height,xe.depth),ye)if(w.layerUpdates.size>0){let ge=qh(xe.width,xe.height,w.format,w.type);for(let le of w.layerUpdates){let ke=xe.data.subarray(le*ge/xe.data.BYTES_PER_ELEMENT,(le+1)*ge/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,xe.width,xe.height,1,Ie,je,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ie,je,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,xe.width,xe.height,xe.depth,0,Ie,je,xe.data);else if(w.isData3DTexture)V?(he&&t.texStorage3D(i.TEXTURE_3D,Te,Ve,xe.width,xe.height,xe.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ie,je,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,xe.width,xe.height,xe.depth,0,Ie,je,xe.data);else if(w.isFramebufferTexture){if(he)if(V)t.texStorage2D(i.TEXTURE_2D,Te,Ve,xe.width,xe.height);else{let ge=xe.width,le=xe.height;for(let ke=0;ke<Te;ke++)t.texImage2D(i.TEXTURE_2D,ke,Ve,ge,le,0,Ie,je,null),ge>>=1,le>>=1}}else if(et.length>0){if(V&&he){let ge=Ue(et[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ve,ge.width,ge.height)}for(let ge=0,le=et.length;ge<le;ge++)Pe=et[ge],V?ye&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie,je,Pe):t.texImage2D(i.TEXTURE_2D,ge,Ve,Ie,je,Pe);w.generateMipmaps=!1}else if(V){if(he){let ge=Ue(xe);t.texStorage2D(i.TEXTURE_2D,Te,Ve,ge.width,ge.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,je,xe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ie,je,xe);g(w)&&p(U),ae.__version=W.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,Y){if(w.image.length!==6)return;let U=Ee(P,w),F=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let W=n.get(F);if(F.version!==W.__version||U===!0){t.activeTexture(i.TEXTURE0+Y);let ae=ft.getPrimaries(ft.workingColorSpace),fe=w.colorSpace===ms?null:ft.getPrimaries(w.colorSpace),Ce=w.colorSpace===ms||ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,xe=w.image[0]&&w.image[0].isDataTexture,Ie=[];for(let le=0;le<6;le++)!Ae&&!xe?Ie[le]=x(w.image[le],!0,s.maxCubemapSize):Ie[le]=xe?w.image[le].image:w.image[le],Ie[le]=Oe(w,Ie[le]);let je=Ie[0],Ve=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),et=M(w.internalFormat,Ve,Pe,w.colorSpace),V=w.isVideoTexture!==!0,he=W.__version===void 0||U===!0,ye=F.dataReady,Te=S(w,je);Re(i.TEXTURE_CUBE_MAP,w);let ge;if(Ae){V&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,et,je.width,je.height);for(let le=0;le<6;le++){ge=Ie[le].mipmaps;for(let ke=0;ke<ge.length;ke++){let Qe=ge[ke];w.format!==$n?Ve!==null?V?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,0,0,Qe.width,Qe.height,Ve,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,et,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,0,0,Qe.width,Qe.height,Ve,Pe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,et,Qe.width,Qe.height,0,Ve,Pe,Qe.data)}}}else{if(ge=w.mipmaps,V&&he){ge.length>0&&Te++;let le=Ue(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,et,le.width,le.height)}for(let le=0;le<6;le++)if(xe){V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ie[le].width,Ie[le].height,Ve,Pe,Ie[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,et,Ie[le].width,Ie[le].height,0,Ve,Pe,Ie[le].data);for(let ke=0;ke<ge.length;ke++){let _t=ge[ke].image[le].image;V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,0,0,_t.width,_t.height,Ve,Pe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,et,_t.width,_t.height,0,Ve,Pe,_t.data)}}else{V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ve,Pe,Ie[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,et,Ve,Pe,Ie[le]);for(let ke=0;ke<ge.length;ke++){let Qe=ge[ke];V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,0,0,Ve,Pe,Qe.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,et,Ve,Pe,Qe.image[le])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),W.__version=F.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function pe(P,w,Y,U,F,W){let ae=r.convert(Y.format,Y.colorSpace),fe=r.convert(Y.type),Ce=M(Y.internalFormat,ae,fe,Y.colorSpace),Ae=n.get(w),xe=n.get(Y);if(xe.__renderTarget=w,!Ae.__hasExternalTextures){let Ie=Math.max(1,w.width>>W),je=Math.max(1,w.height>>W);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?t.texImage3D(F,W,Ce,Ie,je,w.depth,0,ae,fe,null):t.texImage2D(F,W,Ce,Ie,je,0,ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),oe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,F,xe.__webglTexture,0,me(w)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,F,xe.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(P,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let U=w.depthTexture,F=U&&U.isDepthTexture?U.type:null,W=v(w.stencilBuffer,F),ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=me(w);oe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,W,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,W,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,P)}else{let U=w.textures;for(let F=0;F<U.length;F++){let W=U[F],ae=r.convert(W.format,W.colorSpace),fe=r.convert(W.type),Ce=M(W.internalFormat,ae,fe,W.colorSpace),Ae=me(w);Y&&oe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Ce,w.width,w.height):oe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(w.depthTexture);U.__renderTarget=w,(!U.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let F=U.__webglTexture,W=me(w);if(w.depthTexture.format===so)oe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0);else if(w.depthTexture.format===wo)oe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function Ne(P){let w=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let U=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let F=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",F)};U.addEventListener("dispose",F),w.__depthDisposeCallback=F}w.__boundDepthTexture=U}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let U=P.texture.mipmaps;U&&U.length>0?ce(w.__webglFramebuffer[0],P):ce(w.__webglFramebuffer,P)}else if(Y){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=i.createRenderbuffer(),ne(w.__webglDepthbuffer[U],P,!1);else{let F=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,W)}}else{let U=P.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ne(w.__webglDepthbuffer,P,!1);else{let F=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,w,Y){let U=n.get(P);w!==void 0&&pe(U.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ne(P)}function L(P){let w=P.texture,Y=n.get(P),U=n.get(w);P.addEventListener("dispose",A);let F=P.textures,W=P.isWebGLCubeRenderTarget===!0,ae=F.length>1;if(ae||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=w.version,o.memory.textures++),W){Y.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)Y.__webglFramebuffer[fe][Ce]=i.createFramebuffer()}else Y.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)Y.__webglFramebuffer[fe]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ae)for(let fe=0,Ce=F.length;fe<Ce;fe++){let Ae=n.get(F[fe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&oe(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let fe=0;fe<F.length;fe++){let Ce=F[fe];Y.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]);let Ae=r.convert(Ce.format,Ce.colorSpace),xe=r.convert(Ce.type),Ie=M(Ce.internalFormat,Ae,xe,Ce.colorSpace,P.isXRRenderTarget===!0),je=me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Ie,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Y.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Re(i.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)pe(Y.__webglFramebuffer[fe][Ce],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else pe(Y.__webglFramebuffer[fe],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let fe=0,Ce=F.length;fe<Ce;fe++){let Ae=F[fe],xe=n.get(Ae),Ie=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,xe.__webglTexture),Re(Ie,Ae),pe(Y.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+fe,Ie,0),g(Ae)&&p(Ie)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,U.__webglTexture),Re(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)pe(Y.__webglFramebuffer[Ce],P,w,i.COLOR_ATTACHMENT0,fe,Ce);else pe(Y.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,fe,0);g(w)&&p(fe),t.unbindTexture()}P.depthBuffer&&Ne(P)}function J(P){let w=P.textures;for(let Y=0,U=w.length;Y<U;Y++){let F=w[Y];if(g(F)){let W=b(P),ae=n.get(F).__webglTexture;t.bindTexture(W,ae),p(W),t.unbindTexture()}}}let Q=[],ie=[];function te(P){if(P.samples>0){if(oe(P)===!1){let w=P.textures,Y=P.width,U=P.height,F=i.COLOR_BUFFER_BIT,W=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(P),fe=w.length>1;if(fe)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);let Ce=P.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Ae]);let xe=n.get(w[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,Y,U,0,0,Y,U,F,i.NEAREST),c===!0&&(Q.length=0,ie.length=0,Q.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(W),ie.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Ae]);let xe=n.get(w[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function me(P){return Math.min(s.maxSamples,P.samples)}function oe(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function se(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Oe(P,w){let Y=P.colorSpace,U=P.format,F=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==mn&&Y!==ms&&(ft.getTransfer(Y)===At?(U!==$n||F!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=be,this.setupRenderTarget=L,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=oe}function D1(i,e){function t(n,s=ms){let r,o=ft.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===bo)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===$n)return i.RGBA;if(n===so)return i.DEPTH_COMPONENT;if(n===wo)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Ha||n===Ga||n===Wa||n===Xa)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===El||n===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Kl||n===Jl||n===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===So?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function O1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,v=b.envMapRotation;M&&(g.envMap.value=M,Sr.copy(v),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),g.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(Sr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function l(b,M){let v=s[b.id];v===void 0&&(m(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(b,S);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function u(b){let M=h();b.__bindingPointIndex=M;let v=i.createBuffer(),S=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=v.length;T<A;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,y=R.length;_<y;_++){let E=R[_];if(f(E,T,_,S)===!0){let I=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],D=0;for(let N=0;N<O.length;N++){let k=O[N],H=x(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+D,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,v,S){let T=b.value,A=M+"_"+v;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{let R=S[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return S[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(b){let M=b.uniforms,v=0,S=16;for(let A=0,R=M.length;A<R;A++){let _=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,E=_.length;y<E;y++){let I=_[y],O=Array.isArray(I.value)?I.value:[I.value];for(let D=0,N=O.length;D<N;D++){let k=O[D],H=x(k),G=v%S,ee=G%H.boundary,ue=G+ee;v+=ee,ue!==0&&S-ue<H.storage&&(v+=S-ue),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=H.storage}}}let T=v%S;return T>0&&(v+=S-T),b.__size=v,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var fx,dx,px,mx,gx,xx,_x,yx,vx,Mx,bx,Sx,wx,Tx,Ex,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,Yx,Zx,Kx,Jx,jx,$x,Qx,e_,t_,n_,i_,s_,r_,o_,a_,c_,l_,u_,h_,f_,d_,p_,m_,g_,x_,__,y_,v_,M_,b_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,V_,H_,G_,W_,X_,q_,Y_,Z_,K_,J_,j_,$_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,uy,hy,fy,dy,py,my,gy,xy,_y,yy,vy,My,by,Sy,wy,Ty,Ey,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,Oy,By,ky,zy,Vy,Hy,Gy,Wy,ot,De,zi,Ql,br,Xy,Ao,Kp,Tr,Zh,Jp,Kh,Jh,jh,$h,wr,Eo,jp,$y,nu,ym,tm,vm,Mm,bm,nm,im,sm,rm,om,ef,tf,nf,Qh,Ro,Kv,Jv,lm,tu,r1,o1,c1,g1,rf,of,S1,A1,R1,I1,N1,U1,af,cf,Sr,F1,iu,Vi=dn(()=>{Yh();Yh();fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,h_=`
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Cy=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Uy=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,ky=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Hy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:fx,alphahash_pars_fragment:dx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:_x,aomap_pars_fragment:yx,batching_pars_vertex:vx,batching_vertex:Mx,begin_vertex:bx,beginnormal_vertex:Sx,bsdfs:wx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,cube_uv_reflection_fragment:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Vx,colorspace_fragment:Hx,colorspace_pars_fragment:Gx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:qx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:s_,envmap_vertex:Zx,fog_vertex:Kx,fog_pars_vertex:Jx,fog_fragment:jx,fog_pars_fragment:$x,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:c_,lights_physical_fragment:l_,lights_physical_pars_fragment:u_,lights_fragment_begin:h_,lights_fragment_maps:f_,lights_fragment_end:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:__,map_pars_fragment:y_,map_particle_fragment:v_,map_particle_pars_fragment:M_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:S_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:E_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:D_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:V_,project_vertex:H_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:Z_,shadowmap_vertex:K_,shadowmask_pars_fragment:J_,skinbase_vertex:j_,skinning_pars_vertex:$_,skinning_vertex:Q_,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:cy,uv_vertex:ly,worldpos_vertex:uy,background_vert:hy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:_y,distanceRGBA_vert:yy,distanceRGBA_frag:vy,equirect_vert:My,equirect_frag:by,linedashed_vert:Sy,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ey,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Vy,shadow_frag:Hy,sprite_vert:Gy,sprite_frag:Wy},De={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},zi={basic:{uniforms:Sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Je(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Sn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Sn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Je(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Sn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Sn([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Sn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Sn([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Sn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Sn([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Sn([De.common,De.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Sn([De.lights,De.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};zi.physical={uniforms:Sn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};Ql={r:0,b:0,g:0},br=new Jn,Xy=new tt;Ao=4,Kp=[.125,.215,.35,.446,.526,.582],Tr=20,Zh=new yi,Jp=new Je,Kh=null,Jh=0,jh=0,$h=!1,wr=(1+Math.sqrt(5))/2,Eo=1/wr,jp=[new B(-wr,Eo,0),new B(wr,Eo,0),new B(-Eo,0,wr),new B(Eo,0,wr),new B(0,wr,-Eo),new B(0,wr,Eo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],$y=new B,nu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$y}=r;Kh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kh,Jh,jh),this._renderer.xr.enabled=$h,e.scissorTest=!1,eu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:bo,format:$n,colorSpace:mn,depthBuffer:!1},s=$p(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$p(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(r)),this._blurMaterial=ev(r,e,t)}return s}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,Zh)}_sceneToCubeUV(e,t,n,s,r){let c=new on(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Jp),h.toneMapping=ps,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Dn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),g=new Rt(new Us,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Jp),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let S=this._cubeSize;eu(s,v*S,M>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_r||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=em()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;eu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jp[(s-r-1)%jp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Rt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Tr;g>Tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Tr}`);let p=[],b=0;for(let A=0;A<Tr;++A){let R=A/x,_=Math.exp(-R*R/2);p.push(_),A===0?b+=_:A<g&&(b+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],S=3*v*(s>M-Ao?s-M+Ao:0),T=4*(this._cubeSize-v);eu(t,S,T,3*v,2*v),c.setRenderTarget(t),c.render(h,Zh)}};ym=new cn,tm=new _a(1,1),vm=new aa,Mm=new Hc,bm=new fa,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),om=new Float32Array(4);ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}},tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},nf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;Ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Kv=37297,Jv=0;lm=new nt;tu=new B;r1=/^[ \t]*#include +<([\w\d./]+)>/gm;o1=new Map;c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;g1=0,rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new of(e),t.set(e,n)),n}},of=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};S1=0;A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`;I1={[al]:cl,[ll]:fl,[ul]:dl,[ar]:hl,[cl]:al,[fl]:ll,[dl]:ul,[hl]:ar};N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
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

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:N1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new af,p={},b=t.getContextAttributes(),M=null,v=null,S=[],T=[],A=new we,R=null,_=new on;_.viewport=new ct;let y=new on;y.viewport=new ct;let E=[_,y],I=new rl,O=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let $=S[re];return $===void 0&&($=new co,S[re]=$),$.getTargetRaySpace()},this.getControllerGrip=function(re){let $=S[re];return $===void 0&&($=new co,S[re]=$),$.getGripSpace()},this.getHand=function(re){let $=S[re];return $===void 0&&($=new co,S[re]=$),$.getHandSpace()};function N(re){let $=T.indexOf(re.inputSource);if($===-1)return;let pe=S[$];pe!==void 0&&(pe.update(re.inputSource,re.frame,l||o),pe.dispatchEvent({type:re.type,data:re.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let re=0;re<S.length;re++){let $=T[re];$!==null&&(T[re]=null,S[re].disconnect($))}O=null,D=null,g.reset();for(let re in p)delete p[re];e.setRenderTarget(M),f=null,d=null,h=null,s=null,v=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ne=null,ce=null;b.depth&&(ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?wo:so,ne=b.stencil?So:zs);let Ne={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Li(d.textureWidth,d.textureHeight,{format:$n,type:Mi,depthTexture:new _a(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Li(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(re){for(let $=0;$<re.removed.length;$++){let pe=re.removed[$],ne=T.indexOf(pe);ne>=0&&(T[ne]=null,S[ne].disconnect(pe))}for(let $=0;$<re.added.length;$++){let pe=re.added[$],ne=T.indexOf(pe);if(ne===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=T.length){T.push(pe),ne=Ne;break}else if(T[Ne]===null){T[Ne]=pe,ne=Ne;break}if(ne===-1)break}let ce=S[ne];ce&&ce.connect(pe)}}let G=new B,ee=new B;function ue(re,$,pe){G.setFromMatrixPosition($.matrixWorld),ee.setFromMatrixPosition(pe.matrixWorld);let ne=G.distanceTo(ee),ce=$.projectionMatrix.elements,Ne=pe.projectionMatrix.elements,be=ce[14]/(ce[10]-1),L=ce[14]/(ce[10]+1),J=(ce[9]+1)/ce[5],Q=(ce[9]-1)/ce[5],ie=(ce[8]-1)/ce[0],te=(Ne[8]+1)/Ne[0],me=be*ie,oe=be*te,se=ne/(-ie+te),Oe=se*-ie;if($.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Oe),re.translateZ(se),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),ce[10]===-1)re.projectionMatrix.copy($.projectionMatrix),re.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ue=be+se,P=L+se,w=me-Oe,Y=oe+(ne-Oe),U=J*L/P*Ue,F=Q*L/P*Ue;re.projectionMatrix.makePerspective(w,Y,U,F,Ue,P),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function de(re,$){$===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices($.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let $=re.near,pe=re.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),I.near=y.near=_.near=$,I.far=y.far=_.far=pe,(O!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,D=I.far),I.layers.mask=re.layers.mask|6,_.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let ne=re.parent,ce=I.cameras;de(I,ne);for(let Ne=0;Ne<ce.length;Ne++)de(ce[Ne],ne);ce.length===2?ue(I,_,y):I.projectionMatrix.copy(_.projectionMatrix),Re(re,I,ne)};function Re(re,$,pe){pe===null?re.matrix.copy($.matrixWorld):(re.matrix.copy(pe.matrixWorld),re.matrix.invert(),re.matrix.multiply($.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy($.projectionMatrix),re.projectionMatrixInverse.copy($.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ur*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(re){c=re,d!==null&&(d.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(re){return p[re]};let Ee=null;function Ye(re,$){if(u=$.getViewerPose(l||o),m=$,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ne=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,ne=!0);for(let L=0;L<pe.length;L++){let J=pe[L],Q=null;if(f!==null)Q=f.getViewport(J);else{let te=h.getViewSubImage(d,J);Q=te.viewport,L===0&&(e.setRenderTargetTextures(v,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(v))}let ie=E[L];ie===void 0&&(ie=new on,ie.layers.enable(L),ie.viewport=new ct,E[L]=ie),ie.matrix.fromArray(J.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(J.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(I.matrix.copy(ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ne===!0&&I.cameras.push(ie)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let L=h.getDepthInformation(pe[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<pe.length;L++){let J=pe[L].camera;if(J){let Q=p[J];Q||(Q=new ya,p[J]=Q);let ie=h.getCameraImage(J);Q.sourceTexture=ie}}}}for(let pe=0;pe<S.length;pe++){let ne=T[pe],ce=S[pe];ne!==null&&ce!==void 0&&ce.update(ne,$,l||o)}Ee&&Ee(re,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let $e=new _m;$e.setAnimationLoop(Ye),this.setAnimationLoop=function(re){Ee=re},this.dispose=function(){}}},Sr=new Jn,F1=new tt;iu=class{constructor(e={}){let{canvas:t=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=$t;let T=0,A=0,R=null,_=-1,y=null,E=new ct,I=new ct,O=null,D=new Je(0),N=0,k=t.width,H=t.height,G=1,ee=null,ue=null,de=new ct(0,0,k,H),Re=new ct(0,0,k,H),Ee=!1,Ye=new fo,$e=!1,re=!1,$=new tt,pe=new B,ne=new ct,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function be(){return R===null?G:1}let L=n;function J(C,q){return t.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),L===null){let q="webgl2";if(L=J(q,C),L===null)throw J(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,ie,te,me,oe,se,Oe,Ue,P,w,Y,U,F,W,ae,fe,Ce,Ae,xe,Ie,je,Ve,Pe,et;function V(){Q=new nv(L),Q.init(),Ve=new D1(L,Q),ie=new Ky(L,Q,e,Ve),te=new P1(L,Q),ie.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),me=new rv(L),oe=new _1,se=new L1(L,Q,te,oe,ie,Ve,me),Oe=new jy(v),Ue=new tv(v),P=new hx(L),Pe=new Yy(L,P),w=new iv(L,P,me,Pe),Y=new av(L,w,P,me),xe=new ov(L,ie,se),fe=new Jy(oe),U=new x1(v,Oe,Ue,Q,ie,Pe,fe),F=new O1(v,oe),W=new v1,ae=new E1(Q),Ae=new qy(v,Oe,Ue,te,Y,f,c),Ce=new C1(v,Y,ie),et=new B1(L,me,ie,te),Ie=new Zy(L,Q,me),je=new sv(L,Q,me),me.programs=U.programs,v.capabilities=ie,v.extensions=Q,v.properties=oe,v.renderLists=W,v.shadowMap=Ce,v.state=te,v.info=me}V();let he=new cf(v,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(k,H,!1))},this.getSize=function(C){return C.set(k,H)},this.setSize=function(C,q,j=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,H=q,t.width=Math.floor(C*G),t.height=Math.floor(q*G),j===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(k*G,H*G).floor()},this.setDrawingBufferSize=function(C,q,j){k=C,H=q,G=j,t.width=Math.floor(C*j),t.height=Math.floor(q*j),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(de)},this.setViewport=function(C,q,j,K){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,q,j,K),te.viewport(E.copy(de).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(Re)},this.setScissor=function(C,q,j,K){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,q,j,K),te.scissor(I.copy(Re).multiplyScalar(G).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(C){te.setScissorTest(Ee=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){ue=C},this.getClearColor=function(C){return C.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,j=!0){let K=0;if(C){let X=!1;if(R!==null){let ve=R.texture.format;X=ve===Sl||ve===bl||ve===Ml}if(X){let ve=R.texture.type,Le=ve===Mi||ve===zs||ve===Mo||ve===So||ve===_l||ve===yl,Be=Ae.getClearColor(),Fe=Ae.getClearAlpha(),Ze=Be.r,Ke=Be.g,ze=Be.b;Le?(m[0]=Ze,m[1]=Ke,m[2]=ze,m[3]=Fe,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ze,x[1]=Ke,x[2]=ze,x[3]=Fe,L.clearBufferiv(L.COLOR,0,x))}else K|=L.COLOR_BUFFER_BIT}q&&(K|=L.DEPTH_BUFFER_BIT),j&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ae.dispose(),W.dispose(),ae.dispose(),oe.dispose(),Oe.dispose(),Ue.dispose(),Y.dispose(),Pe.dispose(),et.dispose(),U.dispose(),he.dispose(),he.removeEventListener("sessionstart",Tn),he.removeEventListener("sessionend",Ms),vt.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=me.autoReset,q=Ce.enabled,j=Ce.autoUpdate,K=Ce.needsUpdate,X=Ce.type;V(),me.autoReset=C,Ce.enabled=q,Ce.autoUpdate=j,Ce.needsUpdate=K,Ce.type=X}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){let q=C.target;q.removeEventListener("dispose",le),ke(q)}function ke(C){Qe(C),oe.remove(C)}function Qe(C){let q=oe.get(C).programs;q!==void 0&&(q.forEach(function(j){U.releaseProgram(j)}),C.isShaderMaterial&&U.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,j,K,X,ve){q===null&&(q=ce);let Le=X.isMesh&&X.matrixWorld.determinant()<0,Be=ic(C,q,j,K,X);te.setMaterial(K,Le);let Fe=j.index,Ze=1;if(K.wireframe===!0){if(Fe=w.getWireframeAttribute(j),Fe===void 0)return;Ze=2}let Ke=j.drawRange,ze=j.attributes.position,st=Ke.start*Ze,Mt=(Ke.start+Ke.count)*Ze;ve!==null&&(st=Math.max(st,ve.start*Ze),Mt=Math.min(Mt,(ve.start+ve.count)*Ze)),Fe!==null?(st=Math.max(st,0),Mt=Math.min(Mt,Fe.count)):ze!=null&&(st=Math.max(st,0),Mt=Math.min(Mt,ze.count));let It=Mt-st;if(It<0||It===1/0)return;Pe.setup(X,K,Be,j,Fe);let bt,St=Ie;if(Fe!==null&&(bt=P.get(Fe),St=je,St.setIndex(bt)),X.isMesh)K.wireframe===!0?(te.setLineWidth(K.wireframeLinewidth*be()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(X.isLine){let Se=K.linewidth;Se===void 0&&(Se=1),te.setLineWidth(Se*be()),X.isLineSegments?St.setMode(L.LINES):X.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else X.isPoints?St.setMode(L.POINTS):X.isSprite&&St.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Se=X._multiDrawStarts,Ut=X._multiDrawCounts,gt=X._multiDrawCount,En=Fe?P.get(Fe).bytesPerElement:1,Ki=oe.get(K).currentProgram.getUniforms();for(let yn=0;yn<gt;yn++)Ki.setValue(L,"_gl_DrawID",yn),St.render(Se[yn]/En,Ut[yn])}else if(X.isInstancedMesh)St.renderInstances(st,It,X.count);else if(j.isInstancedBufferGeometry){let Se=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ut=Math.min(j.instanceCount,Se);St.renderInstances(st,It,Ut)}else St.render(st,It)};function _t(C,q,j){C.transparent===!0&&C.side===Zt&&C.forceSinglePass===!1?(C.side=Un,C.needsUpdate=!0,wi(C,q,j),C.side=Kn,C.needsUpdate=!0,wi(C,q,j),C.side=Zt):wi(C,q,j)}this.compile=function(C,q,j=null){j===null&&(j=C),p=ae.get(j),p.init(q),M.push(p),j.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==j&&C.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let K=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){let Be=ve[Le];_t(Be,j,X),K.add(Be)}else _t(ve,j,X),K.add(ve)}),p=M.pop(),K},this.compileAsync=function(C,q,j=null){let K=this.compile(C,q,j);return new Promise(X=>{function ve(){if(K.forEach(function(Le){oe.get(Le).currentProgram.isReady()&&K.delete(Le)}),K.size===0){X(C);return}setTimeout(ve,10)}Q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let pt=null;function zn(C){pt&&pt(C)}function Tn(){vt.stop()}function Ms(){vt.start()}let vt=new _m;vt.setAnimationLoop(zn),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(C){pt=C,he.setAnimationLoop(C),C===null?vt.stop():vt.start()},he.addEventListener("sessionstart",Tn),he.addEventListener("sessionend",Ms),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(q),q=he.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,q,R),p=ae.get(C,M.length),p.init(q),M.push(p),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ye.setFromProjectionMatrix($,gi,q.reversedDepth),re=this.localClippingEnabled,$e=fe.init(this.clippingPlanes,re),g=W.get(C,b.length),g.init(),b.push(g),he.enabled===!0&&he.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&Ys(ve,q,-1/0,v.sortObjects)}Ys(C,q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ee,ue),Ne=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ne&&Ae.addToRenderList(g,C),this.info.render.frame++,$e===!0&&fe.beginShadows();let j=p.state.shadowsArray;Ce.render(j,C,q),$e===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,X=g.transmissive;if(p.setupLights(),q.isArrayCamera){let ve=q.cameras;if(X.length>0)for(let Le=0,Be=ve.length;Le<Be;Le++){let Fe=ve[Le];Si(K,X,C,Fe)}Ne&&Ae.render(C);for(let Le=0,Be=ve.length;Le<Be;Le++){let Fe=ve[Le];Pr(g,C,Fe,Fe.viewport)}}else X.length>0&&Si(K,X,C,q),Ne&&Ae.render(C),Pr(g,C,q);R!==null&&A===0&&(se.updateMultisampleRenderTarget(R),se.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,q),Pe.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],$e===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ys(C,q,j,K){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ye.intersectsSprite(C)){K&&ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);let Le=Y.update(C),Be=C.material;Be.visible&&g.push(C,Le,Be,j,ne.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ye.intersectsObject(C))){let Le=Y.update(C),Be=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ne.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ne.copy(Le.boundingSphere.center)),ne.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Be)){let Fe=Le.groups;for(let Ze=0,Ke=Fe.length;Ze<Ke;Ze++){let ze=Fe[Ze],st=Be[ze.materialIndex];st&&st.visible&&g.push(C,Le,st,j,ne.z,ze)}}else Be.visible&&g.push(C,Le,Be,j,ne.z,null)}}let ve=C.children;for(let Le=0,Be=ve.length;Le<Be;Le++)Ys(ve[Le],q,j,K)}function Pr(C,q,j,K){let X=C.opaque,ve=C.transmissive,Le=C.transparent;p.setupLightsView(j),$e===!0&&fe.setGlobalState(v.clippingPlanes,j),K&&te.viewport(E.copy(K)),X.length>0&&Lr(X,q,j),ve.length>0&&Lr(ve,q,j),Le.length>0&&Lr(Le,q,j),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Si(C,q,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Li(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?bo:Mi,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ve=p.state.transmissionRenderTarget[K.id],Le=K.viewport||E;ve.setSize(Le.z*v.transmissionResolutionScale,Le.w*v.transmissionResolutionScale);let Be=v.getRenderTarget(),Fe=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(D),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),Ne&&Ae.render(j);let Ke=v.toneMapping;v.toneMapping=ps;let ze=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),$e===!0&&fe.setGlobalState(v.clippingPlanes,K),Lr(C,j,K),se.updateMultisampleRenderTarget(ve),se.updateRenderTargetMipmap(ve),Q.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Mt=0,It=q.length;Mt<It;Mt++){let bt=q[Mt],St=bt.object,Se=bt.geometry,Ut=bt.material,gt=bt.group;if(Ut.side===Zt&&St.layers.test(K.layers)){let En=Ut.side;Ut.side=Un,Ut.needsUpdate=!0,Dr(St,j,K,Se,Ut,gt),Ut.side=En,Ut.needsUpdate=!0,st=!0}}st===!0&&(se.updateMultisampleRenderTarget(ve),se.updateRenderTargetMipmap(ve))}v.setRenderTarget(Be,Fe,Ze),v.setClearColor(D,N),ze!==void 0&&(K.viewport=ze),v.toneMapping=Ke}function Lr(C,q,j){let K=q.isScene===!0?q.overrideMaterial:null;for(let X=0,ve=C.length;X<ve;X++){let Le=C[X],Be=Le.object,Fe=Le.geometry,Ze=Le.group,Ke=Le.material;Ke.allowOverride===!0&&K!==null&&(Ke=K),Be.layers.test(j.layers)&&Dr(Be,q,j,Fe,Ke,Ze)}}function Dr(C,q,j,K,X,ve){C.onBeforeRender(v,q,j,K,X,ve),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(v,q,j,K,C,ve),X.transparent===!0&&X.side===Zt&&X.forceSinglePass===!1?(X.side=Un,X.needsUpdate=!0,v.renderBufferDirect(j,q,K,X,C,ve),X.side=Kn,X.needsUpdate=!0,v.renderBufferDirect(j,q,K,X,C,ve),X.side=Zt):v.renderBufferDirect(j,q,K,X,C,ve),C.onAfterRender(v,q,j,K,X,ve)}function wi(C,q,j){q.isScene!==!0&&(q=ce);let K=oe.get(C),X=p.state.lights,ve=p.state.shadowsArray,Le=X.state.version,Be=U.getParameters(C,X.state,ve,q,j),Fe=U.getProgramCacheKey(Be),Ze=K.programs;K.environment=C.isMeshStandardMaterial?q.environment:null,K.fog=q.fog,K.envMap=(C.isMeshStandardMaterial?Ue:Oe).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",le),Ze=new Map,K.programs=Ze);let Ke=Ze.get(Fe);if(Ke!==void 0){if(K.currentProgram===Ke&&K.lightsStateVersion===Le)return Nr(C,Be),Ke}else Be.uniforms=U.getUniforms(C),C.onBeforeCompile(Be,v),Ke=U.acquireProgram(Be,Fe),Ze.set(Fe,Ke),K.uniforms=Be.uniforms;let ze=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=fe.uniform),Nr(C,Be),K.needsLights=Ur(C),K.lightsStateVersion=Le,K.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.directionalShadowMap.value=X.state.directionalShadowMap,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotShadowMap.value=X.state.spotShadowMap,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMap.value=X.state.pointShadowMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Ke,K.uniformsList=null,Ke}function Zs(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Ro.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Nr(C,q){let j=oe.get(C);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function ic(C,q,j,K,X){q.isScene!==!0&&(q=ce),se.resetTextureUnits();let ve=q.fog,Le=K.isMeshStandardMaterial?q.environment:null,Be=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:mn,Fe=(K.isMeshStandardMaterial?Ue:Oe).get(K.envMap||Le),Ze=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,Mt=!!j.morphAttributes.color,It=ps;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=v.toneMapping);let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,St=bt!==void 0?bt.length:0,Se=oe.get(K),Ut=p.state.lights;if($e===!0&&(re===!0||C!==y)){let tn=C===y&&K.id===_;fe.setState(K,C,tn)}let gt=!1;K.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Ut.state.version||Se.outputColorSpace!==Be||X.isBatchedMesh&&Se.batching===!1||!X.isBatchedMesh&&Se.batching===!0||X.isBatchedMesh&&Se.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Se.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Se.instancing===!1||!X.isInstancedMesh&&Se.instancing===!0||X.isSkinnedMesh&&Se.skinning===!1||!X.isSkinnedMesh&&Se.skinning===!0||X.isInstancedMesh&&Se.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Se.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Se.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Se.instancingMorph===!1&&X.morphTexture!==null||Se.envMap!==Fe||K.fog===!0&&Se.fog!==ve||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==fe.numPlanes||Se.numIntersection!==fe.numIntersection)||Se.vertexAlphas!==Ze||Se.vertexTangents!==Ke||Se.morphTargets!==ze||Se.morphNormals!==st||Se.morphColors!==Mt||Se.toneMapping!==It||Se.morphTargetsCount!==St)&&(gt=!0):(gt=!0,Se.__version=K.version);let En=Se.currentProgram;gt===!0&&(En=wi(K,q,X));let Ki=!1,yn=!1,An=!1,yt=En.getUniforms(),qt=Se.uniforms;if(te.useProgram(En.program)&&(Ki=!0,yn=!0,An=!0),K.id!==_&&(_=K.id,yn=!0),Ki||y!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),yt.setValue(L,"projectionMatrix",C.projectionMatrix),yt.setValue(L,"viewMatrix",C.matrixWorldInverse);let nn=yt.map.cameraPosition;nn!==void 0&&nn.setValue(L,pe.setFromMatrixPosition(C.matrixWorld)),ie.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,yn=!0,An=!0)}if(X.isSkinnedMesh){yt.setOptional(L,X,"bindMatrix"),yt.setOptional(L,X,"bindMatrixInverse");let tn=X.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),yt.setValue(L,"boneTexture",tn.boneTexture,se))}X.isBatchedMesh&&(yt.setOptional(L,X,"batchingTexture"),yt.setValue(L,"batchingTexture",X._matricesTexture,se),yt.setOptional(L,X,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",X._indirectTexture,se),yt.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",X._colorsTexture,se));let Kt=j.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&xe.update(X,j,En),(yn||Se.receiveShadow!==X.receiveShadow)&&(Se.receiveShadow=X.receiveShadow,yt.setValue(L,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(qt.envMap.value=Fe,qt.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&q.environment!==null&&(qt.envMapIntensity.value=q.environmentIntensity),yn&&(yt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Se.needsLights&&sc(qt,An),ve&&K.fog===!0&&F.refreshFogUniforms(qt,ve),F.refreshMaterialUniforms(qt,K,G,H,p.state.transmissionRenderTarget[C.id]),Ro.upload(L,Zs(Se),qt,se)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ro.upload(L,Zs(Se),qt,se),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(L,"center",X.center),yt.setValue(L,"modelViewMatrix",X.modelViewMatrix),yt.setValue(L,"normalMatrix",X.normalMatrix),yt.setValue(L,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let tn=K.uniformsGroups;for(let nn=0,Vn=tn.length;nn<Vn;nn++){let Ti=tn[nn];et.update(Ti,En),et.bind(Ti,En)}}return En}function sc(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Ur(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,q,j){let K=oe.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),oe.get(C.texture).__webglTexture=q,oe.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let j=oe.get(C);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0};let ko=L.createFramebuffer();this.setRenderTarget=function(C,q=0,j=0){R=C,T=q,A=j;let K=!0,X=null,ve=!1,Le=!1;if(C){let Fe=oe.get(C);if(Fe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),K=!1;else if(Fe.__webglFramebuffer===void 0)se.setupRenderTarget(C);else if(Fe.__hasExternalTextures)se.rebindTextures(C,oe.get(C.texture).__webglTexture,oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(Fe.__boundDepthTexture!==ze){if(ze!==null&&oe.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Le=!0);let Ke=oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[q])?X=Ke[q][j]:X=Ke[q],ve=!0):C.samples>0&&se.useMultisampledRTT(C)===!1?X=oe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?X=Ke[j]:X=Ke,E.copy(C.viewport),I.copy(C.scissor),O=C.scissorTest}else E.copy(de).multiplyScalar(G).floor(),I.copy(Re).multiplyScalar(G).floor(),O=Ee;if(j!==0&&(X=ko),te.bindFramebuffer(L.FRAMEBUFFER,X)&&K&&te.drawBuffers(C,X),te.viewport(E),te.scissor(I),te.setScissorTest(O),ve){let Fe=oe.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,j)}else if(Le){let Fe=q;for(let Ze=0;Ze<C.textures.length;Ze++){let Ke=oe.get(C.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,j,Fe)}}else if(C!==null&&j!==0){let Fe=oe.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,j)}_=-1},this.readRenderTargetPixels=function(C,q,j,K,X,ve,Le,Be=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){te.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let Ze=C.textures[Be],Ke=Ze.format,ze=Ze.type;if(!ie.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-K&&j>=0&&j<=C.height-X&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(q,j,K,X,Ve.convert(Ke),Ve.convert(ze),ve))}finally{let Ze=R!==null?oe.get(R).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,q,j,K,X,ve,Le,Be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(q>=0&&q<=C.width-K&&j>=0&&j<=C.height-X){te.bindFramebuffer(L.FRAMEBUFFER,Fe);let Ze=C.textures[Be],Ke=Ze.format,ze=Ze.type;if(!ie.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(q,j,K,X,Ve.convert(Ke),Ve.convert(ze),0);let Mt=R!==null?oe.get(R).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,Mt);let It=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zp(L,It,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.deleteBuffer(st),L.deleteSync(It),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,j=0){let K=Math.pow(2,-j),X=Math.floor(C.image.width*K),ve=Math.floor(C.image.height*K),Le=q!==null?q.x:0,Be=q!==null?q.y:0;se.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,Le,Be,X,ve),te.unbindTexture()};let Fr=L.createFramebuffer(),zo=L.createFramebuffer();this.copyTextureToTexture=function(C,q,j=null,K=null,X=0,ve=null){ve===null&&(X!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let Le,Be,Fe,Ze,Ke,ze,st,Mt,It,bt=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(j!==null)Le=j.max.x-j.min.x,Be=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,Ze=j.min.x,Ke=j.min.y,ze=j.isBox3?j.min.z:0;else{let Kt=Math.pow(2,-X);Le=Math.floor(bt.width*Kt),Be=Math.floor(bt.height*Kt),C.isDataArrayTexture?Fe=bt.depth:C.isData3DTexture?Fe=Math.floor(bt.depth*Kt):Fe=1,Ze=0,Ke=0,ze=0}K!==null?(st=K.x,Mt=K.y,It=K.z):(st=0,Mt=0,It=0);let St=Ve.convert(q.format),Se=Ve.convert(q.type),Ut;q.isData3DTexture?(se.setTexture3D(q,0),Ut=L.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),Ut=L.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),Ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);let gt=L.getParameter(L.UNPACK_ROW_LENGTH),En=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ki=L.getParameter(L.UNPACK_SKIP_PIXELS),yn=L.getParameter(L.UNPACK_SKIP_ROWS),An=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze);let yt=C.isDataArrayTexture||C.isData3DTexture,qt=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let Kt=oe.get(C),tn=oe.get(q),nn=oe.get(Kt.__renderTarget),Vn=oe.get(tn.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Ti=0;Ti<Fe;Ti++)yt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(C).__webglTexture,X,ze+Ti),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(q).__webglTexture,ve,It+Ti)),L.blitFramebuffer(Ze,Ke,Le,Be,st,Mt,Le,Be,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||oe.has(C)){let Kt=oe.get(C),tn=oe.get(q);te.bindFramebuffer(L.READ_FRAMEBUFFER,Fr),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,zo);for(let nn=0;nn<Fe;nn++)yt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,X,ze+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,X),qt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,ve,It+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,ve),X!==0?L.blitFramebuffer(Ze,Ke,Le,Be,st,Mt,Le,Be,L.COLOR_BUFFER_BIT,L.NEAREST):qt?L.copyTexSubImage3D(Ut,ve,st,Mt,It+nn,Ze,Ke,Le,Be):L.copyTexSubImage2D(Ut,ve,st,Mt,Ze,Ke,Le,Be);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else qt?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ut,ve,st,Mt,It,Le,Be,Fe,St,Se,bt.data):q.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,ve,st,Mt,It,Le,Be,Fe,St,bt.data):L.texSubImage3D(Ut,ve,st,Mt,It,Le,Be,Fe,St,Se,bt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,st,Mt,Le,Be,St,Se,bt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,st,Mt,bt.width,bt.height,St,bt.data):L.texSubImage2D(L.TEXTURE_2D,ve,st,Mt,Le,Be,St,Se,bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,En),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ki),L.pixelStorei(L.UNPACK_SKIP_ROWS,yn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,An),ve===0&&q.generateMipmaps&&L.generateMipmap(Ut),te.unbindTexture()},this.initRenderTarget=function(C){oe.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,te.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function xt(i,e={}){return new _i({color:i,roughness:.75,side:Zt,...e})}function wm(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}function Dt(i,e,t,n){return wm(i,new Po,e,t,n)}function Fn(i,e,t,n,s,r){let o=wm(i,new Rt(e,t.isMaterial?t:xt(t)),n,s,r);return o.castShadow=!o.material.transparent,o.receiveShadow=!0,o}function He(i,e,t,n,s,r,o,a){let c=Fn(i,ou,e,t,n,s);return c.scale.set(r,o,a),c}function gn(i,e,t,n,s=38){let r=new cs(Array.from({length:s+1},(o,a)=>n(a/s)));return Fn(i,new Bs(r,s,t,8),e,0,0,0)}function Gi(i,e,t,n=56,s=22){let r=new Ni(1,1,n,s),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=a%(n+1)/n,l=Math.floor(a/(n+1))/s;o.setXYZ(a,...t(c,l).toArray())}return r.computeVertexNormals(),Fn(i,r,e,0,0,0)}function ii(i,e,t,n,s,r){let o=new Os;for(let a=0;a<10;a++){let c=wn*a/10,l=a%2?.55*r:r;o[a?"lineTo":"moveTo"](zt(c)*l,Ct(c)*l)}return o.closePath(),Fn(i,new Ca(o,{depth:.012,bevelThickness:.008,bevelSize:.01,bevelSegments:3}),e,t,n,s)}function Tm(i,e,t,n){function s(x){let g=Dt(i[x]);return g.quaternion.copy(e[x].rot).invert(),g.position.copy(e[x].pos).multiplyScalar(-1).applyQuaternion(g.quaternion),g}let r=s("Head"),o=s("Spine"),a=[[],[],[]],c=xt(16773053),l=xt(16757802,{metalness:.22,roughness:.38}),u=[],h=["ArmL","ArmR"].map(s),d=x=>{let g=xt(x);return g.onBeforeCompile=p=>{p.vertexShader=`varying vec3 textile;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
textile=position;`),p.fragmentShader=`varying vec3 textile;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 st=textile*143.;float knit=.042*sin(st.y*1.7+cos(st.x)*2.)+.031*cos(st.x*2.+sin(st.z*2.));diffuseColor.rgb*=.97+knit;`)},g};for(let x=0;x<7;x++){let R=function(_,y,E=0){let I=.615+1.347*y,O=(I-1.099)/1.113,D=_*wn,N=k1(Math.max(.001,1-O*O)),k=.009*zt(22*D+.9*y)+.005*Ct(27*y+D),H=.785*N*(1-.215*O+.054*zt(4*O+.3))+.084+k+E,G=.746*N*(1-.22*O)+.099+k+E;return new kt(H*zt(D),I+.018*Ct(D*2),-.035+.105*(1-O*O)+G*Ct(D))},g=Dt(r);if(a[0].push(g),x===0){let _=xt(15019588),y=xt(11603498);He(g,_,0,3.53,.06,.956,.65,.911),He(g,y,0,3.548,.741,.902,.073,.605).rotation.x=.063,He(g,_,0,3.57,.738,.913,.066,.608).rotation.x=.063,He(g,y,0,4.178,.045,.103,.06,.103);for(let E=0;E<6;E++)gn(g,y,.011,I=>new kt(.958*zt(I*1.54)*zt(E*Hi/3+.52),3.53+.651*Ct(I*1.54),.06+.914*zt(I*1.54)*Ct(E*Hi/3+.52)));ii(g,c,0,3.804,.901,.145).rotation.x=-.5}else if(x===1){let _=xt(3509714),y=xt(8252893);He(g,_,0,3.59,.06,.969,.672,.96);for(let E=0;E<58;E++){let I=wn*E/58;He(g,y,.951*zt(I),3.601,.059+.941*Ct(I),.071,.15,.074).rotation.x=-.1*Ct(I)}He(g,c,0,4.351,.06,.21,.216,.21);for(let E=0;E<13;E++)He(g,c,.16*zt(E*2.4),4.35+.144*Ct(E*3.4),.119*Ct(E*2.4),.083,.092,.082)}else if(x===2){let _=Dt(g,.025,3.863,.03);_.rotation.z=-.117,Gi(_,l,(y,E)=>{let I=wn*y,O=.684+.08*E;return new kt(O*zt(I),-.14+E*(.29+.296*Sm(ru(Ct(I*3.5)),3)),O*Ct(I))}),gn(_,c,.062,y=>new kt(.674*zt(y*wn),-.138,.674*Ct(y*wn)),72);for(let y=0;y<7;y++)He(_,l,.767*zt(wn*y/7),.436,.767*Ct(wn*y/7),.065,.065,.065);He(_,15610971,0,.075,.742,.116,.143,.061)}else if(x===3){let _=d(16231764);He(g,_,0,3.65,.045,.879,.61,.876),He(g,_,0,3.562,.054,1.26,.088,1.11),gn(g,3632007,.081,y=>new kt(.866*zt(y*wn),3.716,.05+.857*Ct(y*wn)),72);for(let y=0;y<7;y++)He(g,c,.55+zt(y*wn/7)*.123,3.767+.123*Ct(y*wn/7),.827,.067,.078,.062);He(g,16745249,.55,3.767,.884,.081,.081,.053)}else if(x===4){for(let _ of[-1,1])He(g,16753090,.585*_,4.073,.025,.211,.501,.18).rotation.z=-_*.4,He(g,c,.585*_,4.093,.157,.134,.389,.057).rotation.z=-_*.4;gn(g,16609448,.081,_=>new kt(.98*Ct(_*Hi),3.017+.967*zt(_*Hi),.39),68)}else if(x===5){let _=d(4797542);He(g,_,0,3.599,.077,1.126,.094,1.084);let y=Fn(g,new Fs(.806,.76,.725,64),_,0,3.974,.05);Fn(g,new Fs(.8,.803,.185,64),14174581,0,3.755,.05),ii(g,l,0,3.745,.86,.144)}else{let _=d(3716242);He(g,_,0,3.667,0,.957,.596,.93);for(let y of[-1,1])He(g,_,y*.496,4.104,.39,.257,.262,.217),He(g,c,y*.496,4.109,.521,.193,.18,.133),He(g,2173004,y*.496,4.092,.637,.089,.11,.064);gn(g,1397577,.021,y=>new kt((y-.5)*.683,3.744-.069*zt(y*Hi),.939-.053*(y*2-1)**2))}let p=Dt(r);a[1].push(p);let b=xt([1340636,15348585,16753428,5584512,2801800,12878905,16733792][x],{roughness:.25}),M=x===2||x===3||x===6,v=xt(M?[0,0,1321042,4399715,0,0,8066877][x]:11266558,{transparent:!0,opacity:M?.7:.048,depthWrite:!1,roughness:.15});for(let _ of[-1,1]){let y=Dt(p,_*.407,3.061,1.16);y.rotation.y=_*.214;let E=N=>{let k=N*wn,H=Ct(k),G=zt(k);return x===1||x===6?new kt(.369*zt(k)**3,.021*(13*Ct(k)-5*Ct(2*k)-2*Ct(3*k)-Ct(4*k))+.021,0):x===3||x===4?new kt(.361*Math.sign(H)*ru(H)**.54,.29*Math.sign(G)*ru(G)**.53,0):new kt(.351*H,(x===2?.306:.345)*G,0)};gn(y,b,x===5?.023:.041,E,76);let I=new Os(Array.from({length:92},(N,k)=>{let H=E(k/92);return new we(H.x,H.y)}));Fn(y,new Ia(I),v,0,0,0);let O=[new kt(.733*_,3.097,1.093),new kt(.902*_,3.135,.908),new kt(1.011*_,3.173,.574),new kt(1.04*_,3.179,.294),new kt(1.044*_,3.11,.058),new kt(.976*_,2.933,.026)],D=new cs(O);Fn(p,new Bs(D,36,.027,10),b),He(p,b,.98*_,2.964,.031,.045,.072,.044),He(p,l,.766*_,3.107,1.082,.047,.044,.037),x===4&&ii(y,l,.331*_,.235,.053,.089),M&&gn(y,xt(16774625,{transparent:!0,opacity:.5}),.012,N=>new kt(-.192+.109*N,.021+.144*N,.024))}gn(p,b,.033,_=>new kt(-.111+_*.222,3.073+.051*zt(_*Hi),1.234));let S=Dt(o);a[2].push(S);let T=d([2738088,15751046,3241686,16757805,7885245,14042424,4490178][x]),A=d([755055,11741008,1589881,5779489,4728709,16770220,2244194][x]);u[x]=h.map((_,y)=>{let E=y?1:-1,I=Dt(_,E*.645,1.765,0),O=e[y?"ElbowR":"ElbowL"].pos.clone().sub(e[y?"ArmR":"ArmL"].pos).normalize();return I.quaternion.setFromUnitVectors(new kt(0,1,0),O),He(I,T,0,.134,0,.364,.454,.365),Fn(I,new Fs(.352,.378,.39,44),T,0,.284,0),Fn(I,new Fs(.36,.364,.086,44),A,0,.475,0),Fn(I,new Pa(.337,.023,8,40),c,0,.522,0).rotation.x=Hi/2,I}),Gi(S,T,R,90,36);for(let _ of[0,.045,.94,1])gn(S,A,.039,y=>R(y,_,.005),80);if(x===2)for(let _=1;_<=5;_++)Gi(S,c,(y,E)=>R(y,.14*_+.063*E,.009),86,4);else if(x===3){for(let _=0;_<3;_++)Gi(S,A,(y,E)=>R(y,.12+.246*_+.104*E,.012),88,4);for(let _ of[-1,1])He(S,c,.131*_,1.433,.919,.091,.139,.027).rotation.z=-_*.76}else if(x===4){for(let _=0;_<12;_++){let y=(_%4-1.5)*.071+.008*zt(_),E=.196+.218*z1(_/4),I=R(y,E,.022);ii(S,_%2?l:c,I.x,I.y,I.z,.056).rotation.y=y*wn}gn(S,A,.095,_=>R(_,.97,.037),68)}else if(x===5){for(let _ of[-1,1])He(S,c,_*.146,1.65,.79,.198,.117,.068).rotation.z=.39*_,He(S,A,_*.144,1.552,.851,.177,.102,.069).rotation.z=.32*_;for(let _=0;_<3;_++){let y=R(0,.17+_*.139,.018);He(S,c,0,y.y,y.z,.048,.048,.034)}He(S,l,0,1.575,.885,.076,.076,.064)}else if(x===6){for(let _ of[-1,1]){gn(S,16772794,.024,E=>R(_*.089,.09+.753*E,.016));let y=R(_*.089,.69,.047);He(S,l,y.x,y.y,y.z,.065,.065,.048)}Gi(S,A,(_,y)=>R((_-.5)*.134,.272+.211*y,.039),32,9),gn(S,c,.014,_=>R((_-.5)*.134,.47,.046))}else if(He(S,c,0,1.224,.918,.232,.225,.036),x===0)ii(S,l,0,1.224,.956,.158);else{for(let _ of[-1,1])He(S,A,.056*_,1.256,.953,.071,.109,.031).rotation.z=-_*.64;He(S,A,0,1.181,.952,.077,.062,.037)}}let f=new Map;function m(x){a.forEach((g,p)=>g.forEach((b,M)=>b.visible=M+1===x[p])),u.forEach((g,p)=>g.forEach(b=>b.visible=p+1===x[2])),t.uniforms.clothes.value=x[2]?1:0,t.uniforms.hat.value=x[0]?1:0}return m.preview=(x,g)=>{let p=x*10+g;if(f.has(p))return f.get(p);let b=new fr,M=Dt(b);for(let H of[a[x][g],...x===2?u[g]:[]]){let G=H.clone();G.visible=!0,M.add(G)}let v=new Pn().setFromObject(M),S=v.getCenter(new kt);M.position.sub(S);let T=new ks(16773592,2.16);T.position.set(-2,4,4),b.add(T,new xr(16776434,16764588,2.04));let A=v.getSize(new kt),R=V1(A.x,A.y)*.55,_=new yi(-R,R,R,-R,.01,18);_.position.set(.84,x===2?1.21:2.28,8),_.lookAt(0,0,0);let y=n.getViewport(new ct),E=n.shadowMap.enabled,I=document.createElement("canvas");I.width=I.height=184;let O=n.getPixelRatio(),D=n.domElement,N=H1(184,D.width,D.height);try{n.shadowMap.enabled=!1,n.setViewport(0,0,N/O,N/O),n.render(b,_),I.getContext("2d").drawImage(D,0,D.height-N,N,N,0,0,184,184)}finally{n.shadowMap.enabled=E,n.setViewport(y)}let k=I.toDataURL("image/png");return I.width=I.height=0,f.set(p,k),k},m}function Em(i){let e=Dt(i),t=xt(16770506),n=xt(16032919),s=xt(16773589),r=Dt(e,-.38,2.709,-.776),o=He(r,t,0,0,0,1.515,1.109,.476);o.geometry=ou.clone();let a=o.geometry.attributes.position,c=h=>Math.sign(h)*Sm(ru(h),.53);for(let h=0;h<a.count;h++)a.setXYZ(h,c(a.getX(h)),c(a.getY(h)),c(a.getZ(h)));o.geometry.computeVertexNormals(),gn(r,n,.034,h=>new kt(1.522*c(Ct(h*wn)),1.122*c(zt(h*wn)),0),88),r.rotation.z=.187;let l=Dt(e);function u(h,d,f=0){let m=h*2-1,x=.29*Math.sin(d*Hi),g=.24*Math.exp(-((d-.32)**2)/.1),p=.21+1.56*Math.sqrt(1-.945*m**4)+.54*(1-d)+g+.085*Ct(19*m+d*3)+.052*Ct(9*d-m*4)+x;return new kt(m*(1.912-.278*d)-.079*d,-.213+d*(1.937-.347*m*m+.106*Ct(6*m))-.106*m+.08*Ct(4*m)+f*.12,p+f)}Gi(l,xt(5539275),u,84,48),Gi(l,xt(8769520),(h,d)=>u(h,.846+.154*d,.018),78,9);for(let h of[.018,.841,1])gn(l,s,h===1?.065:.024,d=>u(d,h,.025),96);for(let h=0;h<12;h++){let d=u(.178+h%4*.207+Math.floor(h/4)%2*.068,.174+Math.floor(h/4)*.256,.035),f=ii(l,h%3===0?s:16763495,d.x,d.y,d.z,.081+.028*zt(h*31));f.rotation.z=h*.58,f.rotation.y=d.x*.41}return(h,d)=>{e.visible=h>.004;let f=Math.max(0,Math.min(1,(h-.1)/.89)),m=f*f*(3-2*f);r.position.y=2.72-(1-h)*2.42,r.scale.setScalar(.001+.999*h),l.scale.set(1,.065+m*(1+.012*zt(d*1.55)),1.01+.004*Ct(d*1.55)),l.position.y=-.345*(1-m),l.visible=m>.07}}function Am(i,e,t){e.shadowMap.enabled=!0,e.shadowMap.type=ol;let n=new ks(16773593,2.14);n.position.set(-3.25,6,3),n.castShadow=!0,n.shadow.mapSize.set(768,768),Object.assign(n.shadow.camera,{left:-4.2,right:4.2,top:4.8,bottom:-3.4,near:.15,far:19}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-9e-4,n.shadow.normalBias=.023,i.add(n),t.traverse(r=>{r.isMesh&&["Coat","Velour","Apricot","Palm"].includes(r.name)&&(r.castShadow=!0)});let s=new Rt(new Ni(15,14),new La({color:4397320,opacity:.205,depthWrite:!1}));s.rotation.x=-Hi/2,s.receiveShadow=!0,i.add(s)}var zt,Ct,Hi,k1,ru,Sm,z1,V1,H1,kt,wn,Po,ou,Za=dn(()=>{Vi();({sin:zt,cos:Ct,PI:Hi,sqrt:k1,abs:ru,pow:Sm,floor:z1,max:V1,min:H1}=Math),kt=B,wn=Hi*2;Po=class extends Bt{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}};ou=new xi(1,36,22)});function si(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ka.copy(e),Ka[n]=0,Ka.normalize();let l=.5*o/(o+a),u=1-Ka.angleTo(i)/c;return Math.sign(Ka[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ka,Lo,uf=dn(()=>{Vi();Ka=new B;Lo=class i extends Us{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,u=new B(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new B,g=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=si(x,l,"z","y",r,n),f[b+1]=1-si(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-si(x,l,"z","y",r,n),f[b+1]=1-si(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-si(x,l,"x","z",r,e),f[b+1]=si(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-si(x,l,"x","z",r,e),f[b+1]=1-si(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-si(x,l,"x","y",r,e),f[b+1]=1-si(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=si(x,l,"x","y",r,e),f[b+1]=1-si(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function W1(i){let e=xt(5162183,{roughness:.31}),t=xt(16775921,{roughness:.23}),n=xt(16758597,{metalness:.17,roughness:.35}),s=xt(8894165,{metalness:.23,roughness:.23}),r=(d,f,m)=>new Rm(xn(hf*d)*f*1.89,m,gs(hf*d)*f*2.041);Gi(i,e,(d,f)=>r(d,.628+.372*Math.pow(xn(f*1.56),.38),.115+f*1.135),88,27),Gi(i,t,(d,f)=>r(d,.94-.27*f,1.258-f),84,12);for(let[d,f,m,x]of[[1,1.26,.124,t],[.998,1.107,.03,n],[.751,.176,.067,t]])gn(i,x,m,g=>r(g,d,f),90);for(let d of[-1,1]){He(i,t,d*1.04,.052,.83,.21,.17,.223);for(let f=0;f<3;f++)He(i,12317931,d*(.67+f*.26),.69+.118*xn(f*3.8),1.87-.245*f,.096,.095,.038)}He(i,t,0,.686,1.974,.326,.301,.062),ii(i,n,0,.7,2.049,.192);let o=Dt(i,-1.47,1.217,-.804);gn(o,s,.071,d=>new Rm(.552*(.5-.5*gs(d*Im)),.59*xn(d*2.41)+.069,.38*d)),He(o,n,.56,.474,.382,.132,.067,.14);for(let d of[-1,1])He(o,s,d*.157,.191,.018,.192,.063,.079);let a=He(i,xt(4709359,{roughness:.14}),0,1.13,0,1.824,.094,1.94),c=Dt(i,1.173,1.419,1.15),l=xt(16761632,{roughness:.4});He(c,l,0,0,0,.218,.167,.17),He(c,l,-.081,.155,.041,.14,.14,.139),He(c,15828258,-.187,.143,.146,.111,.043,.072),He(c,3481637,-.064,.196,.173,.026,.032,.02),He(c,t,-.06,.205,.189,.01,.012,.013),He(c,16768338,.093,.009,.12,.119,.062,.06).rotation.z=.4;let u=new as(new xi(1,13,9),xt(14874879,{roughness:.36}),144);i.add(u),u.frustumCulled=!1;let h=new Lt;for(let d=0;d<144;d++)u.setColorAt(d,new Je([16776191,13234175,14483455][d%3]));return(d,f)=>{c.position.y=1.422+.052*xn(d*3),c.rotation.z=.117*xn(d*2.7),a.position.y=1.136+.016*xn(d*5.6);for(let m=0;m<144;m++){let x=hf*m/144,g=1.54+.187*gs(m*34.2+d*.54),p=.076+.046*(1+xn(m*23.18))+.05*f;h.position.set(g*gs(x),1.247+.044*xn(m*3+d*3.3)+f*.085,g*1.09*xn(x)),h.scale.setScalar(p),h.updateMatrix(),u.setMatrixAt(m,h.matrix)}u.instanceMatrix.needsUpdate=!0}}function X1(i){let e=xt(13662170),t=xt(16762092),n=xt(16760147);He(i,e,0,-.426,0,.094,.348,.078),He(i,t,0,-.692,.023,.105,.108,.09),He(i,e,0,0,0,.258,.339,.152),He(i,t,0,0,.065,.243,.296,.129),ii(i,n,0,0,.202,.116);for(let s=-2;s<=2;s++)for(let r=-3;r<=3;r++)s*s*.18+r*r*.081>1||He(i,n,s*.089,r*.078,-.155,.026,.026,.112)}function Dm(i,e){let t,n,s,r,o,a,c,l=!1,u=new Lt,h=[];function d(){t=Dt(i),s=W1(t),r=Dt(i),Fn(r,new Lo(.612,.415,.266,4,.105),16761914);for(let b=0;b<18;b++)He(r,b%4?14651176:16768870,.213*xn(b*31.2),.129*gs(b*61),.132,.026,.022,.009);o=Dt(i),He(o,7982318,.17,.219,0,.08,.359,.067).rotation.z=-.74,He(o,11920639,0,0,0,.29,.145,.164),He(o,5606069,0,-.05,.053,.267,.097,.15),c=new as(new xi(1,7,6),xt(9824255,{transparent:!0,opacity:.76,depthWrite:!1}),80),c.frustumCulled=!1,i.add(c),a=new as(new xi(1,12,9),xt(16777215,{roughness:.26}),390),a.frustumCulled=!1,e.add(a);for(let b=0;b<390;b++)a.setColorAt(b,new Je([15990783,12971775,16777215,14221311][b%4]))}let f=0,m=0,x=0,g=0;function p(b,M,v,S){b.position.set(M,v+3*.147,3),b.rotation.z=S}return(b,M,v,S,T,A,R)=>{let _=b.mode==="bath",y=b.mode==="brush";if(_&&!t&&d(),y&&!n&&(n=Dt(i),X1(n)),n&&(n.visible=y),t&&(t.visible=a.visible=_),r&&(r.visible=_&&b.phase===1,o.visible=c.visible=_&&b.phase===2),!_&&!y){l=!1;return}let E=((b.toolX??.64)-.5)*T/S,I=(R-A*(b.toolY??.48))/S;l||(f=E,m=I,x=0,g=0,h.length=0),l=!0,g+=v;let O=1-G1(-v*24);if(f+=(E-f)*O,m+=(I-m)*O,x+=((b.dirX||0)*.44-x)*O,y){p(n,f+.054,m,-.49+x),n.rotation.y=-.63-.17*b.stroke,n.rotation.x=.12+Do(b.dirY||0)*.27;return}t.position.y=-1.62*(1-Cm(g*2.8))**2,s(M,b.soap),p(r,f+.046,m,-.29+x);let D=Pm(m+.82,2.635);if(p(o,f+.084,D,-.245),b.phase===2){for(let H=0;H<80;H++){let G=(M*1.52+H*.087)%1;u.position.set(f+(.194+.18*G)*xn(H*24.15),D+.302-G*(D-.91),2.76),u.scale.set(.013,.06+G*.06,.013),u.updateMatrix(),c.setMatrixAt(H,u.matrix)}c.instanceMatrix.needsUpdate=!0}if(b.phase===1&&b.stroke>.49&&h.length<388){let H=f/.89,G=(m-.15)/.89;if(G>3.56&&G<3.99&&Do(H)<.81||G>2.27&&Do(H)>.69&&Do(H)<1.18||G<2.17&&Do(H)<1.22)for(let ee=0;ee<3;ee++)h.push([H+.24*xn(ee*2.37+M*33),G+.13*gs(ee*7.99+M*25),.076+.043*xn(M*43+ee*3.4)])}let N=0;function k(H,G,ee,ue){N>=390||ue<=.002||(u.position.set(H,G+.012*xn(M*4+N),ee),u.scale.setScalar(ue),u.updateMatrix(),a.setMatrixAt(N++,u.matrix))}for(let H=0;H<174;H++){let G=H*2.4114,ee=Cm(b.soap*2.26-H/135),ue=H%3===0,de=(ue?.76:1.12)*xn(G),Re=ue?3.61+.296*gs(G)**2:1.405+.477*Do(gs(H*5.8)),Ee=ue?.61+.166*xn(H*4.51):1.08-.317*de*de;k(de,Re,Ee,(.106+.058*gs(H*22.7))*ee)}for(let[H,G,ee]of h)k(H,G,.975-.092*H*H,ee*Lm(1,b.soap*3));a.count=N,a.instanceMatrix.needsUpdate=!0}}var xn,gs,Im,sw,Pm,Lm,G1,Do,hf,Rm,Cm,Nm=dn(()=>{Vi();Za();uf();({sin:xn,cos:gs,PI:Im,sqrt:sw,max:Pm,min:Lm,exp:G1,abs:Do}=Math),hf=Im*2,Rm=B,Cm=i=>Pm(0,Lm(1,i))});function qn(i,e,t,n,s,r,o=1){i.beginPath(),i.arc(e,t,On(0,n),0,df),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=o,i.stroke())}function Wi(i,e,t,n,s=15,r="#fff9e4"){i.font="950 "+s+"px Nunito, sans-serif",i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function q1(i){if(ff[i])return ff[i];let e=document.createElement("canvas");e.width=e.height=142;let t=e.getContext("2d"),n=ys[i],s=t.createRadialGradient(47,34,1,66,66,70);return s.addColorStop(0,n[0]),s.addColorStop(.48,n[1]),s.addColorStop(.86,n[2]),s.addColorStop(1,n[1]),qn(t,71,70,66,s,n[0],3),t.save(),t.translate(46,31),t.rotate(-.55),t.scale(1,.51),qn(t,0,0,23,"#ffffffe8"),t.restore(),qn(t,25,56,5,"#fff"),qn(t,112,93,4,"#fff9"),t.beginPath(),t.arc(71,68,54,.73,1.92),t.lineWidth=6,t.strokeStyle=n[0]+"86",t.lineCap="round",t.stroke(),Wi(t,Bm[i],71,73,48,"#ffffffac"),ff[i]=e,e}function Qn(i,e,t,n,s,r=1){if(n<.2)return;let o=n*_s(r,.35,1.55),a=n*_s(2-r,.48,1.4);qn(i,e,t+n*.105,n*.981,"#110f4a42"),i.drawImage(q1(s),e-a,t-o,a*2,o*2)}function Om(i,e){let t=i[0];for(let n of i.slice(1)){if(n.t>=e){let s=_s((e-t.t)/On(.001,n.t-t.t));return{x:t.x+s*(n.x-t.x),y:t.y+s*(n.y-t.y)}}t=n}return t}function Y1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let a=new pf(t,e),c=a.r,l=0,u=null,h=a.next(),d=a.next(),f=0,m=!1,x=0,g=0,p=()=>o("\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+a.nodes.size+" \xB7 \u041E\u0447\u043A\u0438 "+f);p();function b({x:T,y:A}){l=_s(Math.atan2(T-200,On(46,a.oy-A)),-1.16,1.16)}function M(T){if(!(u||x>0)){if(Fo(T.x-75,T.y-a.oy)<39){[h,d]=[d,h],n.play("pat",.17);return}m=!0,b(T)}}function v(T){m&&(m=!1,b(T),u={...a.trace(l),travel:0},n.play("turn",.11,1.6))}function S(T,A){if(x-=T,g*=Math.exp(-T*11),u&&(u.travel+=T*1050,u.travel>=u.len)){let R=a.top,_=a.land(u.target,h);g=R-a.top,_.burst.length?(_.burst.forEach((E,I)=>s(E.x,E.y,E.color,0,I*.032,c)),_.fall.forEach((E,I)=>s(E.x,E.y,E.color,1,.14+I*.019,c)),f+=10*_.burst.length+25*_.fall.length,x=.27):n.play("pop",.15,.72),u=null,h=[...a.nodes.values()].some(E=>E.color===d)?d:a.next(),d=a.next(),p(),_.win&&r(!0,"\u0432\u0441\u0435 \u0448\u0430\u0440\u0438\u043A\u0438 \u043B\u043E\u043F\u043D\u0443\u043B\u0438! \u041E\u0447\u043A\u043E\u0432 "+f+".",.93),_.loss&&r(!1,"\u0448\u0430\u0440\u0438\u043A\u0438 \u0434\u043E\u0448\u043B\u0438 \u0434\u043E \u0447\u0435\u0440\u0442\u044B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451?",.48)}i.save(),i.translate(0,g),i.fillStyle="#d0faff55",i.fillRect(15,a.top-c-3,370,4);for(let R of a.nodes.values()){let _=R.wave;R.wave=On(0,_-T),_>0&&!R.wave&&(R.bounce=.29),R.bounce=On(0,(R.bounce||0)-T),Qn(i,R.x,R.y,c,R.color,1+Uo(R.bounce*22)*R.bounce*.65)}if(i.restore(),i.save(),i.setLineDash([5,7]),i.strokeStyle="#ffadbaaa",i.lineWidth=2,i.beginPath(),i.moveTo(14,a.deadline),i.lineTo(386,a.deadline),i.stroke(),i.restore(),!u&&x<=0){let R=a.trace(l);for(let _=38+A*37%18;_<R.len;_+=18){let y=Om(R.line,_);qn(i,y.x,y.y,m?3:2,"#fff9ea")}R.target&&qn(i,R.target.x,R.target.y,c-1,ys[h][1]+"66",ys[h][0],2)}if(qn(i,200,a.oy,38,"#ffffff21","#bde5ff77",2),qn(i,75,a.oy,29,"#07163566","#dbeaff44",1.5),Qn(i,75,a.oy,c*.83,d),Wi(i,"\u0421\u043C\u0435\u043D\u0438\u0442\u044C",75,a.oy+43,13),u){let R=Om(u.line,u.travel);Qn(i,R.x,R.y,c,h)}else Qn(i,200,a.oy,c,h,1+.045*Uo(A*4));Wi(i,"\u0414\u043E \u0441\u043F\u0443\u0441\u043A\u0430",321,a.oy-17,13);for(let R=0;R<a.period;R++)qn(i,321+(R-(a.period-1)*.5)*13,a.oy+5,4.6,R<a.period-a.misses?"#ffe171":"#657399");Wi(i,"\u0426\u0435\u043B\u044C\u0441\u044F \u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439 \xB7 \u0421\u043E\u0431\u0435\u0440\u0438 \u043E\u0442 \u0442\u0440\u0451\u0445",200,e-31,15)}return{step:S,down:M,move:T=>{m&&b(T)},up:v,cancel:()=>m=!1}}function Z1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let a=[],c=[18,24,32,42,55,70,89],l=oi(6,4+ri((t-1)/2)),u=e-83,h=200,d=0,f=0,m=1,x=0,g=0,p=0,b=!1,M=()=>o("\u0421\u043E\u0431\u0435\u0440\u0438 "+Bm[l]+" \xB7 \u041E\u0447\u043A\u0438 "+p);M();let v=A=>{b&&(h=_s(A.x,15+c[f],385-c[f]))};function S(A){!b||d>0||(v(A),b=!1,a.push({x:h,y:162,a:0,vx:0,vy:65,r:c[f],color:f,k:1}),f=m,m=ri(Vs()*3),d=.42,n.play("turn",.08,1.25))}function T(A,R){d-=A;let _=Math.ceil(A*180),y=A/_;for(let E=0;E<_;E++){for(let I of a)I.a+=y,I.vy+=y*1120,I.x+=I.vx*y,I.y+=I.vy*y,I.vx*=Math.exp(-y*.9),I.y>u-I.r&&(I.y=u-I.r,I.vy=-xs(I.vy)*.25,I.vx*=.965),(I.x<14+I.r||I.x>386-I.r)&&(I.x=_s(I.x,14+I.r,386-I.r),I.vx*=-.47),I.k+=(1-I.k)*y*12;for(let I=0;I<a.length;I++)for(let O=I+1;O<a.length;O++){let D=a[O],N=a[I],k=D.x-N.x,H=D.y-N.y,G=Fo(k,H)||.001,ee=D.r+N.r-G;if(ee<=0)continue;if(D.color===N.color&&D.color<6){N.x=(D.x+N.x)/2,N.y=(D.y+N.y)/2,N.vx=(D.vx+N.vx)*.42,N.vy=-109,N.r=c[++N.color],N.k=.7,N.a=0,g=On(g,N.color),a.splice(O--,1),s(N.x,N.y,N.color,2),p+=2**N.color,M(),g>=l&&r(!0,"\u0442\u044B \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u0431\u043E\u043B\u044C\u0448\u0443\u044E \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u0443!",.85);continue}let ue=k/G,de=H/G,Re=(D.vx-N.vx)*ue+(D.vy-N.vy)*de,Ee=N.r*N.r/(D.r*D.r+N.r*N.r);D.x+=ee*ue*Ee,D.y+=ee*de*Ee,N.x-=ee*ue*(1-Ee),N.y-=ee*de*(1-Ee),Re<0&&(D.vx-=1.2*ue*Re*Ee,D.vy-=1.2*de*Re*Ee,N.vx+=1.2*ue*Re*(1-Ee),N.vy+=1.2*de*Re*(1-Ee))}}x=a.some(E=>E.a>1.05&&E.y-E.r<202)?x+A:0,x>1.2&&r(!1,"\u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B \u0443\u0436\u0435 \u0443 \u043A\u0440\u0430\u044F! \u0421\u043C\u0435\u0448\u0430\u0435\u043C \u0438\u0445 \u0441\u043D\u043E\u0432\u0430?"),i.fillStyle="#17224f66",i.fillRect(14,202,372,u-202),i.strokeStyle="#b3e5ff9a",i.lineWidth=5,i.beginPath(),i.moveTo(12,195),i.lineTo(12,u+2),i.lineTo(388,u+2),i.lineTo(388,195),i.stroke(),i.fillStyle=x?"#ff5a6a":"#fff5",i.fillRect(12,201,376,2);for(let E of a)Qn(i,E.x,E.y,E.r,E.color,E.k);d<=0&&(i.fillStyle="#fff3",i.fillRect(h,166,1.5,u-168),Qn(i,h,152,c[f],f)),Wi(i,"\u0414\u0430\u043B\u044C\u0448\u0435",72,u+29,15),Qn(i,133,u+29,16,m),Wi(i,"\u0426\u0435\u043B\u044C",280,u+29,15),Qn(i,337,u+29,20,l),Wi(i,"\u0411\u0440\u043E\u0441\u0430\u0439 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u043F\u0430\u0440\u044B \u0432\u043C\u0435\u0441\u0442\u0435",200,e-19,14)}return{step:T,down:A=>{d<=0&&(b=!0,v(A))},move:v,up:S,cancel:()=>b=!1}}function K1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let c=oi(9,ri((e-213)/59)),l=60,u=oi(68,(e-210)/c),h=(e-c*u)/2+22,d=[],f=[],m=!1,x=null,g=0,p=14,b=27+t*4,M=()=>ri(Vs()*oi(5,3+ri(t/4)));for(let _=0;_<c;_++){d[_]=[];for(let y=0;y<6;y++)d[_].push({x:50+l*y,y:h+_*u,c:M(),i:y,j:_,off:0})}let v=()=>o(g+" \u0438\u0437 "+b+" \xB7 \u0425\u043E\u0434\u043E\u0432 "+p);function S(){let _=d.flat();_.some(y=>_.some(E=>y!==E&&Fo(y.x-E.x,y.y-E.y)<75&&y.c===E.c))||(d[0][1].c=d[0][0].c)}S(),v();function T(_){if(!m)return;let y=d.flat().find(E=>Fo(_.x-E.x,_.y-E.y)<29);if(y){if(y===f.at(-2)){f.pop(),x=f.at(-1);return}f.includes(y)||x&&(x.c!==y.c||xs(y.i-x.i)+xs(y.j-x.j)>1)||(f.push(y),x=y,n.play("pop",.12,1+f.length*.04))}}function A(){if(f.length>=2){for(let[_,y]of f.entries())s(y.x,y.y,y.c,0,.038*_,23);for(let _=0;_<6;_++){let y=d.map(E=>E[_]).filter(E=>!f.includes(E));for(let E=c-1;E>=0;E--){let I=y.pop(),O=d[E][_];O.off=I?(I.j-E)*u:-u*(E+1),O.c=I?I.c:M()}}p--,g+=f.length+On(0,f.length-3)*2,v(),S(),g>=b?r(!0,"\u0434\u043B\u0438\u043D\u043D\u0430\u044F \u0446\u0435\u043F\u043E\u0447\u043A\u0430 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0430\u0441\u044C!",.65):p||r(!1,"\u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0437\u0430 \u0440\u0430\u0437.")}f=[],m=!1,x=null}function R(_){i.lineWidth=12,i.lineJoin=i.lineCap="round",i.strokeStyle=x?ys[x.c][0]:"#fff",i.beginPath(),f.forEach(y=>i.lineTo(y.x,y.y)),i.stroke();for(let y of d.flat()){y.off*=Math.exp(-_*12);let E=f.includes(y);E&&qn(i,y.x,y.y,26,"#fffefa"),Qn(i,y.x,y.y+y.off,E?22:23,y.c)}Wi(i,m&&f.length?"\u0426\u0435\u043F\u043E\u0447\u043A\u0430 \xD7 "+f.length:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438 \u0441\u043E\u0441\u0435\u0434\u0435\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430",200,e-70,17),Wi(i,"\u041E\u0442 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0432 \u0440\u044F\u0434 \u2014 \u0431\u043E\u043D\u0443\u0441",200,e-43,14,"#beefff")}return{step:R,down:_=>{m=!0,T(_)},move:T,up:A,cancel:()=>{m=!1,f=[],x=null}}}function J1({c:i,H:e,level:t,sound:n,fx:s,finish:r,text:o}){let a=[],l=oi(8,3+ri(t/2)),u=oi(684,382+t*26),h=52,d=e-110,f=3,m=200,x=d-14,g=0,p=0,b=200,M=200,v=!1,S=On(33,60-t*2);for(let _=0;_<l;_++)for(let y=0;y<7;y++)(_!==2||y%3!==0)&&a.push({x:44+y*h,y:149+_*32,col:(y+_*2)%6});let T=()=>o("\u041F\u043B\u0438\u0442\u043E\u043A "+a.length+" \xB7 \u0416\u0438\u0437\u043D\u0438 "+f);T();function A(_){let y=Math.ceil(_*180),E=_/y;for(let I=0;I<y;I++){if(b+=(M-b)*oi(1,E*24),!v){m=b,x=d-14;continue}if(m+=g*E,x+=p*E,(m<23||m>377)&&(m=_s(m,23,377),g=-g),x<113&&(x=113,p=xs(p)),x>d-13&&p>0&&x<d+5&&xs(m-b)<S+9){let D=_s((m-b)/S,-1,1)*1.1;p=-mf(D)*u,g=Uo(D)*u,n.play("bounce",.19)}if(x>e-60){v=!1,f--,T(),f<=0&&r(!1,"\u043E\u0442\u0431\u0435\u0439 \u043C\u044F\u0447 \u043A\u0440\u0430\u0435\u043C \u0440\u0430\u043A\u0435\u0442\u043A\u0438, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0443\u0433\u043E\u043B.");break}let O=a.findIndex(D=>xs(D.x-m)<34&&xs(D.y-x)<22);if(O!==-1){let[D]=a.splice(O,1);if(s(D.x,D.y,D.col,2),xs(D.y-x)<xs(D.x-m)-12?g*=-1:p*=-1,T(),!a.length){r(!0,"\u0432\u0441\u0435 \u043F\u043B\u0438\u0442\u043A\u0438 \u0440\u0430\u0437\u0431\u0438\u0442\u044B!",.55);break}}}for(let I of a){let O=i.createLinearGradient(0,I.y-14,0,I.y+15);O.addColorStop(0,ys[I.col][0]),O.addColorStop(.36,ys[I.col][1]),O.addColorStop(1,ys[I.col][2]),i.beginPath(),i.roundRect(I.x-24,I.y-13,48,26,8),i.fillStyle=O,i.fill(),i.fillStyle="#fff8",i.fillRect(I.x-15,I.y-10,30,2)}i.beginPath(),i.roundRect(b-S,d,S*2,17,9),i.fillStyle="#fff4a0",i.fill(),Qn(i,m,x,12,2),Wi(i,v?"\u0412\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C":"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u043E\u043B\u044F, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043C\u044F\u0447",200,e-48)}let R=_=>M=_s(_.x,14+S,386-S);return{step:A,move:R,down:_=>{v||(v=!0,p=-.93675*u,g=.35*u),R(_)}}}function km(i,{field:e,level:t,sound:n,text:s,finish:r,width:o,height:a}){let c=document.createElement("canvas");e.append(c);let l=On(1.45,a/o),u=l*400,h=a/u,d=oi(2,window.devicePixelRatio||1);c.width=400*d,c.height=u*d,c.style.cssText="display:block;margin:auto;height:100%;width:"+400*h+"px";let f=c.getContext("2d");f.scale(d,d);let m=[],x=!1,g=(S,T,A,R=0,_=0,y=24)=>m.push({x:S,y:T,color:A,kind:R,age:-_,r:y,spin:Vs()*df,played:!1}),p=(S,T,A)=>{x||(x=!0,r(S,T,A))},b=Hs[i]({c:f,H:u,fx:g,level:t,sound:n,text:s,finish:p}),M=S=>({x:200+(S.x-o/2)/h,y:S.y/h});function v(S,T){f.clearRect(0,0,400,u);for(let A=1;A<43;A++)qn(f,A*141.779%400,(A*A*93.13+u-7*T%u)%u,A%3+.48,"#fff1");b.step(S,T);for(let A of m){let{x:R,y:_,color:y,spin:E,r:I,kind:O}=A;A.age+=S;let D=A.age;if(D<0){O!==2&&Qn(f,R,_,I,y);continue}if(A.played||(A.played=!0,n.play("pop",O===1?.09:.22,.95+.26*Vs())),O===1){Qn(f,R+Uo(E)*D*126,_+935*D*D-80*D,I*On(0,1-D*.82),y);continue}if(D<.082&&O===0&&Qn(f,R,_,I*(1+D*2),y),!(D>.51)){f.save(),f.globalAlpha=1-D/.52,qn(f,R,_,I*(.92+D*2),null,ys[y][0],On(.1,4-9*D));for(let N=0;N<9;N++){let k=E+df*N/9,H=I*(.61+3.51*D*(1-.83*D));qn(f,R+mf(k)*H,_+Uo(k)*H+59*D*D,4.6*(1-D*1.65),N%3?ys[y][0]:"#fff")}f.restore()}}m=m.filter(A=>A.age<(A.kind===1?1.28:.56))}return{step:v,dispose(){c.width=c.height=0,m.length=0},down:S=>b.down?.(M(S)),move:S=>b.move?.(M(S)),up:S=>b.up?.(M(S)),cancel:b.cancel}}var df,Uo,mf,Um,Fo,oi,On,xs,Vs,ow,ri,_s,Fm,ys,Bm,ff,No,pf,Hs,zm=dn(()=>{df=2*Math.PI,{sin:Uo,cos:mf,sqrt:Um,hypot:Fo,min:oi,max:On,abs:xs,random:Vs,round:ow,floor:ri}=Math,_s=(i,e=0,t=1)=>On(e,oi(t,i)),Fm=i=>i[ri(Vs()*i.length)],ys=[["#ffb9ce","#ff3a64","#a30039"],["#b6faff","#21b2ff","#2452b7"],["#fff8a6","#ffbe12","#cf5c06"],["#b9ff9c","#35d663","#007f6a"],["#f7c6ff","#ad62ff","#5925bd"],["#ffd294","#ff8233","#d0310b"],["#bdfff0","#1ed8cb","#1174a4"]],Bm=["\u2665","\u25C6","\u2605","\u273F","\u263E","\u2726","\u271A"];ff=[];No=(i,e)=>i*16+e,pf=class{constructor(e,t){this.height=t,this.level=e,this.cols=e>=7?10:9,this.step=372/this.cols,this.r=this.step/2,this.row=this.step*Um(.75),this.top=120+this.r,this.oy=t-101,this.deadline=this.oy-78,this.nodes=new Map,this.colors=oi(6,3+ri(e/3)),this.misses=0,this.period=On(3,6-ri(e/4)),this.rowCount=On(3,oi(4+ri(e/2),ri((this.deadline-this.top)/this.row)-2,8));for(let n=0;n<this.rowCount;n++)for(let s=0;s<this.cols-n%2;s++){if(n===this.rowCount-1&&Vs()<.21)continue;let r=Fm([this.nodes.get(No(n,s-1)),this.nodes.get(No(n-1,s))]);this.add(n,s,r&&Vs()<.42?r.color:ri(Vs()*this.colors))}}pos(e,t){return{x:14+this.r+(t+.5*(e%2))*this.step,y:this.top+e*this.row}}add(e,t,n){let s={r:e,c:t,...this.pos(e,t),color:n,id:No(e,t),wave:0};return this.nodes.set(s.id,s),s}cells(e){let{r:t,c:n}=e,s=t%2?1:-1;return[[t,n-1],[t,n+1],[t-1,n],[t-1,n+s],[t+1,n],[t+1,n+s]].filter(([r,o])=>r>=0&&o>=0&&o<this.cols-r%2)}cluster(e,t){let n=new Set(e);for(let s of n)for(let[r,o]of this.cells(s)){let a=this.nodes.get(No(r,o));a&&(t===void 0||a.color===t)&&n.add(a)}return n}next(){let e=[...new Set([...this.nodes.values()].map(t=>t.color))];return Fm(e)??0}trace(e){let t=Uo(e),n=-mf(e),s=200,r=this.oy,o=0,a=[{x:s,y:r,t:0}],c=null;for(let d=0;d<10;d++){let f=t>0?(386-this.r-s)/t:t<0?(14+this.r-s)/t:1e6,m=(this.top-r)/n,x=oi(f,m);c=null;for(let g of this.nodes.values()){let p=g.x-s,b=g.y-r,M=p*t+b*n,v=M**2-(p*p+b*b-this.step**2*.98);if(v<0||M<=0)continue;let S=M-Um(v);S>=-.01&&S<x&&(x=On(0,S),c=g)}if(s+=t*x,r+=n*x,o+=x,a.push({x:s,y:r,t:o}),c||m<=f)break;t=-t}let l=c?this.cells(c):Array.from({length:this.cols},(d,f)=>[0,f]),u=null,h=1/0;for(let[d,f]of l){if(this.nodes.has(No(d,f)))continue;let m=this.pos(d,f),x=Fo(s-m.x,r-m.y);x<h&&(u={r:d,c:f,...m},h=x)}return{line:a,target:u,len:o}}land(e,t){let n=[],s=[];if(!e||this.nodes.has(No(e.r,e.c)))return{burst:n,fall:s,loss:!0};let r=this.add(e.r,e.c,t),o=this.cluster([r],t);for(let a of this.nodes.values())a.wave=.001+Fo(r.x-a.x,r.y-a.y)/1020;if(o.size>=3){for(let c of o)this.nodes.delete(c.id),n.push(c);let a=this.cluster([...this.nodes.values()].filter(c=>c.r===0));for(let c of this.nodes.values())a.has(c)||(s.push(c),this.nodes.delete(c.id))}else if(++this.misses>=this.period){this.misses=0,this.top+=this.row;for(let a of this.nodes.values())a.y+=this.row}return{burst:n,fall:s,win:!this.nodes.size,loss:[...this.nodes.values()].some(a=>a.y+this.r>this.deadline)}}};Hs={bubbles:Y1,merge:Z1,link:K1,bricks:J1}});function gf(i){i.removeFromParent();let e=new Set,t=new Set;i.traverse(n=>{n.isMesh&&(e.add(n.material),n.geometry!==ou&&t.add(n.geometry))});for(let n of t)n.dispose();for(let n of e)n.dispose()}function Hm(i,e){let{s:t,scene:n,metrics:s,width:r,height:o}=e,{unit:a,ground:c}=s(),l=Dt(n),u=t.actor={x:0,y:0,size:1,roll:0,yaw:0,hop:0,run:0},h={...e,root:l,actor:u,W:r/a,H:o/a,top:(c-o*.16)/a,left:f=>(f.x-r/2)/a},d={skate:$1,tower:Q1,clouds:eM}[i](h);return{...d,dispose(){d.releasePool?.(),gf(l),t.actor=null,t.focus=!1}}}function $1({s:i,root:e,actor:t,W:n,H:s,top:r,left:o,level:a,sound:c,finish:l,text:u,tip:h}){let d=Dt(e),f=Dt(e),m=Xi(.31*n,1.43),x=-.088*s,g=xt(16760385),p=xt(5421111),b=xt(16768914),M=$=>x+$*(r-x);function v($,pe,ne){let ce=1-pe*.735;$.scale.setScalar(ce),$.position.set(m*ne*ce,M(pe),-.3-pe*2.55)}let S=[];for(let $=0;$<26;$++){let pe=Dt(d);S.push(pe),ai(pe,$%2?15504988:16102761,0,0,0,m*3.31,.321,.105);for(let ne of[-1,1])if(ai(pe,g,ne*m*1.54,.038,.245,.151,.341,.143),$%2&&ai(pe,b,ne*m*.5,0,.32,.035,.146,.03),$%5===0)for(let ce=0;ce<3;ce++)He(pe,p,ne*(m*1.65+ce*.119),.075,.018,.135,.38,.09).rotation.z=ne*(-.05+ce*.56)}ai(f,691623,0,.062,.015,1.37,.123,.75),ai(f,8515029,0,.128,.021,1.29,.057,.72);for(let $ of[-1,1]){for(let pe of[-1,1])He(f,3612753,.459*$,-.04,.254*pe,.099,.111,.093);He(f,g,.459*$,-.04,.337,.063,.068,.035)}let T=Xi(23,6+a),A=[],R=Xi(.62,.293+.031*a),_=0,y=0,E=0,I=0,O=0,D=.05,N=0,k=3,H=!1,G=0,ee=0,ue=()=>u(N+" / "+T+" \u0437\u0432\u0451\u0437\u0434 \xB7 \u0416\u0438\u0437\u043D\u0438 "+k);ue(),h("\u0412\u0435\u0434\u0438 \u0441\u043A\u0435\u0439\u0442 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041A\u043E\u0441\u043D\u0438\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C");let de=[[],[]];function Re(){let $=j1(au()*3)-1,pe=au()<.74,ne=de[+pe].pop();if(ne){e.add(ne),A.push({idx:$,bonus:pe,el:ne,t:1});return}let ce=Dt(e);if(pe)ii(ce,g,0,0,0,.328),He(ce,16774553,-.072,.095,.018,.064,.043,.02);else{ai(ce,14372162,0,0,0,.817,.537,.42,.086);for(let Ne of[-1,1])ai(ce,16772567,.164*Ne,0,.229,.106,.507,.045,.022).rotation.z=-.35}A.push({idx:$,bonus:pe,el:ce,t:1})}function Ee($){y=Er(o($)/m,-1,1)*m}function Ye($){Ee($),H=!0,h(""),I<=0&&(E=5.12,c.play("turn",.16,1.22))}function $e($,pe){H&&(O+=$*R,O>=D&&(Re(),D=O+Ar(.264,.375-.009*a)));let ne=_;Oo(i.tilt)>.13&&(y=Er(y+i.tilt*$*4.3,-m,m)),_+=(y-_)*(1-Gs(-$*14)),E-=$*14.2,I=Ar(0,I+E*$),G-=$,ee+=(Er((ne-_)/$,-4,4)*.052-ee)*(1-Gs(-$*12)),S.forEach((ce,Ne)=>{let be=(Ne/26-O%1+1)%1,J=1-(Gs(be*1.6)-1)/3.953;v(ce,J,0),ce.scale.y=s*.051*Gs(be*1.6)});for(let ce=A.length-1;ce>=0;ce--){let Ne=A[ce];Ne.t-=$*R;let be=Ne.t,L=1-(Gs((1-be)*1.6)-1)/3.953,{el:J,idx:Q,bonus:ie}=Ne;v(J,L,Q),J.position.y+=ie?.76:.29,J.position.z+=.83,ie&&(J.rotation.y=Ja(pe*4.1)*.77),L<.165&&L>.026&&Oo(_-Q*m)<.545&&(ie||I<.34)&&(ie?(N++,i.joy=1,c.play("coin",.21),N>=T&&l(!0,"\u043C\u044B \u0441\u043E\u0431\u0440\u0430\u043B\u0438 \u0432\u0441\u0435 \u0437\u0432\u0451\u0437\u0434\u044B!")):G<=0&&(k--,G=.86,E=3.5,c.play("soft",.29),k||l(!1,"\u043F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0435\u043C \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u0443 \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0440\u0430\u0437!")),ue(),Ne.t=-1),Ne.t<0&&(J.removeFromParent(),de[+ie].push(J),A.splice(ce,1))}f.position.set(_,.055+I,.06),f.rotation.z=ee-.12*I,Object.assign(t,{x:_,y:.208+I,size:.36,roll:ee+.061*Ja(pe*4)+.12*Ar(0,G)*Ja(33*pe),yaw:-ee*1.4,hop:I,run:.71})}function re(){for(let $ of de)for(let pe of $)e.add(pe)}return{down:Ye,move:Ee,step:$e,releasePool:re}}function Q1({s:i,root:e,actor:t,level:n,sound:s,finish:r,text:o,tip:a,W:c,H:l,top:u}){let h=[16745111,6477774,13143543,16757082,10014561],d=Dt(e),f=Xi(24,6+n),m=.178,x=(O,D,N,k)=>{let H=Dt(d,N,k,0);return ai(H,h[D%5],0,0,0,O,.297,1.046,.065),ai(H,16774105,0,.078,0,O+.021,.101,1.071,.04),ai(H,16770472,0,-.063,0,O,.051,1.055,.017),H},g=.46,p=2.25,b,M=m+.32,v=0,S=0,T=0,A=0,R=0,_=[];ai(d,8968405,g,m,.05,3.12,.21,1.65,.103),x(p,0,g,M);function y(){b=x(p,v+1,g,M+1.66),S=0,T=0,o("\u0421\u043B\u043E\u0438 "+v+" \u0438\u0437 "+f)}y(),a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C, \u043A\u043E\u0433\u0434\u0430 \u0441\u043B\u043E\u0439 \u043D\u0430\u0434 \u0442\u043E\u0440\u0442\u043E\u043C");function E(){!S&&T>.22&&(S=.01,a(""),s.play("turn",.098,1.25))}function I(O,D){if(T+=O,R=Ar(0,R-O),A+=(Ar(0,M-(u-2.61))-A)*(1-Gs(-O*7)),d.position.y=-A,!S)b.position.x=Ja(T*(1.66+Xi(2.9,n*.167+v*.087))+v*2.85)*Xi(c*.405,1.98);else if(S<2&&(S+=O*4.3,b.position.y=M+1.66-1.347*Xi(1,S**2),S>=1)){let N=b.position.x-g,k=Oo(N)<.096?0:Oo(N);k>=p-.05?(_.push({g:b,vy:0,vx:Math.sign(N)*.83}),S=3,r(!1,"\u0441\u043B\u043E\u0439 \u0441\u043E\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0443\u043B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u043F\u043E\u0439\u043C\u0430\u0442\u044C \u0446\u0435\u043D\u0442\u0440?",.75)):(k>.025&&_.push({g:x(k,v+1,g+Math.sign(N)*(p+k)*.5,M+.315),vx:Math.sign(N)*1.84,vy:.52}),gf(b),p-=k,g+=k?N*.5:0,v++,M+=.313,b=x(p,v,g,M),i.joy=1,s.play(k?"pop":"coin",.2),R=.45,k||a("\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E!"),o("\u0421\u043B\u043E\u0438 "+v+" \u0438\u0437 "+f),v>=f?(r(!0,"\u043A\u0430\u043A\u043E\u0439 \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u0442\u043E\u0440\u0442!",.92),S=3):y())}for(let N=_.length-1;N>=0;N--){let k=_[N];k.vy-=O*9,k.g.position.y+=O*k.vy,k.g.position.x+=O*k.vx,k.g.rotation.z-=O*k.vx*3,k.g.position.y-A<-l&&(gf(k.g),_.splice(N,1))}Object.assign(t,{size:.305,x:-1.357,y:m+.08+R*.46,yaw:.31,hop:R,roll:.08*Vm(D*2)}),i.focus=!0,i.px=.5+b.position.x/c,i.py=.3}return{step:I,down:E}}function eM({s:i,root:e,actor:t,level:n,sound:s,finish:r,text:o,tip:a,W:c,H:l,top:u,left:h}){let d=6+Xi(14,n),f=[],m=Xi(1.22,l*.142),x=.044,g=0,p=0,b=0,M=0,v=0,S=0,T=!1,A=3,R=0,_=()=>o("\u0412\u044B\u0441\u043E\u0442\u0430 "+v+" / "+d+" \xB7 \u0416\u0438\u0437\u043D\u0438 "+A);_(),a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0438 \u0432\u0435\u0434\u0438 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u043E\u0431\u043B\u0430\u043A\u0443");let y=Ar(.446,.696-.026*n);for(let D=0;D<=d;D++){let N=Dt(e),k=D?Er(f[D-1].x+(au()>.5?1:-1)*(.87+au()*.58),-c*.34,c*.34):0;ai(N,D===d?16764493:11327999,0,0,0,y*2.14,.217,.847,.098);for(let H=-2;H<=2;H++)He(N,16775669,H*.42*y,.026,-.048,.34*y,.155+.038*Vm(H*3),.501);D&&ii(N,16622631,0,.471,-.272,.155),f.push({el:N,x:k})}function E(D){p=Er(h(D),-c*.43,c*.43)}function I(D){T=!0,a(""),E(D),M||(M=6.92)}function O(D,N){for(let k=0;k<f.length;k++){let H=f[k];H.el.position.set(H.x+(k>v&&n>2?.24*Ja(N*1.67+k*2):0),x+k*m-S,0),H.el.visible=k*m-S<u+.2&&k*m-S>-l*.25,k&&(H.el.children.at(-1).visible=k>v)}if(T&&R<=0){g+=(p-g)*(1-Gs(-D*10)),g+=i.tilt*D*2.24;let k=b;M-=D*14.6,b+=D*M;let H=(v+1)*m;M<0&&k>=H&&b<=H&&Oo(g-f[v+1].el.position.x)<y+.19?(v++,b=H,s.play("pop",.21),i.joy=.84,_(),M=6.92,v===d&&(r(!0,"\u043C\u044B \u0432\u044B\u0448\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\u0432!"),T=!1,M=0)):b<m*v-.62&&(--A===0?(r(!1,"\u043E\u0431\u043B\u0430\u0447\u043A\u043E \u0443\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0443\u043B\u043E. \u0414\u0430\u0432\u0430\u0439 \u0435\u0449\u0451!"),T=!1):(s.play("soft",.22),R=.36,T=!1,a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u044B\u0436\u043A\u0430"),g=p=f[v].x,b=m*v,M=0),_())}R-=D,S+=(m*v-S)*(1-Gs(-5*D)),Object.assign(t,{x:g,y:x+b-S+.164,size:.283,hop:Er(Oo(M)*.127,0,1),yaw:(p-g)*.21,roll:Er((g-p)*.13,-.25,.25)})}return{step:O,down:I,move:E}}var Ja,Vm,Oo,Gs,Xi,Ar,hw,au,j1,Er,ai,Gm=dn(()=>{uf();Za();({sin:Ja,cos:Vm,abs:Oo,exp:Gs,min:Xi,max:Ar,PI:hw,random:au,floor:j1}=Math),Er=(i,e,t)=>Xi(t,Ar(e,i)),ai=(i,e,t,n,s,r,o,a,c=.05)=>Fn(i,new Lo(r,o,a,2,c),e,t,n,s)});function Wm(i,{photo:e,scene:t,metrics:n,wardrobe:s,o:r,icon:o,sound:a,won:c,care:l,play:u,say:h,close:d}){let f=$a("#stage"),m,x,g,p,b,M,v,S,T,A,R,_,y,E,I,O=!1,D=!1,N;function k(){g=f.clientWidth,p=f.clientHeight,b=Math.min(g,p*.59)}function H(ne,ce=""){let Ne=document.createElement("div");return Ne.className=ne,Ne.innerHTML=ce,A.append(Ne),Ne}function G(ne,ce,Ne,be=0){ne.style.transform="translate3d("+ce+"px,"+Ne+"px,0) translate(-50%,-50%) rotate("+be+"deg)"}function ee(ne,ce,Ne=10){let be=H("spark",o(Ne));be.style.left=ne+"px",be.style.top=ce+"px",be.animate([{scale:.6,opacity:0},{scale:1.1,opacity:1,offset:.2},{translate:(Math.random()-.5)*51+"px -86px",scale:.6,opacity:0}],{duration:790}).onfinish=()=>be.remove()}function ue(){m?.dispose?.(),m=null,_=y=E=I=A=T=null,R=null}function de(){ue(),i.board=i.boardDone=!1,s?.(r.outfit),R=null,f.hidden=!0,f.replaceChildren(),S=i.mode="",i.focus=!1,i.pose=0,i.stroke=0,i.px=.5,i.py=.5,d()}function Re(ne,ce){if(D)return;D=!0,i.pose=0,i.focus=!1;let Ne=ne?c(S):0;ne&&(i.joy=1,Hs[S]||u("wave")),i.board&&(i.boardDone=!0,m?.dispose?.(),m=null,_=y=E=I=null),A.innerHTML="";let be=H("result cream",o(ne?14:13)+"<h2>"+(ne?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+M+" \u043F\u0440\u043E\u0439\u0434\u0435\u043D!":"\u0415\u0449\u0451 \u043F\u043E\u043F\u044B\u0442\u043A\u0430?")+"</h2><p>\u041B\u0438\u0437\u0430, "+ce+"</p>"+(ne?"<strong>+"+Ne+' <i class="coin"></i> \xB7 +15 \u043E\u043F\u044B\u0442\u0430</strong>':"")+'<button class="ok">'+(ne?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+(M+1):"\u0415\u0449\u0451 \u0440\u0430\u0437")+'</button><button class="back">\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C</button>');be.querySelector(".ok").onclick=()=>Ee(S),be.querySelector(".back").onclick=de}function Ee(ne){if(ue(),i.boardDone=!1,i.board=!!Hs[ne],i.toolX=.72,i.toolY=.511,i.stroke=i.phase=i.soap=0,i.px=.5,i.py=.48,i.dirX=i.dirY=0,O=!1,D=!1,v=0,N=0,x=[!0,"\u0432\u043E\u0442 \u044D\u0442\u043E \u043F\u0430\u043C\u044F\u0442\u044C!"],S=i.mode=ne,M=r.scores[ne]||0,_=y=E=I=null,R=null,i.focus=!1,i.pose=0,f.hidden=!1,f.innerHTML='<div class="field"></div><div class="hud cream"><b>'+tM[ne]+(M?" \xB7 "+M:"")+'</b><span></span></div><button class="cream circle stop" aria-label="\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C"><svg><use href="#close"/></svg></button>',f.dataset.mode=ne,f.className=Hs[ne]?"board":M&&ne!=="memory"?"travel":"",A=$a(".field"),T=$a(".hud span"),k(),$a(".stop").onclick=de,ne==="memory"){re();return}if(!M){if(ne!=="toilet"&&e){let be=document.createElement("button");be.className="cream circle actionPhoto",be.setAttribute("aria-label","\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0444\u043E\u0442\u043E"),be.innerHTML='<svg><use href="#camera"/></svg>',be.onclick=e,f.append(be)}$e();return}let ce=H("gameTip");ce.hidden=!0;let Ne={s:i,scene:t,metrics:n,width:g,height:Hs[ne]&&A.clientHeight||p,field:A,level:M,sound:a,text:be=>T.textContent=be,tip:be=>{ce.textContent=be,ce.hidden=!be},finish:(be,L,J=.64)=>{N||(N=v+J,x=[be,L])}};m=i.board?km(ne,Ne):Hm(ne,Ne),y=m.down,_=m.move,E=m.up,I=be=>m.step(be,v)}function Ye(ne){let ce=(Hs[S]?A:f).getBoundingClientRect(),Ne=ja(ne.clientX-ce.left,0,g),be=ja(ne.clientY-ce.top,0,p);return{x:Ne,y:be,t:ne.timeStamp*.001}}f.onpointerdown=ne=>{ne.target.closest("button")||D||N||R!=null||ne.button!==0||(R=ne.pointerId,f.setPointerCapture(R),y?.(Ye(ne)))},f.onpointermove=ne=>{R===ne.pointerId&&!D&&!N&&_?.(Ye(ne))},f.onpointerup=f.onpointercancel=f.onlostpointercapture=ne=>{R===ne.pointerId&&(R=null,!D&&!N&&(ne.type==="pointercancel"?m?.cancel?.():E?.(Ye(ne))))};function $e(){let ne=0,ce,Ne=0,be=0,L=!1;if(S==="toilet"){H("curtain left"),H("curtain right"),H("privacy",o("pot")+"<b>\u041B\u0438\u0437\u0430, \u044F \u0441\u0430\u043C!</b>"),T.textContent="\u0417\u0430\u043A\u0440\u043E\u0435\u043C \u0448\u0442\u043E\u0440\u043A\u0443",I=()=>{v>2.55&&!N&&(A.classList.add("opening"),a.play("splash",.21),N=v+.91)};return}let J=S==="bath",Q=S==="tickle",ie=new Set;J&&(s?.([0,0,0]),a.play("splash",.32));let te=Q?H("groomTool",o(7)):null;te&&G(te,g*.68,p*.58,-17);let me=H("progress","<i></i>").firstChild;T.textContent=Q?"\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0451\u0440\u044B\u0448\u043A\u043E\u043C \u043F\u043E \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0443":J?"\u0423\u0441\u0430\u0436\u0438\u0432\u0430\u0435\u043C\u0441\u044F \u0432 \u0432\u043E\u0434\u0443\u2026":"\u0420\u0430\u0441\u0447\u0435\u0448\u0438 \u043C\u0430\u043A\u0443\u0448\u043A\u0443, \u0449\u0451\u043A\u0438 \u0438 \u0436\u0438\u0432\u043E\u0442",J&&H("bathSteps","<b>1 \xB7 \u041F\u0435\u043D\u0430</b><b>2 \xB7 \u0414\u0443\u0448</b>"),I=se=>{J&&v>.94&&!i.phase&&(i.phase=1,T.textContent="\u041D\u0430\u043C\u044B\u043B\u044C \u0433\u043E\u043B\u043E\u0432\u0443, \u043F\u043B\u0435\u0447\u0438 \u0438 \u0436\u0438\u0432\u043E\u0442",A.classList.add("foam")),J&&v>.65&&v-se<=.65&&a.play("splash",.36),L&&i.stroke>.16&&(be+=se)};function oe(se){if(N||J&&!i.phase)return;te&&G(te,se.x+b*.048,se.y+b*.035,-14+Math.sin(v*9)*9);let Oe=se.x-ce.x,Ue=se.y-ce.y,P=Math.min(Math.hypot(Oe,Ue),g*.065);ce=se,i.toolX=se.x/g,i.toolY=se.y/p;let{unit:w,ground:Y}=n(),U=(se.x-g/2)/w,F=(Y-se.y)/w;if(!(Q?Math.hypot(U/.81,(F-1.108)/.59)<1:Math.hypot(U/1.1,(F-2.67)/1.18)<1||F>.39&&F<1.97&&Math.abs(U)<1.54)||P<.37)return;i.stroke=1,i.px=se.x/g,i.py=se.y/p,i.dirX=ja(Oe/P,-1,1),i.dirY=ja(-Ue/P,-1,1),ie.add(F>2.38?"head":"body"),ne=ja(ne+P/b/(Q?2.45:J?i.phase===1?8.75:6.2:4.5));let ae=Math.min(ne,be/(Q?1.05:J?i.phase===1?5.5:3.75:2.42),!Q&&ie.size===1?.91:1);J&&(i.soap=i.phase===1?ae:1-ae),me.style.width=ae*100+"%",Q?(i.joy=1,a.play("laugh",.39)):J||a.play("groom",.48,.84),v-Ne>.137&&(Ne=v,ee(se.x,se.y,J?"soap":Q?"heart":10),J&&a.play(i.phase===1?"pop":"splash",i.phase===1?.11:.18)),ae>=.9&&ie.size<2&&!Q&&(T.textContent=ie.has("head")?"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0443":"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u043C\u0430\u043A\u0443\u0448\u043A\u0435"),ae>=1&&(J&&i.phase===1?(i.phase=2,ne=be=0,ie.clear(),A.classList.add("rinsing"),me.style.width="0%",T.textContent="\u0421\u043C\u043E\u0439 \u043F\u0435\u043D\u0443 \u0434\u0443\u0448\u0435\u043C \u0441 \u0433\u043E\u043B\u043E\u0432\u044B \u0438 \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0430",a.play("splash",.29)):(N=v+(J?1.1:.59),T.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!",i.joy=1))}y=se=>{ce=se,L=!0,oe(se)},_=oe,E=()=>L=!1}function re(){let ne=Math.min(11,M+2),ce=Array.from({length:ne},()=>Math.floor(Math.random()*4)),Ne=H("keys"),be=[],L=Math.max(.56,1-M*.033),J=!1,Q=0,ie=-1,te=0;for(let oe=0;oe<4;oe++){let se=document.createElement("button");se.innerHTML=o(13,oe*87)+"<b>"+(oe+1)+"</b>",Ne.append(se),be.push(se),se.onclick=()=>{if(!(!J||D||N)){if(me(oe),te=v+.33,ce[Q]!==oe){Re(!1,"\u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437! \u0412\u0435\u0440\u043D\u044B\u0445 \u043B\u0430\u043F\u043E\u043A \u0443 \u043D\u0430\u0441 "+Q+" \u0438\u0437 "+ne+".");return}Q++,i.joy=.75,T.textContent="\u0412\u0435\u0440\u043D\u043E \xB7 "+Q+" \u0438\u0437 "+ne,Q>=ne&&(N=v+.61)}}}function me(oe){ie=oe,i.pose=oe+1,be.forEach((se,Oe)=>se.classList.toggle("lit",oe===Oe)),oe>=0&&(a.play("bounce",.15,1.24),be[oe].animate([{scale:1},{scale:1.18},{scale:1.1}],{duration:240}))}T.textContent="\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \xB7 "+ne+" "+(ne<5?"\u043A\u0430\u0441\u0430\u043D\u0438\u044F":"\u043A\u0430\u0441\u0430\u043D\u0438\u0439"),I=()=>{if(J){v>te&&ie!==-1&&me(-1);return}let oe=(v-.95)/L,se=Math.floor(oe);if(se>=ne){J=!0,me(-1),T.textContent="\u041B\u0438\u0437\u0430, \u0442\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u044F \u043E\u0447\u0435\u0440\u0435\u0434\u044C!";return}let Oe=oe>=0&&oe-se<.68?ce[se]:-1;Oe!==ie&&me(Oe)}}function $(){!S||D||(O=!0,R=null,m?.cancel?.())}function pe(ne){if(!(!S||D||!$a("#scrim").hidden)){if(O&&(O=!1,S==="memory")){Ee(S);return}if(f.clientWidth!==g||f.clientHeight!==p){Ee(S);return}if(v+=ne,(!N||Hs[S]||!M)&&I?.(ne),N&&v>=N)if(M)Re(...x);else{let ce=S;de(),l(ce)}}}return window.addEventListener("keydown",ne=>{ne.key==="Escape"&&S&&de()}),{start:Ee,step:pe,pause:$}}var ja,$a,cu,tM,Xm=dn(()=>{zm();Gm();ja=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),$a=i=>document.querySelector(i),cu={bubbles:"\u041F\u0443\u0437\u044B\u0440\u044C\u043A\u0438",skate:"\u0421\u043A\u0435\u0439\u0442-\u043F\u0430\u0440\u043A",merge:"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B",tower:"\u0422\u043E\u0440\u0442 \u0434\u043E \u043D\u0435\u0431\u0430",clouds:"\u041E\u0431\u043B\u0430\u0447\u043A\u0430",link:"\u0426\u0435\u043F\u043E\u0447\u043A\u0438",bricks:"\u0420\u0438\u043A\u043E\u0448\u0435\u0442",memory:"\u041F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430 \u043C\u043D\u043E\u0439"},tM={...cu,bath:"\u041A\u0443\u043F\u0430\u043D\u0438\u0435",brush:"\u0420\u0430\u0441\u0447\u0451\u0441\u043A\u0430",tickle:"\u0429\u0435\u043A\u043E\u0442\u043A\u0430",toilet:"\u041C\u0438\u043D\u0443\u0442\u043E\u0447\u043A\u0443\u2026"}});function qm(i,e,t,n,s,r,o){let a=0,c="",l,u,h,d,f,m,x,g;function p(S){c=S,i.dataset.phase=S,i.classList.toggle("recording",!!S),i.setAttribute("aria-label",S==="in"?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":S?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C":"\u041F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C")}function b(){clearTimeout(m),cancelAnimationFrame(x),h&&(h.onaudioprocess=null),h?.disconnect(),d?.disconnect(),u?.disconnect(),l?.getTracks().forEach(S=>S.stop()),l=h=u=d=null,v=null}function M(){c&&(a++,b(),f&&(f.onended=null,f.stop(),f.disconnect(),f=null),g?.disconnect(),g=null,e.voice=0,p(""),s.mute(!1),n())}let v;return i.onclick=async()=>{if(c==="in")return v();if(c)return M();if(r(),!o.sound||!o.volume)return t("\u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445, \u0438 \u044F \u043F\u043E\u0432\u0442\u043E\u0440\u044E \u0437\u0430 \u0442\u043E\u0431\u043E\u0439!");let S=s.unlock();if(!S||!navigator.mediaDevices?.getUserMedia||!isSecureContext)return t("\u0434\u043B\u044F \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0430 \u043D\u0443\u0436\u0435\u043D HTTPS \u0438\u043B\u0438 localhost.",5e3);let T=++a;s.mute(!0),p("asking"),t("\u0440\u0430\u0437\u0440\u0435\u0448\u0438 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D. \u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",12e3);try{let A=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(T!==a){A.getTracks().forEach(O=>O.stop());return}if(l=A,await S.resume(),T!==a)return;u=S.createMediaStreamSource(l),h=S.createScriptProcessor(2048,1,1),d=S.createGain(),d.gain.value=0,u.connect(h),h.connect(d),d.connect(S.destination);let R=[],_=[],y=S.sampleRate,E=-1,I=-1;p("in"),t("\u0433\u043E\u0432\u043E\u0440\u0438, \u044F \u0441\u043B\u0443\u0448\u0430\u044E!",6900),v=()=>{if(T!==a||c!=="in")return;if(b(),E<0){M(),t("\u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0440\u0430\u0441\u0441\u043B\u044B\u0448\u0430\u043B. \u0415\u0449\u0451 \u0440\u0430\u0437?");return}let O=Math.max(0,E-4),D=Math.min(R.length,I+6),N=S.createBuffer(1,(D-O)*2048,y);for(let ee=O;ee<D;ee++)N.copyToChannel(R[ee],0,(ee-O)*2048);R.length=0,f=S.createBufferSource(),f.buffer=N,f.playbackRate.value=1.39;let k=g=S.createGain();k.gain.value=Math.min(3,.139/Math.max(..._))*o.volume/100,f.connect(k),k.connect(S.destination),p("out"),n(),f.onended=()=>{a===T&&(f.disconnect(),f=null,M(),t("\u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0442\u0435\u0431\u044F?"))},f.start();let H=S.currentTime;function G(){if(T!==a)return;let ee=_[O+Math.floor((S.currentTime-H)*y*1.39/2048)]||0;e.voice+=.6*(Math.min(1,ee*18)-e.voice),x=requestAnimationFrame(G)}G()},h.onaudioprocess=O=>{if(T!==a||c!=="in")return;let D=O.inputBuffer.getChannelData(0).slice(),N=0;for(let H of D)N+=H*H;let k=Math.sqrt(N/D.length);_.push(k),R.push(D),k>.009&&(I=R.length-1,E<0&&(E=I)),(I>=0&&R.length-I>y*.83/2048||R.length>y*6/2048)&&v()},m=setTimeout(v,6700)}catch{T===a&&(M(),t("\u043D\u0435 \u0441\u043B\u044B\u0448\u0443 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443.",4700))}},{cancel:M,get busy(){return!!c}}}var Ym=dn(()=>{});function vs(i,e=0){return typeof i=="string"?'<i class="toy '+i+'"></i>':'<i class="ico" style="background-position:'+i%4*100/3+"% "+Math.floor(i/4)*100/3+"%;filter:hue-rotate("+e+'deg)"></i>'}function Rr(i,e,t,n="",s=0,r=!1){return'<button data-act="'+i+'" class="card" aria-pressed="'+r+'">'+vs(t,s)+"<span>"+e+"</span>"+n+"</button>"}function yf(i,e=i.length){return'<div class="cards" style="--n:'+e+'">'+i.join("")+"</div>"}function Km(i){let e=Date.now();i.nameUpdate4||((!i.name||/^(стас|момо)$/i.test(i.name.trim()))&&(i.name="\u041C\u0430\u043A\u0430\u043A\u0430"),i.nameUpdate4=!0);for(let[t,n]of Object.entries({born:e,last:e,coins:40,volume:75,xp:0,bond:0,needs:{food:77,clean:80,joy:83,energy:85,wc:91},outfit:[0,0,0],owned:[],scores:{ball:1,catch:1,memory:1},wins:0,sleeping:!1}))i[t]??=n;for(let t of Object.keys(cu))i.scores[t]??=1;i.defaults5||(i.tilt=!0,i.sound=!0,i.volume===0&&(i.volume=75),i.defaults5=!0),hu[i.theme]||(i.theme="loft")}function Jm(i,e){let{app:t,store:n,play:s,panel:r,close:o,selectTheme:a,sound:c,wardrobe:l}=e,u=Gt("#talk"),h=Gt("#menu"),d=Gt("#items"),f=Gt("#mic"),m=Gt("#dream"),x={mode:"",stroke:0,px:.5,py:.5,joy:0,tilt:0,voice:0,pose:0,focus:!1,lean:0,food:0,tired:0,affection:0},g,p="",b=0,M=-1,v=0,S=0,T={},A=-1,R=()=>1+Math.floor((Math.sqrt(1+i.xp/10)-1)*.5),_=U=>40*U*(U-1),y=()=>Math.max(1,Qa(Date.now())-Qa(i.born)+1),E=()=>Math.min(1,(R()-1)*.07+(y()-1)*.032),I=()=>!!x.mode||!Gt("#scrim").hidden||i.sleeping||!!te.busy,O=()=>Object.keys(lu).sort((U,F)=>i.needs[U]-i.needs[F])[0],D=()=>i.sleeping?"\u0421\u043B\u0430\u0434\u043A\u043E \u0441\u043F\u043B\u044E":i.needs[O()]<24?"\u0425\u043E\u0447\u0443 \u0437\u0430\u0431\u043E\u0442\u044B":i.bond>60&&i.needs.joy>70?"\u0421\u0447\u0430\u0441\u0442\u044C\u0435!":i.needs.joy>70?"\u0420\u0430\u0434\u0443\u044E\u0441\u044C":"\u0412\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E";function N(U,F=3550){U&&(v=Date.now(),clearTimeout(g),u.textContent="\u041B\u0438\u0437\u0430, "+U,u.hidden=!1,t.classList.add("speaking"),matchMedia("(prefers-reduced-motion:reduce)").matches||u.animate([{opacity:0,transform:"translateY(7px) scale(.94)"},{opacity:1,transform:"none"}],{duration:225}),g=setTimeout(k,F))}function k(){u.hidden=!0,t.classList.remove("speaking"),clearTimeout(g)}u.onclick=k;function H(){if(!document.hidden&&!I()&&Date.now()-v>17e3&&!t.classList.contains("lifting")){let U=O();N(i.needs[U]<38?lu[U][1]:xf(["\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u0431\u0435 \u043A\u0443\u0432\u044B\u0440\u043E\u043A?","\u0430 \u0442\u044B \u0443\u043C\u0435\u0435\u0448\u044C \u0449\u0435\u043A\u043E\u0442\u0430\u0442\u044C\u0441\u044F?","\u0441\u044B\u0433\u0440\u0430\u0435\u043C \u0432 \u0448\u0430\u0440\u0438\u043A\u0438?","\u043F\u043E\u0433\u043B\u0430\u0434\u044C \u043C\u0435\u043D\u044F \u0437\u0430 \u0443\u0448\u043A\u043E\u043C!","\u043F\u043E\u0439\u0434\u0451\u043C \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B?","\u043A\u0430\u043A \u0445\u043E\u0440\u043E\u0448\u043E, \u0447\u0442\u043E \u0442\u044B \u0437\u0434\u0435\u0441\u044C!","\u0434\u0430\u0432\u0430\u0439 \u043F\u0440\u0438\u043C\u0435\u0440\u0438\u043C \u0447\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C?","\u0445\u043E\u0447\u0435\u0448\u044C, \u043F\u043E\u0432\u0442\u043E\u0440\u044E \u0437\u0430 \u0442\u043E\u0431\u043E\u0439?",...i.bond>25?["\u043B\u044E\u0431\u043B\u044E \u043D\u0430\u0448\u0438 \u043E\u0431\u043D\u0438\u043C\u0430\u0448\u043A\u0438!","\u0442\u044B \u043C\u043E\u0439 \u043B\u0443\u0447\u0448\u0438\u0439 \u0434\u0440\u0443\u0433!"]:[]]))}setTimeout(H,27e3+Math.random()*19e3)}function G(){Gt("#cash").textContent=i.coins,Gt("#lvl").textContent="\u0423\u0440. "+R(),Gt("#friend").title="\u0414\u0435\u043D\u044C "+y()+" \xB7 "+D(),Gt("#room span").textContent=hu[i.theme],Gt("#sleep span").textContent=i.sleeping?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0421\u043E\u043D";for(let[U,F]of Object.entries({feed:i.needs.food,care:Math.min(i.needs.clean,i.needs.wc),sleep:i.needs.energy,games:i.needs.joy})){let W=Gt("#"+U),ae=Math.round(F);W.style.setProperty("--fill",ae+"%"),W.style.setProperty("--water",ae<28?"#ff6556":ae<55?"#ffbd38":"#6dd663"),W.querySelector("em").textContent=ae+"%",W.setAttribute("aria-label",W.querySelector("span").textContent+" \xB7 "+ae+"%")}n()}function ee(){let U=Date.now(),F=Math.min(100,Math.max(0,(U-i.last)/36e5));i.last=U;let W=i.needs;for(let[ae,fe]of Object.entries({food:-6.7,joy:-4.7,clean:-3.4,wc:-5.2,energy:-5.9}))W[ae]=Bn(W[ae]+F*(i.sleeping?ae==="energy"?360:fe*.22:fe));i.today!==Qa(U)&&(i.today=Qa(U),i.tasks=[],i.claimed=!1),i.bond=Bn(i.bond-F*.18),G()}function ue(U,F,W=0){let ae=Date.now();if(Qa(ae)!==i.today&&ee(),!W&&T[U]&&ae-T[U]<(U==="pet"?18e3:1e4))return;T[U]=ae;let fe=R();i.xp+=F,i.bond=Bn(i.bond+F*.24),i.coins+=W,W&&c.play("coin",.22),R()>fe&&(i.coins+=15,setTimeout(()=>{I()||N("\u0443 \u043D\u0430\u0441 \u0443\u0436\u0435 "+R()+"-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C! +15 \u043C\u043E\u043D\u0435\u0442")},2e3)),i.tasks.includes(U)||i.tasks.push(U),G()}function de(U){let F=i.needs;U==="pet"&&(F.joy=Bn(F.joy+1),ue(U,2),Date.now()-S>14e3&&Date.now()-v>4800&&!I()&&(N(xf(["\u043E\u0439, \u0449\u0435\u043A\u043E\u0442\u043D\u043E!","\u0437\u0430 \u0443\u0448\u043A\u043E\u043C \u0442\u043E\u0436\u0435!","\u043E\u0431\u043D\u0438\u043C\u0438 \u043C\u0435\u043D\u044F!","\u043A\u0430\u043A\u0438\u0435 \u0443 \u0442\u0435\u0431\u044F \u0442\u0451\u043F\u043B\u044B\u0435 \u0440\u0443\u043A\u0438!"])),S=Date.now())),U==="feed"&&(i.coins=Math.max(0,i.coins-_f[x.food][2]),F.food=Bn(F.food+[24,26,20,16][x.food]),F.wc=Bn(F.wc-9),F.joy=Bn(F.joy+4+x.food*2),ue(U,8),N(["\u043E\u0431\u043E\u0436\u0430\u044E \u0431\u0430\u043D\u0430\u043D\u044B!","\u043A\u0430\u043A \u0445\u0440\u0443\u0441\u0442\u0438\u0442!","\u0441\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043B\u0443\u0431\u043D\u0438\u0447\u043A\u0430!","\u0435\u0449\u0451 \u043A\u0440\u043E\u0448\u043A\u0430 \u043D\u0430 \u043D\u043E\u0441\u0443!"][x.food])),(U==="hug"||U==="flip")&&(F.joy=Bn(F.joy+11),ue(U,6),N(U==="hug"?xf(["\u043E\u0431\u043D\u0438\u043C\u0430\u044E \u043A\u0440\u0435\u043F\u043A\u043E-\u043A\u0440\u0435\u043F\u043A\u043E!","\u0441 \u0442\u043E\u0431\u043E\u0439 \u0442\u0430\u043A \u0443\u044E\u0442\u043D\u043E!","\u0442\u044B \u043C\u043E\u0451 \u0441\u043E\u043B\u043D\u044B\u0448\u043A\u043E!"]):"\u0434\u0430\u0432\u0430\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437!")),(U==="brush"||U==="bath"||U==="tickle"||U==="toilet")&&(U==="bath"&&(F.clean=100),U==="toilet"&&(F.wc=100),U==="brush"&&(F.clean=Bn(F.clean+22)),F.joy=Bn(F.joy+(U==="tickle"?22:9)),ue(U,10),N({bath:"\u043F\u0430\u0445\u043D\u0443 \u043C\u044B\u043B\u044C\u043D\u044B\u043C\u0438 \u043F\u0443\u0437\u044B\u0440\u044F\u043C\u0438!",brush:"\u043A\u0430\u043A\u0430\u044F \u043C\u044F\u0433\u043A\u0430\u044F \u0448\u0451\u0440\u0441\u0442\u043A\u0430!",tickle:"\u0445\u0430-\u0445\u0430, \u0441\u0434\u0430\u044E\u0441\u044C!",toilet:"\u0441\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0437\u0430\u0431\u043E\u0442\u0443!"}[U])),G()}function Re(U){ee(),i.sleeping=U,U?(i.beforeBed=i.theme,i.sleepStart=Date.now(),a("bedroom"),N("\u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438!",2400)):(Date.now()-i.sleepStart>15e3&&ue("nap",8),i.beforeBed&&hu[i.beforeBed]&&a(i.beforeBed),m.hidden=!0,N("\u044F \u0443\u0436\u0435 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u044E\u0441\u044C!",2100)),G()}function Ee(){if(!i.sleeping||Date.now()-i.sleepStart<3100||document.hidden||!Gt("#scrim").hidden){m.hidden=!0;return}let U=Math.floor((Date.now()-i.sleepStart-3100)/4800)%6;(U!==A||m.hidden)&&(A=U,m.innerHTML=vs(["banana",2,5,"heart",8,6][U]),m.hidden=!1)}function Ye(U){i.sleeping&&e.wake(),i.theme!==U&&a(U),G()}function $e(U){let F=i.needs;F.joy=Bn(F.joy+18),F.energy=Bn(F.energy-4),F.clean=Bn(F.clean-3);let W=6+Math.min(i.scores[U],12);return i.scores[U]++,i.wins++,ue("game",15,W),W}function re(){te.cancel(),k(),x.mode!=="bath"&&l(i.outfit),t.classList.remove("fitting")}function $(){x.mode!=="bath"&&l(i.outfit),t.classList.remove("fitting"),p=""}function pe(U){x.mode||(i.sleeping&&U!=="friend"&&e.wake(),re(),ee(),p=U,M=-1,(U==="shop"||U==="style")&&(b=0),be(),r("menu"))}let ne={feed:"\u0427\u0435\u043C \u0443\u0433\u043E\u0441\u0442\u0438\u0442\u044C?",care:"\u0417\u0430\u0431\u043E\u0442\u0430",style:"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431",games:"\u0418\u0433\u0440\u043E\u0442\u0435\u043A\u0430",room:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u043D",friend:"\u041D\u0430\u0448\u0430 \u0434\u0440\u0443\u0436\u0431\u0430",shop:"\u041C\u0430\u0433\u0430\u0437\u0438\u043D"},ce=()=>'<div class="tabs">'+["\u0428\u0430\u043F\u043A\u0438","\u041E\u0447\u043A\u0438","\u041E\u0434\u0435\u0436\u0434\u0430"].map((U,F)=>'<button data-act="tab'+F+'" aria-pressed="'+(F===b)+'">'+U+"</button>").join("")+"</div>",Ne=()=>'<small class="balance"><i class="coin"></i>'+i.coins+"</small>";function be(){let U=p;h.dataset.page=U,h.querySelector("h2").innerHTML=ne[U]+(["style","shop","feed"].includes(U)?Ne():"");let F="";if(U==="room")F='<div class="roomlist">'+Object.entries(hu).map(([W,ae])=>'<button data-act="@'+W+'" aria-pressed="'+(i.theme===W)+'"><img src="'+W+'.png" alt="">'+ae+"</button>").join("")+"</div>";else if(U==="feed")F=yf(_f.map(([W,ae,fe],Ce)=>Rr("food"+Ce,W,ae,fe?Zm(fe):"<small>\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E</small>")))+L("food","\u0421\u044B\u0442\u043E\u0441\u0442\u044C",i.needs.food);else if(U==="care")F=yf([Rr("brush","\u0420\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C",0),Rr("tickle","\u0429\u0435\u043A\u043E\u0442\u0430\u0442\u044C",7),Rr("bath","\u0418\u0441\u043A\u0443\u043F\u0430\u0442\u044C","suds"),Rr("toilet","\u0413\u043E\u0440\u0448\u043E\u043A","pot")],2);else if(U==="style"||U==="shop"){t.classList.add("fitting");let W=M>=0?M:i.outfit[b]-1;if(F=ce()+yf([Rr("remove","\u0421\u043D\u044F\u0442\u044C","off","",0,W<0),...uu[b].map(([ae,fe,Ce],Ae)=>{let xe=l.preview?.(b,Ae);return Rr("try"+Ae,ae,fe,J(Ae)?"":Zm(Ce),0,Ae===W).replace(vs(fe),xe?'<img class="garment" src="'+xe+'" alt="">':vs(fe))})],4),M>=0){let ae=uu[b][M][2];F+='<button class="ok" data-act="buy">'+(i.coins>=ae?"\u041A\u0443\u043F\u0438\u0442\u044C \xB7 "+ae+" \u2605":"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442 \xB7 \u0412 \u0438\u0433\u0440\u044B")+"</button>"}}else if(U==="games")F='<div class="arcadeMenu">'+Object.entries(cu).map(([W,ae],fe)=>'<button class="tile '+W+'" data-act="'+W+'"><div class="mini">'+(W==="memory"?vs(13):W==="skate"?vs(10):W==="clouds"?vs(11):"<i></i><i></i><i></i><i></i><i></i><i></i>")+"</div><b>"+ae+"</b><small>"+nM[W]+"</small><em>\u0423\u0440. "+i.scores[W]+"</em></button>").join("")+"</div>";else if(U==="friend"){let W=R(),ae=[["feed","\u041F\u043E\u043A\u043E\u0440\u043C\u0438\u0442\u044C"],["brush","\u0420\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C"],["game","\u0412\u044B\u0438\u0433\u0440\u0430\u0442\u044C \u0440\u0430\u0443\u043D\u0434"]],fe=ae.every(([Ce])=>i.tasks.includes(Ce));F='<div class="summary">'+vs(14)+"<div>\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u041B\u0438\u0437\u043E\u0439 \xB7 \u0414\u0435\u043D\u044C "+y()+"<small>"+D()+" \xB7 \u041F\u043E\u0431\u0435\u0434 "+i.wins+"</small></div></div>"+L("size","\u0420\u043E\u0441\u0442",24+76*E(),E()>=1?"\u0412\u044B\u0440\u043E\u0441":E()>.45?"\u041F\u043E\u0434\u0440\u043E\u0441\u0442\u043E\u043A":"\u041C\u0430\u043B\u044B\u0448")+L("xp","\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+W,100*(i.xp-_(W))/(_(W+1)-_(W)),i.xp-_(W)+" / "+(_(W+1)-_(W)))+Object.entries(lu).map(([Ce,[Ae]])=>L(Ce,Ae,i.needs[Ce])).join("")+L("bond","\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0441\u0442\u044C",i.bond)+'<h3>\u041D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F</h3><div class="daily">'+ae.map(([Ce,Ae])=>'<button data-act="goal'+Ce+'" class="'+(i.tasks.includes(Ce)?"done":"")+'">'+(i.tasks.includes(Ce)?"\u2713 ":"")+Ae+"</button>").join("")+'</div><button data-act="claim" class="ok" '+(!fe||i.claimed?"disabled":"")+">"+(i.claimed?"\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430":fe?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C 20 \u043C\u043E\u043D\u0435\u0442":"\u0417\u0430 \u0442\u0440\u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \xB7 20 \u043C\u043E\u043D\u0435\u0442")+"</button>"}d.innerHTML=F}function L(U,F,W,ae=Math.round(W)+"%"){return'<div class="meter '+U+'"><span>'+F+'</span><div><i style="width:'+W+'%"></i></div><small>'+ae+"</small></div>"}function J(U){return!uu[b][U][2]||i.owned.includes(b+":"+U)}let Q=Wm(x,{photo:e.photo,scene:e.scene,metrics:e.metrics,wardrobe:l,icon:vs,play:s,sound:c,won:$e,care:de,o:i,say:N,close:()=>{t.classList.remove("playing","boardOpen"),delete t.dataset.activity,e.tint?.(),G()}});function ie(U){(U==="bath"||U==="toilet")&&Ye("bath"),k(),t.classList.add("playing"),t.dataset.activity=U,e.tint?.(),Q.start(U),t.classList.toggle("boardOpen",x.board)}d.onclick=U=>{let F=U.target.closest("[data-act]")?.dataset.act;if(!F)return;let W=Number(F.at(-1));if(F.startsWith("@")){o(),Ye(F.slice(1));return}if(F.startsWith("goal")){pe({goalgame:"games",goalfeed:"feed",goalbrush:"care"}[F]);return}if(F==="claim"){if(i.claimed||!["feed","game","brush"].every(ae=>i.tasks.includes(ae)))return;i.claimed=!0,i.coins+=20,c.play("coin",.21),G(),be();return}if(F.startsWith("food")){let ae=_f[W][2];if(i.coins<ae){o(),N("\u0434\u0430\u0432\u0430\u0439 \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u043C\u043E\u043D\u0435\u0442\u043A\u0438 \u0432 \u0438\u0433\u0440\u0430\u0445!");return}if(!s("feed")){o(),N("\u043E\u0434\u043D\u0443 \u0441\u0435\u043A\u0443\u043D\u0434\u043E\u0447\u043A\u0443, \u044F \u0435\u0449\u0451 \u0437\u0430\u043D\u044F\u0442!");return}x.food=W,o(),Ye("kitchen");return}if(F.startsWith("tab")||F.startsWith("try")||F==="buy"||F==="remove"){if(F.startsWith("tab")&&(b=W,M=-1),F==="remove"&&(i.outfit[b]=0,M=-1),F.startsWith("try")&&(J(W)?(i.outfit[b]=W+1,M=-1):M=W),F==="buy"&&M>=0){let fe=uu[b][M][2];if(fe>i.coins){pe("games");return}i.owned.push(b+":"+M),i.coins-=fe,c.play("coin",.19),i.outfit[b]=M+1,M=-1}let ae=i.outfit.slice();M>=0&&(ae[b]=M+1),l(ae),G(),be();return}o(),F==="flip"?s("flip"):ie(F)};for(let U of Object.keys(ne))Gt("#"+U).onclick=()=>{U==="room"&&o(),pe(U)};Gt("#flip").onclick=()=>{te.cancel(),s("flip")},Gt("#home").onclick=()=>{if(te.cancel(),i.theme==="loft"&&!i.sleeping){s("wave"),N("\u043C\u044B \u0434\u043E\u043C\u0430!");return}Ye("loft"),N("\u0434\u043E\u043C\u0430 \u0442\u0430\u043A \u0443\u044E\u0442\u043D\u043E!")},Gt("#sleep").onclick=()=>{te.cancel(),s("sleep")},Gt("#hug").onclick=()=>{te.cancel(),s("hug")};let te=qm(f,x,N,k,c,e.wake,i),me=Gt("#tilt"),oe=Gt("#sensor"),se=!1,Oe,Ue=0;function P(U){if(!se||U.gamma==null)return;Ue++;let F=U.gamma;Math.abs(F)>90||(Oe===void 0&&(Oe=F),x.lean=Math.max(-1,Math.min(1,(F-Oe)/31)),oe.textContent&&(oe.textContent=""))}function w(U){se=i.tilt=me.checked=U,Oe=void 0,x.lean=0,U?(Ue=0,window.addEventListener("deviceorientation",P),setTimeout(()=>{se&&!Ue&&(oe.textContent="\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E\u0442 \u0434\u0430\u0442\u0447\u0438\u043A\u0430 \u043D\u0430\u043A\u043B\u043E\u043D\u0430.")},3300)):window.removeEventListener("deviceorientation",P),n()}if(me.onchange=async()=>{if(oe.textContent="",!me.checked)return w(!1);try{if(!window.DeviceOrientationEvent||!window.isSecureContext||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted")throw Error();w(!0)}catch{w(!1),oe.textContent="\u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u043F\u043E HTTPS \u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E."}},me.checked=!!i.tilt,i.tilt&&window.DeviceOrientationEvent&&window.isSecureContext)if(window.DeviceOrientationEvent.requestPermission){let U=()=>{!i.tilt||se||me.onchange()};t.addEventListener("pointerup",U,{once:!0})}else w(!0);else i.tilt&&(oe.textContent="\u041D\u0430\u043A\u043B\u043E\u043D \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0441 \u0434\u0430\u0442\u0447\u0438\u043A\u043E\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438 HTTPS.");Gt("#volume").value=i.volume,Gt("#volume").oninput=U=>{i.volume=+U.target.value,c.volume(),n()};function Y(U){let F=Bn((33-i.needs.energy)*3)*.01,W=Bn(i.bond*.6+i.needs.joy*.4)*.01;x.tired+=(F-x.tired)*(1-Math.exp(-U*2)),x.affection+=(W-x.affection)*(1-Math.exp(-U*2)),x.tilt+=(x.lean-x.tilt)*(1-Math.exp(-U*6)),x.joy*=Math.exp(-U*2.5),x.stroke*=Math.exp(-U*6),Q.step(U)}return ee(),l(i.outfit),setInterval(()=>{document.hidden||ee()},3e4),setInterval(()=>{i.sleeping&&!document.hidden&&Ee()},600),document.addEventListener("visibilitychange",()=>{ee(),document.hidden&&(te.cancel(),Q.pause())}),window.addEventListener("pagehide",()=>{te.cancel(),ee()}),setTimeout(()=>{if(!I()){let U=O();N(i.needs[U]<27?lu[U][1]:i.bond>8?"\u043A\u0430\u043A \u044F \u0440\u0430\u0434 \u0442\u0435\u0431\u044F \u0432\u0438\u0434\u0435\u0442\u044C!":"\u043F\u0440\u0438\u0432\u0435\u0442! \u0414\u0430\u0432\u0430\u0439 \u043E\u0431\u043D\u0438\u043C\u0435\u043C\u0441\u044F?")}},i.tutorial>=3?1400:5300),setTimeout(H,24500),{state:x,step:Y,care:de,sleep:Re,active:I,beforeOpen:re,afterClose:$,growth:E}}var Gt,Bn,xf,hu,lu,uu,_f,nM,Qa,Zm,jm=dn(()=>{Xm();Ym();Gt=i=>document.querySelector(i),Bn=i=>Math.min(100,Math.max(0,i)),xf=i=>i[Math.floor(Math.random()*i.length)],hu={loft:"\u0414\u043E\u043C\u0438\u043A",kitchen:"\u041A\u0443\u0445\u043D\u044F",bath:"\u0412\u0430\u043D\u043D\u0430\u044F",bedroom:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",forest:"\u0414\u0436\u0443\u043D\u0433\u043B\u0438",garden:"\u0421\u0430\u043A\u0443\u0440\u0430",winter:"\u0421\u0438\u044F\u043D\u0438\u0435"},lu={food:["\u0421\u044B\u0442\u043E\u0441\u0442\u044C","\u0443\u0433\u043E\u0441\u0442\u0438\u0448\u044C \u043C\u0435\u043D\u044F \u0447\u0435\u043C-\u043D\u0438\u0431\u0443\u0434\u044C?"],clean:["\u0427\u0438\u0441\u0442\u043E\u0442\u0430","\u043F\u0443\u0441\u0442\u0438\u043C \u0432 \u0432\u0430\u043D\u043D\u0435 \u043F\u0443\u0437\u044B\u0440\u0438?"],energy:["\u0411\u043E\u0434\u0440\u043E\u0441\u0442\u044C","\u0443\u0436\u0435 \u0437\u0435\u0432\u0430\u044E. \u0423\u043A\u0440\u043E\u0435\u0448\u044C \u043C\u0435\u043D\u044F?"],wc:["\u041A\u043E\u043C\u0444\u043E\u0440\u0442","\u043C\u043D\u0435 \u043F\u043E\u0440\u0430 \u043D\u0430 \u0433\u043E\u0440\u0448\u043E\u043A!"],joy:["\u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435","\u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u0438\u0433\u0440\u0430\u0435\u043C \u0432\u043C\u0435\u0441\u0442\u0435!"]},uu=[[["\u041A\u0435\u043F\u043A\u0430",8,0],["\u041F\u043E\u043C\u043F\u043E\u043D",8,25],["\u041A\u043E\u0440\u043E\u043D\u0430",10,85],["\u041F\u0430\u043D\u0430\u043C\u0430",8,0],["\u0417\u0430\u0439\u043A\u0430",8,46],["\u0426\u0438\u043B\u0438\u043D\u0434\u0440",8,62],["\u041B\u044F\u0433\u0443\u0448\u043A\u0430",8,72]],[["\u041E\u043A\u0435\u0430\u043D",9,0],["\u0421\u0435\u0440\u0434\u0435\u0447\u043A\u0438",9,22],["\u0421\u043E\u043B\u043D\u0446\u0435",9,38],["\u0421\u043B\u0438\u0432\u0430",9,28],["\u0417\u0432\u0451\u0437\u0434\u044B",9,45],["\u0420\u0435\u0442\u0440\u043E",9,0],["\u0412\u0438\u0448\u043D\u044F",9,67]],[["\u041C\u044F\u0442\u0430",1,0],["\u041C\u0430\u043B\u0438\u043D\u0430",1,35],["\u041C\u043E\u0440\u0435",1,55],["\u041F\u0447\u0451\u043B\u043A\u0430",1,30],["\u041A\u043E\u0441\u043C\u043E\u0441",1,68],["\u0411\u0430\u043D\u0442\u0438\u043A",1,0],["\u0414\u0436\u0438\u043D\u0441\u044B",1,85]]],_f=[["\u0411\u0430\u043D\u0430\u043D","banana",0],["\u042F\u0431\u043B\u043E\u043A\u043E",4,2],["\u041A\u043B\u0443\u0431\u043D\u0438\u043A\u0430",5,3],["\u041F\u0435\u0447\u0435\u043D\u044C\u0435",6,5]],nM={bubbles:"\u0426\u0435\u043B\u044C\u0441\u044F \u0438 \u043B\u043E\u043F\u0430\u0439",skate:"\u041B\u043E\u0432\u0438 \u0437\u0432\u0451\u0437\u0434\u044B",merge:"\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u0439 \u043F\u0430\u0440\u044B",tower:"\u0421\u043B\u043E\u0436\u0438 \u0434\u0435\u0441\u0435\u0440\u0442",clouds:"\u041F\u0440\u044B\u0433\u0430\u0439 \u0432\u044B\u0448\u0435",link:"\u0420\u0438\u0441\u0443\u0439 \u0446\u0435\u043F\u043E\u0447\u043A\u0438",bricks:"\u0420\u0430\u0437\u0431\u0435\u0439 \u043F\u043B\u0438\u0442\u043A\u0438",memory:"\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u043B\u0430\u043F\u043A\u0438"},Qa=i=>{let e=new Date(i);return Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5};Zm=i=>i?'<small><i class="coin"></i>'+i+"</small>":""});function $m(i,e){let t=(e-2.441)/.492,n=i/.677/(1+.165*t),s=.016*Math.exp(-n*n*650),r=.044*Math.exp(-500*((Math.abs(n)-.704)**2+(t+.104)**2));return .878+.411*(Math.sqrt(Math.max(.001,1-n*n-t*t))-s-r-.036*t)}function Qm(i,e){let t=new Bt,n=44,s=9;t.quaternion.copy(e.rot).invert(),t.position.copy(e.pos).multiplyScalar(-1).applyQuaternion(t.quaternion),i.add(t);function r(h){let d=new Ft,f=new dt(new Float32Array((n+1)*s*3),3),m=[];for(let g=0;g<n;g++)for(let p=0;p<s-1;p++){let b=g*s+p;m.push(b,b+1,b+s+1,b,b+s+1,b+s)}d.setAttribute("position",f),d.setIndex(m);let x=new Rt(d,new Dn({color:h,side:Zt}));return x.frustumCulled=!1,t.add(x),f}let o=r(4858135),a=r(14846845),c,l,u;return(h,d,f)=>{if(c===h&&l===d&&u===f)return;c=h,l=d,u=f;let m=.46+.018*h-.25*f;for(let x=0;x<=n;x++){let g=2*x/n-1,p=g*m,b=Math.sqrt(Math.max(0,1-g*g)),M=2.28+.123*g*g+.012*Math.sin((g+1)*Math.PI)+h*(.075*g*g-.016)-.129*f*g*g,v=M+(.014+.063*d*b+.04*f)*Math.min(1,b*4),S=M-(.015+(.108*d+.018*f)*b)*Math.min(1,b*4),T=S+.47*(v-S)*Math.max(0,1-g*g*1.99)*d;for(let A=0;A<s;A++){let R=A/(s-1),_=S+(v-S)*R,y=S+.014,E=y+(Math.max(y,T)-y)*R;o.setXYZ(s*x+A,p,_,$m(p,_)+.009),a.setXYZ(s*x+A,p,E,$m(p,E)+.013)}}o.needsUpdate=a.needsUpdate=!0}}var eg=dn(()=>{Vi()});function tg(i,e){let t,n,s=!1,r={},o={},a={},c=(m,x)=>Array.from({length:x},(g,p)=>m+p),l={laugh:c("laugh",3),groom:c("groom",6),pop:c("pop",3),pat:c("touch",8),brush:c("comb",8),snug:c("comb",8),soft:c("fluff",6),splash:c("splash",3)};for(let m of["bounce","bite","chew","turn","coin"])l[m]=[m];let u=new Map([...new Set(Object.values(l).flat())].map(m=>[m,fetch("foley/"+m+".wav").then(x=>x.ok?x.arrayBuffer():null).catch(()=>null)]));function h(){n&&n.gain.setTargetAtTime((e.sound&&!s?e.volume:0)/100,t.currentTime,.026)}function d(){if(!t){let m=window.AudioContext||window.webkitAudioContext;if(!m)return;t=new m,n=t.createGain(),n.connect(t.destination),h();for(let[x,g]of u)r[x]=g.then(p=>p?t.decodeAudioData(p):null).catch(()=>null);u.clear()}return t.state!=="running"&&t.resume().catch(()=>{}),t}i.addEventListener("pointerdown",d,!0),i.addEventListener("keydown",d,!0);async function f(m,x=.2,g=1){if(!t||!e.sound||document.hidden||s)return;let p=t.currentTime,b=l[m],M=m==="snug"?"brush":m;if(p<(o[M]??-1))return;o[M]=p+({pat:1+Math.random()*.5,brush:.62,soft:.72,splash:.42,bounce:.17,groom:.243,laugh:1.18,pop:.084}[M]||.25);let v=a[M];if(!v?.length){v=a[M]=b.slice();for(let _=v.length-1;_>0;_--){let y=Math.floor(Math.random()*(_+1));[v[_],v[y]]=[v[y],v[_]]}v.at(-1)===o[M+"#"]&&v.unshift(v.pop())}let S=o[M+"#"]=v.pop(),T=await r[S];if(!T||s||document.hidden||!e.sound||t.currentTime-p>.34)return;let A=t.createBufferSource(),R=t.createGain();A.buffer=T,A.playbackRate.value=g*(m==="laugh"?.83+Math.random()*.073:.88+Math.random()*.21),R.gain.value=x*(.71+.28*Math.random())*({pat:.51,soft:.47,brush:.72}[M]||1),A.connect(R),R.connect(n),A.onended=()=>{A.onended=null,A.disconnect(),R.disconnect()},A.start()}return{play:f,unlock:d,volume:h,mute(m){s=m,h()},toggle(){d(),h(),e.sound&&f("pat",.32)}}}var ng=dn(()=>{});function ig(i){let e=new Po,t=new Bt,n=B;i.add(e),e.add(t);let s=b=>new _i({color:b,roughness:.61,side:Zt}),r=s(16759566),o=s(16771493),a=s(8800021);function c(b,M,v,S,T=1){let A=[],R=[];for(let O=0;O<=18;O++){let D=O/18,N=v(D),k=v(D+1e-4).sub(v(D-1e-4)).normalize(),H=k.clone().cross(new n(0,0,1)).normalize(),G=H.clone().cross(k);for(let ee=0;ee<24;ee++){let ue=ee/24*Math.PI*2,de=S(D)*(1+.021*Math.cos(5*ue));if(A.push(...N.clone().addScaledVector(H,de*Math.cos(ue)*T).addScaledVector(G,de*Math.sin(ue)).toArray()),O){let Re=O*24+ee,Ee=O*24+(ee+1)%24;R.push(Re-24,Re,Ee,Ee,Ee-24,Re-24)}}}let E=new Ft;E.setIndex(R),E.setAttribute("position",new dt(A,3)),E.computeVertexNormals();let I=new Rt(E,M);b.add(I)}c(e,r,b=>new n(.105*(b-1)**2,b*.43-.27,0),b=>.024+.079*Math.sin(b*1.96)),c(e,a,b=>new n(.107-.013*b,-.285+.034*b,0),b=>.034*Math.sin(1.8*b)),t.position.y=.145,c(t,o,b=>new n(.046*b*b,b*.31,0),b=>.087*Math.sqrt(Math.max(1e-4,1-b**4)));for(let[b,M]of[0,2.25,4.37].entries()){let v=new Bt;e.add(v),v.rotation.y=M,c(v,r,S=>new n(.072+.155*Math.sin(1.95*S),.125+.083*Math.sin(S*4.64)-.078*S,0),S=>.085*(1-S**4)+.001,.44)}i.add(new xr(16776434,16764588,2.04));let l=[e,...Array.from({length:3},()=>{let b=new Po;return i.add(b),b.visible=!1,b})],u=new xi(1,24,18),h=new Map;function d(b,M,v,S,T,A,R,_){h.has(M)||h.set(M,s(M));let y=new Rt(u,h.get(M));return y.position.set(v,S,T),y.scale.set(A,R,_),b.add(y),y}let[,f,m,x]=l;for(let b of[-1,1])d(f,16202038,.056*b,.125,0,.178,.205,.214);d(f,6369303,0,.344,0,.016,.108,.016).rotation.z=-.26,d(f,8701465,.076,.373,0,.107,.047,.052).rotation.z=.56;let g=d(m,16131143,0,.118,0,.19,.243,.19);g.geometry=u.clone();let p=g.geometry.attributes.position;for(let b=0;b<p.count;b++){let M=1+.36*p.getY(b);p.setXYZ(b,p.getX(b)*M,p.getY(b),p.getZ(b)*M)}g.geometry.computeVertexNormals();for(let b=0;b<6;b++){let M=b*6.283/6;d(m,4630562,.066*Math.sin(M),.351,.066*Math.cos(M),.055,.036,.106).rotation.y=M}for(let b=0;b<4;b++)for(let M=0;M<10;M++){let v=M*.628+b*.357,S=b*.4-.64,T=.19*(1+.36*S)*Math.sqrt(1-S*S);d(m,16768637,T*Math.sin(v),.118+S*.243,T*Math.cos(v),.012,.019,.012)}d(x,16755784,0,.122,0,.231,.241,.072);for(let b=0;b<11;b++){let M=b*2.4,v=.188*Math.sqrt(b/11);d(x,7482642,v*Math.sin(M),.122+v*Math.cos(M),.071-v*v*.8,.029,.031,.016)}return e.visible=!1,(b,M,v,S,T=0)=>{if(l.forEach((R,_)=>R.visible=v>.02&&_===T),v<=.02)return;let A=l[T];A.position.copy(b),A.rotation.set(.06,0,M),A.scale.setScalar(v*(T?.26+.74*S:1)),t.scale.y=S}}var sg=dn(()=>{Vi();Za()});function vf(i,e){if(e===Uh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===To||e===qa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===To)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var rg=dn(()=>{Vi()});function iM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function oM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _i({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),i.DefaultMaterial}function Cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function cM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lM(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=i.indices+":"+Sf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Sf(i.targets[n]);return e}function Sf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function fM(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),a.normalized){let u=Zf(Bo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,c=new B;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Zf(Bo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function lg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Yf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),qi(i,e),fM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?aM(i,e.targets,t):i})}var fu,lt,wf,Tf,Ef,Af,Rf,Cf,If,Pf,Lf,Df,Nf,Uf,Ff,Of,Bf,kf,zf,Vf,ug,ec,og,Hf,Gf,Wf,Xf,du,sM,qf,ci,Bo,ag,cg,Mf,Yf,Ws,rM,bf,hM,Kf,hg=dn(()=>{Vi();rg();fu=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Vf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=fs.extractUrlBase(e);o=fs.resolveURL(l,this.path)}else o=fs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ug){try{o[lt.KHR_BINARY_GLTF]=new Hf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Kf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:o[h]=new Tf;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Gf(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[h]=new Wf;break;case lt.KHR_MESH_QUANTIZATION:o[h]=new Xf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Je(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],mn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ks(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ba(u),l.distance=h;break;case"spot":l=new Oa(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Tf=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dn}extendParams(e,t,n){let s=[];e.color=new Je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(a,a)}return Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,$t)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(a[0],a[1],a[2],mn),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(a[0],a[1],a[2],mn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,$t)),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Bf=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},kf=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},zf=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Vf=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ci.TRIANGLES&&l.mode!==ci.TRIANGLE_STRIP&&l.mode!==ci.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let x=new tt,g=new B,p=new an,b=new B(1,1,1),M=new as(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),M.setMatrixAt(v,x.compose(g,p,b));for(let v in c)if(v==="_COLOR_0"){let S=c[v];M.instanceColor=new Di(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Lt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ug="glTF",ec=12,og={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ec),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ec,r=new DataView(e,ec),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===og.JSON){let l=new Uint8Array(e,ec+o,a);this.content=n.decode(l)}else if(c===og.BIN){let l=ec+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Yf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Yf[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Bo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}h(f)},a,l,mn,d)})})}},Wf=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Xf=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},du=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,b=1-g,M=p-d+h;for(let v=0;v!==a;v++){let S=o[x+v+a],T=o[x+v+c]*u,A=o[m+v+a],R=o[m+v]*u;r[v]=b*S+M*T+g*A+p*R}return r}},sM=new an,qf=class extends du{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sM.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ag={9728:pn,9729:In,9984:gl,9985:vo,9986:vr,9987:vi},cg={33071:Ci,33648:io,10497:Ns},Mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rM={CUBICSPLINE:void 0,LINEAR:lr,STEP:cr},bf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};hM=new tt,Kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ua(this.options.manager):this.textureLoader=new za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Cr(r,a,s),qi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(fs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Mf[s.type],a=Bo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ht(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Mf[s.type],l=Bo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(b);M||(x=new l(a,p*f,s.count*f/u),M=new lo(x,f/u),t.cache.add(b,M)),g=new uo(M,c,d%f/u,m)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),g=new Ht(x,c,m);if(s.sparse!==void 0){let p=Mf.SCALAR,b=Bo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new b(o[1],M,s.sparse.count*p),T=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Ht(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=S.length;A<R;A++){let _=S[A];if(g.setX(_,T[A*c]),c>=2&&g.setY(_,T[A*c+1]),c>=3&&g.setZ(_,T[A*c+2]),c>=4&&g.setW(_,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=ag[d.magFilter]||In,u.minFilter=ag[d.minFilter]||vi,u.wrapS=cg[d.wrapS]||Ns,u.wrapT=cg[d.wrapT]||Ns,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pn&&u.minFilter!==In,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new cn(x);g.needsUpdate=!0,d(g)}),t.load(fs.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),qi(h,o),h.userData.mimeType=o.mimeType||uM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new mo,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new po,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _i}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let h=s[lt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Je(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],mn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,$t)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zt);let u=r.alphaMode||bf.OPAQUE;if(u===bf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===bf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Dn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dn){let h=r.emissiveFactor;a.emissive=new Je().setRGB(h[0],h[1],h[2],mn)}return r.emissiveTexture!==void 0&&o!==Dn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,$t)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),qi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Cr(s,h,r),h})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return lg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=lM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=lg(new Ft,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?oM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=o[f],p,b=l[f];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new dr(x,b):new Rt(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ci.TRIANGLE_STRIP?p.geometry=vf(p.geometry,qa):g.mode===ci.TRIANGLE_FAN&&(p.geometry=vf(p.geometry,To));else if(g.mode===ci.LINES)p=new ma(x,b);else if(g.mode===ci.LINE_STRIP)p=new pr(x,b);else if(g.mode===ci.LINE_LOOP)p=new ga(x,b);else if(g.mode===ci.POINTS)p=new xa(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&cM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),g.extensions&&Cr(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Cr(s,h[0],r),h[0];let d=new Bt;r.extensions&&Cr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(zh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new yi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new tt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,b=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let M=0,v=d.length;M<v;M++){let S=d[M],T=f[M],A=m[M],R=x[M],_=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let y=n._createAnimationTracks(S,T,A,R,_);if(y)for(let E=0;E<y.length;E++)p.push(y[E])}let b=new Na(r,void 0,p);return qi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,hM)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ho:l.length>1?u=new Bt:l.length===1?u=l[0]:u=new Lt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),qi(u,r),r.extensions&&Cr(n,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Bt;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&Cr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Ln||d instanceof cn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ws[r.path]===Ws.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ws[r.path]){case Ws.weights:l=Ui;break;case Ws.rotation:l=Fi;break;case Ws.translation:case Ws.scale:l=Oi;break;default:n.itemSize===1?l=Ui:l=Oi;break}let u=s.interpolation!==void 0?rM[s.interpolation]:lr,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Ws[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?qf:du;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function pg(i,e,t){return new Nn({defines:{[i]:1},side:i==="STRAND"?Zt:Kn,uniforms:{...t,dye:{value:new Je(e)}},vertexShader:dM,fragmentShader:pM})}function fg(i,e,t,n,s){let r=72819;function o(){return r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296}let a=i.geometry,c=a.index.array,{position:l,normal:u,cavity:h,skinIndex:d,skinWeight:f}=a.attributes,m=new ka;m.setAttribute("position",new dt([-1,0,0,1,0,0,-.68,.54,0,.68,.54,0,0,1,0],3)),m.setIndex([0,1,2,1,3,2,2,3,4]);let x=0,g=new ln,p=new ln,b=new ln,M=new ln,v=new ln,S=new ln,T=new ln,A=Math.ceil((e?5:40)*t),R={};for(let[D,N]of Object.entries({torso:1,upperArm:1,root:3,normal:3,cavity:1,lay:3,gene:3,skinIndex:4,skinWeight:4})){let k=D==="skinIndex"||D==="torso"?Uint8Array:Float32Array;R[D]=new k(A*N),m.setAttribute(D,new Di(R[D],N))}let{sin:_,cos:y}=Math,E=(D,N,k)=>{let H=Math.min(1,Math.max(0,(k-D)/(N-D)));return H*H*(3-2*H)},I=Array.from({length:c.length/3},(D,N)=>N*3);for(let D=I.length-1;D>0;D--){let N=Math.floor(o()*(D+1));[I[D],I[N]]=[I[N],I[D]]}for(let D of I){let N=c[D],k=c[D+1],H=c[D+2];g.fromBufferAttribute(l,N),p.fromBufferAttribute(l,k).sub(g),b.fromBufferAttribute(l,H).sub(g);let G=Math.floor(t*.5*S.crossVectors(p,b).length()+o());for(let ee=0;ee<G&&x<A;ee++){let ue=Math.sqrt(o()),de=o()*ue;v.copy(g).addScaledVector(p,ue-de).addScaledVector(b,de);let{x:Re,y:Ee,z:Ye}=v,$e=i.skeleton.bones[d.getX(N)].name,re=1-ue,$=ue-de,pe=de,ce=(se=>se.getX(N)*re+se.getX(k)*$+se.getX(H)*pe)(h),Ne=$e==="Head",be=Math.abs(Re),L=e?.039:.157;if(Ne){let se=E(.42,.76,Ye)*E(2.04,2.4,Ee)*(1-E(3.32,3.77,Ee))*(1-E(.57,.78,be)),Oe=(be-.94)**2+(Ee-2.9)**2*.55+(Ye-.32)**2;e?L*=1-.39*(1-E(.07,.104,(be-.348)**2+(Ee-3.045)**2)):(L*=1-.87*se,L*=.37+.63*E(.025,.113,Oe),L*=1+.13*E(3.59,3.94,Ee))}/Hand|Elbow/.test($e)&&(L*=.46+.54*E(.07,.32,Math.hypot(be-1.48,Ee-.225,Ye-.637))),/Knee|Foot/.test($e)&&(L*=.56+.44*E(.07,.32,Math.hypot(be-.785,Ee-.297,Ye-1.468))),M.fromBufferAttribute(u,N).multiplyScalar(re).addScaledVector(S.fromBufferAttribute(u,k),$).addScaledVector(S.fromBufferAttribute(u,H),pe).normalize();let J=_(36*Re+_(Ee*14)*2+Ye*9)*_(Ee*24+Ye*26+Re*4),Q=.3*_(19*Ee+Re*9+_(Ye*19))+.24*J;T.set(.21*_(Re*13+Ye*6)+Q,-.71+.21*_(15*Re+Ye*20),.28*y(16*Re+Ee*15)+.24*J);let ie=E(3.26,3.99,Ee)*E(-.79,.33,Ye);T.x+=ie*.335+E(2.08,2.58,Ee)*(1-E(2.62,3.02,Ee))*.16*Math.sign(Re),T.y+=ie*(1.01+.2*J),T.z-=.38*ie,/Arm|Elbow|Hand/.test($e)&&(T.z+=.27),/Foot|Knee|Thigh/.test($e)&&(T.z+=.48),T.addScaledVector(M,-.95*T.dot(M)),T.x+=(o()-.5)*.58,T.z+=(o()-.5)*.56,T.y+=(o()-.5)*.38,v.toArray(R.root,3*x),M.toArray(R.normal,3*x),T.toArray(R.lay,3*x),R.torso[x]=$e==="Spine"||$e==="Base"?1:0,R.upperArm[x]=$e.startsWith("Arm")?1-E(.49,.592,(be-.645)*.551+(1.765-Ee)*.82+Ye*.173):0,R.cavity[x]=Math.max(.69,ce),R.gene[3*x]=L*(.49+.68*o()+.145*J),R.gene[3*x+1]=(e?.0068:.0095)*(.53+.72*o()),R.gene[3*x+2]=.675+.72*o()+.107*J+.047*y(54*Ee+14*Re);let te=d.getX(N),me=0,oe=te;for(let se=0;se<3;se++){let Oe=se===0?N:se===1?k:H,Ue=se===0?re:se===1?$:pe;for(let P=0;P<2;P++){let w=d.array[Oe*4+P],Y=f.array[Oe*4+P]*Ue;w===te?me+=Y:Y>0&&(oe=w)}}s.add(te),s.add(oe),R.skinWeight[4*x]=me,R.skinWeight[4*x+1]=1-me,R.skinIndex[4*x]=te,R.skinIndex[4*x+1]=oe,x++}}for(let D of Object.values(m.attributes))D.isInstancedBufferAttribute&&(D.array=D.array.subarray(0,x*D.itemSize),D.count=x);m.instanceCount=x;let O=new dr(m,pg("STRAND",16777215,n));return O.bind(i.skeleton,i.bindMatrix),O.frustumCulled=!1,O.name=e?"Nap":"Fur",i.parent.add(O),O}function mg(i){let e=Array.from({length:36},()=>new ln),t=e.map(()=>new ln),n=new ct(0,0,0,0),s={styling:{value:0},strokes:{value:Array.from({length:6},()=>new ct(0,0,0,0))},clothes:{value:0},hat:{value:0},brush:{value:new we},time:{value:0},accel:{value:e},whirl:{value:t},touch:{value:n}},r={},o=new Set,a=i.getObjectByName("Coat").skeleton;if(a.bones.length!==31)throw Error("Unexpected skeleton");a.boneTexture||a.computeBoneTexture(),s.joints={value:a.boneMatrices.subarray(0,496)};let c=new _o({depthPacking:$l});c.onBeforeCompile=v=>{v.uniforms.joints=s.joints,v.vertexShader=v.vertexShader.replace("#include <skinning_pars_vertex>",dg)},i.traverse(v=>{if(!v.isSkinnedMesh)return;r[v.name]=v,v.frustumCulled=!1;let S=v.geometry,T=S.attributes,A=new Float32Array(T.position.count);for(let _=0;_<A.length;_++)if(A[_]=T.color?.getX(_)??1,v.name==="Velour"){let y=Math.abs(T.position.getX(_))-.348,E=T.position.getY(_)-3.045;y*y+E*E<.113&&T.position.getZ(_)>.59&&(A[_]=Math.max(.934,A[_]))}if(v.name==="Floss"){let _=S.index.array,y=[];for(let E=0;E<_.length;E+=3)T.position.getY(_[E])>2.58&&y.push(_[E],_[E+1],_[E+2]);S.setIndex(y)}S.setAttribute("cavity",new Ht(A,1));let R={Jet:"GLASS",Silk:"GLINT",Velour:"PILE",Coat:"PILE"}[v.name]||"FABRIC";v.material=pg(R,v.material.color,s),v.customDepthMaterial=c}),r.Fur=fg(r.Coat,!1,4820,s,o),r.Nap=fg(r.Velour,!0,7200,s,o);let l=v=>{for(let[S,T]of[["Coat","Fur"],["Velour","Nap"],["Palm"]].entries())for(let A of T)r[A].material.uniforms.dye.value.set(Jf[v][S+1])},u=[...o].map(v=>{let S=a.bones[v];return{i:v,b:S,p:S.getWorldPosition(new ln),speed:new ln,v:new ln,q:S.getWorldQuaternion(new an),av:new ln,last:new ln}}),h=new ln,d=new an,f=new ln,m=new ln,x=new ln,g=new an,p=!0;function b(v,S){s.time.value=v;let T=Math.ceil(S*125),A=S/T,R=Math.exp(-11.8*A),_=Math.exp(-10.4*A);for(let{i:y,b:E,p:I,v:O,speed:D,q:N,av:k,last:H}of u){let G=e[y],ee=t[y];E.matrixWorld.decompose(m,g,x);let ue=h.copy(m).sub(I).multiplyScalar(1/S).clampLength(0,15);d.copy(g).multiply(N.invert()),f.set(d.x,d.y,d.z).multiplyScalar((d.w<0?-2:2)/S).clampLength(0,18),N.copy(g),p?(f.setScalar(0),ue.setScalar(0)):(k.addScaledVector(f,-.84).addScaledVector(H,.84),O.addScaledVector(ue,-2.19).addScaledVector(D,2.19)),D.copy(ue),H.copy(f),I.copy(m);for(let de=0;de<T;de++)O.addScaledVector(G,-205*A).multiplyScalar(R),G.addScaledVector(O,A).clampLength(0,.94),k.addScaledVector(ee,-133*A).multiplyScalar(_),ee.addScaledVector(k,A).clampLength(0,.64)}p=!1}let M=[r.Fur,r.Nap].map(v=>v.geometry.instanceCount);return{uniforms:s,step:b,setDye:l,touch:n,strands:M[0]+M[1]}}var ln,dg,dM,pM,Jf,gg=dn(()=>{Vi();ln=B,dg=`
uniform mat4 bindMatrix, bindMatrixInverse;
uniform mat4 joints[31];
mat4 getBoneMatrix(float i){return joints[int(i)];}
`,dM=`
#include <common>
${dg}
uniform vec3 dye,accel[36],whirl[36];
uniform float time,clothes,hat;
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
 mat4 skin=skinWeight.x*getBoneMatrix(skinIndex.x);
 if(skinWeight.y!=0.)skin+=skinWeight.y*getBoneMatrix(skinIndex.y);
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
 if(touch.w>0.){
 float pressure=touch.w*exp(-dot(gap,gap)*7.8)*smoothstep(-.06,.49,p.z);
 pressure*=1.-.91*smoothstep(1.99,2.27,tex.y)*smoothstep(.39,.78,tex.z);
 p.z-=pressure*.106;
 p.xy-=gap*pressure*.156;
 n=normalize(n-vec3(gap,0.)*pressure*1.76);
 }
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
 if(styling>0.01){
  for(int j=0;j<6;j++){
   vec4 stroke=strokes[j];vec2 g=p.xy-stroke.xy;
   float k=exp(-dot(g,g)*10.)*smoothstep(-.08,.42,p.z);
   flow=mix(flow,vec3(stroke.zw,-.12),k*min(1.,length(stroke.zw))*styling);
  }
  flow-=n*dot(flow,n);
 }
 // Ribbon roots have h=0 and never need bending or spring calculations.
 vec3 d=-.04*n;
 vec3 tangent=n;
 if(h>0.){
  vec3 force=mix(accel[int(skinIndex.y)],accel[int(skinIndex.x)],skinWeight.x);
  vec3 turn=mix(whirl[int(skinIndex.y)],whirl[int(skinIndex.x)],skinWeight.x);
  force=(force+cross(turn,n)*.9)*clamp(gene.x*5.5,.18,1.12);
  force+=vec3(.034*sin(time*1.8+p.x*3.5+p.y),-.22,.018*cos(p.x*6.+time));
  float comb=0.;
  if(touch.w>0.){
   force+=vec3(brush,0.)*touch.w*exp(-dot(gap,gap)*4.8)*smoothstep(-.2,.4,p.z);
   comb=touch.w*(1.-smoothstep(.01,.39,distance(touch.xy,p.xy)))*smoothstep(-.25,.7,p.z);
  }
  force-=n*dot(force,n)*.93;
  force=clamp(force,vec3(-.72),vec3(.72));
  vec3 rub=vec3(p.xy-touch.xy,0.)*comb;
  vec3 bend=(flow+force*.8+rub*3.5)*h*h;
  d=n*((1.10*h-.24*h*h)*(1.-.54*comb)-.04)+bend;
  tangent=n+2.*h*(flow+force*.8);
 }
 vec3 side=normalize(cross(eye,tangent+vec3(.0001)));
 float under=0.;
 if(clothes>0.){
  under=clothes*torso*smoothstep(.45,.64,tex.y)*(1.-smoothstep(1.90,2.05,tex.y));
  under=max(under,upperArm*clothes);
 }
 if(hat>0.)under=max(under,hat*smoothstep(3.33,3.60,tex.y));
 p+=d*gene.x*(1.-under*.97)+side*position.x*gene.y;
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
}`,pM=`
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
}`,Jf=[["\u0420\u044B\u0436\u0438\u0439","#a64c21","#a75226","#c68059"],["\u041A\u0430\u043A\u0430\u043E","#79412e","#94553b","#bb7857"],["\u041C\u0451\u0434","#e99943","#d8893a","#da9863"],["\u0420\u043E\u0437\u043E\u0432\u044B\u0439","#ec83a7","#dc7299","#d98d86"],["\u0421\u0438\u0440\u0435\u043D\u044C","#9883db","#9478d1","#c18799"],["\u041C\u044F\u0442\u0430","#44b9a5","#4db19b","#bb8868"]]});var xM=Lg(()=>{fd();Nm();jm();Za();eg();ng();sg();Vi();hg();gg();var it=i=>document.querySelector(i),un=it("#app"),kn=it("#pet"),qe=B,Xs=an;"scrollRestoration"in history&&(history.scrollRestoration="manual");if(!kn.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))throw document.getElementById("load").textContent="\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u043D\u0443\u0436\u0435\u043D WebGL 2",Error("WebGL 2");var qs=new iu({canvas:kn,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),bi=new fr,Ir=new yi(-2,2,4,-4,.01,100),mu=new Bt,nc=new Bt,Zi=new Bt;bi.matrixWorldAutoUpdate=!1;bi.add(mu);mu.add(nc);nc.add(Zi);Zi.position.y=-1.82;Zi.position.z=-.26;var Vt,_n,Nt,Yi;function xg(){let i=un.clientWidth,e=un.clientHeight;if(!i||!e)return;let t=Math.min(2.6,Math.max(devicePixelRatio,1.75),1180/i);if(i===Vt&&e===_n&&t===qs.getPixelRatio())return;Vt=i,_n=e,Nt=Math.min(Vt/4.12,_n/8.46),Yi=_n*.695;let n=Vt/Nt/2,s=_n/Nt/2;Object.assign(Ir,{left:-n,right:n,top:s,bottom:-s});let r=new qe(0,(Yi-_n/2)/Nt,0);Ir.position.copy(r).add(new qe(0,2.36,16)),Ir.lookAt(r),Ir.updateProjectionMatrix(),t!==qs.getPixelRatio()&&qs.setPixelRatio(t),qs.setSize(Vt,_n,!1)}new ResizeObserver(xg).observe(un);xg();function mM(){let i=new Ni(2,2),e=new Nn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.55}},vertexShader:"varying vec2 f; void main(){f=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float opacity;varying vec2 f;void main(){float d=dot(f,f);gl_FragColor=vec4(.28,.073,.02,opacity*max(0.,exp(-d*3.55)-.029));}"}),t=new Rt(i,e);return t.rotation.x=-Math.atan2(16,2.36),bi.add(t),t}var tc=Array.from({length:6},mM);function pu(i,e,t,n,s,r){let o=tc[i];o.position.set(e,t,-2),o.scale.set(n,s,1),o.material.uniforms.opacity.value=r}async function gM(){let i=new fu,t=(window.embedded?await i.parseAsync(Uint8Array.from(atob(window.embedded),z=>z.charCodeAt(0)).buffer,""):await i.loadAsync("./Momo.glb?v=2")).scene;t.updateMatrixWorld(!0);let n=mg(t),{sin:s,cos:r,abs:o,max:a,min:c,PI:l,exp:u,atan2:h,hypot:d}=Math,f=l*2,m=(z,Z=0,_e=1)=>a(Z,c(_e,z)),x=z=>(z=m(z),z*z*(3-2*z)),g=new Jn,p=(z=0,Z=0,_e=0)=>new Xs().setFromEuler(g.set(z,Z,_e,"YXZ")),b=(z,Z,_e)=>z+(Z-z)*_e,M=(z,Z,_e,Me)=>b(z,Z,1-u(-_e*Me)),v=matchMedia("(prefers-reduced-motion: reduce)").matches,S={name:"\u041C\u0430\u043A\u0430\u043A\u0430",dye:0,spring:50,points:0,sound:!0,theme:"loft",tutorial:0},T=await hd(S,un);Km(S);let A=null,R=9;function _(){it("#title").textContent=S.name,it("#nickname").value=S.name,it("#rename").style.fontSize=S.name.length<=5?"":"min("+c(11.2,67/S.name.length)+"cqw,6cqh)",document.title=S.name+" \xB7 \u041F\u043B\u044E\u0448\u0435\u0432\u044B\u0439 \u043E\u0440\u0430\u043D\u0433\u0443\u0442\u0430\u043D"}_();let y=tg(un,S),E=it("#sound");E.checked=S.sound,E.onchange=()=>{S.sound=E.checked,y.toggle(),T()};let I={loft:["#814b0c","#bd752c"],winter:["#5e6da2","#6f739b"],garden:["#e893af","#d98b9b"],kitchen:["#9e6f0c","#dbaa6e"],bath:["#91790e","#cdcaaa"],forest:["#63a473","#7e752c"],bedroom:["#674330","#905944"],night:["#271e49","#573556"],bubbles:["#23519e","#15173c"],merge:["#238aaf","#1a254f"],link:["#227e80","#102b48"],bricks:["#533bac","#1b1b4e"],skate:["#5eb8a2","#afa267"],tower:["#866a44","#e7c48b"],clouds:["#58a9ca","#c7efde"]};function O(){let z=un.dataset.activity,[Z,_e]=I[z]||I[S.sleeping?"night":S.theme]||I.loft;document.documentElement.style.setProperty("--sky",Z),document.documentElement.style.setProperty("--ground",_e),it("#chromeTint").content=Z}let D=[...document.querySelectorAll("[data-world]")];function N(z){A&&z!==S.theme&&!v&&(R=0,un.classList.add("arrive"),clearTimeout(N.timer),N.timer=setTimeout(()=>un.classList.remove("arrive"),790)),document.body.dataset.theme=S.theme=z,O(),document.body.style.setProperty("--scene","url("+z+".png)");let Z=it("#forest");if(Z.getAttribute("src")!==z+".png"){let _e=Z.cloneNode(!1);if(_e.removeAttribute("id"),_e.className="transition-scene",!v&&Z.complete&&Z.naturalWidth){Z.after(_e);let Me=()=>_e.animate([{opacity:1,filter:"blur(0)"},{opacity:.61,filter:"blur(9px)"},{opacity:0,filter:"blur(13px)"}],{duration:620,easing:"ease-in-out"}).onfinish=()=>_e.remove();Z.addEventListener("load",Me,{once:!0}),setTimeout(()=>_e.remove(),2200)}Z.src=z+".png"}for(let _e of D)_e.setAttribute("aria-pressed",_e.dataset.world===z);T()}for(let z of D)z.onclick=()=>N(z.dataset.world);N(S.theme);function k(z){S.dye=z,n.setDye(z),[...it("#palette").children].forEach((Z,_e)=>Z.setAttribute("aria-pressed",z===_e)),T()}Jf.forEach(([z,Z],_e)=>{let Me=document.createElement("button");Me.type="button",Me.className="swatch",Me.setAttribute("aria-label",z),Me.title=z,Me.style.setProperty("--dye",Z),Me.onclick=()=>k(_e),it("#palette").append(Me)}),k(S.dye);let H=it("#spring");H.value=S.spring,H.oninput=()=>{S.spring=Number(H.value),it("#springVal").textContent=S.spring<33?"\u041C\u044F\u0433\u043A\u0430\u044F":S.spring<67?"\u0421\u0440\u0435\u0434\u043D\u044F\u044F":"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",T()},H.oninput();let G=it("#scrim"),ee=it("#sheet"),ue=null;function de(z){z!=="menu"&&A?.beforeOpen(),G.hidden&&(ue=document.activeElement);for(let _e of["settings","picture","menu"])it("#"+_e).hidden=z!==_e;let Z=it("#"+z+" h2");Z.id||(Z.id="heading-"+z),ee.setAttribute("aria-labelledby",Z.id),G.hidden=!1,ee.scrollTop=0,it("#dismiss").focus({preventScroll:!0})}function Re(){G.hidden||(it("#picture").hidden||(it("#preview").removeAttribute("src"),it("#save").removeAttribute("href")),it("#settings").hidden||(S.name=it("#nickname").value.trim()||"\u041C\u0430\u043A\u0430\u043A\u0430",_(),T()),A?.afterClose(),G.hidden=!0,ue?.focus({preventScroll:!0}),un.scrollTo(0,0),window.scrollTo(0,0))}it("#config").onclick=()=>de("settings"),it("#rename").onclick=()=>{de("settings"),it("#nickname").focus({preventScroll:!0}),it("#nickname").select()},it("#settings").onsubmit=z=>{z.preventDefault(),Re()},it("#dismiss").onclick=Re,G.onclick=z=>{z.target===G&&Re()};let Ee;ee.onpointerdown=z=>{Ee=z.target.closest("input,button,a")?null:z.clientY},ee.onpointerup=z=>{Ee!==null&&z.clientY-Ee>58&&ee.scrollTop===0&&Re(),Ee=null},window.addEventListener("keydown",z=>{if(z.key==="Escape"&&Re(),z.key==="Tab"&&!G.hidden){let Z=[...ee.querySelectorAll("button,input,a")].filter(_e=>_e.offsetHeight>0);z.shiftKey&&document.activeElement===Z[0]&&(z.preventDefault(),Z.at(-1).focus()),!z.shiftKey&&document.activeElement===Z.at(-1)&&(z.preventDefault(),Z[0].focus())}}),window.visualViewport?.addEventListener("resize",()=>{G.style.bottom=a(0,un.getBoundingClientRect().bottom-visualViewport.height-visualViewport.offsetTop)+"px"});let Ye=it("#points");function $e(){Ye.textContent=S.points<1e4?S.points:Math.floor(S.points/1e3)+"\u043A",Ye.closest(".score").setAttribute("aria-label","\u0414\u0440\u0443\u0436\u0431\u0430 \u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u0438. \u0421\u0435\u0440\u0434\u0435\u0447\u0435\u043A \u0441\u043E\u0431\u0440\u0430\u043D\u043E "+S.points)}$e();for(let z=0;z<14;z++){let Z=document.createElement("i"),_e=2+Math.random()*4;Z.style.cssText="left:"+Math.random()*100+"%;top:"+(14+Math.random()*51)+"%;width:"+_e+"px;height:"+_e+"px;animation-delay:-"+Math.random()*8+"s",it("#motes").append(Z)}let re=it("#effects");function $(z,Z,_e=!1,Me=0){let We=document.createElement(_e?"b":"i");_e?We.textContent="z":We.className="toy bubble heart";let rt=(_e?1:(Math.random()-.5)*2)*Vt*.14;re.append(We),We.style.left=z+"px",We.style.top=Z+"px",We.animate([{opacity:0,transform:"translate(-50%,-50%) scale(.2)"},{offset:.28,opacity:1,transform:"translate(-50%,-105%) rotate(-14deg) scale(1.1)"},{opacity:0,transform:"translate(calc(-50% + "+rt+"px),-350%) rotate(17deg) scale(.63)"}],{duration:v?450:_e?2100:1160,delay:Me,easing:"ease-out",fill:"both"}).onfinish=()=>We.remove()}function pe(z=1,Z=Vt*.5,_e=_n*.39){S.points+=z,T(),$e(),it(".score").animate([{scale:1},{scale:1.14},{scale:1}],{duration:400});for(let Me=0;Me<z;Me++)$(Z+(Me-(z-1)/2)*Vt*.09,_e+s(Me*4)*24,!1,Me*85)}let ne=it("#hint");function ce(z){z<S.tutorial||(ne.setAttribute("aria-hidden",z>=3?"true":"false"),S.tutorial=z,T(),ne.classList.toggle("gone",z>=3),z<3&&(ne.querySelector("span").textContent=["\u041F\u043E\u0442\u044F\u043D\u0438 \u0437\u0430 \u043B\u0430\u043F\u043A\u0443","\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u0437\u0430 \u0436\u0438\u0432\u043E\u0442","\u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438"][z]),clearTimeout(ce.timer),z<2&&(ce.timer=setTimeout(()=>ne.classList.add("gone"),5e3)),z===2&&setTimeout(()=>ce(3),5e3))}ce(S.tutorial===2?3:S.tutorial);function Ne(){bi.updateMatrixWorld(!0),qs.render(bi,Ir);let z=document.createElement("canvas"),Z=z.getContext("2d"),_e=z.width=kn.width,Me=z.height=kn.height;Z.drawImage(it("#forest"),0,0,_e,Me),W&&(Z.fillStyle="#292359a6",Z.fillRect(0,0,_e,Me)),Z.drawImage(kn,0,0);let We=un.querySelector(".groomTool");if(We){let rt=We.getBoundingClientRect(),wt=un.getBoundingClientRect(),Tt=new Image;if(Tt.src="icon.png",Tt.complete&&Tt.naturalWidth){let Rn=Tt.naturalWidth/4,hn=Tt.naturalHeight/4,Ei=_e*.224;Z.save(),Z.translate((rt.left+rt.width/2-wt.left)*_e/wt.width,(rt.top+rt.height/2-wt.top)*Me/wt.height),Z.rotate(-.26),Z.drawImage(Tt,3*Rn,hn,Rn,hn,-Ei*.5,-Ei*.5,Ei,Ei),Z.restore()}}Z.font="1000 "+_e*.122+"px Nunito, sans-serif",Z.textAlign="center",Z.fillStyle=getComputedStyle(it("#rename")).color,Z.strokeStyle="#fffae8",Z.lineWidth=_e*.019,Z.lineJoin="round",Z.translate(_e/2,Me*.15),Z.rotate(-.064),Z.strokeText(S.name,0,0,_e*.8),Z.fillText(S.name,0,0,_e*.8),it("#preview").src=it("#save").href=z.toDataURL("image/png"),z.width=z.height=0,it("#save").download=S.name+".png",de("picture")}it("#photo").onclick=Ne;let be={},L={};t.traverse(z=>{z.isBone&&(be[z.name]=z,L[z.name]={q:z.quaternion.clone(),local:z.position.clone(),rot:z.getWorldQuaternion(new Xs),pos:z.getWorldPosition(new qe),parentInv:z.parent.getWorldQuaternion(new Xs).invert()})});function J(z,Z){let _e=L[z];be[z].quaternion.copy(_e.parentInv).multiply(Z).multiply(_e.rot)}function Q(z,Z=new qe){let _e=L[z];return be[z].localToWorld(Z.applyQuaternion(_e.rot.clone().invert()))}function ie(z){let Z=z.clone().project(Ir);return{x:Vt*.5*(1+Z.x),y:_n*.5*(1-Z.y)}}let te=[];for(let z of["L","R"]){let Z=new Dn({color:3347468}),_e=new cs(Array.from({length:9},(rt,wt)=>new qe((wt-4)*.044,-.018+.0049*(wt-4)**2,.105-.0013*(wt-4)**2))),Me=new Rt(new Bs(_e,20,.021,8),Z);te.push(Me);let We=new Bt;We.position.copy(L["Eye"+z].pos).sub(L.Head.pos).applyQuaternion(L.Head.rot.clone().invert()),We.quaternion.copy(L.Head.rot).invert().multiply(p(0,z==="L"?-.17:.17,0)),We.add(Me),be.Head.add(We)}Zi.add(t),mu.position.y=1.82;let me=Tm(be,L,n,qs),oe=Em(Zi),se=Dm(bi,Zi);Am(bi,qs,t);let Oe=[];for(let z of["L","R"])for(let Z of[!0,!1]){let _e=z==="L"?-1:1,[Me,We,rt]=(Z?["Arm","Elbow","Hand"]:["Thigh","Knee","Foot"]).map(Rn=>Rn+z),wt=L[We].pos.clone().sub(L[Me].pos),Tt=L[rt].pos.clone().sub(L[We].pos);Oe.push({side:z,s:_e,arm:Z,a:Me,b:We,c:rt,d1:wt,d2:Tt,r1:wt.length(),r2:Tt.length(),mix:0,v:new qe,end:L[rt].pos.clone(),offset:new qe,goal:new qe,id:null})}let Ue=new Map,P=[],w=Qm(be.Head,L.Head),Y=ig(bi),U=null,F=0,W=!1,ae=0,fe=0,Ce=2.77,Ae=0,xe=0,Ie=0,je=0,Ve=0,Pe=0,et=0,V=0,he=0,ye=0,Te=0,ge=0,le=0,ke=0,Qe=0,_t=0,pt=0,zn=0,Tn=0,Ms=0,vt="",Ys=-10,Pr=!1,Si=7.7,Lr=0,Dr=-10,wi=-10,Zs=0,Nr=-10,ic=0,sc=0,Ur=0,ko=0,Fr=0,zo=0,C=0,q=0,j=0,K=0,X=S.sleeping?1:0,ve={x:0,v:0},Le=0,Be=0,Fe=0,Ze=.95;W=S.sleeping,ae=X,un.classList.toggle("asleep",W);let Ke=()=>performance.now()*.001,ze=(z,Z,_e,Me=Z)=>x(z/Z)*x((_e-z)/Me),st=["scratch","wave","peek"],Mt={flip:1.69,feed:3.02,hug:2.86,scratch:2.96,wave:2.84,peek:2.89},It=z=>f*Math.round(z/f);function bt(){W&&(W=!1,un.classList.remove("asleep"),A?.sleep(!1),y.play("brush",.17,.93),Si=F+8)}function St(z){if(!(vt==="flip"||Ue.size)){if(z==="sleep"&&W){bt(),Si=F+7;return}if(!(z===vt||!st.includes(vt)&&vt&&F-Ys<.46&&z!=="sleep"))return bt(),vt=z,Ys=F,Pr=!1,Si=F+10,K=0,j=0,z==="sleep"&&(vt="",W=!0,un.classList.add("asleep"),fe=F+2,A.sleep(!0),y.play("snug",.21,.78)),(z==="hug"||z==="feed")&&y.play("pat",.21,.85),z==="flip"&&y.play("brush",.24,.86),!0}}A=Jm(S,{tint:O,photo:Ne,scene:bi,metrics:()=>({unit:Nt,ground:Yi}),app:un,store:T,play:St,panel:de,close:Re,selectTheme:N,sound:y,wardrobe:me,wake:bt});let Se=A.state;Ze=.942+.073*A.growth();function Ut(z){let Z=kn.getBoundingClientRect();return{x:z.clientX-Z.left,y:z.clientY-Z.top}}function gt(z,Z){let _e=1,Me=null;function We(rt,wt,Tt){let Rn=ie(rt),hn=d(Rn.x-z,Rn.y-Z)/(wt*Nt);hn<_e&&(_e=hn,Me=Tt)}for(let rt of Oe){let wt=Q(rt.c,rt.arm?new qe(rt.s*.05,-.05,.22):new qe(rt.s*.08,.066,.146)),Tt=Q(rt.b);We(wt,rt.arm?.44:.46,rt),We(Tt,rt.arm?.39:.32,rt),We(Tt.clone().lerp(wt,.55),.38,rt),rt.arm&&We(Q(rt.a).lerp(Tt,.54),.36,rt)}return We(Q("Head",new qe(0,1.04,.28)),1.18,"head"),We(Q("Spine",new qe(0,.39,.1)),.88,"body"),We(Q("Base",new qe(0,.11,.02)),.76,"body"),Me||"turn"}function En(){let[z,Z]=Ue.values();!z||!Z||z.l&&Z.l&&z.l!==Z.l||(z.l&&(z.l.id=null),Z.l&&(Z.l.id=null),U={angle:h(Z.y-z.y,Z.x-z.x),r:ge},z.cancelled=Z.cancelled=!0)}kn.onpointerdown=z=>{if(z.button!==0||Ue.size>=2||!G.hidden||vt==="flip")return;kn.setPointerCapture(z.pointerId);let{x:Z,y:_e}=Ut(z),Me=gt(Z,_e);if(Si=F+8,W){bt();return}zn=0;let We=typeof Me=="object"?Me:null,rt={x:Z,y:_e,x0:Z,y0:_e,type:Me,l:We,tm:Ke(),xx:V,yy:he,yaw:ke,pitch:le,dist:0,cancelled:!1};Ue.set(z.pointerId,rt),We&&(We.id=z.pointerId,We.offset.copy(Q(We.c)),We.end.copy(We.offset),We.goal.copy(We.offset),We.v.set(0,0,0)),Me!=="turn"&&(n.touch.x=(Z-Vt*.5)/Nt,n.touch.y=(Yi-_e)/Nt,y.play("pat",.18,.86+.24*Math.random()),wi=F),En()},kn.onpointermove=z=>{let{x:Z,y:_e}=Ut(z);Pe=m((Z-Vt*.5)/Vt*2,-1,1),et=m((_n*.365-_e)/_n*2,-1,1);let Me=Ue.get(z.pointerId);if(!Me)return;let We=Z-Me.x,rt=_e-Me.y;if(Me.dist+=d(We,rt),Me.x=Z,Me.y=_e,Me.dist>10&&vt!=="flip"&&(vt=""),U){let[wt,Tt]=Ue.values();if(!Tt)return;let Rn=h(Tt.y-wt.y,Tt.x-wt.x),hn=U.r+U.angle-Rn;pt=hn+It(pt-hn),o(hn-U.r)>.28&&S.tutorial===2&&ce(3);return}Me.cancelled||(Me.type!=="turn"&&Me.dist>24&&F-wi>.61&&(y.play("brush",.14,.9+.23*Math.random()),wi=F),Me.l?(Me.l.goal.copy(Me.l.offset).add(new qe((Z-Me.x0)/Nt,(Me.y0-_e)/Nt*1.012,0)),Me.l.goal.y-=(Me.l.arm?.19:.075)*x((Me.y0-_e)/Nt),S.tutorial===0&&d(Z-Me.x0,_e-Me.y0)>Nt*.26&&ce(1)):Me.type==="turn"?(Qe=Me.yaw+(Z-Me.x0)*f/(Vt*.85),_t=Me.pitch+(_e-Me.y0)*f/(_n*.72),zn=m(We/Vt*7,-.35,.35),S.tutorial===2&&Me.dist>45&&ce(3)):Me.type==="head"?Me.dist>Vt*.45&&!Me.scored&&(Me.scored=!0,pe(2,Z,_e)):Me.type==="body"&&S.tutorial===1&&Me.y0-_e>Nt*.42&&ce(2))};function Ki(z){let Z=Ue.get(z.pointerId);if(Z){if(Ue.delete(z.pointerId),Si=F+6.9,Z.l&&(Z.l.id=null),!Z.cancelled&&z.type==="pointerup"&&Z.type!=="turn"&&(Z.scored||pe(1,Z.x,Z.y),Z.dist<16&&Ke()-Z.tm<.51&&(F-Dr>.23&&(ve.v+=a(0,1-ve.x)*3.9),Dr=F,Le=c(1,Le+.8),A.care("pet")),Te=m(Te,-5.5,4.1),ye=m(ye,-4.7,4.7)),U){U=null;for(let _e of Ue.values())_e.cancelled=!0}Ue.size||(pt=It(ge))}}kn.onpointerup=kn.onpointercancel=kn.onlostpointercapture=Ki,kn.onpointerleave=()=>{Pe=et=0},window.addEventListener("blur",()=>{for(let z of Ue.keys())Ki({pointerId:z})}),kn.addEventListener("contextmenu",z=>z.preventDefault());for(let z of["gesturestart","gesturechange"])kn.addEventListener(z,Z=>Z.preventDefault(),{passive:!1});function yn(z,Z){let _e=z.s,Me=Math.min(1.74,Vt/Nt*.5-.275);if(z.arm){Z.y=m(Z.y,.224,3.45);let We=x((Z.y-.23)/.6),rt=x((1.54-_e*Z.x)/.83),wt=Oe.find(Jt=>Jt.s===_e&&!Jt.arm),Tt=wt.mix>.1?Zi.worldToLocal(wt.end.clone()):L[wt.c].pos,Rn=Math.min(1.41,Math.abs(Tt.x)+.584),hn=a(.48+.52*x((Z.y-1.74)/.76),Rn*(1-x((Z.y-a(.38,Tt.y))/.68)));Z.x=_e*m(_e*Z.x,hn,Me);let Ei=Math.sqrt(a(0,1.1**2-(Z.x/.96)**2-((Z.y-1.23)/1.54)**2)),Ai=Math.sqrt(a(0,1.32**2-(Z.x*.95)**2-(Z.y-2.89)**2)),Hn=1.33-.42*x((Z.y-.37)/.94);Z.z=a(.637+We*.345,Hn*rt+.56,Ai+.52*x((Z.y-1.72)/.78),Ei+.27),Z.z=c(Z.z,1.52)}else{Z.y=m(Z.y,.268,1.35);let We=x((Z.y-.28)/1.08);Z.x=_e*m(_e*Z.x,.474+.23*We,1.42),Z.z=1.46-.34*We}return Z}function An(z,Z,_e,Me,We){let{s:rt,arm:wt,a:Tt,b:Rn,c:hn,d1:Ei,d2:Ai,r1:Hn,r2:Jt}=z,yu=L[Tt].pos,Ss=Z.clone().sub(yu),mt=m(Ss.length(),.48,Hn+Jt-.008);Ss.normalize();let li=Me.addScaledVector(Ss,-Me.dot(Ss));li.lengthSq()<.004&&li.set(rt,0,0),li.normalize();let ui=m((mt*mt+Hn*Hn-Jt*Jt)/(2*mt*Hn),-.98,.999),Br=Ss.clone().multiplyScalar(ui*Hn).addScaledVector(li,Hn*Math.sqrt(1-ui*ui)),kr=Ss.multiplyScalar(mt).sub(Br),Vo=new Xs().setFromUnitVectors(Ei.clone().normalize(),Br.normalize()),rc=new Xs().setFromUnitVectors(Ai.clone().normalize(),kr.normalize()),Ho=(vn,fn,vu)=>{let Js=L[vn].parentInv.clone().multiply(vu.clone().invert()).multiply(fn).multiply(L[vn].rot);be[vn].quaternion.slerp(Js,We)};Ho(Tt,Vo,new Xs),Ho(Rn,rc,Vo),Ho(hn,_e,rc)}function yt(z,Z,_e){let Me=Z.normalize(),We=new qe().crossVectors(Me,_e).normalize(),rt=new qe().crossVectors(We,Me).normalize();return new Xs().setFromRotationMatrix(new tt().makeBasis(We,Me,rt)).multiply(p(1.79,z*.115,0).invert())}let qt={theta:{x:0,v:0},arm:{x:0,v:0},leg:{x:0,v:0},neck:{x:0,v:0},down:{x:0,v:0}};function Kt(z,Z,_e,Me,We){return z.v+=(Me*(Z-z.x)-We*z.v)*_e,z.x+=z.v*_e,z.x}for(let z of Oe)z.old=[z.a,z.b,z.c].map(Z=>be[Z].quaternion.clone());let tn=0,nn=0,Vn=0,Ti=0,jf=0;function gu(z){z<.81||F-Nr<.164||(Nr=F,ic=m(z*.14),Ms-=c(2.38,z*.3),qt.neck.v+=z*.135,qt.arm.v+=z*.2,y.play("soft",.12+.46*ic,.91+Math.random()*.1))}function _g(z){if(A.step(z),Se.board)return!1;F+=z,R+=z;let Z=Se.actor,_e=Z?.run||0,Me=Z?.hop||0,We=Se.mode==="bath";se(Se,F,z,Nt,Vt,_n,Yi),R<.61&&R+z>=.61&&!Z&&!W&&gu(2.4);let rt=R<.61?.786*(1-(R/.61)**2):0,wt=Se.mode==="brush",Tt=n.uniforms;Tt.styling.value=M(Tt.styling.value,wt?1:0,wt?6:1.5,z),wt&&Se.stroke>.45&&F>tn&&(Tt.strokes.value[nn].set((Se.px-.5)*Vt/Nt,(Yi-Se.py*_n)/Nt,Se.dirX||0,Se.dirY||0),tn=F+.046,nn=(nn+1)%6),Ze=M(Ze,.942+.073*A.growth(),1.26,z);let Rn=Se.tilt*(1-ae),hn=(Se.tired||0)*(1-ae),Ei=Se.affection||0,Ai=Se.mode==="tickle"?Se.stroke:0;Be=M(Be,Se.joy,10,z),Fe=M(Fe,Rn,6,z);let Hn=Ue.size?Array.from(Ue.values()).filter(ut=>!ut.cancelled):P,Jt=Hn.find(ut=>ut.type==="body"&&ut.dist>6||ut.type==="head"&&d(ut.x-ut.x0,ut.y-ut.y0)>Nt*.7),yu=Hn.some(ut=>ut.type==="turn"),Ss=Hn.find(ut=>ut.type==="head");F>Si&&!W&&!vt&&!Ue.size&&!A.active()&&!v&&he<.02&&(St(st[Lr++%st.length]),Si=F+9.8+Math.random()*4);let mt=F-Ys,li=v?.16:1;yu||(Qe+=zn*z*8,zn*=u(-9*z),Qe=M(Qe,It(Qe),2.84,z),_t=M(_t,It(_t),2.84,z)),ke=M(ke,Qe,14,z),le=M(le,_t,14,z),ge=M(ge,pt,14,z);let ui=S.spring/100;Vn=M(Vn,Jt?1:0,10,z);let Br=Math.ceil(z*180),kr=z/Br,Vo=a(.42,c(.885,Vt/Nt*.5-1.4)),rc=Jt?m(Jt.xx+(Jt.x-Jt.x0)/Nt,-Vo,Vo):0,Ho=Jt?m(Jt.yy+(Jt.y0-Jt.y)/Nt,-.24,a(.65,Yi/Nt-4.3)):0;for(let ut=0;ut<Br;ut++){let Ge=kr,sn=ye;Le*=u(-Ge*4.1),Kt(ve,m(Le*2.38),Ge,103,18.7),Jt?(ye+=((rc-V)*197-ye*22)*Ge,Te+=((Ho-he)*219-Te*23)*Ge):(he>.05?ye+=(-V*5.6-ye*2.65)*Ge:ye+=(-V*35-ye*(10.8-2.6*ui))*Ge,(he>0||Te>0)&&(Te-=Ge*(16.1+.33*Te))),V+=ye*Ge,he+=Te*Ge,!Jt&&he<0&&(gu(-Te),Te=Te<-.89?-Te*(.095+.24*ui):0,he=0),o(V)>.93&&(V=Math.sign(V)*.93,ye*=-.115),he>Yi/Nt-4.07&&Te>0&&(Te*=.81);let hi=m((ye-sn)/Ge,-22,22),$s=m(.058*ye+.008*hi,-.34,.34);Zs=Kt(qt.theta,-$s*.7,Ge,86,11.4),sc=Kt(qt.arm,-$s*.91,Ge,62,8.2),Ur=Kt(qt.leg,-$s*.77,Ge,43,7.8),ko=Kt(qt.neck,m(Te*.029,-.11,.15),Ge,96,11);let Qs=m(a(0,he)/1.32);Fr=Kt(qt.down,Qs,Ge,123,15.7),Ms+=(-Tn*(101+91*ui)-Ms*(14.6-4.3*ui))*Ge,Tn=m(Tn+Ms*Ge,-.155,.099)}let vn=vt==="hug"?ze(mt,.88,2.86,.88):0,fn=vt==="feed"?ze(mt,.92,3.02,.89):0,vu=vt==="feed"?ze(mt-.78,.19,1.46,.2):0,Js=vt==="feed"?a(ze(mt-.82,.16,.48,.25),ze(mt-1.46,.165,.54,.34)):0,Ji=vt==="scratch"?ze(mt,.76,2.96,.85):0,js=vt==="wave"?ze(mt,.82,2.84,.8):0,Go=vt==="peek"?ze(mt,.85,2.89,.86):0,zr=vt==="flip",oc=zr?m((mt-.24)/1.21):0,Wt=4*oc*(1-oc),vg=zr?f*(oc-s(oc*f)*.119):0,Mg=zr?ze(mt,.184,.371,.187):0;zr&&mt>.29&&K===0&&(y.play("turn",.49,.72),K++),zr&&mt>=1.45&&K<2&&(gu(5.3),K=2),vn&&mt>.48&&K===0&&(y.play("snug",.26,.76),K++),fn&&mt>=1.02&&!K&&(y.play("bite",.23,1.16),K++),fn&&mt>=1.7&&K===1&&(y.play("chew",.23,1.14),K++),Ji&&mt>.88&&mt<2.07&&F-wi>.43&&(y.play("brush",.09,1.23),wi=F),!Pr&&(fn&&mt>1.025||vn&&mt>.84||zr&&mt>=1.42)&&(Pr=!0,A.care(vt),pe(fn?2:vn?4:3,Vt*.51,_n*.32)),mt>Mt[vt]&&(vt=""),X=m(X+z*(W?.366:-.57)),ae=X**3*(10+X*(6*X-15)),oe(ae,F),W&&fe<F&&($(Vt*.72,_n*.363,!0),fe=F+1.16);let Wo=m(ve.x);xe=M(xe,Ss&&!Jt?1:0,9.1,z),Ae=M(Ae,a(xe,Wo),10,z),Ie=M(Ie,a(xe,Wo,vn*.8,js*.73,Ji*.67,Be,Ai),10,z);let ac=Hn[0];if(n.uniforms.brush.value.set(Se.dirX||0,Se.dirY||0).multiplyScalar(Se.mode==="brush"?Se.stroke:0),Se.stroke>.024)n.touch.set((Se.px-.5)*Vt/Nt,(Yi-Se.py*_n)/Nt,0,M(n.touch.w,Se.stroke,18,z));else if(ac&&ac.type!=="turn"){let ut=(ac.x-Vt*.5)/Nt,Ge=(Yi-ac.y)/Nt;n.touch.set(ut,Ge,0,M(n.touch.w,1,13,z))}else n.touch.w=M(n.touch.w,Wo*.43,13,z);n.touch.w<1e-10&&(n.touch.w=0),un.classList.toggle("lifting",he>.24||Wt>.16||o(s(ge))>.3);let bg=m(Fr,0,1),Mu=1+Tn-.059*vn-.039*ae+c(0,he)*.52-.073*Wt-.054*Mg-.026*Wo+.027*Ai*s(15*F),$f=.26*(o(s(ge))+o(s(le)))+.207*(1-r(le)*r(ge)),Qf=Z?Z.size:Ze*(We?.943:1),ed=Z?Z.x:V-.097*ae,Sg=Z?Z.y:a(0,he)+Wt*(v?.47:1.12)+$f+rt+(We?.15:0);mu.position.set(ed,1.82*Mu*Qf+Sg,0),nc.rotation.set(le+vg-.156*ae,ke,ge+.106*ae-.081*Fe+.039*Ai*s(F*12)+Zs*(.18+.82*x(he/.53))+.057*Wt,"ZXY"),Z&&nc.rotation.set(-Me*.079,Z.yaw,Z.roll,"ZXY");let bu=1-.06*Wt;nc.scale.set(bu*(1-(Mu-1)*.38),Mu*bu,bu).multiplyScalar(Qf);let wg=.014*li*((1-ae)*s(F*1.92)+ae*s(F*1.45));be.Spine.scale.y=1+wg,J("Spine",p(.087*ae+.029*fn+.012*Wo,.021*s(F*1.1)*li+.072*V*Vn,Zs*.17-.022*js+.014*Ji)),F>Ce+.31&&(Ce=F+2.52+Math.random()*3.03);let Tg=Ji*.86+x(X*1.84)+(We&&Se.phase===2?.97*Se.stroke:0)+.275*hn*(.68+.32*r(F*1.26)),Su=a(ze(F-Ce,.112,.272,.134),Tg,vn,vu*.72+j*.28,Ae),Eg=a(.012,1-Su*1.16),td=m(a(bg,he*.73)),nd=m(.86*V+ye*.25,-1,1),wu=Go*s((mt-.42)*2.77),id=Se.focus||Se.stroke>.1,Ag=id?(Se.px-.5)*2.2:Pe,Rg=id?(.37-Se.py)*2:et;je=M(je,m(b(Ag,nd,Vn)+.6*Fe+wu+.28*fn,-1,1),7.7,z),Ve=M(Ve,m(Rg*(1-Vn)-.97*td-.46*fn+.29*Go,-1,1),8.1,z),zo=M(zo,.091*ae+.11*hn+.073*fn-.072*Be+.088*Js-.135*Ae+.19*td+.16*Wt+.054*Go,9,z),q=M(q,.258*ae-.116*Fe+.167*vn+.076*Ai*s(10*F)+.088*Ae-.13*Ji+.068*js+.058*wu,8.8,z),C=M(C,.156*je+.204*nd*Vn+.195*wu+.078*fn,7,z);let Cg=li*(1-.66*ae)*(.049*s(F*.98+.511)+.037*s(F*1.54+.53));J("Head",p(-.087+.026*s(F*2.07)*li-.062*Ve+zo+ko,C+.032*s(F*1.17)*li,Cg+.024+q-.55*Zs)),j=M(j,Js,15,z);let Tu=m(.62*Wt+.19*Go+.49*x((-Te-1.54)/3.26));w(Ie+.21*Ei-.45*ae-.3*hn,m(Se.voice*.96+Ai*.48+j*.91+.42*Ie+.25*Tu+.35*Wt+.18*Go),Tu),te.forEach(ut=>ut.visible=Su>.704);for(let ut of["L","R"]){let Ge=ut==="R"?1:-1,sn=be["Eye"+ut];sn.scale.y=Eg,sn.position.copy(L[sn.name].local).add(new qe(0,0,-.26*x((Su-.61)/.137)).applyQuaternion(L.Head.rot.clone().invert()));let hi=be["Look"+ut];hi.position.copy(L[hi.name].local).add(new qe(.035*je,.024*Ve+.009,0)),hi.scale.setScalar(1+.069*Tu-.036*Ie),J("Ear"+ut,p(.08*s(F*3)*Ae,Ge*(s(F*8)*.064*Ae+.11*Ms),Ge*m(Te*.042,-.24,.24)))}let sd=new qe;for(let[ut,Ge]of Oe.entries()){let{arm:sn,a:hi,b:$s,c:Qs,side:rd,s:Xe}=Ge,cc=0,Eu=li*(s(F*1.87+ut*1.61)+1)*.011,od=m(he+c(Te,0)*.084,0,1.45),ji=c(m(Fr,0,1.09),x(od/.68)*1.09),Vr=m(od*2.25),Au=m(sc,-.34,.34);if(sn){let ht=Eu-.196*ji-.078*Wt+.013*Ae+.37*_e+.48*Me+.092*_e*s(6*F+Xe*2);J(hi,p(-.068*ji-.55*Wt,.082*Xe*Wt,Xe*ht+Au*.58*Vr)),J($s,p(.36*ji-.59*Wt,0,Xe*(-.155*ji-.113*Wt)+Au*.29*Vr)),J(Qs,p(.77*ji-.34*Wt+.059*ko,.087*Xe*Vn,-Xe*.048*Vn+Au*.19*Vr))}else{let ht=m(Fr*1.44,0,1.43),Xt=m((he+c(0,Te)*.041)/1.04),jt=c(ht,Xt*1.39),Ts=s(4.1*F+.29)*ji*Xe+Ai*s(11*F)*Xe*2.43;J(hi,p(.73*jt-.38*Wt+.056*Ts-.21*Me-.076*_e*s(9*F+Xe),Xe*.064*Vn,Ur*.59*Vr-Xe*.078*ji)),J($s,p(.35*jt-.375*Wt+.046*Ts,.05*Xe*Wt,Ur*.37*Vr-Xe*.056*ji)),J(Qs,p(Eu-.41*jt+.16*Wt,.055*Xe*Vn,-Xe*(Eu+.16*Wt)+Ur*.21*Vr))}let ad=Hn.find(ht=>ht.l===Ge),cd=ad&&ad.dist>5;if(cd){let ht=Zi.worldToLocal(Ge.goal.clone());yn(Ge,ht);let Xt=Zi.localToWorld(ht);for(let jt=0;jt<Br;jt++)Ge.v.addScaledVector(Xt.clone().sub(Ge.end),kr*(312+105*ui)),Ge.v.multiplyScalar(u(-kr*(30-5*ui))),Ge.end.addScaledVector(Ge.v,kr);Ge.mix=M(Ge.mix,1,13,z)}else Ge.mix>.004&&(Ge.end.addScaledVector(Ge.v,z*.6),Ge.v.multiplyScalar(u(-10.3*z)),Ge.v.y-=z*5.2),Ge.mix=M(Ge.mix,0,4.65+1.2*ui,z);let er=rd==="R",ws=.021+Ae*.083+.057*ji,ld=s(mt*9.1)*js,Ru=Ji*s(mt*15.2);if(sn&&We){let ht=.14*Se.stroke*s(F*7.2+Xe);An(Ge,new qe(Xe*(1.192+.058*s(F*3.3)),1.62+ht+.072*s(F*2.76+Xe),1.319),yt(Xe,new qe(Xe*.31,-.09,.886),new qe(0,-1,-.212)),new qe(Xe*1.25,-.34,.08),1),ws+=.12}else if(Se.pose===(sn?Xe<0?1:4:Xe<0?2:3))sn?An(Ge,new qe(1.37*Xe,2.518,.69),yt(Xe,new qe(.23*Xe,1,.1),new qe(0,0,1)),new qe(Xe,-.34,.04),1):An(Ge,new qe(.878*Xe,.955,1.29),p(-.18,.11*Xe,.19*Xe),new qe(Xe,.74,-.2),1);else if(Ge.mix>.004){let ht=yn(Ge,Zi.worldToLocal(Ge.end.clone())),Xt=x((ht.y-.2)/.91),jt=sn?yt(Xe,new qe(.16*Xe,.98,.08),new qe(.28*Xe,0,1)):p(-.21,.12*Xe,.13*Xe);sn&&jt.slerp(new Xs,1-Xt);let Ts=sn?new qe(Xe*.95,-.45,.28):new qe(Xe*.82,.64,-.21);An(Ge,ht,jt,Ts,Ge.mix),ws+=.14*Ge.mix}else if(sn){if(ae>.001){let ht=yt(Xe,new qe(-Xe,.38,-.12),new qe(-Xe*.22,-.7,-.61));An(Ge,new qe(.586*Xe,1.29,.974),ht,new qe(1.08*Xe,-.42,.24),ae),ws+=.28*ae}else if(vn>1e-4){let ht=er?-.15:.155,Xt=new qe(.188*Xe,1.414+ht+.012*s(F*4),1.243+(er?.08:0)),jt=yt(Xe,new qe(-Xe,.28+.06*Xe,-.21),new qe(-.24*Xe,-.13,-1));An(Ge,Xt,jt,new qe(1.08*Xe,-.53,.34),vn),ws+=.19*vn}else if(fn>1e-4&&er){let ht=new qe(.528-.06*Js,1.788+.095*Js,1.685),Xt=yt(Xe,new qe(-.72,.691,.072),new qe(-.36,-.33,-1));An(Ge,ht,Xt,new qe(.95,-.71,.06),fn),ws+=.72*fn}else if(Ji>.001&&!er){let ht=new qe(-1.21-.024*Ru,2.65+.105*Ru,.64-.03*Ru),Xt=yt(Xe,new qe(.34,.91,-.099),new qe(.75,-.14,-.81));An(Ge,ht,Xt,new qe(-1,-.1,-.14),Ji),ws+=.65*Ji}else if(js>.001&&er){let ht=new qe(1.39+ld*.075,2.494+.053*r(9.1*mt),.68),Xt=yt(Xe,new qe(.34*ld,1,.11),new qe(-.12,0,1));An(Ge,ht,Xt,new qe(.98,-.4,.07),js),ws+=js*(.114+.11*r(mt*9.1))}}let Cu=sn?a(vn,er?fn:0):0;if(Cu>0){let ht=4*Cu*(1-Cu)*(vn?.9:.58),Xt=L[hi].parentInv,jt=Xt.clone().multiply(p(-.39*ht,0,.174*Xe*ht)).multiply(Xt.clone().invert());be[hi].quaternion.premultiply(jt)}for(let[ht,Xt]of[hi,$s,Qs].entries()){let jt=be[Xt].quaternion,Ts=Ge.old[ht],Ig=1-u(-(cd?23:21)*z),Pg=c(Ig,z*(ht===2?7.2:5.7)/a(.001,Ts.angleTo(jt)));Ts.slerp(jt,Pg),jt.copy(Ts)}if(sn){Ge.curl=M(Ge.curl||0,ws,14,z);for(let ht=0;ht<5;ht++){let Xt="Digit"+rd+ht,jt=ht===4?Ge.curl*.51:Ge.curl*(.86+ht*.082);be[Xt].quaternion.copy(L[Xt].q).multiply(p(jt,0,ht===4?Xe*Ge.curl*.45:0))}er&&(sd=Q(Qs,new qe(.057,-.31,.221)))}let Iu=Q(Qs,sn?new qe(.05*Xe,-.13,.27):new qe(.04*Xe,-.21,.14));cc=m(Iu.y,0,1.3),pu(ut+2,Iu.x,-.301-.144*Iu.z,(sn?.55:.76)+cc*.28,.155+cc*.19,.89*u(-3.8*cc))}if(Y(sd,-.015+.508*fn+.023*Js,x(mt/.51)*x((2.37-mt)/.49)*+(fn>0),1-.38*x((mt-1.06)/.16)-.51*x((mt-1.68)/.2),Se.food),pu(0,V*.75,-.35,2.56+he*.13,.54+he*.08,.67*u(-.76*(he+Wt))),pu(1,V,-.306,1.48,.26,.93*u(-3.25*(he+Wt+$f))),Z){for(let ut=2;ut<6;ut++)tc[ut].visible=!1;pu(0,ed,-.306+Z.y-.26*Me,Z.size*2.17,Z.size*.448,.78*u(-Me*1.5)),tc[1].visible=!1}else{for(let ut=1;ut<6;ut++)tc[ut].visible=!0;tc[0].material.uniforms.opacity.value*=u(-rt*1.24)}bi.updateMatrixWorld(!0),n.step(F,z)}let bs=0,Ks=0,xu=0;function yg(){cancelAnimationFrame(xu),!document.hidden&&(bs=Ks=0,Or=Ke(),xu=requestAnimationFrame(_u))}document.addEventListener("visibilitychange",yg);function _u(z){if(document.hidden)return;if(xu=requestAnimationFrame(_u),Se.boardDone){bs=Ks=0,Or=Ke();return}let Z=z===void 0?Ke():z*.001,Me=R<1.2||Ue.size||Se.mode||Se.voice||vt||he||o(ye)>.1||F<Ti||F<2||F-Dr<1.14||F-Nr<.75||X>0&&X<1||o(Se.lean-Se.tilt)>.055?1/60:1/30;if(Ks!==Me&&(Ks=Me,bs=Or+Me),Z<bs-.001&&jf||Z<=Or)return;let We=Z-Or;Or=Z,bs+=Ks,(bs<=Z+.001||bs>Z+Ks+.001)&&(bs=Z+Ks),Ue.size&&(Ti=F+1.15),_g(m(We,.001,.066))!==!1&&(qs.render(bi,Ir),jf++||(un.classList.remove("pending"),it("#load").hidden=!0))}let Or=Ke();_u()}gM().catch(i=>{console.error(i),it("#load").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."})});xM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
